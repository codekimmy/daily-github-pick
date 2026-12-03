"""시연용 가상 자료 만들기 (모두 직접 만든 가상 자료)
- sample/분리수거강의.mp4  : 가상 온라인 강의. espeak-ng 합성 목소리 + 말 사이 '칠판에 쓰는 시간'(소리 없음, 화면에 글씨가 써짐)
                             오른쪽 위에 '원본 시각' 시계 → unsilence가 빨리 감은 곳에서 시계가 빨리 돌아가는 게 보임
- sample/분리수거강의_선풍기.mp4 : 같은 강의 + 선풍기 소리 같은 잡음(-32 dBFS 안팎)
- sample/동네수다팟캐스트.mp3 : 두 사람(목소리 높낮이 다름)이 번갈아 말하는 가상 팟캐스트, 소리만
- sample/소리없는화면.mp4   : 소리 줄(오디오 트랙)이 없는 영상 (오류 확인용)
사용: python3 mksample.py   (tts/ 폴더에 npm install 먼저)"""
import json, subprocess, wave
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
OUT = HERE / "sample"; OUT.mkdir(exist_ok=True)
WORK = HERE / "work" / "mk"; WORK.mkdir(parents=True, exist_ok=True)
W, H, SR, FPS = 1280, 720, 22050, 15
FB = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
FR = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
F = lambda s, b=True: ImageFont.truetype(FB if b else FR, s, index=1)

# (슬라이드 제목, 말할 문장, 말한 뒤 칠판에 쓰는 시간[초], 그 시간에 칠판에 써지는 글)
LECTURE = [
    ("분리수거 바르게 하는 법", "안녕하십니까, 오늘은 분리수거를 바르게 하는 법을 알아보겠습니다.", 3.0, ""),
    ("① 페트병", "첫째, 페트병입니다.", 8.0, "라벨 떼기 → 물로 헹구기 → 납작하게 누르기"),
    ("① 페트병", "라벨을 떼고, 안을 헹군 뒤, 납작하게 눌러서 버립니다.", 2.0, ""),
    ("② 종이팩", "둘째, 우유팩 같은 종이팩입니다.", 10.0, "종이팩은 일반 종이와 따로 · 펼쳐서 말리기"),
    ("② 종이팩", "종이팩은 일반 종이와 따로 모아야 합니다.", 3.0, ""),
    ("③ 스티로폼", "셋째, 스티로폼입니다.", 7.0, "테이프·송장 떼기 · 색 있는 것은 일반 쓰레기"),
    ("③ 스티로폼", "붙어 있는 테이프와 송장을 모두 떼어 냅니다.", 2.0, ""),
    ("④ 음식물", "넷째, 음식물 쓰레기입니다.", 12.0, "닭뼈·조개껍데기·달걀 껍데기 → 일반 쓰레기"),
    ("④ 음식물", "닭 뼈와 조개 껍데기는 음식물이 아니라 일반 쓰레기입니다.", 4.0, ""),
    ("정리", "오늘 강의는 여기까지입니다. 감사합니다.", 2.0, ""),
]
LEAD, TAIL = 2.0, 3.0


def tts(lines, voice_dir, args):
    (WORK / "lines.json").write_text(json.dumps(lines, ensure_ascii=False), encoding="utf-8")
    js = (HERE / "tts" / "tts.mjs").read_text(encoding="utf-8").replace('"-s", "150", "-p", "45"', args)
    (HERE / "tts" / "tts_run.mjs").write_text(js, encoding="utf-8")
    subprocess.run(["node", "tts_run.mjs", str(WORK / "lines.json"), str(voice_dir)], cwd=HERE / "tts", check=True, capture_output=True)
    (HERE / "tts" / "tts_run.mjs").unlink()


def read(p):
    with wave.open(str(p)) as w:
        sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    if sr != SR:
        x = np.interp(np.arange(0, len(x), sr / SR), np.arange(len(x)), x)
    return x


def write(p, x):
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


def fan(n, rms_db, seed=1):
    rng = np.random.default_rng(seed)
    x = np.cumsum(rng.standard_normal(n)) ; x -= np.convolve(x, np.ones(400) / 400, "same")  # 낮게 웅웅거리는 잡음
    x += 0.15 * rng.standard_normal(n) * np.std(x)
    hum = 0.5 * np.std(x) * np.sin(2 * np.pi * 120 * np.arange(n) / SR)
    x = x + hum
    return x / np.sqrt(np.mean(x ** 2)) * 10 ** (rms_db / 20)


# ── 1) 강의 소리 ─────────────────────────────
vdir = WORK / "voice_lec"
tts([{"id": f"s{i:02d}", "text": t} for i, (_, t, _, _) in enumerate(LECTURE)], vdir, '"-s", "150", "-p", "45"')
parts, timeline, t = [np.zeros(int(LEAD * SR))], [], LEAD
for i, (title, text, pause, board) in enumerate(LECTURE):
    v = read(vdir / f"s{i:02d}.wav"); v = v / np.max(np.abs(v)) * 0.7
    timeline.append(dict(kind="talk", a=t, b=t + len(v) / SR, title=title, text=text))
    t += len(v) / SR; parts.append(v)
    p = pause + (TAIL if i == len(LECTURE) - 1 else 0)
    timeline.append(dict(kind="board" if board else "pause", a=t, b=t + p, title=title, board=board))
    t += p; parts.append(np.zeros(int(p * SR)))
voice = np.concatenate(parts)
room = fan(len(voice), -62, 7)  # 아주 작은 방 소리
write(WORK / "lec.wav", voice + room)
write(WORK / "lec_fan.wav", voice + fan(len(voice), -32, 3))
DUR = len(voice) / SR

# ── 2) 강의 화면 (원본 시각 시계 + 칠판 글씨) ─────────────
fdir = WORK / "frames"; fdir.mkdir(exist_ok=True)
for f in fdir.glob("*.png"): f.unlink()
boards_done = {}
def frame(tt):
    im = Image.new("RGB", (W, H), (34, 61, 52)); d = ImageDraw.Draw(im)
    seg = next((s for s in timeline if s["a"] <= tt < s["b"]), timeline[-1]) if tt >= LEAD else None
    title = seg["title"] if seg else LECTURE[0][0]
    d.rectangle([0, 0, W, 90], fill=(245, 241, 230)); d.text((40, 18), "가상 온라인 강의 · " + title, font=F(40), fill=(40, 40, 40))
    # 시계
    mm, ss = divmod(int(tt), 60)
    d.rounded_rectangle([W - 250, 110, W - 30, 190], 14, fill=(20, 20, 20)); d.text((W - 232, 118), f"원본 {mm:02d}:{ss:02d}", font=F(44), fill=(255, 214, 90))
    # 칠판에 지금까지 쓴 글 (같은 제목의 것)
    y = 230
    for s in timeline:
        if s["kind"] != "board" or s["title"] != title: continue
        if s["a"] > tt: break
        k = 1.0 if tt >= s["b"] - 0.5 else (tt - s["a"]) / max(0.1, s["b"] - s["a"] - 0.5)
        txt = s["board"][: int(len(s["board"]) * k)]
        d.text((70, y), txt, font=F(46, False), fill=(240, 240, 230)); y += 80
        if k < 1:  # 분필
            tw = d.textlength(txt, font=F(46, False)); d.rectangle([70 + tw + 4, y - 70, 70 + tw + 14, y - 30], fill=(255, 255, 255))
    # 상태 표시 (말하는 중 / 칠판에 쓰는 중)
    if seg:
        lab = "🗣" if False else ("말하는 중" if seg["kind"] == "talk" else ("칠판에 쓰는 중 (소리 없음)" if seg["kind"] == "board" else "쉬는 중 (소리 없음)"))
        col = (120, 220, 140) if seg["kind"] == "talk" else (230, 160, 90)
        d.rounded_rectangle([40, H - 100, 40 + d.textlength(lab, font=F(36)) + 40, H - 40], 12, fill=col)
        d.text((60, H - 96), lab, font=F(36), fill=(20, 20, 20))
        if seg["kind"] == "talk":
            d.text((70, H - 190), seg["text"][:34], font=F(32, False), fill=(200, 220, 210))
    return im
N = int(DUR * FPS)
for n in range(N):
    frame(n / FPS).save(fdir / f"{n:05d}.png")

def mux(wav, out):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(fdir / "%05d.png"), "-i", str(wav),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "128k", "-shortest", str(out)], check=True)
mux(WORK / "lec.wav", OUT / "분리수거강의.mp4")
mux(WORK / "lec_fan.wav", OUT / "분리수거강의_선풍기.mp4")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(OUT / "분리수거강의.mp4"), "-an", "-c", "copy", str(OUT / "소리없는화면.mp4")], check=True)

# ── 3) 가상 팟캐스트 (소리만) ─────────────────
POD = [  # (사람, 문장, 뒤 쉼)
    ("A", "동네 수다 팟캐스트, 오늘 주제는 시장 맛집입니다.", 2.5),
    ("B", "저는 국수 가게를 소개하겠습니다.", 4.0),
    ("A", "아, 그 골목 끝에 있는 가게 말입니까?", 1.5),
    ("B", "네, 맞습니다. 멸치 국물이 진합니다.", 6.0),
    ("A", "음, 저는 떡집을 고르겠습니다.", 3.0),
    ("B", "떡집은 아침 일찍 가야 합니다.", 5.0),
    ("A", "오늘 이야기는 여기까지입니다.", 2.0),
]
pa = WORK / "voice_a"; pb = WORK / "voice_b"
tts([{"id": f"p{i:02d}", "text": t} for i, (w, t, _) in enumerate(POD) if w == "A"], pa, '"-s", "160", "-p", "30"')
tts([{"id": f"p{i:02d}", "text": t} for i, (w, t, _) in enumerate(POD) if w == "B"], pb, '"-s", "150", "-p", "70"')
seg = [np.zeros(int(1.5 * SR))]; pod_tl = []; t = 1.5
for i, (w, txt, gap) in enumerate(POD):
    v = read((pa if w == "A" else pb) / f"p{i:02d}.wav"); v = v / np.max(np.abs(v)) * 0.6
    pod_tl.append(dict(who=w, a=t, b=t + len(v) / SR)); t += len(v) / SR + gap
    seg += [v, np.zeros(int(gap * SR))]
pod = np.concatenate(seg); pod += fan(len(pod), -64, 9)
write(WORK / "pod.wav", pod)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(WORK / "pod.wav"), "-c:a", "libmp3lame", "-b:a", "128k", str(OUT / "동네수다팟캐스트.mp3")], check=True)

json.dump(dict(lecture=timeline, lecture_dur=DUR, podcast=pod_tl, podcast_dur=len(pod) / SR), open(HERE / "sample_timeline.json", "w"), ensure_ascii=False, indent=1)
print("강의", round(DUR, 2), "초 · 말하는 구간", round(sum(s["b"] - s["a"] for s in timeline if s["kind"] == "talk"), 2), "초 · 팟캐스트", round(len(pod) / SR, 2), "초")

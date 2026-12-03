"""영상·그림용 자료 → render/data.js (RES · IV · LV) + render/img/*.jpg
- RES: results.json (시연 측정값)
- IV : unsilence가 찾은 구간 [시작, 끝, 조용함?] (강의 기본 · 선풍기 기본 -35dB · 선풍기 -20dB · 팟캐스트)
- LV : 0.1초마다 소리 최고점(dBFS) — 강의·선풍기 강의 (소리 크기 그래프용)
- img: 원본 강의 화면, unsilence 결과 영상 화면 (실제 영상에서 뽑은 프레임)
사용: python3 mkdata.py  (bench.py 다음, work/out/ 결과 필요)"""
import json, subprocess, wave
from pathlib import Path
import numpy as np

HERE = Path(__file__).parent.resolve()
S, O, IMG = HERE / "sample", HERE / "work" / "out", HERE / "render" / "img"
IMG.mkdir(parents=True, exist_ok=True)
PY = "/tmp/us/bin/python"
R = json.load(open(HERE / "results.json"))


def iv(src, **kw):
    code = ("import json,sys;from unsilence import Unsilence;u=Unsilence(sys.argv[1]);u.detect_silence(**json.loads(sys.argv[2]));"
            "print(json.dumps([[round(i.start,2),round(i.end,2),int(i.is_silent)] for i in u.get_intervals().intervals]))")
    p = subprocess.run([PY, "-W", "ignore", "-c", code, str(src), json.dumps(kw)], capture_output=True, text=True)
    return json.loads(p.stdout.strip().splitlines()[-1])


def levels(wav):
    with wave.open(str(wav)) as w:
        sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    n = int(sr * .1); k = len(x) // n
    r = np.max(np.abs(x[: k * n].reshape(k, n)), axis=1) + 1e-6  # 0.1초 안 최고점 (unsilence가 쓰는 ffmpeg silencedetect도 소리 최고 크기로 판단)
    return [round(float(v), 1) for v in np.maximum(-80, 20 * np.log10(r))]


def frame(src, t, out, w=960):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(t), "-i", str(src), "-frames:v", "1", "-vf", f"scale={w}:-2", "-q:v", "3", str(IMG / out)], check=True)


IV = dict(lec=iv(S / "분리수거강의.mp4"), fan=iv(S / "분리수거강의_선풍기.mp4"), fan20=iv(S / "분리수거강의_선풍기.mp4", silence_level=-20),
          pod=iv(S / "동네수다팟캐스트.mp3"))
LV = dict(lec=levels(HERE / "work/mk/lec.wav"), fan=levels(HERE / "work/mk/lec_fan.wav"))
# 조용한 곳(말 없는 곳) 소리 크기: 원래 강의 vs 선풍기 강의
tl = json.load(open(HERE / "sample_timeline.json"))
quiet = [i for i in range(len(LV["lec"])) if any(s["a"] + .3 <= i / 10 < s["b"] - .3 for s in tl["lecture"] if s["kind"] != "talk")]
talk = [i for i in range(len(LV["lec"])) if any(s["a"] <= i / 10 < s["b"] for s in tl["lecture"] if s["kind"] == "talk")]
med = lambda a, idx: round(float(np.median([a[i] for i in idx])), 1)  # 가운데 값
R["quiet_db"] = dict(lec=med(LV["lec"], quiet), fan=med(LV["fan"], quiet), talk=med(LV["lec"], talk), fan_max=round(max(LV["fan"][i] for i in quiet), 1))

# 원본·결과 화면 (결과 시각 → 원본 시각: 구간마다 말 1배·조용한 곳 6배, 0.25초 늘림은 unsilence 안에서 이미 반영)
frame(S / "분리수거강의.mp4", 6.0, "orig_talk.jpg")
bd = [x for x in tl["lecture"] if x["kind"] == "board"]
b2 = next(x for x in bd if "종이팩" in x["title"]); ob = b2["a"] + .85 * (b2["b"] - b2["a"])   # 종이팩 칠판 글씨가 거의 다 써진 순간
frame(S / "분리수거강의.mp4", ob, "orig_board.jpg")
def to_res(t, ss=6.0):   # 원본 시각 → 결과 영상 시각 (말 1배 · 조용함 ss배, unsilence가 찾은 구간 기준)
    r = 0.0
    for a, b, q in IV["lec"]:
        sp = ss if q else 1.0
        if t < b: return r + (t - a) / sp
        r += (b - a) / sp
    return r
b4 = next(x for x in bd if "음식물" in x["title"]); mid = b4["a"] + .5 * (b4["b"] - b4["a"])
frame(O / "강의_기본.mp4", to_res(mid), "res_board.jpg")
R["frames"] = dict(orig_board=round(ob, 2), res_board_orig=round(mid, 2), res_board=round(to_res(mid), 2))
for k, t in [("res_a", 3.0), ("res_b", 9.0), ("res_c", 25.0), ("res_end", 50.0)]:
    frame(O / "강의_기본.mp4", t, k + ".jpg")
frame(O / "강의_몰아보기.mp4", 9.0, "binge_b.jpg")
json.dump(R, open(HERE / "results.json", "w"), ensure_ascii=False, indent=1)
js = "// mkdata.py 가 만듦 — RES = demo/results.json (2026-12-04 시연 측정값), IV = unsilence가 찾은 구간 [시작초, 끝초, 조용함 1/말 0], LV = 0.1초마다 소리 크기(dBFS)\n"
js += "const RES = " + json.dumps(R, ensure_ascii=False) + ";\nconst IV = " + json.dumps(IV) + ";\nconst LV = " + json.dumps(LV) + ";\n"
(HERE / "render" / "data.js").write_text(js, encoding="utf-8")
print("IV", {k: len(v) for k, v in IV.items()}, "quiet_db", R["quiet_db"])

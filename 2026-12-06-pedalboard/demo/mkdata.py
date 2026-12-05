"""영상용 자료 → render/data.js (bench.py 먼저 — work/out/ 의 실제 결과 소리 파일을 읽음)
RES   = results.json (시연 측정값)
WAVE  = 0.08초마다 소리 최고점(0~99) — 원본·효과마다 (pedalboard가 실제로 만든 파일)
PITCH = 0.05초마다 목소리 높이(Hz, 소리 없는 곳 0) — 원본·다람쥐·굵은목소리
SPEC  = 80Hz~16kHz 를 28칸(로그 간격)으로 나눈 소리 에너지(dB, 가장 큰 칸 0) — 원본·전화기·라디오
LEVEL = 0.1초마다 소리 크기(RMS dBFS) — 원본·다듬기"""
import json
from pathlib import Path
import numpy as np
from pedalboard.io import AudioFile

HERE = Path(__file__).parent; W = HERE / "work" / "out"
R = json.load(open(HERE / "results.json"))


def load(n):
    with AudioFile(str(W / n)) as f:
        return f.read(f.frames)[0], f.samplerate


def env(x, sr, step=.08):
    n = int(sr * step); m = len(x) // n
    return [int(min(99, v * 99 / .75)) for v in np.abs(x[: m * n]).reshape(m, n).max(axis=1)]


def pitch(x, sr, step=.05):
    n = int(sr * .04); h = int(sr * step); out = []
    for i in range(0, len(x) - n, h):
        fr = x[i:i + n] - x[i:i + n].mean()
        if np.sqrt((fr ** 2).mean()) < 0.05: out.append(0); continue
        ac = np.correlate(fr, fr, "full")[n - 1:]; lo, hi = int(sr / 400), int(sr / 60); k = lo + int(np.argmax(ac[lo:hi]))
        out.append(round(sr / k, 1) if ac[k] > 0.3 * ac[0] else 0)
    return out


def spec(x, sr, nb=28):
    X = np.abs(np.fft.rfft(x)) ** 2; fq = np.fft.rfftfreq(len(x), 1 / sr); ed = np.geomspace(80, 16000, nb + 1)
    return [float(X[(fq >= a) & (fq < b)].sum()) for a, b in zip(ed[:-1], ed[1:])], [round(float(v)) for v in ed]


def level(x, sr, step=.1):
    n = int(sr * step); m = len(x) // n
    return [round(float(20 * np.log10(np.sqrt((c ** 2).mean()) + 1e-9)), 1) for c in x[: m * n].reshape(m, n)]


x0, sr = load("가상목소리.wav")
WAVE = {"원본": env(x0, sr)}
for n in ["동굴", "메아리", "전화기", "라디오", "다람쥐", "굵은목소리", "로봇", "다듬기", "원래대로_1.5배"]:
    WAVE[n] = env(load(f"가상목소리_{n}.wav")[0], sr)
# 울림을 그냥 걸었을 때(뒤에 시간 안 붙임) — 길이가 원본 그대로
from pedalboard import Pedalboard, Reverb
WAVE["동굴_그냥"] = env(Pedalboard([Reverb(room_size=0.92, damping=0.3, wet_level=0.45, dry_level=0.7)])(x0[None, :], sr)[0], sr)
WAVE["기타"] = env(load("가상기타.wav")[0], sr); WAVE["기타록"] = env(load("가상기타_기타록.wav")[0], sr)
PITCH = {k: pitch(load(f)[0], sr) for k, f in (("원본", "가상목소리.wav"), ("다람쥐", "가상목소리_다람쥐.wav"), ("굵은목소리", "가상목소리_굵은목소리.wav"))}
SPEC = {}
for k, f in (("원본", "가상목소리.wav"), ("전화기", "가상목소리_전화기.wav"), ("라디오", "가상목소리_라디오.wav")):
    s, ed = spec(load(f)[0], sr); SPEC[k] = s
mx = max(max(v) for v in SPEC.values())
SPEC = {k: [round(10 * np.log10(v / mx + 1e-12), 1) for v in s] for k, s in SPEC.items()}; SPEC["edges"] = ed
LEVEL = {"원본": level(x0, sr), "다듬기": level(load("가상목소리_다듬기.wav")[0], sr)}
with open(HERE / "render" / "data.js", "w", encoding="utf-8") as f:
    for k, v in (("RES", R), ("WAVE", WAVE), ("PITCH", PITCH), ("SPEC", SPEC), ("LEVEL", LEVEL)):
        f.write(f"const {k} = " + json.dumps(v, ensure_ascii=False, separators=(",", ":")) + ";\n")
print({k: len(v) for k, v in WAVE.items()}, {k: v for k, v in SPEC.items() if k != "edges"})

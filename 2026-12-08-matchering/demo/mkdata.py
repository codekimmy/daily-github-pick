"""영상용 자료 → render/data.js (bench.py 먼저 — work/out/ 의 실제 결과 소리 파일을 읽음)
RES   = results.json (시연 측정값)
WAVE  = 0.2초마다 소리 최고점(0~99, 1.0 = 99) — 내 노래·참고곡 2개·결과 2개·리미터 끈 결과 (matchering이 실제로 만든 파일)
SPEC  = 40Hz~16kHz 를 28칸(로그 간격)으로 나눈 소리 에너지(dB) — 파일마다 평균을 0으로 맞춤(모양만 비교)
DOTS  = 좌우 퍼짐 점: 0.05초 간격 샘플 600개의 (양옆 소리, 가운데 소리) — 가운데로 몰린 소리는 세로 줄, 넓은 소리는 옆으로 퍼짐"""
import json
from pathlib import Path
import numpy as np, soundfile as sf
import sys; sys.path.insert(0, str(Path(__file__).parent))
from measure import bands

HERE = Path(__file__).parent; W = HERE / "work" / "out"; S = HERE / "sample"
R = json.load(open(HERE / "results.json")); R["install"].pop("freeze", None)
F = {"내노래": S / "가상내노래.wav", "신나는": S / "가상참고곡_신나는.wav", "잔잔한": S / "가상참고곡_잔잔한.wav",
     "맞춤_신나는": W / "맞춤_신나는.wav", "맞춤_잔잔한": W / "맞춤_잔잔한.wav", "리미터끔": W / "맞춤_신나는_리미터끔.wav"}

def env(p, step=.2):
    x, sr = sf.read(str(p), always_2d=True); a = np.abs(x).max(axis=1); n = int(sr * step); m = len(a) // n
    return [int(min(140, v * 99)) for v in a[: m * n].reshape(m, n).max(axis=1)]

def dots(p, k=600):
    x, sr = sf.read(str(p), always_2d=True); idx = np.linspace(sr * 2, len(x) - sr * 2, k).astype(int)
    m = (x[idx, 0] + x[idx, 1]) / 2; s = (x[idx, 0] - x[idx, 1]) / 2
    return [[round(float(a), 3), round(float(b), 3)] for a, b in zip(s, m)]

WAVE = {k: env(p) for k, p in F.items()}
SPEC = {}
for k, p in F.items():
    v, ed = bands(str(p)); v = np.array(v); SPEC[k] = [round(float(a), 1) for a in v - v.mean()]
SPEC["edges"] = ed
DOTS = {k: dots(F[k]) for k in ["내노래", "신나는", "맞춤_신나는", "잔잔한", "맞춤_잔잔한"]}
with open(HERE / "render" / "data.js", "w", encoding="utf-8") as f:
    for k, v in (("RES", R), ("WAVE", WAVE), ("SPEC", SPEC), ("DOTS", DOTS)):
        f.write(f"const {k} = " + json.dumps(v, ensure_ascii=False, separators=(",", ":")) + ";\n")
print({k: (len(v), max(v)) for k, v in WAVE.items()}); print({k: (min(v), max(v)) for k, v in SPEC.items() if k != "edges"})

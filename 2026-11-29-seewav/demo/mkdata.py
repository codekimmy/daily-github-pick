"""results.json → render/data.js (RES) + seewav 가 실제로 그린 막대 높이 (WAVE).
막대 높이는 seewav 0.1.1 의 visualize() 를 그대로 돌리면서, 그림 파일로 저장하는 함수(draw_env)만 가로채 숫자로 받아 둔 것입니다.
→ 영상 속 막대는 seewav 가 같은 소리로 그린 막대와 같은 높이 (색·배치만 모션 스타일). 30프레임, 막대 50개, 0~99
사용: python3 demo/mkdata.py   (bench.py 다음, /tmp/seewav-bench/venv 의 seewav 사용)"""
import json, os, sys, glob, tempfile
from pathlib import Path

HERE = os.path.dirname(os.path.abspath(__file__)); SM = os.path.join(HERE, "sample")
sys.path.insert(0, glob.glob("/tmp/seewav-bench/venv/lib/python3*/site-packages")[0])
import seewav  # noqa: E402

REC = []
seewav.draw_env = lambda envs, out, *a, **k: REC.append([[int(round(min(1, max(0, v)) * 99)) for v in e] for e in envs])
_run = seewav.sp.run
seewav.sp.run = lambda cmd, *a, **k: None if "image2" in cmd else _run(cmd, *a, **k)   # 영상 만들기(ffmpeg 이어 붙이기)만 건너뜀


def frames(audio, stereo=False, seek=None, duration=None):
    REC.clear()
    with tempfile.TemporaryDirectory() as tmp:
        seewav.visualize(Path(audio), Path(tmp), Path(tmp) / "x.mp4", seek=seek, duration=duration, rate=30, bars=50, speed=4, time=.4,
                         oversample=4, stereo=stereo, size=(16, 16))
    return ["".join(f"{v:02d}" for v in fr[0]) if not stereo else ["".join(f"{v:02d}" for v in ch) for ch in fr] for fr in REC]


WAVE = {"song": frames(os.path.join(SM, "가상노래.wav")),                        # 30초 · 900프레임
        "talk": frames(os.path.join(SM, "가상말소리.wav")),                       # 20초
        "stereo": frames(os.path.join(SM, "가상노래.wav"), stereo=True, seek=14, duration=10)}   # 후렴 10초, 왼쪽·오른쪽
R = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8"))
with open(os.path.join(HERE, "render", "data.js"), "w", encoding="utf-8") as f:
    f.write("const RES = " + json.dumps(R, ensure_ascii=False) + ";\n")
    f.write("const WAVE = " + json.dumps(WAVE) + ";\n")
print({k: len(v) for k, v in WAVE.items()}, round(os.path.getsize(os.path.join(HERE, "render", "data.js")) / 1e3), "KB")

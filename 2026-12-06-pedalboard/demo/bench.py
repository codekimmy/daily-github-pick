"""pedalboard 시연 측정 → results.json (결과 파일은 work/out/, 커밋하지 않음)
① 새 가상환경 설치 시간·함께 설치되는 프로그램 ② 예제 파일 효과 9가지(가상 목소리 21.8초): 걸린 시간·길이·목소리 높이·높은 소리 비율·크기
③ 울림 여운: 그냥 처리하면 끝이 잘리는지 ④ --속도 1.5 ⑤ mp3 읽기·쓰기, m4a 읽기 ⑥ 60분 녹음 ⑦ 같은 이름 저장(라이브러리 그대로 vs 예제 파일)
⑧ 가상 기타 '기타록'
사용: python3 bench.py  (mksample.py 먼저)"""
import json, os, shutil, subprocess, sys, time
from pathlib import Path
import numpy as np
from pedalboard import Pedalboard, Reverb, PitchShift, __version__ as PBV
from pedalboard.io import AudioFile

HERE = Path(__file__).parent; S = HERE / "sample"; W = HERE / "work" / "out"
shutil.rmtree(W, ignore_errors=True); W.mkdir(parents=True)
TOOL = HERE / "tools_win" / "소리효과.py"
R = {"version": PBV, "python": sys.version.split()[0], "cpu": os.cpu_count()}


def load(p):
    with AudioFile(str(p)) as f:
        return f.read(f.frames)[0], f.samplerate


def f0(x, sr):  # 목소리 높이(Hz): 40ms 칸마다 자기상관으로 기본 주파수, 소리 있는 칸의 가운데 값
    n = int(sr * .04); out = []
    for i in range(0, len(x) - n, n):
        fr = x[i:i + n] - x[i:i + n].mean()
        if np.sqrt((fr ** 2).mean()) < 0.05: continue
        ac = np.correlate(fr, fr, "full")[n - 1:]; lo, hi = int(sr / 400), int(sr / 60)
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] > 0.3 * ac[0]: out.append(sr / k)
    return round(float(np.median(out)), 1)


def hi_ratio(x, sr, cut=3400):  # 3.4kHz 위 소리 에너지 비율(%)
    X = np.abs(np.fft.rfft(x)) ** 2; fq = np.fft.rfftfreq(len(x), 1 / sr)
    return round(float(X[fq > cut].sum() / X.sum() * 100), 2)


def lo_ratio(x, sr, cut=300):
    X = np.abs(np.fft.rfft(x)) ** 2; fq = np.fft.rfftfreq(len(x), 1 / sr)
    return round(float(X[fq < cut].sum() / X.sum() * 100), 2)


def db(v): return round(float(20 * np.log10(v + 1e-12)), 1)
def rms(x): return db(np.sqrt((x ** 2).mean()))
def peak(x): return db(np.abs(x).max())


# ① 새 가상환경 설치
venv = Path("/tmp/pbv"); shutil.rmtree(venv, ignore_errors=True)
subprocess.run([sys.executable, "-m", "venv", str(venv)], check=True)
t = time.perf_counter()
r = subprocess.run([str(venv / "bin/pip"), "install", "pedalboard"], capture_output=True, text=True)
R["install_sec"] = round(time.perf_counter() - t, 2)
line = [l for l in r.stdout.splitlines() if l.startswith("Successfully installed")]
R["install_line"] = line[0] if line else r.stdout[-300:]
sp = next((venv / "lib").glob("python*/site-packages"))
R["install_mb"] = round(sum(f.stat().st_size for f in sp.rglob("*") if f.is_file() and not str(f).startswith(str(sp / "pip"))) / 1e6, 1)

# ② 효과 9가지
src = W / "가상목소리.wav"; shutil.copy(S / "가상브이로그목소리.wav", src)
x0, sr = load(src)
R["orig"] = {"sec": round(len(x0) / sr, 2), "f0": f0(x0, sr), "hi": hi_ratio(x0, sr), "lo": lo_ratio(x0, sr), "rms": rms(x0), "peak": peak(x0)}
NAMES = ["동굴", "메아리", "전화기", "라디오", "다람쥐", "굵은목소리", "로봇", "다듬기"]
R["fx"] = {}
for n in NAMES:
    t = time.perf_counter()
    o = subprocess.run([sys.executable, str(TOOL), str(src), n], capture_output=True, text=True)
    sec = time.perf_counter() - t
    y, _ = load(W / f"가상목소리_{n}.wav")
    R["fx"][n] = {"wall_sec": round(sec, 2), "line": o.stdout.strip().splitlines()[-1], "sec": round(len(y) / sr, 2),
                  "f0": f0(y, sr), "hi": hi_ratio(y, sr), "lo": lo_ratio(y, sr), "rms": rms(y), "peak": peak(y)}
    print(n, R["fx"][n])

# 처리만 걸린 시간 (파이썬 안, 파일 읽기 뺌) — 예제 파일이 찍은 시간
for n in NAMES:
    R["fx"][n]["proc_sec"] = float(R["fx"][n]["line"].split(", ")[-1].split("초")[0])

# ③ 울림 여운: 라이브러리에 그냥 넣으면 길이가 그대로라 끝 울림이 잘림
y = Pedalboard([Reverb(room_size=0.92, damping=0.3, wet_level=0.45, dry_level=0.7)])(x0[None, :], sr)[0]
yp = Pedalboard([Reverb(room_size=0.92, damping=0.3, wet_level=0.45, dry_level=0.7)])(np.concatenate([x0, np.zeros(sr * 3, np.float32)])[None, :], sr)[0]
last = np.where(np.abs(yp) > 0.001)[0][-1] / sr
R["tail"] = {"plain_sec": round(len(y) / sr, 2), "last_voice_sec": round(np.where(np.abs(x0) > 0.001)[0][-1] / sr, 2),
             "padded_last_sec": round(last, 2), "plain_end_db": rms(y[-int(sr * .05):])}

# ④ 속도 1.5배
o = subprocess.run([sys.executable, str(TOOL), str(src), "원래대로", "--속도", "1.5"], capture_output=True, text=True)
y, _ = load(W / "가상목소리_원래대로_1.5배.wav")
R["speed"] = {"line": o.stdout.strip().splitlines()[-1], "sec": round(len(y) / sr, 2), "f0": f0(y, sr)}
o = subprocess.run([sys.executable, str(TOOL), str(src), "원래대로", "--속도", "0.8"], capture_output=True, text=True)
y, _ = load(W / "가상목소리_원래대로_0.8배.wav")
R["slow"] = {"sec": round(len(y) / sr, 2), "f0": f0(y, sr)}

# ⑤ mp3 · m4a
shutil.copy(S / "가상목소리.mp3", W / "가상목소리mp3.mp3")
o = subprocess.run([sys.executable, str(TOOL), str(W / "가상목소리mp3.mp3"), "동굴", "--mp3"], capture_output=True, text=True)
outp = W / "가상목소리mp3_동굴.mp3"
R["mp3"] = {"line": o.stdout.strip().splitlines()[-1], "in_kb": round((S / "가상목소리.mp3").stat().st_size / 1024, 1),
            "out_kb": round(outp.stat().st_size / 1024, 1), "wav_kb": round((W / "가상목소리_동굴.wav").stat().st_size / 1024, 1)}
shutil.copy(S / "가상목소리.m4a", W / "가상목소리m4a.m4a")
o = subprocess.run([sys.executable, str(TOOL), str(W / "가상목소리m4a.m4a"), "동굴"], capture_output=True, text=True)
R["m4a"] = {"out": o.stdout.strip().splitlines()}

# ⑥ 60분 녹음
big = S / "가상60분녹음.wav"
R["long"] = {"in_mb": round(big.stat().st_size / 1e6, 1)}
for n in ("다듬기", "동굴", "다람쥐"):
    t = time.perf_counter()
    o = subprocess.run([sys.executable, "-c", "import subprocess,resource,sys; subprocess.run(sys.argv[1:]); print('Maximum resident:', resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss, file=sys.stderr)", sys.executable, str(TOOL), str(big), n], capture_output=True, text=True)
    mem = [l for l in o.stderr.splitlines() if "Maximum resident" in l][0].split(":")[1].strip()
    R["long"][n] = {"wall_sec": round(time.perf_counter() - t, 1), "max_mb": round(int(mem) / 1024), "line": o.stdout.strip().splitlines()[-1]}
    print("60분", n, R["long"][n])
for f in S.glob("가상60분녹음_*"): f.unlink()

# ⑦ 같은 이름: 라이브러리 AudioFile 'w'는 묻지 않고 덮어씀? / 예제 파일은 (2)
p = W / "덮어쓰기.wav"; p.write_bytes(b"x")
with AudioFile(str(p), "w", sr, 1) as f: f.write(x0[None, :sr])
R["overwrite_lib"] = {"after_bytes": p.stat().st_size}
o = subprocess.run([sys.executable, str(TOOL), str(src), "동굴"], capture_output=True, text=True)
R["overwrite_tool"] = o.stdout.strip().splitlines()[-1]

# ⑧ 가상 기타
shutil.copy(S / "가상기타.wav", W / "가상기타.wav")
g0, _ = load(W / "가상기타.wav")
o = subprocess.run([sys.executable, str(TOOL), str(W / "가상기타.wav"), "기타록"], capture_output=True, text=True)
g1, _ = load(W / "가상기타_기타록.wav")
R["guitar"] = {"line": o.stdout.strip().splitlines()[-1], "sec0": round(len(g0) / sr, 2), "sec1": round(len(g1) / sr, 2),
               "hi0": hi_ratio(g0, sr, 2000), "hi1": hi_ratio(g1, sr, 2000), "rms0": rms(g0), "rms1": rms(g1)}

# ⑨ 효과 이름 오타
o = subprocess.run([sys.executable, str(TOOL), str(src), "동굴소리"], capture_output=True, text=True)
R["typo"] = o.stdout.strip()
json.dump(R, open(HERE / "results.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in R.items() if k != "fx"}, ensure_ascii=False, indent=1))

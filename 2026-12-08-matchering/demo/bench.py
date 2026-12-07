# matchering 2.0.6 시연 측정 → results.json (결과 소리는 work/out/, 커밋하지 않음)
import os, sys, time, json, subprocess, shutil, tempfile, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
sys.path.insert(0, HERE)
from measure import measure, bands
S = "sample/"; OUT = "work/out/"; os.makedirs(OUT, exist_ok=True)
EX = os.path.join(HERE, "tools_win", "참고곡맞추기.py")
R = {}

def shape_diff(a, b):  # 높낮이 28칸 모양 차이 (각자 평균을 빼고 칸마다 차이의 평균, dB)
    x = np.array(bands(a)[0]); y = np.array(bands(b)[0])
    return round(float(np.mean(np.abs((x - x.mean()) - (y - y.mean())))), 1)

# ① 새 가상환경 설치
venv = tempfile.mkdtemp()
subprocess.run([sys.executable, "-m", "venv", venv], check=True)
t = time.time()
p = subprocess.run([venv + "/bin/pip", "install", "-q", "matchering"], capture_output=True, text=True)
inst = time.time() - t
frz = subprocess.run([venv + "/bin/pip", "freeze"], capture_output=True, text=True).stdout.split()
size = subprocess.run(["du", "-sm", venv + "/lib"], capture_output=True, text=True).stdout.split()[0]
R["install"] = dict(sec=round(inst, 2), packages=len(frz), with_=len(frz) - 1, freeze=frz, mb=int(size), ok=p.returncode == 0)
shutil.rmtree(venv)
import matchering as mg
R["version"] = mg.__version__

# ② 참고곡 두 개에 맞추기
R["files"] = {f: measure(S + f) for f in ["가상내노래.wav", "가상참고곡_신나는.wav", "가상참고곡_잔잔한.wav"]}
R["match"] = {}
for ref in ["신나는", "잔잔한"]:
    out = OUT + f"맞춤_{ref}.wav"
    if os.path.exists(out): os.remove(out)
    t = time.time()
    mg.process(target=S + "가상내노래.wav", reference=S + f"가상참고곡_{ref}.wav", results=[mg.pcm16(out)])
    R["match"][ref] = dict(sec=round(time.time() - t, 2), result=measure(out),
                           diff_before=shape_diff(S + "가상내노래.wav", S + f"가상참고곡_{ref}.wav"),
                           diff_after=shape_diff(out, S + f"가상참고곡_{ref}.wav"))
# 리미터 끔
out = OUT + "맞춤_신나는_리미터끔.wav"
mg.process(target=S + "가상내노래.wav", reference=S + "가상참고곡_신나는.wav", results=[mg.Result(out, "FLOAT", use_limiter=False, normalize=False)])
R["nolimiter"] = measure(out)

# ③ 저장 형식
fmts = {"wav16": mg.pcm16(OUT + "f16.wav"), "wav24": mg.pcm24(OUT + "f24.wav"),
        "flac": mg.Result(OUT + "f.flac", "PCM_16"), "mp3": mg.Result(OUT + "f.mp3", "MPEG_LAYER_III")}
mg.process(target=S + "가상내노래.wav", reference=S + "가상참고곡_신나는.wav", results=list(fmts.values()))
R["formats"] = {k: round(os.path.getsize(v.file) / 1024, 1) for k, v in fmts.items()}

# ④ 파일 종류·예외 (예제 파일로)
def ex(*args, env=None):
    t = time.time()
    p = subprocess.run([sys.executable, EX, *args], capture_output=True, text=True, cwd=OUT, env=env)
    return dict(sec=round(time.time() - t, 2), out=(p.stdout + p.stderr).strip().splitlines())
ab = lambda f: os.path.abspath(S + f)
shutil.copy(S + "가상내노래.wav", OUT + "내노래.wav"); shutil.copy(S + "가상참고곡_신나는.wav", OUT + "참고곡.wav")
for f in os.listdir(OUT):
    if "_맞춤" in f or "미리듣기" in f: os.remove(OUT + f)
noff = dict(os.environ, PATH="/nonexistent")
ffmpeg_m4a = "/tmp/가상내노래.m4a"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", S + "가상내노래.wav", "-c:a", "aac", "-b:a", "192k", ffmpeg_m4a], check=True)
R["ex"] = {
    "기본": ex("내노래.wav", "참고곡.wav"),
    "같은이름": ex("내노래.wav", "참고곡.wav"),
    "mp3저장": ex("내노래.wav", "참고곡.wav", "--mp3"),
    "미리듣기": ex("내노래.wav", "참고곡.wav", "--미리듣기"),
    "mp3입력_ffmpeg없음": ex(ab("가상내노래.mp3"), ab("가상참고곡_신나는.mp3"), env=noff),
    "m4a_ffmpeg없음": ex(ffmpeg_m4a, "참고곡.wav", env=noff),
    "m4a_ffmpeg있음": ex(ffmpeg_m4a, "참고곡.wav"),
    "모노": ex(ab("가상내노래_모노.wav"), "참고곡.wav"),
    "같은파일": ex("내노래.wav", "내노래.wav"),
    "짧은파일": ex(ab("짧은파일.wav"), "참고곡.wav"),
    "16분": ex(ab("가상16분노래.wav"), "참고곡.wav"),
    "없는파일": ex("없는노래.wav", "참고곡.wav"),
}
R["mono_result"] = measure(S + "가상내노래_모노_맞춤.wav") if os.path.exists(S + "가상내노래_모노_맞춤.wav") else None
for f in os.listdir(S):
    if "_맞춤" in f or "미리듣기" in f: os.remove(S + f)
R["m4a_result"] = None
# 같은 이름 덮어쓰기 (matchering 저장 기능 그대로)
open(OUT + "덮어쓰기.wav", "wb").write(b"x")
mg.process(target=S + "가상내노래.wav", reference=S + "가상참고곡_신나는.wav", results=[mg.pcm16(OUT + "덮어쓰기.wav")])
R["overwrite_kb"] = round(os.path.getsize(OUT + "덮어쓰기.wav") / 1024, 1)

# ⑤ 10분 노래 (시간·메모리)
code = f"import matchering as mg; mg.process(target='{S}가상10분노래.wav', reference='{S}가상참고곡_신나는.wav', results=[mg.pcm16('{OUT}10분_맞춤.wav')])"
t = time.time()
code += "; import resource; print(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss)"
p = subprocess.run([sys.executable, "-c", code], capture_output=True, text=True)
R["ten_min"] = dict(sec=round(time.time() - t, 1), mem_mb=round(int(p.stdout.split()[-1]) / 1024), result=measure(OUT + "10분_맞춤.wav")["lufs"])

# ⑥ 명령어 있는지
p = subprocess.run([sys.executable, "-m", "matchering"], capture_output=True, text=True)
R["cli"] = p.stderr.strip().splitlines()[-1]
R["env"] = dict(python=sys.version.split()[0], cpu=os.cpu_count(), soundfile=__import__("soundfile").__version__, libsndfile=__import__("soundfile").__libsndfile_version__, numpy=np.__version__)
json.dump(R, open("results.json", "w"), ensure_ascii=False, indent=1, default=float)
print(json.dumps(R, ensure_ascii=False, indent=1, default=float))

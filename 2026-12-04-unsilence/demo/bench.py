"""unsilence 1.0.9 시연 측정 → results.json (결과 파일은 work/out/, 커밋하지 않음)
사용: python3 bench.py [unsilence 실행 파일 경로]   (기본 /tmp/us/bin/unsilence)"""
import json, os, re, shutil, subprocess, sys, time
from pathlib import Path

HERE = Path(__file__).parent.resolve()
S = HERE / "sample"; O = HERE / "work" / "out"; O.mkdir(parents=True, exist_ok=True)
US = sys.argv[1] if len(sys.argv) > 1 else "/tmp/us/bin/unsilence"
PY = str(Path(US).parent / "python")
R = {}


def dur(p):
    return round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2)


def streams(p):
    return subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout.split()


def run(args, inp=None, timeout=900):
    t = time.time()
    try:
        p = subprocess.run([US, *map(str, args)], capture_output=True, text=True, input=inp, timeout=timeout, cwd=O)
    except subprocess.TimeoutExpired as e:  # 끝나지 않고 멈춤
        subprocess.run(["pkill", "-f", "bin/unsilence"]); return round(time.time() - t, 2), "timeout", ""
    out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]", "", p.stdout + p.stderr)
    out = "\n".join(l for l in out.splitlines() if l.strip() and "Warning" not in l and "kwargs" not in l and "stty" not in l)
    return round(time.time() - t, 2), p.returncode, out


def case(name, src, out, *opts, **kw):
    o = O / out
    if o.exists(): o.unlink()
    t, rc, log = run([src, o, *opts, "-y"], **kw)
    r = dict(sec=t, rc=rc, src=dur(src), out=dur(o) if o.exists() else None, streams=streams(o) if o.exists() else [], opts=" ".join(opts))
    if r["out"]: r["saved_pct"] = round((1 - r["out"] / r["src"]) * 100, 1)
    if rc and rc != "timeout": r["log"] = log[-400:]
    R[name] = r; print(name, r)


def intervals(src, **kw):
    code = ("import json,sys;from unsilence import Unsilence;u=Unsilence(sys.argv[1]);u.detect_silence(**json.loads(sys.argv[2]));"
            "iv=u.get_intervals().intervals;s=[i for i in iv if i.is_silent];a=[i for i in iv if not i.is_silent];"
            "print(json.dumps(dict(n=len(iv),silent=len(s),audible=len(a),silent_sec=round(sum(i.duration for i in s),2),audible_sec=round(sum(i.duration for i in a),2))))")
    p = subprocess.run([PY, "-W", "ignore", "-c", code, str(src), json.dumps(kw)], capture_output=True, text=True)
    return json.loads(p.stdout.strip().splitlines()[-1])


lec, fan, pod, mute = S / "분리수거강의.mp4", S / "분리수거강의_선풍기.mp4", S / "동네수다팟캐스트.mp3", S / "소리없는화면.mp4"
tl = json.load(open(HERE / "sample_timeline.json"))
R["sample"] = dict(lecture=round(tl["lecture_dur"], 2), lecture_talk=round(sum(s["b"] - s["a"] for s in tl["lecture"] if s["kind"] == "talk"), 2),
                   lecture_quiet=round(sum(s["b"] - s["a"] for s in tl["lecture"] if s["kind"] != "talk"), 2), lecture_sentences=sum(s["kind"] == "talk" for s in tl["lecture"]),
                   podcast=round(tl["podcast_dur"], 2))
R["iv_lecture"] = intervals(lec)
R["iv_fan"] = intervals(fan)
R["iv_fan_sl25"] = intervals(fan, silence_level=-25)
R["iv_fan_sl20"] = intervals(fan, silence_level=-20)
R["iv_fan_sl15"] = intervals(fan, silence_level=-15)
print({k: R[k] for k in R if k.startswith("iv_")})

case("basic", lec, "강의_기본.mp4")                                   # 기본: 조용한 곳 6배, 말 1배
case("binge", lec, "강의_몰아보기.mp4", "-as", "1.25", "-ss", "8")     # 말 1.25배, 조용한 곳 8배
case("fast_ss20", lec, "강의_ss20.mp4", "-ss", "20")
case("mute_silent", lec, "강의_조용한곳무음.mp4", "-sv", "0")
case("fan", fan, "선풍기_기본.mp4")
case("fan_sl25", fan, "선풍기_sl25.mp4", "-sl", "-25")
case("fan_sl20", fan, "선풍기_sl20.mp4", "-sl", "-20")
case("fan_sl15", fan, "선풍기_sl15.mp4", "-sl", "-15")
case("podcast_ao", pod, "팟캐스트_빠르게.mp3", "-ao")
case("podcast_mp3_noao", pod, "팟캐스트_noao.mp3", timeout=180)  # -ao 없이 소리 파일
case("no_audio", mute, "소리없음_결과.mp4", timeout=180)
# 띄어쓰기 있는 이름
sp = O / "분리수거 강의 사본.mp4"; shutil.copy(lec, sp)
case("space_name", sp, "띄어쓰기 결과.mp4")

# 같은 이름 결과가 있을 때 (-y 없이, n 입력)
(O / "있음.mp4").write_bytes(b"x")
t, rc, log = run([lec, O / "있음.mp4"], inp="n\n", timeout=60)
R["exists_no_y"] = dict(rc=rc, log=log[-300:], size_after=(O / "있음.mp4").stat().st_size)

# 10분 강의 (같은 강의를 6번 이어 붙임)
lst = O / "list.txt"; lst.write_text("".join(f"file '{lec}'\n" for _ in range(6)))
long = O / "강의10분.mp4"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", long], check=True)
case("ten_min", long, "강의10분_결과.mp4")
case("ten_min_t4", long, "강의10분_결과_t4.mp4", "-t", "4")

# 새 가상환경 설치 (setuptools 없을 때 오류 → setuptools<80)
v = Path("/tmp/us_fresh"); shutil.rmtree(v, ignore_errors=True)
subprocess.run([sys.executable, "-m", "venv", v], check=True)
t = time.time(); subprocess.run([v / "bin/pip", "install", "-q", "unsilence"], check=True, capture_output=True); t1 = round(time.time() - t, 2)
e = subprocess.run([v / "bin/unsilence", "--help"], capture_output=True, text=True)
err = (e.stderr.strip().splitlines() or [""])[-1]
t = time.time(); subprocess.run([v / "bin/pip", "install", "-q", "setuptools<80"], check=True, capture_output=True); t2 = round(time.time() - t, 2)
ok = subprocess.run([v / "bin/unsilence", "--help"], capture_output=True, text=True).returncode
pk = subprocess.run([v / "bin/pip", "list", "--format=json"], capture_output=True, text=True).stdout
site = next((v / "lib").glob("python3*/site-packages"))
size = sum(f.stat().st_size for f in site.rglob("*") if f.is_file())
R["install"] = dict(sec=t1, packages=[p["name"] + " " + p["version"] for p in json.loads(pk)], error_without_setuptools=err, setuptools_sec=t2,
                    help_rc_after=ok, site_mb=round(size / 1e6, 1), python=sys.version.split()[0])
R["ffmpeg"] = subprocess.run(["ffmpeg", "-version"], capture_output=True, text=True).stdout.split("\n")[0]
R["cpu"] = os.cpu_count()
json.dump(R, open(HERE / "results.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(R["install"], ensure_ascii=False))

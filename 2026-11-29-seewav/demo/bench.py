"""seewav 시연 측정 (2026-11-29 실행, 클라우드 리눅스 · 파이썬 3.13 · CPU 4개). 결과 → demo/results.json, 정지 화면 → demo/render/img/
소리는 모두 코드로 합성한 가상 소리(demo/mksample.py → demo/sample/). 작업 폴더 /tmp/seewav-bench
사용: python3 demo/mksample.py && python3 demo/bench.py   (PyPI 에서 seewav 0.1.1 을 새 가상환경에 설치, ffmpeg 필요)"""
import json, os, re, shutil, subprocess, time, glob, sys, threading

HERE = os.path.dirname(os.path.abspath(__file__)); SM = os.path.join(HERE, "sample"); IMG = os.path.join(HERE, "render", "img")
W = "/tmp/seewav-bench"; R = {}
if os.path.isdir(W): shutil.rmtree(W)
os.makedirs(W); os.makedirs(IMG, exist_ok=True)
TMP = W + "/tmp"; os.makedirs(TMP)
ENV = dict(os.environ, TMPDIR=TMP)


def sh(cmd, env=ENV, watch=False):
    peak = [0]; stop = [False]
    def mon():
        while not stop[0]:
            s = sum(os.path.getsize(os.path.join(a, f)) for a, _, fs in os.walk(TMP) for f in fs if os.path.exists(os.path.join(a, f)))
            peak[0] = max(peak[0], s); time.sleep(.5)
    th = threading.Thread(target=mon); th.start() if watch else None
    t = time.time(); p = subprocess.run(cmd, cwd=W, capture_output=True, text=True, env=env)
    stop[0] = True; th.join() if watch else None
    return round(time.time() - t, 2), p.returncode, p.stdout, p.stderr, round(peak[0] / 1e6, 1)


def probe(f):
    o = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate,channels:format=duration,size", "-of", "json", f],
                       capture_output=True, text=True).stdout
    d = json.loads(o); v = [s for s in d["streams"] if s["codec_type"] == "video"]; a = [s for s in d["streams"] if s["codec_type"] == "audio"]
    return {"w": v[0]["width"] if v else None, "h": v[0]["height"] if v else None, "fps": v[0]["r_frame_rate"] if v else None,
            "audio": bool(a), "len": round(float(d["format"]["duration"]), 2), "mb": round(int(d["format"]["size"]) / 1e6, 2)}


def last(e):
    L = [l.strip() for l in re.split(r"[\r\n]", e or "") if l.strip() and "frames/s" not in l]
    if not L: return ""
    i = max([j for j, l in enumerate(L) if re.match(r"[\w.]*(Error|Exception)\b", l) or "error" in l.lower()] or [len(L) - 1])
    return " / ".join(L[i:])[:300]


def grab(mp4, sec, name):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(sec), "-i", W + "/" + mp4, "-frames:v", "1", IMG + "/" + name], check=True)


def run(key, args, out, watch=False, **extra):
    t, rc, o, e, pk = sh([SW] + args, watch=watch)
    r = {"sec": t, "rc": rc, "cmd": "seewav " + " ".join(args)}
    if rc == 0 and os.path.exists(W + "/" + out): r.update(probe(W + "/" + out))
    else: r["err"] = last(e)
    if watch: r["tmp_peak_mb"] = pk
    r.update(extra); R[key] = r; print(key, r, flush=True)
    json.dump(R, open(os.path.join(HERE, "results.partial.json"), "w"), ensure_ascii=False, indent=1); return r


# ① 설치: 새 가상환경 + pip install (Windows 도 파이썬이 있으면 같은 명령)
t0 = time.time(); subprocess.run([sys.executable, "-m", "venv", W + "/venv"], check=True); vs = round(time.time() - t0, 2)
t, rc, o, e, _ = sh([W + "/venv/bin/pip", "install", "-q", "seewav==0.1.1"])
pk = json.loads(sh([W + "/venv/bin/pip", "list", "--format=json"])[2]); SP = glob.glob(W + "/venv/lib/python3*/site-packages")[0]
du = lambda p: sum(os.path.getsize(os.path.join(a, f)) for a, _, fs in os.walk(p) for f in fs)
pkgs = {x["name"]: x["version"] for x in pk}
R["install"] = {"venv_sec": vs, "pip_sec": t, "rc": rc, "packages": pkgs, "n_with": len([k for k in pkgs if k.lower() not in ("pip", "seewav")]),
                "site_mb": round(du(SP) / 1e6, 1), "self_kb": round(os.path.getsize(SP + "/seewav.py") / 1e3, 1),
                "numpy_mb": round(sum(du(p) for p in glob.glob(SP + "/numpy*")) / 1e6, 1), "python": sys.version.split()[0],
                "ffmpeg": subprocess.run(["ffmpeg", "-version"], capture_output=True, text=True).stdout.split("\n")[0][:40]}
SW = W + "/venv/bin/seewav"
for f in os.listdir(SM):
    if not f.startswith("."): shutil.copy(os.path.join(SM, f), W)
# 3분짜리: 가상노래 30초를 6번 이어 붙임
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-stream_loop", "5", "-i", W + "/가상노래.wav", "-ac", "1", W + "/가상노래3분.wav"], check=True)

# ② 기본값: 아무 옵션 없이 → out.mp4
run("default", ["가상노래.mp3"], "out.mp4")
os.rename(W + "/out.mp4", W + "/기본.mp4")
# ③ 유튜브 크기 (가로 1920×1080, 30프레임)
run("youtube", ["-W", "1920", "-H", "1080", "-r", "30", "가상노래.mp3", "유튜브.mp4"], "유튜브.mp4", watch=True)
for s, n in ((3, "yt-quiet.png"), (18, "yt-loud.png"), (25, "yt-silent.png")): grab("유튜브.mp4", s, n)
# ④ 쇼츠 크기 (세로 1080×1920, 30프레임)
run("shorts", ["-W", "1080", "-H", "1920", "-r", "30", "가상노래.mp3", "쇼츠.mp4"], "쇼츠.mp4"); grab("쇼츠.mp4", 18, "shorts-loud.png")
# ⑤ 꾸미기: 주황 막대 + 흰 바탕 / 막대 100개 / 막대 20개
run("color_white", ["-W", "1280", "-H", "720", "-r", "30", "-c", "1,0.45,0.1", "--white", "가상노래.mp3", "주황흰바탕.mp4"], "주황흰바탕.mp4"); grab("주황흰바탕.mp4", 18, "color-white.png")
run("bars100", ["-W", "1280", "-H", "720", "-r", "30", "-B", "100", "가상노래.mp3", "막대100.mp4"], "막대100.mp4"); grab("막대100.mp4", 18, "bars100.png")
run("bars20", ["-W", "1280", "-H", "720", "-r", "30", "-B", "20", "가상노래.mp3", "막대20.mp4"], "막대20.mp4"); grab("막대20.mp4", 18, "bars20.png")
# ⑥ 스테레오 두 줄 (왼쪽 = 멜로디, 오른쪽 = 베이스·박자)
run("stereo", ["-W", "1280", "-H", "720", "-r", "30", "--stereo", "가상노래.wav", "스테레오.mp4"], "스테레오.mp4"); grab("스테레오.mp4", 18, "stereo.png")
run("stereo_mono", ["--stereo", "가상말소리.wav", "x.mp4"], "x.mp4")
# ⑦ 구간만: 14초부터 10초 (후렴만)
run("seek", ["-W", "1280", "-H", "720", "-r", "30", "-s", "14", "-d", "10", "가상노래.mp3", "후렴10초.mp4"], "후렴10초.mp4")
# ⑧ 말소리 (팟캐스트 흉내)
run("talk", ["-W", "1280", "-H", "720", "-r", "30", "가상말소리.mp3", "말소리.mp4"], "말소리.mp4"); grab("말소리.mp4", 6, "talk.png")
# ⑨ 3분 노래: 기본 크기 / 유튜브 크기
run("long_default", ["가상노래3분.wav", "3분기본.mp4"], "3분기본.mp4")
run("long_youtube", ["-W", "1920", "-H", "1080", "-r", "30", "가상노래3분.wav", "3분유튜브.mp4"], "3분유튜브.mp4", watch=True)
# ⑩ 막히는 경우
run("err_video", ["화면있는영상.mp4", "y.mp4"], "y.mp4")
run("err_missing", ["없는노래.mp3", "y.mp4"], "y.mp4")
run("err_odd", ["-W", "1281", "-H", "720", "-r", "30", "-d", "3", "가상노래.mp3", "홀수.mp4"], "홀수.mp4")
shutil.copy(W + "/가상노래.mp3", W + "/내 노래.mp3")
run("space_name", ["-d", "3", "내 노래.mp3", "내 노래 영상.mp4"], "내 노래 영상.mp4")
# 같은 이름 결과가 있으면?
before = os.path.getsize(W + "/기본.mp4")
t, rc, *_ = sh([SW, "-d", "3", "가상노래.mp3", "기본.mp4"])
R["overwrite"] = {"rc": rc, "before_mb": round(before / 1e6, 2), "after_mb": round(os.path.getsize(W + "/기본.mp4") / 1e6, 2), "asked": False}
# ffmpeg 없는 PC 흉내 (PATH 에서 ffmpeg 를 뺌)
t, rc, o, e, _ = sh([SW, "가상노래.mp3", "z.mp4"], env=dict(ENV, PATH=W + "/venv/bin"))
R["no_ffmpeg"] = {"rc": rc, "err": last(e)}
json.dump(R, open(os.path.join(HERE, "results.json"), "w"), ensure_ascii=False, indent=1); os.remove(os.path.join(HERE, "results.partial.json"))
print(json.dumps(R, ensure_ascii=False, indent=1))

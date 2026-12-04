"""samila 1.6 시연 측정 → results.json, 그림은 out/ (커밋하는 것은 render/img·media로 줄여 복사한 것만)
사용: python3 bench.py [samila 실행 파일 경로]   (기본 /tmp/sv/bin/samila)"""
import hashlib, json, os, subprocess, sys, time
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent.resolve()
O = HERE / "out"; O.mkdir(exist_ok=True)
SAM = sys.argv[1] if len(sys.argv) > 1 else "/tmp/sv/bin/samila"
ENV = dict(os.environ, MPLBACKEND="Agg")
R = {}


def run(args, out):
    p = O / out
    if p.exists(): p.unlink()
    t = time.time()
    r = subprocess.run([SAM, *map(str, args), "--save-image", str(p), "--no-display"], capture_output=True, text=True, cwd=O, env=ENV)
    sec = round(time.time() - t, 2)
    warn = "undefined at some points" in r.stderr
    return sec, r.returncode, warn, p


def cover(p, bg):
    """그림에서 바탕색과 다른 점이 차지하는 비율(%) — 빈 그림인지 재는 값"""
    im = Image.open(p).convert("L"); im.thumbnail((500, 500))
    b = 255 if bg == "white" else 0
    px = list(im.get_flattened_data()) if hasattr(im, 'get_flattened_data') else list(im.getdata()); n = sum(1 for v in px if abs(v - b) > 8)
    return round(n / len(px) * 100, 2)


def md5(p): return hashlib.md5(p.read_bytes()).hexdigest()[:10]


def case(name, args, out, bg="white"):
    sec, rc, warn, p = run(args, out)
    r = dict(sec=sec, rc=rc, warn=warn, args=" ".join(map(str, args)))
    if p.exists():
        im = Image.open(p); r.update(size=im.size, kb=round(p.stat().st_size / 1024, 1), cover=cover(p, bg), md5=md5(p))
    R[name] = r; print(name, r, flush=True); return r


# ① 아무 옵션 없이 (공식·씨앗 모두 무작위)
case("plain1", [], "01_그냥1.png")
case("plain2", [], "01_그냥2.png")
# ② 씨앗 번호 고정: 같은 번호 두 번 → 같은 그림인지, 씨앗만 바꾸면
case("seed_a", ["--function-seed", 1004, "--seed", 1004], "02_씨앗1004_a.png")
case("seed_b", ["--function-seed", 1004, "--seed", 1004], "02_씨앗1004_b.png")
case("seed_c", ["--function-seed", 1004, "--seed", 1005], "02_씨앗1004_1005.png")
# ③ 무작위 공식 20개(공식 씨앗 1~20) — 바탕 대비 채운 비율
rnd = []
for i in range(1, 21):
    r = case(f"rnd{i}", ["--function-seed", i, "--seed", 7], f"03_무작위{i:02d}.png"); rnd.append(r["cover"])
R["rnd_summary"] = dict(n=20, cover=rnd, under1=sum(c < 1 for c in rnd), under5=sum(c < 5 for c in rnd),
                        over20=sum(c >= 20 for c in rnd), avg_sec=round(sum(R[f"rnd{i}"]["sec"] for i in range(1, 21)) / 20, 2))
# ④ --function1 옵션(명령 창에 공식 직접 쓰기)
F1 = "random.uniform(-1,1)*x**2-math.sin(y**2)+abs(y-x)"
F2 = "random.uniform(-1,1)*y**3-math.cos(x**2)+2*x"
case("cli_func", ["--function1", F1, "--function2", F2, "--seed", 1018], "04_공식옵션.png")
# ⑤ 같은 공식을 설정 파일(config.json)로 → --load-config
cfg = O / "공식예시.json"
cfg.write_text(json.dumps({"f1": F1, "f2": F2}, ensure_ascii=False, indent=2), encoding="utf-8")
r = subprocess.run([SAM, "--load-config", str(cfg), "--seed", "1018", "--save-image", str(O / "05_설정파일.png"), "--no-display"], capture_output=True, text=True, env=ENV)
R["cli_cfg"] = dict(rc=r.returncode, out=r.stdout.strip()[-200:], made=(O / "05_설정파일.png").exists())
# ⑥ --size 옵션 (가로세로 크기)
r = subprocess.run([SAM, "--seed", "1", "--size", "19,10", "--save-image", str(O / "06_size.png"), "--no-display"], capture_output=True, text=True, env=ENV)
R["cli_size"] = dict(rc=r.returncode, err=r.stderr.strip()[-200:], made=(O / "06_size.png").exists())
# ⑦ 색 옵션 (무작위 공식 3번)
case("cli_night", ["--function-seed", 3, "--seed", 7, "--projection", "polar", "--color", "white", "--bgcolor", "black"], "07_명령_밤하늘.png", bg="black")
# ⑧ 예제 파일 수학그림.py (파이썬 기능으로 공식 README 예시 공식)
PY = str(Path(SAM).parent / "python"); EX = HERE / "tools_win" / "수학그림.py"; E = O / "ex"; E.mkdir(exist_ok=True)
for f in E.glob("수학그림_*"): f.unlink()


def ex(name, *a):
    t = time.time(); r = subprocess.run([PY, str(EX), *map(str, a)], capture_output=True, text=True, cwd=E)
    R[name] = dict(sec=round(time.time() - t, 2), rc=r.returncode, out=r.stdout.strip()); print(name, R[name], flush=True)


ex("ex_1018", 1018); ex("ex_1018_again", 1018); ex("ex_77", 77, "--색", "금빛"); ex("ex_2026", 2026, "--색", "노을", "--크기", "휴대폰")
ex("ex_wall", 1018, "--색", "연필", "--모양", "네모", "--크기", "바탕화면"); ex("ex_cfg", "--설정", "수학그림_1018_밤하늘_원_정사각.json")
exs = {}
for f in sorted(E.glob("*.png")):
    im = Image.open(f); bg = "white" if "연필" in f.name else "black"
    exs[f.name] = dict(size=im.size, kb=round(f.stat().st_size / 1024, 1), md5=md5(f), cover=cover(f, bg) if "금빛" not in f.name and "노을" not in f.name else None)
R["ex_files"] = exs
# 예시 공식 씨앗 20개(1~20) 원 모양 밤하늘 — 채운 비율
c = []
for sd in range(1, 21):
    subprocess.run([PY, str(EX), str(sd)], capture_output=True, cwd=E); f = E / f"수학그림_{sd}_밤하늘_원_정사각.png"; c.append(cover(f, "black"))
R["ex_summary"] = dict(n=20, cover=c, under1=sum(x < 1 for x in c), under5=sum(x < 5 for x in c), min=min(c), max=max(c))
print(R["ex_summary"])
# ⑨ 같은 이름 결과가 이미 있을 때 (명령어는 묻는지)
p = O / "09_있음.png"; p.write_bytes(b"x")
subprocess.run([SAM, "--function-seed", "1", "--seed", "1", "--save-image", str(p), "--no-display"], capture_output=True, env=ENV)
R["exists"] = dict(before_bytes=1, after_bytes=p.stat().st_size, asked=False)

json.dump(R, open(HERE / "results.json", "w"), ensure_ascii=False, indent=1)
print("done")

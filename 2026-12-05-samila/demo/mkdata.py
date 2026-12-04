"""results.json + 그림 → render/data.js (RES·PTS) 와 render/img/*.jpg (영상·썸네일에 쓰는 실제 결과 그림, 줄인 것)
PTS: 예제 파일(공식 README 예시 공식)로 씨앗 1018·77 을 만들 때 samila가 계산한 점 (원 모양 그대로 각도·거리) 중 일부 — 그림이 '자라는' 장면용
사용: /tmp/sv/bin/python mkdata.py   (samila 1.6이 설치된 파이썬)"""
import json, math, random
from pathlib import Path
from PIL import Image
from samila import GenerativeImage

HERE = Path(__file__).parent.resolve(); O = HERE / "out"; IMG = HERE / "render" / "img"; IMG.mkdir(parents=True, exist_ok=True)
R = json.load(open(HERE / "results.json"))
F1 = "random.uniform(-1,1)*x**2-math.sin(y**2)+abs(y-x)"
F2 = "random.uniform(-1,1)*y**3-math.cos(x**2)+2*x"


def jpg(src, name, w=700, crop=False):
    im = Image.open(src).convert("RGB")
    if crop:   # 흰 바탕에서 그림이 있는 부분만 잘라 확대 (씨앗 시연 그림은 선이 가늘어 작게 줄이면 안 보임)
        from PIL import ImageOps
        bb = ImageOps.invert(im.convert("L")).point(lambda v: 255 if v > 8 else 0).getbbox()
        if bb:
            cx, cy, r = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2, max(bb[2] - bb[0], bb[3] - bb[1]) / 2 + 40
            im = im.crop((int(cx - r), int(cy - r), int(cx + r), int(cy + r)))
    im.thumbnail((w, w * 2)); im.save(IMG / name, quality=86); return im.size


E = O / "ex"
jpg(E / "수학그림_1018_밤하늘_원_정사각.png", "ex_1018.jpg")
jpg(E / "수학그림_77_금빛_원_정사각.png", "ex_77.jpg")
jpg(E / "수학그림_2026_노을_원_휴대폰.png", "ex_2026_phone.jpg", 420)
jpg(E / "수학그림_1018_연필_네모_바탕화면.png", "ex_wall.jpg", 800)
for i in range(1, 21):
    jpg(O / f"03_무작위{i:02d}.png", f"rnd{i:02d}.jpg", 260)
    jpg(E / f"수학그림_{i}_밤하늘_원_정사각.png", f"ex{i:02d}.jpg", 260)
for f, n in [("02_씨앗1004_a.png", "seed_a.jpg"), ("02_씨앗1004_b.png", "seed_b.jpg"), ("02_씨앗1004_1005.png", "seed_c.jpg"), ("04_공식옵션.png", "cli_func.jpg"), ("01_그냥1.png", "plain1.jpg"), ("07_명령_밤하늘.png", "cli_night.jpg")]:
    jpg(O / f, n, 420, crop=n.startswith("seed_"))

PTS = {}
for sd in (1018, 77):
    g = GenerativeImage(eval("lambda x,y:" + F1), eval("lambda x,y:" + F2)); g.generate(seed=sd)
    pts = [(a, b) for a, b in zip(g.data1, g.data2) if math.isfinite(a) and math.isfinite(b)]
    random.seed(1); s = random.sample(range(len(pts)), 16000); s.sort()   # 계산 순서대로 (그림이 자라는 순서)
    rmax = max(abs(b) for a, b in pts)
    PTS[sd] = dict(n=len(pts), rmax=round(rmax, 3), p=[round(v, 3) for i in s for v in pts[i]])
    print(sd, len(pts), rmax)
with open(HERE / "render" / "data.js", "w", encoding="utf-8") as f:
    f.write("// mkdata.py 가 만듦 — RES = demo/results.json (2026-12-05 시연 측정값), PTS = 예제 파일 공식으로 samila가 계산한 점 일부(각도, 거리)\n")
    f.write("const RES = " + json.dumps(R, ensure_ascii=False) + ";\n")
    f.write("const PTS = " + json.dumps(PTS, separators=(",", ":")) + ";\n")
print((HERE / "render" / "data.js").stat().st_size)

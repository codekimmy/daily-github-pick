"""results.json + out/*.png → render/data.js (RES, STEPS) + render/img/*.jpg (영상·썸네일용 그림)
솔기가 빠지는 과정: seam-carving 1.1.0 안의 함수(_get_energy · _get_backward_seam · _remove_seam_mask)로
resize()와 같은 순서(backward)로 솔기를 하나씩 빼면서, 원본의 어느 점이 몇 번째 솔기로 빠졌는지 기록 → 단계별 그림
사용: python3 mkdata.py (bench.py 다음)"""
import json, os
import numpy as np
from PIL import Image, ImageDraw
import seam_carving as sc
from seam_carving import carve as cv

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, "render", "img"); os.makedirs(IMG, exist_ok=True)
RES = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8"))

def jpg(a, name, q=88):
    im = a if isinstance(a, Image.Image) else Image.fromarray(a)
    im.convert("RGB").save(os.path.join(IMG, name), quality=q)

def load(p): return np.array(Image.open(os.path.join(HERE, p)).convert("RGB"))

rocket = load("sample/rocket.png"); H, W = rocket.shape[:2]
N = W - H                                    # 213 솔기 (정사각형)

# --- 솔기 순서 지도: order[y, x] = 몇 번째 솔기로 빠졌는지 (-1 = 남음)
gray = cv._rgb2gray(rocket).astype(np.float32)
order = np.full((H, W), -1, np.int32)
idx = np.broadcast_to(np.arange(W, dtype=np.int32), (H, W)).copy()
rows = np.arange(H)
for k in range(N):
    e = cv._get_energy(gray)                 # 매번 다시 계산 (resize 는 바뀐 부분만 다시 계산하지만 값은 같음)
    seam = cv._get_backward_seam(e)
    order[rows, idx[rows, seam]] = k
    m = cv._get_seam_mask(gray, seam)
    gray = cv._remove_seam_mask(gray, m); idx = cv._remove_seam_mask(idx, m)
final = rocket[order < 0].reshape(H, H, 3)
same = bool((final == load("out/rocket_square_seam.png")).all())
print("resize() 결과와 같은지:", same)

STEPS = [0, 1, 3, 10, 30, 60, 100, 150, 213]
for k in STEPS:
    ov = rocket.copy(); sel = (order >= 0) & (order < k)
    ov[sel] = [229, 72, 45]                  # 빠질 솔기 = 빨강
    jpg(ov, f"seam_{k:03d}.jpg")
    jpg(rocket[~((order >= 0) & (order < k))].reshape(H, W - k, 3), f"carve_{k:03d}.jpg")

# 에너지(사진 속 '중요도' 지도): 밝을수록 무늬·경계가 많은 곳
en = cv._get_energy(cv._rgb2gray(rocket).astype(np.float32))
en = np.clip(en / np.percentile(en, 99) * 255, 0, 255).astype(np.uint8)
jpg(np.stack([en] * 3, -1), "energy.jpg")

# 결과 그림 복사 (jpg)
for n in ["rocket_square_seam", "rocket_square_crop", "rocket_square_squash", "rocket_wide_seam", "rocket_wide_stretch",
          "rocket_removed", "rocket_removed_samesize", "coffee_square_seam", "coffee_square_keep", "coffee_square_crop",
          "rocket_916_seam", "rocket_916_crop"]:
    jpg(load(f"out/{n}.png"), n + ".jpg")
jpg(rocket, "rocket.jpg")
coffee = load("sample/coffee.png"); jpg(coffee, "coffee.jpg")
# 지울 곳(빨간 네모) · 지킬 곳(초록 타원) 표시 그림
im = Image.fromarray(rocket.copy()); d = ImageDraw.Draw(im, "RGBA")
d.rectangle([160, 115, 215, 426], fill=(229, 72, 45, 90), outline=(229, 72, 45, 255), width=4); jpg(im, "rocket_drop_box.jpg")
im = Image.fromarray(coffee.copy()); d = ImageDraw.Draw(im, "RGBA")
d.ellipse([278 - 205, 225 - 165, 278 + 205, 225 + 165], fill=(24, 160, 88, 70), outline=(24, 160, 88, 255), width=5); jpg(im, "coffee_keep_box.jpg")

open(os.path.join(HERE, "render", "data.js"), "w", encoding="utf-8").write(
    "// mkdata.py 가 만듦 — RES = demo/results.json (2026-12-02 시연 측정값), STEPS = 솔기 단계 그림 번호(img/seam_NNN.jpg · carve_NNN.jpg)\n"
    f"const RES = {json.dumps(RES, ensure_ascii=False)};\nconst STEPS = {json.dumps(STEPS)};\nconst SAME = {json.dumps(same)};\n")
print("ok", len(os.listdir(IMG)), "그림")

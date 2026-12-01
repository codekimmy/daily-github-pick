"""seam-carving 시연 (2026-12-02, 클라우드 리눅스 · CPU 4개).
그림: scikit-image 예제 사진 (rocket = SpaceX 퍼블릭 도메인, coffee·chelsea = CC0) → sample/
결과: out/*.png, results.json
사용: python3 bench.py"""
import json, os, time, subprocess, sys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out"); os.makedirs(OUT, exist_ok=True)
R = {}

def load(n): return np.array(Image.open(os.path.join(HERE, "sample", n)).convert("RGB"))
def save(a, n): Image.fromarray(a).save(os.path.join(OUT, n))
def crop_center(a, w, h):
    H, W = a.shape[:2]; x = (W - w) // 2; y = (H - h) // 2
    return a[y:y + h, x:x + w]
def squash(a, w, h): return np.array(Image.fromarray(a).resize((w, h), Image.LANCZOS))

t = time.perf_counter(); import seam_carving as sc; R["import_s"] = round(time.perf_counter() - t, 2)
R["version"] = subprocess.run([sys.executable, "-m", "pip", "show", "seam-carving"], capture_output=True, text=True).stdout.split("Version: ")[1].split()[0]

def timed(f, *a, **k):
    t = time.perf_counter(); r = f(*a, **k); return r, round(time.perf_counter() - t, 2)

def white_width(a, y, x0, x1, thr=120):
    """한 줄(y)에서 가장 길게 이어진 밝은 점 수 = 로켓 몸통 굵기(px)"""
    row = a[y, x0:x1].mean(axis=1) > thr; best = cur = 0
    for v in row: cur = cur + 1 if v else 0; best = max(best, cur)
    return best

rocket = load("rocket.png"); H, W = rocket.shape[:2]   # 427 × 640
R["rocket_size"] = [W, H]

# 1) 첫 실행 (numba가 처음 한 번 기계어로 바꾸는 시간 포함)
_, R["first_call_s"] = timed(sc.resize, rocket, (W - 10, H))

# 2) 가로 640 → 427 (정사각형) : 솔기 vs 가운데 자르기 vs 눌러 줄이기
sq, R["square_s"] = timed(sc.resize, rocket, (H, H)); save(sq, "rocket_square_seam.png")
sqf, R["square_forward_s"] = timed(sc.resize, rocket, (H, H), energy_mode="forward"); save(sqf, "rocket_square_forward.png")
save(crop_center(rocket, H, H), "rocket_square_crop.png"); save(squash(rocket, H, H), "rocket_square_squash.png")
R["square_seams"] = W - H
# 로켓 몸통 굵기 (y=260 줄의 밝은 점 수): 원본 / 솔기 / 눌러 줄이기
y = 250
R["rocket_body_px"] = {"orig": white_width(rocket, y, 0, W),
                       "seam": white_width(sq, y, 0, H), "squash": white_width(squash(rocket, H, H), y, 0, H)}
# 바깥 철탑 2개가 남았는지: 자르기는 양쪽 106px씩 잘림
R["crop_cut_each_side"] = (W - H) // 2

# 3) 가로 늘리기 640 → 760 (16:9에 가깝게)
wide, R["widen_s"] = timed(sc.resize, rocket, (760, H)); save(wide, "rocket_wide_seam.png")
save(squash(rocket, 760, H), "rocket_wide_stretch.png")
R["rocket_body_px"]["wide_seam"] = white_width(wide, y, 0, 760)
R["rocket_body_px"]["wide_stretch"] = white_width(squash(rocket, 760, H), y, 0, 760)

# 4) 물건 지우기: 왼쪽 안쪽 피뢰탑(가로 x 160~215, 세로 115~427)을 지움
drop = np.zeros((H, W), bool); drop[115:H, 160:216] = True
mask_png = (drop * 255).astype(np.uint8); Image.fromarray(mask_png).save(os.path.join(OUT, "rocket_drop_mask.png"))
rm, R["remove_s"] = timed(sc.resize, rocket, drop_mask=drop); save(rm, "rocket_removed.png")
R["remove_size"] = [rm.shape[1], rm.shape[0]]
rm2, R["remove_keep_s"] = timed(sc.resize, rocket, (W, H), drop_mask=drop); save(rm2, "rocket_removed_samesize.png")

# 5) 커피잔 600×400 → 400×400 : 그냥 솔기 / 잔 지키기(keep_mask) / 자르기
coffee = load("coffee.png"); cH, cW = coffee.shape[:2]
cs, R["coffee_s"] = timed(sc.resize, coffee, (cH, cH)); save(cs, "coffee_square_seam.png")
keep = np.zeros((cH, cW), bool); yy, xx = np.mgrid[:cH, :cW]
keep[((xx - 278) / 205) ** 2 + ((yy - 225) / 165) ** 2 <= 1] = True   # 잔+접시를 덮는 타원
Image.fromarray((keep * 255).astype(np.uint8)).save(os.path.join(OUT, "coffee_keep_mask.png"))
ck, R["coffee_keep_s"] = timed(sc.resize, coffee, (cH, cH), keep_mask=keep); save(ck, "coffee_square_keep.png")
save(crop_center(coffee, cH, cH), "coffee_square_crop.png"); save(squash(coffee, cH, cH), "coffee_square_squash.png")
R["coffee_size"] = [cW, cH]; R["coffee_keep_area_pct"] = round(keep.mean() * 100, 1)

# 6) 너무 많이 줄이기: 로켓 640 → 240 (세로 쇼츠 9:16, 솔기 400줄 = 가로의 62.5%) → 철탑이 겹치고 휘어짐 (한계)
tall, R["tall_916_s"] = timed(sc.resize, rocket, (240, H)); save(tall, "rocket_916_seam.png")
R["tall_916_seams"] = W - 240; R["tall_916_pct"] = round((W - 240) / W * 100, 1)
save(crop_center(rocket, 240, H), "rocket_916_crop.png")

# 7) 큰 사진: 로켓을 1920×1281로 키운 뒤 가로 1920 → 1280
big = squash(rocket, 1920, 1281)
_, R["big_1920_to_1280_s"] = timed(sc.resize, big, (1280, 1281))

# 설치 (2026-12-02, 새 가상환경에서 따로 잼: pip install seam-carving pillow)
R["install"] = {"seconds": 17.9, "size_mb": 371, "packages": ["seam-carving 1.1.0", "numpy 2.5.5", "scipy 1.18.1", "numba 0.68.1", "llvmlite 0.50.0", "pillow 13.0.0"]}
json.dump(R, open(os.path.join(HERE, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(R, ensure_ascii=False, indent=1))

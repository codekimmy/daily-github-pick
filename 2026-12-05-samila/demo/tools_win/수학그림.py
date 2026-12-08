# -*- coding: utf-8 -*-
"""수학그림.py — samila(사밀라)로 시드 번호마다 하나뿐인 수학 그림(PNG)을 만드는 예제 파일

samila 1.6의 명령어(samila)는 공식을 직접 넣는 --function1 옵션과 --load-config 옵션이
그림을 만들지 못해(시연 결과: 빈 그림 / 오류), 이 예제 파일은 samila 파이썬 기능을 직접 부릅니다.

사용법 (명령 프롬프트, 이 파일이 있는 폴더에서):
  py 수학그림.py 1004                      시드 1004번, 밤하늘 색, 원 모양, 2000×2000 정사각
  py 수학그림.py 1004 7 2026               시드 여러 개를 한 번에
  py 수학그림.py 1004 --색 노을           색: 밤하늘(기본) · 금빛 · 노을 · 연필
  py 수학그림.py 1004 --모양 네모           모양: 원(기본) · 네모
  py 수학그림.py 1004 --크기 휴대폰         크기: 정사각(2000×2000, 기본) · 바탕화면(1920×1080) · 휴대폰(1080×1920)
  py 수학그림.py 1004 --공식 무작위         공식: 예시(공식 README 예시 공식, 기본) · 무작위(samila가 공식을 새로 지음, 빈 그림이 자주 나옴)
  py 수학그림.py --설정 수학그림_1004.json  저장해 둔 설정 파일로 같은 그림을 다시 만듦
결과: 지금 폴더에 수학그림_시드_색_모양_크기.png + 같은 이름의 .json(설정 파일). 같은 이름이 있으면 (2)를 붙임(덮어쓰지 않음)
"""
import argparse, io, math, random, sys, time
from pathlib import Path

try:
    import matplotlib
    matplotlib.use("Agg")
    from samila import GenerativeImage, Projection
except ImportError:
    print("samila가 설치되어 있지 않습니다. 명령 프롬프트에서  py -m pip install samila  를 먼저 실행하시기 바랍니다.")
    sys.exit(1)

# 공식 README의 예시 공식 (x, y는 -π~π 사이 점, random.uniform은 시드 번호에 따라 정해지는 무작위 수)
F1 = "random.uniform(-1,1)*x**2-math.sin(y**2)+abs(y-x)"
F2 = "random.uniform(-1,1)*y**3-math.cos(x**2)+2*x"
COLOR = {  # 점 색, 바탕색, 진하기
    "밤하늘": dict(color="white", bgcolor="black", alpha=0.3),
    "금빛": dict(color="gold", bgcolor="midnightblue", alpha=0.3),
    "노을": dict(color="coral", bgcolor="indigo", alpha=0.3),
    "연필": dict(color="black", bgcolor="white", alpha=0.1),
}
SIZE = {"정사각": ((10, 10), 1.0), "바탕화면": ((19.2, 10.8), 0.5), "휴대폰": ((10.8, 19.2), 0.5)}  # 인치 × 200 × 배율 = 화소
SHAPE = {"원": Projection.POLAR, "네모": Projection.RECTILINEAR}


def free_name(p: Path) -> Path:
    if not p.exists(): return p
    i = 2
    while (q := p.with_name(f"{p.stem}({i}){p.suffix}")).exists(): i += 1
    return q


def make(seed, a):
    t = time.time()
    if a.공식 == "예시":
        g = GenerativeImage(eval("lambda x,y:" + F1), eval("lambda x,y:" + F2))
        g.function1_str, g.function2_str = F1, F2  # 설정 파일에 공식이 남도록
    else:
        g = GenerativeImage(func_seed=seed)  # samila가 시드 번호로 공식을 새로 지음
    g.generate(seed=seed)
    size, depth = SIZE[a.크기]
    g.plot(projection=SHAPE[a.모양], size=size, **COLOR[a.색])
    out = free_name(Path.cwd() / f"수학그림_{seed}_{a.색}_{a.모양}_{a.크기}.png")
    g.save_image(str(out), depth=depth)
    g.save_config(str(out.with_suffix(".json")))
    miss = g.missed_points_number
    print(f"  시드 {seed} → {out.name}  ({time.time() - t:.1f}초" + (f", 계산 못 한 점 {miss:,}개" if miss else "") + ")")


def from_config(path, a):
    t = time.time()
    g = GenerativeImage(config=open(path, "r", encoding="utf-8"))
    g.generate(); g.plot()
    out = free_name(Path(path).with_name(Path(path).stem + "_다시.png"))
    g.save_image(str(out)); print(f"  설정 파일 {Path(path).name} → {out.name}  ({time.time() - t:.1f}초)")


def main():
    ap = argparse.ArgumentParser(description="시드 번호마다 하나뿐인 수학 그림 만들기 (samila)")
    ap.add_argument("시드", nargs="*", type=int, help="시드 번호(정수), 여러 개 가능")
    ap.add_argument("--색", default="밤하늘", choices=list(COLOR))
    ap.add_argument("--모양", default="원", choices=list(SHAPE))
    ap.add_argument("--크기", default="정사각", choices=list(SIZE))
    ap.add_argument("--공식", default="예시", choices=["예시", "무작위"])
    ap.add_argument("--설정", help="저장해 둔 설정 파일(.json)로 다시 그리기")
    a = ap.parse_args()
    if a.설정:
        from_config(a.설정, a); return
    if not a.시드:
        a.시드 = [random.randint(1, 99999)]; print(f"시드 번호를 넣지 않아 {a.시드[0]}번으로 만듭니다.")
    for s in a.시드: make(s, a)
    print(f"결과 폴더: {Path.cwd()}")


if __name__ == "__main__":
    main()

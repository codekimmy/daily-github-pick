# -*- coding: utf-8 -*-
"""사진·캡처 속 글자를 글(.txt)로 꺼내는 예제 파일 (EasyOCR 1.7.2 사용, 2026-12-10 daily-github-pick)
사용:  py 글자꺼내기.py 사진1.png [사진2.jpg 폴더 …] [--영어만] [--문단] [--모아보기]
- 결과: 사진과 같은 폴더에 '사진이름.txt' (UTF-8). 같은 이름이 있으면 '(2)'를 붙이고 덮어쓰지 않음
- 폴더를 넣으면 그 폴더의 그림 파일(png·jpg·jpeg·bmp·webp·tif)을 모두 읽음
- --모아보기: 읽은 글을 '글자모음_날짜시각.txt' 한 파일에도 모아 저장 (첫 파일이 있는 폴더)
- 사진 파일은 바이트로 읽어 넘기므로 한글 폴더·파일 이름도 그대로 씀 (OpenCV는 Windows 한글 경로를 못 여는 경우가 있음)
- 글자 읽기 모델(약 95MB)은 처음 한 번만 인터넷에서 받음 (C:\\Users\\사용자이름\\.EasyOCR\\model)"""
import os, sys, time, datetime, warnings
warnings.filterwarnings("ignore")
EXT = (".png", ".jpg", ".jpeg", ".bmp", ".webp", ".tif", ".tiff")
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = {a for a in sys.argv[1:] if a.startswith("--")}
if not args or "--도움말" in opt:
    print(__doc__); sys.exit(0)
try:
    import easyocr
except ImportError:
    print("EasyOCR이 설치되어 있지 않습니다. 명령 창에  py -m pip install easyocr  를 넣고 끝난 뒤 다시 실행하시기 바랍니다.")
    sys.exit(2)
files = []
for a in args:
    a = a.strip('"')
    if os.path.isdir(a):
        files += sorted(os.path.join(a, f) for f in os.listdir(a) if f.lower().endswith(EXT))
    elif os.path.isfile(a):
        if a.lower().endswith(EXT): files.append(a)
        else: print(f"건너뜀(그림 파일이 아님): {os.path.basename(a)}")
    else:
        print(f"건너뜀(파일을 찾지 못함): {a}")
if not files:
    print("읽을 그림 파일이 없습니다 (png·jpg·jpeg·bmp·webp·tif)."); sys.exit(1)
langs = ["en"] if "--영어만" in opt else ["ko", "en"]
print(f"글자 읽기 모델을 불러옵니다 ({'·'.join(langs)}) — 처음 한 번은 모델 약 99MB를 받느라 시간이 더 걸립니다")
t0 = time.time()
reader = easyocr.Reader(langs, gpu=False, verbose=False)
print(f"준비 {time.time() - t0:.1f}초 · 그림 {len(files)}개")
def newname(p):
    base, n = os.path.splitext(p)[0], 2
    out = base + ".txt"
    while os.path.exists(out): out = f"{base}({n}).txt"; n += 1
    return out
outs, allt = [], []
for i, f in enumerate(files, 1):
    t = time.time()
    try:
        data = open(f, "rb").read()
        lines = reader.readtext(data, detail=0, paragraph="--문단" in opt)
    except Exception as e:
        print(f"[{i}/{len(files)}] 실패: {os.path.basename(f)} — 그림을 읽지 못했습니다 ({type(e).__name__})"); continue
    out = newname(f)
    with open(out, "w", encoding="utf-8") as w: w.write("\n".join(lines) + "\n")
    outs.append(out); allt.append(f"===== {os.path.basename(f)} =====\n" + "\n".join(lines) + "\n")
    print(f"[{i}/{len(files)}] {os.path.basename(f)} → {os.path.basename(out)} · {len(lines)}줄 · {time.time() - t:.1f}초")
if "--모아보기" in opt and allt:
    mo = os.path.join(os.path.dirname(os.path.abspath(files[0])), "글자모음_" + datetime.datetime.now().strftime("%Y%m%d_%H%M%S") + ".txt")
    with open(mo, "w", encoding="utf-8") as w: w.write("\n".join(allt))
    outs.append(mo); print(f"모아보기 → {os.path.basename(mo)}")
print(f"끝 · 전체 {time.time() - t0:.1f}초 · 글 파일 {len(outs)}개 (사진과 같은 폴더)")
with open(os.path.join(os.environ.get("TEMP", "/tmp"), "글자꺼내기_마지막.txt"), "w", encoding="utf-8") as w:
    w.write(outs[-1] if outs else "")
sys.exit(0 if outs else 1)

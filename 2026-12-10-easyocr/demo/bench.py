# easyocr 시연: 명령어(easyocr -l ko en -f 파일 --detail 0)로 가상 자료를 읽고 정답과 비교 → results.json, 결과 글은 work/out/
import json, os, subprocess, time, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HERE, "sample")
OUT = os.path.join(HERE, "work", "out"); os.makedirs(OUT, exist_ok=True)
EXE = os.environ.get("EASYOCR", "/tmp/eo/bin/easyocr"); MD = os.environ.get("EOMODELS", "/tmp/eomodels")
truth = json.load(open(os.path.join(S, "truth.json"), encoding="utf-8"))
env = dict(os.environ, PYTHONUTF8="1")
def lev(a, b):
    p = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        c = [i]
        for j, y in enumerate(b, 1): c.append(min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (x != y)))
        p = c
    return p[-1]
def norm(s): return "".join(s.split())
from collections import Counter
def miss(tr, lines):  # 순서와 상관없이 정답 글자 중 결과에 없거나 다르게 나온 글자 수
    a, b = Counter(norm("".join(tr))), Counter(norm("".join(lines)))
    return sum((a - b).values())
if "--tool" in sys.argv:
    import shutil, re
    d = os.path.join(HERE, "work", "tool_slides"); shutil.rmtree(d, ignore_errors=True); shutil.copytree(os.path.join(S, "강의캡처"), d)
    PY = os.path.join(os.path.dirname(EXE), "python")
    t = time.time(); r = subprocess.run([PY, os.path.join(HERE, "tools_win", "글자꺼내기.py"), d, "--모아보기"], capture_output=True, text=True, env=dict(env, EASYOCR_MODULE_PATH=os.path.dirname(MD.rstrip("/")) + "/eomod2"))
    sec = time.time() - t; log = [l for l in r.stdout.splitlines() if l.strip()]
    res = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8"))
    txts = sorted(f for f in os.listdir(d) if f.endswith(".txt"))
    res["tool_slides"] = dict(total_sec=round(sec, 1), log=log, txt_files=len(txts), rc=r.returncode)
    json.dump(res, open(os.path.join(HERE, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("\n".join(log)); print(sec, len(txts)); sys.exit()
if "--score" in sys.argv:  # 이미 받은 결과를 다시 채점
    r = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8"))
    items = [v for k, v in r.items() if k != "slides"] + r["slides"]["each"]
    for v in items:
        tr = truth.get(v["file"], []); v["missing"] = miss(tr, v["lines"])
        v["acc_any_order"] = round(100 * (1 - v["missing"] / max(1, v["truth_chars"])), 1)
    r["slides"]["missing"] = sum(v["missing"] for v in r["slides"]["each"])
    json.dump(r, open(os.path.join(HERE, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for v in items: print(v["file"], v["sec"], v["truth_chars"], v["wrong"], v["missing"], v["acc_any_order"])
    print("slides", r["slides"]["chars"], r["slides"]["missing"], r["slides"]["total_sec"]); sys.exit()
def run(rel, extra=()):
    t = time.time()
    r = subprocess.run([EXE, "-l", "ko", "en", "-f", os.path.join(S, rel), "--gpu", "False", "--detail", "0",
                        "--model_storage_directory", MD, *extra], capture_output=True, text=True, env=env)
    sec = time.time() - t
    lines = [l for l in r.stdout.splitlines() if l.strip()]
    tr = truth.get(rel, []); a, b = norm("".join(tr)), norm("".join(lines))
    wrong = lev(a, b)
    m = miss(tr, lines)
    return dict(file=rel, missing=m, acc_any_order=round(100 * (1 - m / max(1, len(a))), 1), sec=round(sec, 2), lines=lines, truth_chars=len(a), wrong=wrong,
                acc=round(100 * (1 - wrong / max(1, len(a))), 1), rc=r.returncode)
res = {}
for rel in ["가상_단톡방공지.png", "가상_관리비안내문.jpg", "가상_택배문자.png", "가상_작은글씨.png", "가상_누운사진.png"]:
    res[rel] = run(rel); print(rel, res[rel]["sec"], res[rel]["acc"], flush=True)
res["누운사진_rotation"] = run("가상_누운사진.png", ["--rotation_info", "90", "270"]); print("rot", res["누운사진_rotation"]["acc"])
# 강의 캡처 10장: 명령어를 10번 (.bat 방식과 같음)
t = time.time(); slides = []
for f in sorted(glob.glob(os.path.join(S, "강의캡처", "*.png"))):
    rel = "강의캡처/" + os.path.basename(f); slides.append(run(rel))
    open(os.path.join(OUT, os.path.basename(f)[:-4] + ".txt"), "w", encoding="utf-8").write("\n".join(slides[-1]["lines"]) + "\n")
res["slides"] = dict(n=len(slides), total_sec=round(time.time() - t, 1), wrong=sum(s["wrong"] for s in slides),
                     chars=sum(s["truth_chars"] for s in slides), each=slides)
print("slides", res["slides"]["total_sec"], res["slides"]["wrong"], res["slides"]["chars"])
for rel in ["가상_단톡방공지.png", "가상_관리비안내문.jpg"]:
    open(os.path.join(OUT, rel.rsplit(".", 1)[0] + ".txt"), "w", encoding="utf-8").write("\n".join(res[rel]["lines"]) + "\n")
json.dump(res, open(os.path.join(HERE, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
# (덧붙임) 예제 파일 글자꺼내기.py로 강의 캡처 10장 폴더를 한 번에 → 모델을 한 번만 불러옴
# 사용: python3 bench.py --tool

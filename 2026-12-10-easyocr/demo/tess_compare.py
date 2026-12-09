# 비교용: tesseract 5.3.4 (kor+eng, 기본 설정)으로 같은 가상 자료를 읽어 같은 방식으로 채점 → results.json의 "tesseract"
import json, os, subprocess, time, glob, sys
sys.argv.append("--noscore")
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HERE, "sample")
truth = json.load(open(os.path.join(S, "truth.json"), encoding="utf-8"))
from collections import Counter
def norm(s): return "".join(s.split())
def miss(tr, lines): return sum((Counter(norm("".join(tr))) - Counter(norm("".join(lines)))).values())
out = {}
files = ["가상_단톡방공지.png", "가상_관리비안내문.jpg", "가상_택배문자.png"] + ["강의캡처/" + os.path.basename(f) for f in sorted(glob.glob(os.path.join(S, "강의캡처", "*.png")))]
for rel in files:
    t = time.time(); r = subprocess.run(["tesseract", os.path.join(S, rel), "-", "-l", "kor+eng"], capture_output=True, text=True)
    lines = [l for l in r.stdout.splitlines() if l.strip()]; n = len(norm("".join(truth[rel])))
    out[rel] = dict(sec=round(time.time() - t, 2), chars=n, missing=miss(truth[rel], lines), lines=lines)
sl = [v for k, v in out.items() if k.startswith("강의")]
summary = dict(slides_chars=sum(v["chars"] for v in sl), slides_missing=sum(v["missing"] for v in sl))
res = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8")); res["tesseract"] = dict(version="5.3.4 kor+eng 기본", files=out, **summary)
json.dump(res, open(os.path.join(HERE, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for k, v in out.items(): print(k, v["chars"], v["missing"], v["sec"])
print(summary)

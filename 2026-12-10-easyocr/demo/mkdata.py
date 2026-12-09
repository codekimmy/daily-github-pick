# results.json + sample/truth.json → render/data.js (RES·TRUTH·OUT), 영상에 쓸 가상 자료 그림을 render/img/ 로 복사
# OUT[파일] = [[글자조각, 틀림(1)/맞음(0)], …] 줄 배열 — 정답 줄과 difflib로 맞춰 다른 글자만 1
import json, os, shutil, difflib
HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HERE, "sample"); IMG = os.path.join(HERE, "render", "img")
os.makedirs(IMG, exist_ok=True)
res = json.load(open(os.path.join(HERE, "results.json"), encoding="utf-8"))
truth = json.load(open(os.path.join(S, "truth.json"), encoding="utf-8"))
def marks(lines, tr):
    out = []
    for ln in lines:
        best = max(tr, key=lambda t: difflib.SequenceMatcher(None, t, ln).ratio()) if tr else ""
        sm = difflib.SequenceMatcher(None, best, ln); segs = []
        for op, a1, a2, b1, b2 in sm.get_opcodes():
            if b2 > b1: segs.append([ln[b1:b2], 0 if op == "equal" else 1])
        out.append(segs)
    return out
OUT = {}
for k in ["가상_단톡방공지.png", "가상_관리비안내문.jpg", "가상_작은글씨.png", "가상_누운사진.png", "가상_택배문자.png"]:
    OUT[k] = marks(res[k]["lines"], truth[k])
for s in res["slides"]["each"]: OUT[s["file"]] = marks(s["lines"], truth[s["file"]])
TS = {k: dict(missing=v["missing"], chars=v["chars"], lines=v["lines"]) for k, v in res["tesseract"]["files"].items()}
R = {k: {kk: vv for kk, vv in v.items() if kk != "lines"} for k, v in res.items() if k not in ("slides", "tesseract", "tool_slides", "install")}
R["slides"] = {k: v for k, v in res["slides"].items() if k != "each"}
R["slides_each"] = [dict(file=s["file"], sec=s["sec"], missing=s["missing"], chars=s["truth_chars"]) for s in res["slides"]["each"]]
R["tool_slides"] = res["tool_slides"]; R["install"] = res["install"]; R["tess"] = dict(slides_chars=res["tesseract"]["slides_chars"], slides_missing=res["tesseract"]["slides_missing"])
for f in ["가상_단톡방공지.png", "가상_관리비안내문.jpg", "가상_작은글씨.png", "가상_누운사진.png", "가상_택배문자.png"]: shutil.copy(os.path.join(S, f), os.path.join(IMG, f))
for f in sorted(os.listdir(os.path.join(S, "강의캡처"))): shutil.copy(os.path.join(S, "강의캡처", f), os.path.join(IMG, f))
with open(os.path.join(HERE, "render", "data.js"), "w", encoding="utf-8") as w:
    w.write("// mkdata.py 가 만듦 — demo/results.json(2026-12-10 시연 측정값)·sample/truth.json(가상 자료 정답)\n")
    for n, v in (("RES", R), ("TRUTH", truth), ("OUT", OUT), ("TESS", TS)): w.write(f"const {n} = {json.dumps(v, ensure_ascii=False)};\n")
print("ok", os.path.getsize(os.path.join(HERE, "render", "data.js")))

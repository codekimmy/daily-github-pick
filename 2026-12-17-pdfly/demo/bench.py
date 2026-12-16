"""pdfly 0.7.1 시연 측정 → demo/results.json, 결과 파일은 demo/work/ (커밋하지 않음)
① 새 가상 환경에 설치(시간·크기·함께 설치되는 프로그램 수) ② 연말정산 증빙 PDF 4개 합치기 ③ 관리비 안내문 8쪽에서 광고·빈 쪽 3쪽 빼기
④ 영수증 사진 3장 → PDF ⑤ 비밀번호 걸린 명세서(실패 → decrypt → 합치기) ⑥ 쪽 번호 0부터(실수 재현) ⑦ 같은 이름 덮어쓰기
⑧ 큰 묶음(10쪽짜리 PDF 30개 → 300쪽) ⑨ HWP 파일 넣기
사용: python3 demo/bench.py   (demo/mksample.py 먼저)"""
import json, os, shutil, subprocess, sys, time, glob
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.join(HERE, "work"); SMP = os.path.join(HERE, "sample")
VENV = "/tmp/pdfly-bench-venv"; PY = os.path.join(VENV, "bin", "python")
R = {"date": "2026-12-17", "env": "리눅스 클라우드 작업 공간 · CPU 2개 · 그래픽카드 없음 · Python " + sys.version.split()[0]}

def run(args, cwd=W):
    t = time.perf_counter(); p = subprocess.run(args, cwd=cwd, capture_output=True, text=True); d = time.perf_counter() - t
    return round(d, 2), p.returncode, (p.stdout + p.stderr)

def pages(f):
    import pypdf
    r = pypdf.PdfReader(os.path.join(W, f)); return r

def info(f):
    r = pages(f); return {"pages": len(r.pages), "bytes": os.path.getsize(os.path.join(W, f)),
                          "first": [((p.extract_text() or "").split("\n")[0])[:20] for p in r.pages],
                          "size_cm": [round(float(r.pages[0].mediabox.width) / 72 * 2.54, 1), round(float(r.pages[0].mediabox.height) / 72 * 2.54, 1)]}

# ① 설치
shutil.rmtree(VENV, ignore_errors=True); subprocess.run([sys.executable, "-m", "venv", VENV], check=True)
t = time.perf_counter(); p = subprocess.run([PY, "-m", "pip", "install", "-q", "--no-cache-dir", "pdfly==0.7.1"], capture_output=True, text=True); inst = round(time.perf_counter() - t, 1)
sp = glob.glob(os.path.join(VENV, "lib", "python3*", "site-packages"))[0]
size = sum(os.path.getsize(os.path.join(a, f)) for a, _, fs in os.walk(sp) for f in fs)
lst = subprocess.run([PY, "-m", "pip", "list", "--format=json"], capture_output=True, text=True).stdout
pk = [x["name"] for x in json.loads(lst) if x["name"].lower() not in ("pip", "setuptools", "pdfly")]
ver = subprocess.run([PY, "-m", "pdfly", "--version"], capture_output=True, text=True).stdout.strip()
R["install"] = {"sec": inst, "mb": round(size / 1e6, 1), "deps": len(pk), "dep_names": pk, "version": ver.replace("\n", " · "), "rc": p.returncode}
print("install", R["install"]["sec"], R["install"]["mb"], len(pk), ver)
PDFLY = [PY, "-m", "pdfly"]

shutil.rmtree(W, ignore_errors=True); os.makedirs(W); [shutil.copy(f, W) for f in glob.glob(os.path.join(SMP, "*"))]
# ② 합치기
ins = ["01_의료비_영수증.pdf", "02_교육비_납입증명서.pdf", "03_기부금_영수증.pdf", "04_안경구입_영수증.pdf"]
d, rc, out = run(PDFLY + ["cat"] + ins + ["-o", "연말정산_제출서류.pdf"])
R["merge"] = {"sec": d, "rc": rc, "inputs": [{"name": f, **{k: v for k, v in info(f).items() if k in ("pages", "bytes")}} for f in ins], "out": info("연말정산_제출서류.pdf"), "out_name": "연말정산_제출서류.pdf"}
# ③ 쪽 빼기 (사람 쪽 번호 2, 7, 8 → pdfly 번호 1, 6:8)
src = "아파트 관리비 안내문 12월.pdf"
d, rc, out = run(PDFLY + ["rm", "-o", "관리비 안내문_광고뺌.pdf", src, "1", "6:8"])
R["remove"] = {"sec": d, "rc": rc, "cmd_ranges": "1 6:8", "human": "2, 7, 8쪽", "in": info(src), "out": info("관리비 안내문_광고뺌.pdf")}
# ④ 사진 → PDF
ph = ["영수증 사진 1.jpg", "영수증 사진 2.jpg", "영수증 사진 3.jpg"]
d, rc, out = run(PDFLY + ["x2pdf"] + ph + ["-o", "영수증_사진모음.pdf"])
from PIL import Image
R["photos"] = {"sec": d, "rc": rc, "in": [{"name": f, "bytes": os.path.getsize(os.path.join(W, f)), "px": list(Image.open(os.path.join(W, f)).size)} for f in ph], "out": info("영수증_사진모음.pdf")}
# ⑤ 비밀번호
enc = "카드명세서_12월(비밀번호).pdf"
d1, rc1, o1 = run(PDFLY + ["cat", enc, ins[0], "-o", "실패.pdf"])
d2, rc2, o2 = run(PDFLY + ["decrypt", "-p", "960101", enc, "카드명세서_12월_풀림.pdf"])
d3, rc3, o3 = run(PDFLY + ["decrypt", "-p", "1234", enc, "틀림.pdf"])
d4, rc4, o4 = run(PDFLY + ["cat", "연말정산_제출서류.pdf", "카드명세서_12월_풀림.pdf", "-o", "제출서류_명세서포함.pdf"])
R["password"] = {"cat_rc": rc1, "cat_err": [l for l in o1.splitlines() if "Error" in l][-2:], "decrypt_sec": d2, "decrypt_rc": rc2, "wrong_rc": rc3, "wrong_msg": o3.strip().splitlines()[-1],
                 "merge_after_rc": rc4, "merge_after_pages": info("제출서류_명세서포함.pdf")["pages"] if rc4 == 0 else None}
# ⑥ 쪽 번호 0부터: 사람이 '2쪽 빼기'로 2를 넣으면 3쪽이 빠짐
d, rc, out = run(PDFLY + ["rm", "-o", "실수_2를넣음.pdf", src, "2"])
R["zero"] = {"rc": rc, "left_first": info("실수_2를넣음.pdf")["first"]}
d, rc, out = run(PDFLY + ["rm", "-o", "x.pdf", src, "9"]); R["out_of_range"] = {"rc": rc, "msg": out.strip().splitlines()[0], "pages": info("x.pdf")["pages"]}
# ⑦ 덮어쓰기: 결과 이름이 이미 있으면?
open(os.path.join(W, "있던파일.pdf"), "w").write("이미 있던 파일")
d, rc, out = run(PDFLY + ["cat", ins[0], "-o", "있던파일.pdf"]); R["overwrite"] = {"rc": rc, "asked": bool(out.strip()), "now_pages": info("있던파일.pdf")["pages"]}
# ⑧ 큰 묶음: 관리비 안내문(8쪽)을 이름만 바꿔 30개 → 240쪽
big = []
for i in range(1, 31):
    f = f"묶음_{i:02d}.pdf"; shutil.copy(os.path.join(W, src), os.path.join(W, f)); big.append(f)
d, rc, out = run(PDFLY + ["cat"] + big + ["-o", "묶음_합침.pdf"]); R["big"] = {"files": len(big), "sec": d, "rc": rc, "pages": info("묶음_합침.pdf")["pages"], "mb": round(os.path.getsize(os.path.join(W, "묶음_합침.pdf")) / 1e6, 2), "in_mb": round(30 * os.path.getsize(os.path.join(W, src)) / 1e6, 2)}
# ⑨ HWP 넣기 (PDF가 아님)
shutil.copy(os.path.join(HERE, "..", "..", "2026-12-07-kordoc", "demo", "sample", "결재표.hwp"), W)
d, rc, out = run(PDFLY + ["cat", "결재표.hwp", "-o", "hwp.pdf"]); R["hwp"] = {"rc": rc, "err": [l for l in out.splitlines() if "Error" in l][-1:]}
# 원본은 그대로인가 (명령 앞뒤 크기)
R["original_kept"] = all(os.path.getsize(os.path.join(W, f)) == os.path.getsize(os.path.join(SMP, f)) for f in ins + [src] + ph)
json.dump(R, open(os.path.join(HERE, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in R.items() if k != "install"}, ensure_ascii=False, indent=1)[:4000])

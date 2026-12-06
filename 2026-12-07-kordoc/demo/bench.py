"""kordoc 시연 측정 (2026-12-07). 결과 → demo/results.json, 결과 파일 → demo/work/ (커밋하지 않음)
사용: python3 demo/bench.py [kordoc 실행 파일 경로]
  - 새 폴더에 npm install kordoc@4.25.51 (설치 시간·크기 측정)
  - sample/결재표.hwp: kordoc GitHub 저장소 tests/fixtures/textbox-nested 의 합성 문서(MIT, 한/글이 HWP로 저장한 것)
  - sample/안내문.md: 시연용 가상 가정통신문 (이름·전화·이메일 모두 가상)"""
import json, os, re, shutil, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(HERE, "work"); SAMPLE = os.path.join(HERE, "sample")
VER = "4.25.51"
R = {"version": VER, "date": "2026-12-07"}


def run(cmd, cwd=WORK, env=None):
    t = time.perf_counter()
    p = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, env=env)
    return round(time.perf_counter() - t, 2), p.returncode, (p.stdout + p.stderr).strip()


def du(path):
    return int(subprocess.run(["du", "-sb", path], capture_output=True, text=True).stdout.split()[0])


shutil.rmtree(WORK, ignore_errors=True); os.makedirs(WORK)
# ---------- 설치 ----------
INST = "/tmp/kordoc-install"; shutil.rmtree(INST, ignore_errors=True); os.makedirs(INST)
run(["npm", "init", "-y"], INST)
sec, rc, out = run(["npm", "install", f"kordoc@{VER}", "--no-audit", "--no-fund"], INST)
nm = os.path.join(INST, "node_modules")
R["install"] = {"sec": sec, "line": out.splitlines()[-1], "packages": len(re.findall(r"added (\d+)", out)) and int(re.findall(r"added (\d+)", out)[0]),
                "mb": round(du(nm) / 1e6, 1), "onnx_mb": round(du(os.path.join(nm, "onnxruntime-node")) / 1e6, 1)}
INST2 = "/tmp/kordoc-install-lite"; shutil.rmtree(INST2, ignore_errors=True); os.makedirs(INST2)
run(["npm", "init", "-y"], INST2)
sec2, rc2, out2 = run(["npm", "install", f"kordoc@{VER}", "--omit=optional", "--no-audit", "--no-fund"], INST2)
R["install_lite"] = {"sec": sec2, "mb": round(du(os.path.join(INST2, "node_modules")) / 1e6, 1), "packages": int(re.findall(r"added (\d+)", out2)[0])}
K = sys.argv[1] if len(sys.argv) > 1 else os.path.join(nm, ".bin", "kordoc")
R["node"] = subprocess.run(["node", "--version"], capture_output=True, text=True).stdout.strip()
R["cli_version"] = run([K, "--version"])[2]

for f in os.listdir(SAMPLE): shutil.copy(os.path.join(SAMPLE, f), WORK)

# ---------- ① HWP(한/글 저장본) → Markdown ----------
sec, rc, out = run([K, "결재표.hwp", "-o", "결재표.md"])
md = open(os.path.join(WORK, "결재표.md"), encoding="utf-8").read()
R["hwp_md"] = {"sec": sec, "rc": rc, "hwp_bytes": os.path.getsize(os.path.join(WORK, "결재표.hwp")), "md_chars": len(md),
               "tables": md.count("<table>"), "rowspan": md.count("rowspan"), "colspan": md.count("colspan"),
               "texts": [s for s in ["글상자 앞 본문", "글상자 첫 문단 안내", "결재 구분", "검토자 서명", "가람", "나래", "협조 의견란", "결재 비고 사항", "글상자 끝 문단 안내", "글상자 뒤 본문"] if s in md]}
# ② HWP → HWPX (서식 그대로)
sec, rc, out = run([K, "to-hwpx", "결재표.hwp"])
R["to_hwpx"] = {"sec": sec, "rc": rc, "bytes": os.path.getsize(os.path.join(WORK, "결재표.hwpx")), "line": out.splitlines()[-1]}
sec, rc, out = run([K, "render", "결재표.hwp", "--format", "png", "-d", "page_hwp"])
R["render_hwp"] = {"sec": sec, "line": out.splitlines()[-1]}

# ---------- ③ Markdown → 공문서 HWPX ----------
src = open(os.path.join(WORK, "안내문.md"), encoding="utf-8").read()
sec, rc, out = run([K, "generate", "안내문.md", "-o", "안내문.hwpx"])
R["generate"] = {"sec": sec, "rc": rc, "md_lines": len(src.strip().splitlines()), "bytes": os.path.getsize(os.path.join(WORK, "안내문.hwpx")),
                 "warn": [l for l in out.splitlines() if "⚠" in l]}
sec, rc, out = run([K, "render", "안내문.hwpx", "--format", "png", "-d", "page_md"])
R["render_md"] = {"sec": sec, "line": out.splitlines()[-1]}
sec, rc, out = run([K, "안내문.hwpx", "-o", "되읽기.md"])
back = open(os.path.join(WORK, "되읽기.md"), encoding="utf-8").read()
R["roundtrip"] = {"sec": sec, "auto_marks": [m for m in ["가.", "나.", "다.", "끝."] if m in back], "table_rows": back.count("| 0") + back.count("| 1"), "text": back}
sec, rc, out = run([K, "lint", "안내문.md"])
R["lint"] = {"sec": sec, "rc": rc, "out": out}

# ---------- ④ 개인정보 가리기 ----------
sec, rc, out = run([K, "redact", "안내문.hwpx", "-o", "안내문_가림.hwpx"])
R["redact"] = {"sec": sec, "rc": rc, "head": out.splitlines()[0], "items": [l.strip() for l in out.splitlines()[1:] if l.strip().startswith("- [")]}
sec2, rc2, out2 = run([K, "안내문_가림.hwpx", "-o", "가림.md"])
R["redact"]["after"] = [l for l in open(os.path.join(WORK, "가림.md"), encoding="utf-8").read().splitlines() if "문의" in l or "연락처" in l]
run([K, "render", "안내문_가림.hwpx", "--format", "png", "-d", "page_redact"])
sec, rc, out = run([K, "redact", "안내문.hwpx", "--rules", "phone,email,name", "--dry-run"])
R["redact_name"] = {"sec": sec, "head": out.splitlines()[0]}

# ---------- ⑤ 두 문서 비교 ----------
run([K, "generate", "안내문_수정.md", "-o", "안내문_수정.hwpx", "--silent"])
sec, rc, out = run([K, "compare", "안내문.hwpx", "안내문_수정.hwpx"])
R["compare"] = {"sec": sec, "rc": rc, "out": out}

# ---------- ⑥ PDF → Markdown ----------
run([K, "render", "안내문.hwpx", "--format", "html", "-o", "안내문.html"])
subprocess.run(["node", "-e", "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();"
                f"await p.goto('file://{WORK}/안내문.html');await p.pdf({{path:'{WORK}/안내문.pdf',format:'A4',printBackground:true}});await b.close()}})()"], cwd="/tmp", check=True)
sec, rc, out = run([K, "안내문.pdf", "-o", "pdf되읽기.md"])
pm = open(os.path.join(WORK, "pdf되읽기.md"), encoding="utf-8").read()
R["pdf_md"] = {"sec": sec, "rc": rc, "table_kept": "| 09:00\\~10:00 | 독서 활동 | 돌봄전담사 |" in pm,
               "merged_lines": [l for l in pm.splitlines() if l.count(" . ") >= 2 or ("기간" in l and "장소" in l)], "text": pm}
sec, rc, out = run([K, "render", "안내문.hwpx", "--format", "pdf", "-o", "x.pdf"])
R["render_pdf"] = {"rc": rc, "out": out.splitlines()[-1]}

# ---------- ⑦ 긴 문서 (가상 100개 절, 표 100개) ----------
big = ["# 가상 연간 운영 보고서", ""]
for i in range(1, 101):
    big += [f"## {i}. 사업 {i}", "", f"- 목적: 가상 사업 {i}의 운영 결과 정리", f"- 기간: 2026. 3. 2.∼2026. 12. 31.", "",
            "| 항목 | 계획 | 실적 |", "|---|---|---|", f"| 참여 인원 | {i * 10}명 | {i * 9}명 |", f"| 예산 | {i * 100}만 원 | {i * 95}만 원 |", ""]
open(os.path.join(WORK, "보고서.md"), "w", encoding="utf-8").write("\n".join(big))
sec, rc, out = run([K, "generate", "보고서.md", "-o", "보고서.hwpx", "--silent"])
R["big"] = {"sections": 100, "tables": 100, "gen_sec": sec, "bytes": os.path.getsize(os.path.join(WORK, "보고서.hwpx"))}
sec, rc, out = run([K, "보고서.hwpx", "-o", "보고서_되읽기.md"])
bm = open(os.path.join(WORK, "보고서_되읽기.md"), encoding="utf-8").read()
R["big"].update({"parse_sec": sec, "tables_back": bm.count("| 참여 인원 |")})
sec, rc, out = run([K, "render", "보고서.hwpx", "--format", "png", "-d", "page_big"])
R["big"].update({"render_sec": sec, "render_line": out.splitlines()[-1]})

# ---------- ⑧ 막힌 점 ----------
sec, rc, out = run([K, "check-ocr-models"], env=dict(os.environ))
R["ocr"] = {"rc": rc, "out": out.splitlines()[-1]}
sec, rc, out = run([K, "없는파일.hwp", "-o", "x.md"]); R["err_missing"] = {"rc": rc, "line": [l for l in out.splitlines() if "ERROR" in l][0]}
open(os.path.join(WORK, "가짜.hwp"), "w").write("hello")
sec, rc, out = run([K, "가짜.hwp", "-o", "y.md"]); R["err_fake"] = {"rc": rc, "line": [l for l in out.splitlines() if "→" in l][0]}
open(os.path.join(WORK, "덮어쓰기.md"), "w").write("x")
sz0 = os.path.getsize(os.path.join(WORK, "덮어쓰기.md"))
run([K, "안내문.hwpx", "-o", "덮어쓰기.md"]); R["overwrite"] = {"before": sz0, "after": os.path.getsize(os.path.join(WORK, "덮어쓰기.md"))}

L = os.path.join(INST2, "node_modules", ".bin", "kordoc")
sec, rc, out = run([L, "결재표.hwp", "-o", "lite.md"]); R["install_lite"]["hwp_md_same"] = open(os.path.join(WORK, "lite.md")).read() == open(os.path.join(WORK, "결재표.md")).read()
sec, rc, out = run([L, "render", "안내문.hwpx", "--format", "png", "-d", "lite_png"]); R["install_lite"]["png"] = {"rc": rc, "line": out.splitlines()[0][:80]}

json.dump(R, open(os.path.join(HERE, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in R.items() if k not in ("roundtrip", "pdf_md")}, ensure_ascii=False, indent=1))

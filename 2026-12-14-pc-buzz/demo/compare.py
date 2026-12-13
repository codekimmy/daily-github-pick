# -*- coding: utf-8 -*-
"""Buzz가 받아쓴 글(.txt 또는 .srt)을 원래 대본과 비교해 숫자 표를 만든다.

편집 단계에서 운영자가 보낸 Buzz 결과 파일로 실행한다 (파이썬 기본 기능만 씀).
    python3 compare.py 대본/1_가상회의.txt 받은글/1_가상회의.txt
    python3 compare.py 대본/2_가상강의.txt 받은글/2_가상강의.srt --json 결과.json

세는 법
- 띄어쓰기·문장부호·줄바꿈은 빼고 글자만 비교한다
- '그대로' = 대본 글자 가운데 받아쓴 글에도 같은 순서로 나온 글자 수 (difflib 기준)
- 핵심 정보(대본/핵심숫자.txt)는 띄어쓰기를 빼고 그대로 들어 있는지 하나씩 찾는다
"""
import difflib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
KEEP = re.compile(r"[0-9A-Za-z가-힣]")


def read_text(path):
    raw = open(path, encoding="utf-8-sig").read()
    if path.lower().endswith((".srt", ".vtt")):
        lines = []
        for line in raw.splitlines():
            s = line.strip()
            if not s or s.isdigit() or "-->" in s or s.upper() == "WEBVTT":
                continue
            lines.append(s)
        raw = "\n".join(lines)
    return raw


def chars(text):
    return "".join(KEEP.findall(text))


def key_facts(script_name):
    path = os.path.join(HERE, "대본", "핵심숫자.txt")
    facts = []
    for line in open(path, encoding="utf-8"):
        if line.startswith("#") or "|" not in line:
            continue
        name, fact = [x.strip() for x in line.split("|", 1)]
        if name == script_name:
            facts.append(fact)
    return facts


def compare(script_path, result_path):
    ref = chars(read_text(script_path))
    hyp_text = read_text(result_path)
    hyp = chars(hyp_text)
    sm = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
    same = sum(b.size for b in sm.get_matching_blocks())
    diffs = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op != "equal":
            diffs.append({"대본": ref[i1:i2], "받아쓴 글": hyp[j1:j2]})
    squeezed = re.sub(r"\s+", "", hyp_text)
    facts = []
    for fact in key_facts(os.path.basename(script_path)):
        facts.append({"핵심 정보": fact, "그대로": re.sub(r"\s+", "", fact) in squeezed})
    return {
        "대본": os.path.basename(script_path),
        "받아쓴 글": os.path.basename(result_path),
        "대본 글자 수": len(ref),
        "받아쓴 글자 수": len(hyp),
        "그대로 나온 글자 수": same,
        "다른 곳": diffs,
        "핵심 정보": facts,
    }


def main():
    argv = sys.argv[1:]
    json_path = None
    if "--json" in argv:
        k = argv.index("--json")
        json_path = argv[k + 1]
        del argv[k:k + 2]
    args = argv
    if len(args) != 2:
        print(__doc__)
        sys.exit(1)
    out = compare(args[0], args[1])
    print(f"대본 {out['대본']} · 받아쓴 글 {out['받아쓴 글']}")
    print(f"대본 {out['대본 글자 수']}자 중 {out['그대로 나온 글자 수']}자 그대로 (받아쓴 글 {out['받아쓴 글자 수']}자)")
    ok = sum(f["그대로"] for f in out["핵심 정보"])
    print(f"핵심 정보 {len(out['핵심 정보'])}개 중 {ok}개 그대로")
    for f in out["핵심 정보"]:
        print(("  ✓ " if f["그대로"] else "  ✗ ") + f["핵심 정보"])
    print("다른 곳 (대본 → 받아쓴 글):")
    for d in out["다른 곳"]:
        print(f"  {d['대본'] or '(없음)'} → {d['받아쓴 글'] or '(빠짐)'}")
    if json_path:
        json.dump(out, open(json_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()

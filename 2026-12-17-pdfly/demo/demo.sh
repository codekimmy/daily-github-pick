# 터미널 시연 (tools/record_terminal.sh 로 녹화). PDF·사진은 모두 시연용 가상 자료 (demo/sample/, demo/mksample.py)
# 날짜 폴더에서 실행: bash demo/demo.sh — pdfly 0.7.1 이 설치돼 있어야 함 (PATH 또는 /tmp/pdfly-bench-venv)
export PATH="/tmp/pdfly-bench-venv/bin:$PATH" COLUMNS=96
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | grep -v -E "^\s*$"; sleep 1.8; }
pg(){ for f in "$@"; do echo "  → $f : $(python -c 'import sys,pypdf;print(len(pypdf.PdfReader(sys.argv[1]).pages))' "$f")쪽"; done; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/pfdemo; mkdir -p /tmp/pfdemo && cp "$H"/sample/* /tmp/pfdemo/ && cd /tmp/pfdemo
echo "# 0) 설치 (Windows: py -m pip install pdfly)"; p 'pdfly --version | head -1'
echo; echo "# 1) 연말정산 증빙 PDF 4개 → 하나로"; p 'pdfly cat 01_의료비_영수증.pdf 02_교육비_납입증명서.pdf 03_기부금_영수증.pdf 04_안경구입_영수증.pdf -o 연말정산_제출서류.pdf'
p 'pg 연말정산_제출서류.pdf'
echo; echo "# 2) 관리비 안내문 8쪽에서 광고·빈 쪽(2·7·8쪽) 빼기 — pdfly는 0부터 셈: 2쪽=1, 7~8쪽=6:8"; p 'pdfly rm -o 관리비_광고뺌.pdf "아파트 관리비 안내문 12월.pdf" 1 6:8'
p 'pg "아파트 관리비 안내문 12월.pdf" 관리비_광고뺌.pdf'
echo; echo "# 3) 영수증 사진 3장 → PDF 하나"; p 'pdfly x2pdf "영수증 사진 1.jpg" "영수증 사진 2.jpg" "영수증 사진 3.jpg" -o 영수증_사진모음.pdf && pg 영수증_사진모음.pdf'
echo; echo "# 4) 비밀번호 걸린 명세서는 먼저 잠금 풀기 (비밀번호를 아는 경우만)"; p 'pdfly decrypt -p 960101 "카드명세서_12월(비밀번호).pdf" 명세서_풀림.pdf && pg 명세서_풀림.pdf'
cd / && rm -rf /tmp/pfdemo
echo; echo "※ 정보 제공용 · 2026-12-17 클라우드 시연 결과(운영자 직접 검증 아님) · 원본은 보관하고 결과 쪽을 직접 확인"; sleep 3

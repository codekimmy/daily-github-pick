# 터미널 시연 (tools/record_terminal.sh 로 녹화). PDF는 모두 시연용 가상 자료 (demo/mksample.py)
# 날짜 폴더에서 실행: bash demo/demo.sh — pdf2docx 0.5.13 이 설치된 파이썬이 PATH 맨 앞에 있어야 함
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | grep -v -i "warn"; sleep 1.8; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/p2ddemo; mkdir -p /tmp/p2ddemo && cp "$H"/sample/관리비안내문.pdf "$H"/sample/독서모임회의록.pdf "$H"/sample/스캔본.pdf "$H"/tools_win/PDF워드로.py /tmp/p2ddemo/ && cd /tmp/p2ddemo
echo "# 0) 설치 (Windows: 파이썬 설치 뒤 py -m pip install pdf2docx)"; p 'pip show pdf2docx 2>/dev/null | head -2'
echo; echo "# 1) 가상 관리비 안내문 PDF(1쪽, 표 10줄) → 워드 문서"; p 'pdf2docx convert 관리비안내문.pdf 관리비안내문.docx'
echo; echo "# 2) 회의록 2쪽 가운데 2쪽만 (사람이 세는 대로 1부터)"; p 'pdf2docx convert 독서모임회의록.pdf 2쪽만.docx --pages=2 --zero_based_index=False'
echo; echo "# 3) 예제 파일: 여러 개 한꺼번에 + 스캔본 미리 알림"; p 'python3 PDF워드로.py 관리비안내문.pdf 스캔본.pdf'
p 'ls *.docx'
cd / && rm -rf /tmp/p2ddemo
echo; echo "※ 정보 제공용 · 2026-12-03 클라우드 시연 결과(운영자 직접 검증 아님) · 원본 PDF는 보관하고 결과 문서를 꼭 확인"; sleep 3

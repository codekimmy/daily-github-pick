# 터미널 시연 (tools/record_terminal.sh 로 녹화). 사진은 scikit-image 예제 사진(로켓 = SpaceX 퍼블릭 도메인, 커피 = CC0)
# 날짜 폴더에서 실행: bash demo/demo.sh — seam-carving 1.1.0·pillow 가 설치된 파이썬이 PATH 맨 앞에 있어야 함
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1"; sleep 1.8; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/scdemo; mkdir -p /tmp/scdemo && cp "$H"/sample/rocket.png "$H"/sample/coffee.png "$H"/tools_win/사진비율바꾸기.py /tmp/scdemo/ && cd /tmp/scdemo
echo "# 0) 설치 (Windows: 파이썬 설치 뒤 py -m pip install seam-carving pillow)"; p 'pip show seam-carving 2>/dev/null | head -2'
echo; echo "# 1) 로켓 발사대 사진 640x427 → 정사각형 (가운데 로켓·철탑은 그대로, 하늘 줄만 뺌)"; p 'python3 사진비율바꾸기.py rocket.png --비율 1:1'
echo; echo "# 2) 가로로 늘리기 640 → 760"; p 'python3 사진비율바꾸기.py rocket.png 760 427'
echo; echo "# 3) 왼쪽 피뢰탑 지우기 (네모: 왼쪽,위,오른쪽,아래)"; p 'python3 사진비율바꾸기.py rocket.png --지울곳 160,115,216,427'
echo; echo "# 4) 커피잔은 '지킬 곳'을 정해야 잔이 찌그러지지 않음"; p 'python3 사진비율바꾸기.py coffee.png --비율 1:1 --지킬곳 75,15,485,390'
p 'ls *_솔기_*'
cd / && rm -rf /tmp/scdemo
echo; echo "※ 정보 제공용 · 2026-12-02 클라우드 시연 결과(운영자 직접 검증 아님) · 원본은 보관하고 결과 사진을 꼭 확인"; sleep 3

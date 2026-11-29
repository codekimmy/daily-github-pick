# 터미널 시연 (tools/record_terminal.sh 로 녹화). 사진은 scikit-image 에 들어 있는 저작권 없는 공개 사진으로 만든 가상 단체 사진 (demo/sample/)
# 날짜 폴더에서 실행: bash demo/demo.sh  — deface 1.5.0 이 PATH 에 있어야 함 (예: /tmp/claude-0/w/venv/bin 을 PATH 뒤쪽에)
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1"; sleep 1.8; }
# GPS확인: 사진마다 위치 정보(GPS) 칸이 있는지 표시 (Pillow 사용)
GPS확인(){ for f in "$@"; do printf "%-16s GPS: " "$f"; python3 -c "import sys;from PIL import Image;print('있음' if Image.open(sys.argv[1]).getexif().get_ifd(0x8825) else '없음')" "$f"; done; }
S=$(cd "$(dirname "$0")" && pwd)/sample; rm -rf /tmp/dfdemo; mkdir -p /tmp/dfdemo && cp "$S"/가상단체사진.jpg "$S"/위치정보사진.jpg /tmp/dfdemo/ && cd /tmp/dfdemo
echo "# 0) 설치 (Windows: 파이썬 설치 뒤 py -m pip install deface)"; p 'deface --version'
echo; echo "# 1) 사진 한 장 → 얼굴만 흐리게 (결과: 원래이름_anonymized.jpg)"; p 'deface 가상단체사진.jpg'
p 'ls'
echo; echo "# 2) 흐림 대신 모자이크로"; p 'deface 가상단체사진.jpg --replacewith mosaic -o 모자이크.jpg'
echo; echo "# 3) 사진 속 위치 정보(GPS)는? 기본은 지워짐, -m 이면 남음"; p 'deface 위치정보사진.jpg -o 기본.jpg >/dev/null; deface 위치정보사진.jpg -m -o 남김.jpg >/dev/null'
p 'GPS확인 위치정보사진.jpg 기본.jpg 남김.jpg'
cd / && rm -rf /tmp/dfdemo
echo; echo "※ 정보 제공용 · 2026-11-30 클라우드 시연 결과(운영자 직접 검증 아님) · 올리기 전 결과를 눈으로 꼭 확인"; sleep 3

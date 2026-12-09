# 터미널 시연 (tools/record_terminal.sh 로 녹화). 그림은 모두 시연용 가상 자료 (demo/mksample.py)
# 날짜 폴더에서 실행: bash demo/demo.sh — easyocr 1.7.2가 설치된 파이썬 필요 (PATH의 python)

p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | grep -v -iE "warn|^\s*$|quantize|super\(\)|w_ih"; sleep 1.8; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/eodemo; mkdir -p /tmp/eodemo/강의캡처 && cp "$H"/sample/가상_단톡방공지.png "$H"/sample/가상_누운사진.png /tmp/eodemo/ && cp "$H"/sample/강의캡처/*.png /tmp/eodemo/강의캡처/ && cp "$H"/tools_win/글자꺼내기.py /tmp/eodemo/ && cd /tmp/eodemo && mv 가상_단톡방공지.png 단톡방공지.png && mv 가상_누운사진.png 누운사진.png
echo "# 0) 설치 (Windows: py -m pip install easyocr) — 확인"; p "python -m pip show easyocr 2>/dev/null | head -2"
echo; echo "# 1) 단톡방 공지 캡처 한 장 → 글 (예제 파일 글자꺼내기.py)"; p "python 글자꺼내기.py 단톡방공지.png"
p 'cat 단톡방공지.txt'
echo; echo "# 2) 강의 캡처 10장이 든 폴더를 한 번에"; p "python 글자꺼내기.py 강의캡처 --모아보기"
echo; echo "# 3) 옆으로 누운 사진은?"; p "python 글자꺼내기.py 누운사진.png" ; p 'cat 누운사진.txt'
cd / && rm -rf /tmp/eodemo
echo; echo "※ 정보 제공용 · 2026-12-10 클라우드 시연 결과(운영자 직접 검증 아님) · 꺼낸 글은 원본과 대조해 확인"; sleep 3

# 터미널 시연 (tools/record_terminal.sh 로 녹화). 영상·소리는 모두 시연용 가상 자료 (demo/mksample.py)
# 날짜 폴더에서 실행: PATH=/tmp/us/bin:$PATH bash demo/demo.sh — unsilence 1.0.9 + setuptools<80 이 설치된 파이썬이 PATH 맨 앞에 있어야 함
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | grep -v -iE "warn|kwargs|stty|^\s*$"; sleep 1.8; }
len(){ printf '%s  %.1f초\n' "$1" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")"; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/usdemo; mkdir -p /tmp/usdemo && cp "$H"/sample/분리수거강의.mp4 "$H"/sample/동네수다팟캐스트.mp3 "$H"/sample/소리없는화면.mp4 "$H"/tools_win/조용한곳빨리감기.py /tmp/usdemo/ && cd /tmp/usdemo
echo "# 0) 설치 (Windows: py -m pip install unsilence \"setuptools<80\")"; p 'pip show unsilence 2>/dev/null | head -2'
echo; echo "# 1) 가상 강의 영상: 말은 그대로, 조용한 곳(칠판에 쓰는 시간)은 6배 빨리"; p 'unsilence 분리수거강의.mp4 강의_빨리감기.mp4 -y'
p 'len 분리수거강의.mp4; len 강의_빨리감기.mp4'
echo; echo "# 2) 가상 팟캐스트(소리 파일)는 -ao 를 꼭 붙임"; p 'unsilence 동네수다팟캐스트.mp3 팟캐스트_빨리감기.mp3 -ao -y'
p 'len 동네수다팟캐스트.mp3; len 팟캐스트_빨리감기.mp3'
echo; echo "# 3) 예제 파일: 소리 없는 영상은 미리 건너뜀 (unsilence에 그대로 넣으면 멈춤)"; p 'python3 조용한곳빨리감기.py 소리없는화면.mp4'
cd / && rm -rf /tmp/usdemo
echo; echo "※ 정보 제공용 · 2026-12-04 클라우드 시연 결과(운영자 직접 검증 아님) · 원본 영상은 보관하고 결과를 꼭 확인"; sleep 3

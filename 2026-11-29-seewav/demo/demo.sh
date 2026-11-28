# 터미널 시연 (tools/record_terminal.sh 로 녹화). 소리는 코드로 합성한 가상 노래 (demo/sample/가상노래.mp3)
# 날짜 폴더에서 실행: bash demo/demo.sh  — seewav 0.1.1 과 ffmpeg 가 PATH 에 있어야 함 (예: /tmp/seewav-bench/venv/bin)
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1"; sleep 1.8; }
S=$(cd "$(dirname "$0")" && pwd)/sample; rm -rf /tmp/swdemo; mkdir -p /tmp/swdemo && cp "$S"/가상노래.mp3 "$S"/화면있는영상.mp4 /tmp/swdemo/ && cd /tmp/swdemo
echo "# 0) 설치 (Windows: 파이썬 + ffmpeg 설치 뒤 py -m pip install seewav)"; p 'pip show seewav 2>/dev/null | sed -n 1,2p'
echo; echo "# 1) 노래 파일 하나 → 막대가 춤추는 영상 (가로 1280×720, 초당 30장, 앞 10초만)"; p 'seewav -W 1280 -H 720 -r 30 -d 10 가상노래.mp3 내노래.mp4 2>&1 | tr "\r" "\n" | grep -E "Generating|Encoding|100%"'
echo; echo "# 2) 결과 확인: 영상 + 원래 소리가 함께 들어감"; p 'ffprobe -v error -show_entries stream=codec_type,width,height -of csv=p=0 내노래.mp4; du -h 내노래.mp4'
echo; echo "# 3) 화면이 있는 영상 파일을 넣으면"; p 'seewav 화면있는영상.mp4 x.mp4 2>&1 | tail -1'
cd / && rm -rf /tmp/swdemo
echo; echo "※ 정보 제공용 · 2026-11-29 클라우드 시연 결과(운영자 직접 검증 아님) · 내 노래·허락받은 소리만 쓰기"; sleep 3

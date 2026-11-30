# 터미널 시연 (tools/record_terminal.sh 로 녹화). 단어장은 시연용으로 만든 가상 자료 (demo/sample/)
# 날짜 폴더에서 실행: bash demo/demo.sh — genanki 0.13.1·anki 26.09.4 가 설치된 파이썬이 PATH 맨 앞에 있어야 함
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1"; sleep 1.8; }
# 카드세기: Anki 공식 파이썬 라이브러리(anki)로 새 모음집에 .apkg 를 불러와 단어 수·카드 수를 셈 (Anki 화면 프로그램 대신 확인용)
카드세기(){ python3 -c "
import sys,tempfile,os
from anki.collection import Collection,ImportAnkiPackageRequest as R,ImportAnkiPackageOptions as O
c=Collection(os.path.join(tempfile.mkdtemp(),'c.anki2'))
for f in sys.argv[1:]:
  c.import_anki_package(R(package_path=os.path.abspath(f),options=O(with_scheduling=False)))
print('Anki로 불러온 결과: 단어(노트)',c.note_count(),'개 · 카드',c.card_count(),'장')" "$@"; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/gademo; mkdir -p /tmp/gademo && cp "$H"/sample/영어단어장*.csv /tmp/gademo/ && cp "$H"/tools_win/단어장만들기.py /tmp/gademo/ && cd /tmp/gademo
echo "# 0) 설치 (Windows: 파이썬 설치 뒤 py -m pip install genanki)"; p 'pip show genanki 2>/dev/null | head -2'
echo; echo "# 1) 단어장 CSV (앞면,뒷면,예문) — 가상 단어 40개"; p "sed '1s/^\xEF\xBB\xBF//;4q' 영어단어장.csv"
echo; echo "# 2) 예제 파일로 Anki 카드 파일(.apkg) 만들기"; p 'python3 단어장만들기.py 영어단어장.csv'
p 'du -h 영어단어장.apkg'
echo; echo "# 3) 진짜 Anki 형식인지 확인 (Anki 공식 파이썬 라이브러리로 불러오기)"; p '카드세기 영어단어장.apkg'
echo; echo "# 4) 엑셀에서 저장한 CSV(CP949)도 읽힘"; p 'python3 단어장만들기.py 영어단어장_엑셀저장.csv | head -1'
cd / && rm -rf /tmp/gademo
echo; echo "※ 정보 제공용 · 2026-12-01 클라우드 시연 결과(운영자 직접 검증 아님) · 만든 카드는 Anki에서 내용을 꼭 확인"; sleep 3

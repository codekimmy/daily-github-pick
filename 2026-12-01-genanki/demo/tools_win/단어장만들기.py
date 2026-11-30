# -*- coding: utf-8 -*-
"""CSV(앞면,뒷면[,예문]) 단어장을 Anki 카드 파일(.apkg)로 바꾸는 예제 (genanki 0.13.1 사용, 2026-12-01 시연용으로 만든 파일)
사용: py 단어장만들기.py 단어장.csv            → 같은 폴더에 단어장.apkg (카드: 앞→뒤, 뒤→앞 두 장씩)
      py 단어장만들기.py 단어장.csv --한쪽만   → 앞→뒤 카드만
- 엑셀에서 'CSV(쉼표로 분리)'로 저장한 파일(한국어 Windows에서는 CP949)도 읽습니다 (UTF-8 먼저, 안 되면 CP949)
- 같은 CSV를 고쳐 다시 만들어도 Anki에서 새 카드가 아니라 고친 카드로 바뀌도록, 카드 번호(GUID)를 앞면 글자로 정합니다
- 첫 줄이 '앞면,뒷면'처럼 제목 줄이면 건너뜁니다"""
import csv, hashlib, io, os, sys
import genanki

def 번호(글):  # 이름이 같으면 늘 같은 번호 (Anki가 같은 단어장·같은 카드 모양으로 알아보게)
    return int(hashlib.sha1(글.encode('utf-8')).hexdigest()[:8], 16) | (1 << 30)

def 읽기(경로):
    raw = open(경로, 'rb').read()
    for enc in ('utf-8-sig', 'cp949'):
        try:
            return list(csv.reader(io.StringIO(raw.decode(enc)))), enc
        except UnicodeDecodeError:
            pass
    sys.exit('CSV 글자 형식을 읽지 못했습니다 (UTF-8·CP949 아님)')

def 만들기(경로, 한쪽만=False, 출력=None):
    줄들, enc = 읽기(경로)
    줄들 = [[c.strip() for c in r] for r in 줄들 if r and r[0].strip()]
    if 줄들 and 줄들[0][0] in ('앞면', '단어', 'front', 'Front', '영어'):
        줄들 = 줄들[1:]
    이름 = os.path.splitext(os.path.basename(경로))[0]
    틀 = [{'name': '앞→뒤', 'qfmt': '<div class=big>{{앞면}}</div>',
          'afmt': '{{FrontSide}}<hr id=answer><div class=big>{{뒷면}}</div>{{#예문}}<div class=ex>{{예문}}</div>{{/예문}}'}]
    if not 한쪽만:
        틀.append({'name': '뒤→앞', 'qfmt': '<div class=big>{{뒷면}}</div>',
                  'afmt': '{{FrontSide}}<hr id=answer><div class=big>{{앞면}}</div>{{#예문}}<div class=ex>{{예문}}</div>{{/예문}}'})
    모양 = genanki.Model(번호('단어장만들기 모양 v1' + ('한쪽' if 한쪽만 else '양쪽')), '단어장만들기' + (' (한쪽)' if 한쪽만 else ''),
                       fields=[{'name': '앞면'}, {'name': '뒷면'}, {'name': '예문'}], templates=틀,
                       css='.card{font-family:sans-serif;text-align:center;font-size:22px}.big{font-size:40px;font-weight:bold}.ex{color:#666;margin-top:14px}')
    덱 = genanki.Deck(번호('덱:' + 이름), 이름)
    건너뜀 = 0
    for r in 줄들:
        if len(r) < 2 or not r[1]:
            건너뜀 += 1; continue
        덱.add_note(genanki.Note(model=모양, fields=[r[0], r[1], r[2] if len(r) > 2 else ''], guid=genanki.guid_for(r[0])))
    출력 = 출력 or os.path.splitext(경로)[0] + '.apkg'
    genanki.Package(덱).write_to_file(출력)
    return 출력, len(덱.notes), len(덱.notes) * len(틀), 건너뜀, enc

if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit('사용법: py 단어장만들기.py 단어장.csv [--한쪽만]')
    out, n, c, skip, enc = 만들기(sys.argv[1], '--한쪽만' in sys.argv)
    print(f'완료: {out}  (단어 {n}개 → 카드 {c}장, 건너뛴 줄 {skip}개, 읽은 글자 형식 {enc})')
    print('Anki를 켜고 이 .apkg 파일을 두 번 누르거나, Anki의 파일 → 가져오기로 불러오시기 바랍니다')

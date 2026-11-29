"""results.json + deface 가 찾은 얼굴 자리 → render/data.js (RES, DET) 와 render/img/ 그림
DET: deface 1.5.0 의 얼굴 찾기(CenterFace)가 돌려준 상자(왼쪽·위·오른쪽·아래, 그림 크기 대비 0~1)와 점수 — 영상 속 상자·흐림 자리는 이 값 그대로
img/: 원본·deface 결과 그림(bench.py 가 demo/work 에 만든 것)을 영상용 크기로 줄여 복사
사용: python demo/mkdata.py  (bench.py 다음, deface 가 설치된 가상환경)"""
import json, os, subprocess
from PIL import Image
from deface.centerface import CenterFace
import imageio.v3 as iio

HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HERE, 'sample'); W = os.path.join(HERE, 'work'); IMG = os.path.join(HERE, 'render', 'img')
os.makedirs(IMG, exist_ok=True)
cf = CenterFace()

def det(path, th=0.2):
    im = iio.imread(path)[..., :3]; h, w = im.shape[:2]
    d, _ = cf(im, threshold=th)
    return [[round(float(x[0]) / w, 4), round(float(x[1]) / h, 4), round(float(x[2]) / w, 4), round(float(x[3]) / h, 4), round(float(x[4]), 2)] for x in d]

def cp(src, name, w=1280):
    im = Image.open(src).convert('RGB'); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); im.save(os.path.join(IMG, name), quality=88)

cp(f'{S}/가상단체사진.jpg', 'collage.jpg')
for k, n in (('흐림', 'blur'), ('mosaic', 'mosaic'), ('solid', 'solid'), ('img', 'img')):
    cp(f'{W}/단체_{k}.jpg', f'collage-{n}.jpg')
# 문턱값을 0.02로 낮춘 결과(점수 표시) — 얼굴이 아닌 곳까지 흐려지는 모습
subprocess.run(['deface', f'{S}/가상단체사진.jpg', '-t', '0.02', '-o', f'{W}/단체_t002.jpg'], check=True, capture_output=True)
cp(f'{W}/단체_t002.jpg', 'collage-t002.jpg')
subprocess.run(['deface', f'{S}/가상단체사진.jpg', '-t', '0.9', '-o', f'{W}/단체_t09.jpg'], check=True, capture_output=True)
cp(f'{W}/단체_t09.jpg', 'collage-t09.jpg')
cp(f'{W}/단체_scores.jpg', 'collage-scores.jpg')
# 조건 12가지: deface 기본값(문턱값 0.2) 결과 그림 — 찾은 얼굴은 흐려지고, 놓친 얼굴은 그대로
os.makedirs(f'{W}/조건', exist_ok=True)
for i in range(12):
    subprocess.run(['deface', f'{S}/조건/{i+1:02d}.png', '-o', f'{W}/조건/{i+1:02d}.png'], check=True, capture_output=True)
    cp(f'{W}/조건/{i+1:02d}.png', f'cond-out{i+1:02d}.jpg', 300)
# 작은 얼굴 3칸(2·3·4번)은 화면에서 보이게 가운데를 확대한 그림도 만듦 (영상·블로그 그림에 '가운데 확대'로 표시)
for i, c in ((2, 50), (3, 26), (4, 15)):
    for src, name in ((f'{S}/조건/{i:02d}.png', f'cond{i:02d}-zoom.jpg'), (f'{W}/조건/{i:02d}.png', f'cond-out{i:02d}-zoom.jpg')):
        Image.open(src).convert('RGB').crop((150 - c, 150 - c, 150 + c, 150 + c)).resize((300, 300), Image.NEAREST if c < 30 else Image.LANCZOS).save(os.path.join(IMG, name), quality=88)
cp(f'{S}/고양이.jpg', 'cat.jpg', 640)
for i in range(12):
    cp(f'{S}/조건/{i+1:02d}.png', f'cond{i+1:02d}.jpg', 300)
# 영상: 원본·결과에서 같은 순간(2초·6초·10초) 정지 화면
for sec in (2, 6, 10):
    for src, tag in ((f'{S}/가상영상.mp4', 'src'), (f'{W}/영상_기본.mp4', 'out')):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(sec), '-i', src, '-frames:v', '1', '-q:v', '3', os.path.join(IMG, f'video-{tag}-{sec}.jpg')], check=True)
DET = {'collage': det(f'{S}/가상단체사진.jpg'), 'collage_low': det(f'{S}/가상단체사진.jpg', 0.02), 'video6': det(os.path.join(IMG, 'video-src-6.jpg')), 'cond01': det(f'{S}/조건/01.png')}
R = json.load(open(os.path.join(HERE, 'results.json'), encoding='utf-8'))
with open(os.path.join(HERE, 'render', 'data.js'), 'w', encoding='utf-8') as f:
    f.write('const RES = ' + json.dumps(R, ensure_ascii=False) + ';\n')
    f.write('const DET = ' + json.dumps(DET) + ';\n')
print({k: len(v) for k, v in DET.items()}, sorted(os.listdir(IMG)))

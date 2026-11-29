"""deface 시연 측정 → demo/results.json  (실행: 가상환경에서 python demo/bench.py)"""
import os, sys, json, time, subprocess, shutil, glob
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mksample import KINDS
from deface.centerface import CenterFace
import imageio.v3 as iio

HERE = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HERE, 'sample'); W = os.path.join(HERE, 'work')
os.makedirs(W, exist_ok=True)
R = {}

def run(args, cwd=None):
    t = time.time(); p = subprocess.run(['deface'] + args, capture_output=True, text=True, cwd=cwd)
    return round(time.time() - t, 2), p.returncode, (p.stdout + p.stderr).strip()

def dets(path, th=0.2, in_shape=None):
    cf = CenterFace(in_shape=in_shape)
    img = iio.imread(path)[..., :3]
    d, _ = cf(img, threshold=th)
    return [round(float(x[4]), 2) for x in d]

def ffprobe(p):
    o = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:format=duration,size', '-of', 'json', p], capture_output=True, text=True).stdout
    return json.loads(o)

# ① 가상 단체 사진
t, rc, out = run([f'{S}/가상단체사진.jpg', '-o', f'{W}/단체_흐림.jpg'])
R['collage'] = dict(sec=t, scores=dets(f'{S}/가상단체사진.jpg'), size=Image.open(f'{S}/가상단체사진.jpg').size, people=6, cat=1)
t2, _, _ = run([f'{S}/가상단체사진.jpg'])  # 기본 이름 확인
R['collage']['default_name'] = os.path.basename(glob.glob(f'{S}/가상단체사진_anonymized*')[0])
os.remove(glob.glob(f'{S}/가상단체사진_anonymized*')[0])
# 가리는 방식
for mode, extra in [('mosaic', ['--replacewith', 'mosaic']), ('solid', ['--replacewith', 'solid', '--boxes']), ('img', ['--replacewith', 'img', '--replaceimg', f'{S}/웃는얼굴그림.png']), ('scores', ['--draw-scores'])]:
    t, rc, out = run([f'{S}/가상단체사진.jpg', '-o', f'{W}/단체_{mode}.jpg'] + extra)
    R.setdefault('modes', {})[mode] = t
# ② 조건표
cond = []
for i, k in enumerate(KINDS):
    p = f'{S}/조건/{i+1:02d}.png'
    a = dets(p, 0.2); b = dets(p, 0.05)
    cond.append(dict(kind=k, th02=max(a) if a else 0, n02=len(a), th005=max(b) if b else 0, n005=len(b)))
R['conditions'] = cond
# 고양이·그림
R['cat'] = dict(th02=dets(f'{S}/고양이.jpg', 0.2), th005=dets(f'{S}/고양이.jpg', 0.05))
R['smiley'] = dict(th02=dets(f'{S}/웃는얼굴그림.png', 0.2), th005=dets(f'{S}/웃는얼굴그림.png', 0.05))
# 문턱값 바꿔 단체 사진
R['thresh'] = {str(th): len(dets(f'{S}/가상단체사진.jpg', th)) for th in (0.02, 0.05, 0.2, 0.5, 0.7, 0.9)}
# ③ 큰 사진
t, _, _ = run([f'{S}/큰사진_4000.jpg', '-o', f'{W}/큰_기본.jpg'])
t2, _, _ = run([f'{S}/큰사진_4000.jpg', '-o', f'{W}/큰_scale.jpg', '--scale', '1280x720'])
R['big'] = dict(default_sec=t, default_n=len(dets(f'{S}/큰사진_4000.jpg')), scale_sec=t2, scale_n=len(dets(f'{S}/큰사진_4000.jpg', in_shape=(1280, 720))))
# ④ 영상
t, rc, out = run([f'{S}/가상영상.mp4', '-o', f'{W}/영상_기본.mp4'])
pa = ffprobe(f'{W}/영상_기본.mp4')
t2, rc2, _ = run([f'{S}/가상영상.mp4', '-o', f'{W}/영상_소리.mp4', '-k'])
pb = ffprobe(f'{W}/영상_소리.mp4')
t3, _, _ = run([f'{S}/가상영상.mp4', '-o', f'{W}/영상_scale.mp4', '--scale', '640x360'])
pi = ffprobe(f'{S}/가상영상.mp4')
R['video'] = dict(src=pi, default_sec=t, default_streams=[s['codec_type'] for s in pa['streams']], default_size=int(pa['format']['size']),
                  keep_sec=t2, keep_streams=[s['codec_type'] for s in pb['streams']], keep_size=int(pb['format']['size']), scale_sec=t3)
# ⑤ 위치 정보
def gps(p):
    ex = Image.open(p).getexif(); return bool(ex.get_ifd(0x8825)), len(ex)
run([f'{S}/위치정보사진.jpg', '-o', f'{W}/위치_기본.jpg']); run([f'{S}/위치정보사진.jpg', '-o', f'{W}/위치_m.jpg', '-m'])
R['exif'] = dict(src=gps(f'{S}/위치정보사진.jpg'), default=gps(f'{W}/위치_기본.jpg'), keep=gps(f'{W}/위치_m.jpg'))
# ⑥ 폴더 통째로 + 두 번 실행
fd = f'{W}/폴더'; shutil.rmtree(fd, ignore_errors=True); os.makedirs(fd)
for n in ('가상단체사진.jpg', '고양이.jpg', '위치정보사진.jpg'): shutil.copy(f'{S}/{n}', fd)
t, _, o1 = run([fd]); a1 = sorted(os.listdir(fd))
t2, _, o2 = run([fd]); a2 = sorted(os.listdir(fd))
R['folder'] = dict(sec=t, after1=a1, after2=a2)
# ⑦ 덮어쓰기
shutil.copy(f'{S}/고양이.jpg', f'{W}/덮어쓰기.jpg'); s0 = os.path.getsize(f'{W}/덮어쓰기.jpg')
_, _, o = run([f'{S}/가상단체사진.jpg', '-o', f'{W}/덮어쓰기.jpg']); R['overwrite'] = dict(before=s0, after=os.path.getsize(f'{W}/덮어쓰기.jpg'), out=o)
# ⑧ 오류
open(f'{W}/메모.txt', 'w').write('hello')
R['errors'] = {
  'notfound': run([f'{W}/없는사진.jpg']),
  'txt': run([f'{W}/메모.txt']),
  'cam': run(['cam']),
  'space_noquote': run(['내', '사진.jpg'], cwd=W),
}
json.dump(R, open(os.path.join(HERE, 'results.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(R, ensure_ascii=False, indent=1))

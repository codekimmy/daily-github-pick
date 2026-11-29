"""시연용 가상 자료 만들기 (scikit-image에 들어 있는 저작권 없는 공개 사진만 사용)
- astronaut.png : NASA 공개 사진(퍼블릭 도메인)
- camera.png    : 사진사 사진(CC0)
- chelsea.png   : 고양이 사진(CC0)
결과 → demo/sample/
"""
import os, sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance, ImageOps
import skimage.data as D

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'sample'); os.makedirs(OUT, exist_ok=True)
FONT = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'

astro = Image.fromarray(D.astronaut())          # 512x512
camera = Image.fromarray(D.camera()).convert('RGB')
cat = Image.fromarray(D.chelsea())

def polaroid(img, w, angle, cap=None):
    h = int(img.height * w / img.width)
    im = img.resize((w, h), Image.LANCZOS)
    pad = max(8, w // 22)
    card = Image.new('RGB', (w + pad * 2, h + pad * 4), (250, 248, 242))
    card.paste(im, (pad, pad))
    card = card.convert('RGBA').rotate(angle, expand=True, resample=Image.BICUBIC)
    return card

def collage(W=1920, H=1080):
    """폴라로이드 사진 7장을 탁자 위에 흩어 놓은 가상 단체 사진"""
    bg = Image.new('RGB', (W, H), (0, 0, 0))
    arr = np.zeros((H, W, 3), np.uint8)
    y = np.linspace(0, 1, H)[:, None]
    arr[..., 0] = (120 + 40 * y).astype(np.uint8); arr[..., 1] = (92 + 30 * y).astype(np.uint8); arr[..., 2] = (66 + 20 * y).astype(np.uint8)
    rng = np.random.default_rng(3)
    arr = np.clip(arr.astype(int) + rng.integers(-6, 7, arr.shape), 0, 255).astype(np.uint8)
    bg = Image.fromarray(arr).filter(ImageFilter.GaussianBlur(1))
    items = [  # (사진, 너비, 기울기, 위치)
        (astro, 520, -4, (80, 120)),
        (camera, 420, 6, (660, 60)),
        (ImageOps.mirror(astro), 300, 8, (1160, 90)),
        (astro.convert('L').convert('RGB'), 240, -10, (1560, 140)),
        (cat, 380, -6, (700, 600)),
        (astro, 170, 4, (1200, 640)),
        (camera, 260, -3, (1480, 600)),
    ]
    for img, w, ang, pos in items:
        p = polaroid(img, w, ang)
        sh = Image.new('RGBA', p.size, (0, 0, 0, 0)); sh.paste((0, 0, 0, 90), mask=p.split()[3])
        sh = sh.filter(ImageFilter.GaussianBlur(8))
        bg.paste(sh, (pos[0] + 10, pos[1] + 14), sh); bg.paste(p, pos, p)
    return bg

# 얼굴 조건 시험용: 우주비행사 사진의 머리 부분 정사각형
HEAD = astro.crop((96, 0, 352, 256))  # 256x256, 얼굴이 가운데

def tile(kind):
    T = 300
    base = Image.new('RGB', (T, T), (205, 200, 190))
    h = HEAD.copy()
    if kind == '기본':
        return h.resize((T, T))
    if kind == '작게 (얼굴 폭 약 26px)':
        s = h.resize((75, 75)); base.paste(s, ((T - 75) // 2, (T - 75) // 2)); return base
    if kind == '아주 작게 (얼굴 폭 약 13px)':
        s = h.resize((38, 38)); base.paste(s, ((T - 38) // 2, (T - 38) // 2)); return base
    if kind == '점처럼 작게 (얼굴 폭 약 7px)':
        s = h.resize((20, 20)); base.paste(s, ((T - 20) // 2, (T - 20) // 2)); return base
    if kind == '아주 어둡게 (밝기 5%)':
        return ImageEnhance.Brightness(h.resize((T, T))).enhance(0.05)
    if kind == '흑백':
        return h.resize((T, T)).convert('L').convert('RGB')
    if kind == '조금 흐리게':
        return h.resize((T, T)).filter(ImageFilter.GaussianBlur(6))
    if kind == '많이 흐리게':
        return h.resize((T, T)).filter(ImageFilter.GaussianBlur(14))
    if kind == '거꾸로 180도':
        return h.resize((T, T)).rotate(180)
    k = T / 256
    def sun(d):
        d.rounded_rectangle((int(78 * k), int(92 * k), int(124 * k), int(118 * k)), 8, fill=(15, 15, 18))
        d.rounded_rectangle((int(132 * k), int(92 * k), int(178 * k), int(118 * k)), 8, fill=(15, 15, 18))
        d.line((int(124 * k), int(100 * k), int(132 * k), int(100 * k)), fill=(15, 15, 18), width=5)
    def mask(d):
        d.rounded_rectangle((int(80 * k), int(122 * k), int(178 * k), int(196 * k)), 22, fill=(235, 238, 242), outline=(190, 195, 200), width=3)
    if kind == '마스크 (코·입 가림)':
        im = h.resize((T, T)); mask(ImageDraw.Draw(im)); return im
    if kind == '선글라스 + 마스크':
        im = h.resize((T, T)); d = ImageDraw.Draw(im); sun(d); mask(d); return im
    if kind == '눈 아래 전부 가림':
        im = h.resize((T, T)); d = ImageDraw.Draw(im); d.rectangle((0, int(95 * k), T, T), fill=(222, 170, 140)); return im
    raise KeyError(kind)

KINDS = ['기본', '작게 (얼굴 폭 약 26px)', '아주 작게 (얼굴 폭 약 13px)', '점처럼 작게 (얼굴 폭 약 7px)',
         '아주 어둡게 (밝기 5%)', '흑백', '조금 흐리게', '많이 흐리게',
         '거꾸로 180도', '마스크 (코·입 가림)', '선글라스 + 마스크', '눈 아래 전부 가림']

def main():
    c = collage(); c.save(os.path.join(OUT, '가상단체사진.jpg'), quality=92)
    td = os.path.join(OUT, '조건'); os.makedirs(td, exist_ok=True)
    for i, k in enumerate(KINDS):
        tile(k).save(os.path.join(td, f'{i+1:02d}.png'))
    cat.save(os.path.join(OUT, '고양이.jpg'), quality=92)
    # 큰 사진 (4000×2250)
    c.resize((4000, 2250), Image.LANCZOS).save(os.path.join(OUT, '큰사진_4000.jpg'), quality=90)
    # 위치 정보(GPS)가 들어간 사진: 서울 시청 근처 가상 좌표
    ex = Image.Exif()
    ex[0x010F] = 'VirtualCam'; ex[0x0110] = 'Demo-1'
    gps = {1: 'N', 2: (37.0, 33.0, 58.0), 3: 'E', 4: (126.0, 58.0, 41.0)}
    ex[0x8825] = gps
    c.resize((1280, 720)).save(os.path.join(OUT, '위치정보사진.jpg'), quality=92, exif=ex)
    # 그림으로 그린 웃는 얼굴(사람 사진 아님)
    sm = Image.new('RGB', (400, 400), (250, 246, 235)); d = ImageDraw.Draw(sm)
    d.ellipse((60, 60, 340, 340), fill=(255, 205, 60), outline=(40, 40, 40), width=6)
    d.ellipse((140, 150, 175, 195), fill=(40, 40, 40)); d.ellipse((225, 150, 260, 195), fill=(40, 40, 40))
    d.arc((130, 170, 270, 290), 20, 160, fill=(40, 40, 40), width=8)
    sm.save(os.path.join(OUT, '웃는얼굴그림.png'))
    # 영상: 폴라로이드 탁자를 천천히 훑는 12초 1280×720 + 소리(화음)
    vd = os.path.join(HERE, 'work', 'frames'); os.makedirs(vd, exist_ok=True)
    big = collage(2560, 1440)
    N = 12 * 30
    for f in range(N):
        t = f / (N - 1)
        z = 1.0 + 0.6 * np.sin(np.pi * t)            # 확대했다가 다시 넓게
        cw, ch = int(2560 / z), int(1440 / z)
        cx = int(400 + (2560 - 800) * t); cy = 720
        x0 = min(max(cx - cw // 2, 0), 2560 - cw); y0 = min(max(cy - ch // 2, 0), 1440 - ch)
        big.crop((x0, y0, x0 + cw, y0 + ch)).resize((1280, 720), Image.BILINEAR).save(os.path.join(vd, f'{f:04d}.jpg'), quality=90)
    sr = 44100; tt = np.arange(12 * sr) / sr
    a = sum(np.sin(2 * np.pi * fr * tt) for fr in (220, 277.18, 329.63)) * 0.15 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * tt))
    wav = os.path.join(HERE, 'work', 'chord.wav')
    import wave
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((a * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', os.path.join(vd, '%04d.jpg'), '-i', wav,
                    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', '-c:a', 'aac', '-shortest', os.path.join(OUT, '가상영상.mp4')], check=True)
    print('done')

if __name__ == '__main__':
    main()

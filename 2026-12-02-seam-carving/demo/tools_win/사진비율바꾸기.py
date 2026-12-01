# -*- coding: utf-8 -*-
"""사진 속 중요한 것은 그대로 두고, 덜 중요한 줄(솔기)만 빼거나 더해 사진 비율을 바꾸는 예제
(seam-carving 1.1.0 사용, 2026-12-02 시연용으로 만든 파일)

사용 (명령 프롬프트, 사진이 있는 폴더에서):
  py 사진비율바꾸기.py 사진.jpg --비율 1:1            → 정사각형 (긴 쪽만 줄임)
  py 사진비율바꾸기.py 사진.jpg --비율 4:5            → 인스타그램 세로 4:5
  py 사진비율바꾸기.py 사진.jpg 760 427               → 가로 760 · 세로 427 픽셀로 (늘리기도 됨)
  py 사진비율바꾸기.py 사진.jpg --비율 1:1 --지킬곳 150,40,450,360   → 이 네모(왼쪽,위,오른쪽,아래) 안은 건드리지 않음
  py 사진비율바꾸기.py 사진.jpg --지울곳 160,115,216,427             → 이 네모 안 물건을 지움 (사진 크기는 그대로 다시 채움)
  --지킬곳·--지울곳에는 네모 좌표 대신 흰색으로 칠한 가림 그림(사진과 같은 크기 PNG)을 줘도 됩니다
결과: 원본과 같은 폴더에 "이름_솔기_가로x세로.확장자" (원본은 바뀌지 않음). JPG는 화질 95로 저장
- 휴대폰 사진의 회전 정보(세로로 찍은 사진)를 먼저 반영합니다
- 큰 사진은 오래 걸립니다 (시연: 1920 → 1280픽셀 29.2초). 먼저 사진 크기를 줄이면 빨라집니다"""
import argparse, os, sys, time
import numpy as np
from PIL import Image, ImageOps
import seam_carving


def 가림(값, 크기):
    """'왼쪽,위,오른쪽,아래' 네모 좌표 또는 흰색으로 칠한 그림 파일 → 참/거짓 배열"""
    w, h = 크기
    if value_is_box(값):
        x1, y1, x2, y2 = [int(v) for v in 값.split(',')]
        m = np.zeros((h, w), bool); m[max(0, y1):min(h, y2), max(0, x1):min(w, x2)] = True
        return m
    g = Image.open(값).convert('L')
    if g.size != (w, h):
        sys.exit(f'가림 그림 크기 {g.size[0]}x{g.size[1]}가 사진 크기 {w}x{h}와 다릅니다')
    return np.array(g) > 127


def value_is_box(값):
    return 값.count(',') == 3 and not os.path.exists(값)


def 목표크기(w, h, 비율):
    a, b = [float(v) for v in 비율.split(':')]
    r = a / b
    if w / h > r:                       # 옆으로 길다 → 가로만 줄임
        return round(h * r), h
    return w, round(w / r)              # 위아래로 길다 → 세로만 줄임


def main():
    p = argparse.ArgumentParser(description='솔기 깎기(seam carving)로 사진 비율 바꾸기')
    p.add_argument('사진'); p.add_argument('가로', nargs='?', type=int); p.add_argument('세로', nargs='?', type=int)
    p.add_argument('--비율'); p.add_argument('--지킬곳'); p.add_argument('--지울곳')
    p.add_argument('--앞으로', action='store_true', help='forward 방식(줄이 이어지는 자국을 덜 남기려는 계산)')
    a = p.parse_args()

    원본 = ImageOps.exif_transpose(Image.open(a.사진)).convert('RGB')
    w, h = 원본.size
    if a.비율:
        tw, th = 목표크기(w, h, a.비율)
    elif a.가로:
        tw, th = a.가로, a.세로 or h
    elif a.지울곳:
        tw, th = w, h
    else:
        sys.exit('가로 크기 또는 --비율 1:1 처럼 바꿀 크기를 적어 주시기 바랍니다')

    keep = 가림(a.지킬곳, (w, h)) if a.지킬곳 else None
    drop = 가림(a.지울곳, (w, h)) if a.지울곳 else None
    if drop is not None:
        print(f'원본 {w}x{h} → 지울 곳({int(drop.sum())}점)을 솔기로 빼낸 뒤 {tw}x{th} 크기로 다시 채움')
    else:
        print(f'원본 {w}x{h} → 목표 {tw}x{th} (솔기 {abs(w - tw) + abs(h - th)}줄)')
    t = time.perf_counter()
    out = seam_carving.resize(np.array(원본), (tw, th), energy_mode='forward' if a.앞으로 else 'backward',
                              keep_mask=keep, drop_mask=drop)
    이름, 확장자 = os.path.splitext(a.사진)
    확장자 = 확장자.lower() if 확장자.lower() in ('.jpg', '.jpeg', '.png', '.webp') else '.png'
    결과 = f'{이름}_솔기_{out.shape[1]}x{out.shape[0]}{확장자}'
    Image.fromarray(out).save(결과, quality=95) if 확장자 in ('.jpg', '.jpeg') else Image.fromarray(out).save(결과)
    print(f'완료 {time.perf_counter() - t:.2f}초 → {결과}')


if __name__ == '__main__':
    main()

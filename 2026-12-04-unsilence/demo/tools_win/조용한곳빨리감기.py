# -*- coding: utf-8 -*-
"""조용한곳빨리감기.py — unsilence로 영상·녹음의 조용한 구간만 빨리 감기 (예제 파일, 2026-12-04)
사용 (명령 프롬프트):
  py 조용한곳빨리감기.py 강의.mp4                     → 같은 폴더에 강의_빨리감기.mp4
  py 조용한곳빨리감기.py 강의.mp4 --몰아보기          → 말 1.25배 · 조용한 곳 8배
  py 조용한곳빨리감기.py 강의.mp4 --잡음              → 선풍기·에어컨 소리가 깔린 녹음 (조용함 기준 -20 dB)
  py 조용한곳빨리감기.py 폴더 또는 파일 여러 개        → 한꺼번에
- 소리 파일(.mp3 .wav .m4a .aac .flac .ogg)은 자동으로 소리만(-ao) 만듦 (빼면 unsilence가 멈춰 끝나지 않음 — 시연)
- 소리 줄이 없는 영상은 건너뜀 (unsilence가 멈춰 끝나지 않음 — 시연)
- 결과 이름이 이미 있으면 _빨리감기(2) … 처럼 새 이름 (덮어쓰지 않음), 원본은 바뀌지 않음
- 필요: 파이썬 3 · ffmpeg · py -m pip install unsilence "setuptools<80" """
import os, subprocess, sys, shutil, time
from pathlib import Path

AUDIO = {".mp3", ".wav", ".m4a", ".aac", ".flac", ".ogg", ".wma"}
VIDEO = {".mp4", ".mkv", ".mov", ".avi", ".webm", ".m4v", ".wmv"}


def need():
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        print("ffmpeg가 없습니다. 명령 프롬프트에서  winget install Gyan.FFmpeg  를 실행하고, 명령 창을 모두 닫았다가 다시 여시기 바랍니다.")
        return False
    r = subprocess.run([sys.executable, "-W", "ignore", "-c", "import unsilence"], capture_output=True, text=True)
    if r.returncode:
        if "pkg_resources" in r.stderr:
            print('unsilence에 필요한 setuptools가 없습니다.  py -m pip install "setuptools<80"  을 실행하시기 바랍니다.')
        else:
            print('unsilence가 없습니다.  py -m pip install unsilence "setuptools<80"  을 실행하시기 바랍니다.')
        return False
    return True


def has_audio(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    return bool(r.stdout.strip())


def length(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    try: return float(r.stdout.strip())
    except ValueError: return 0.0


def out_name(p):
    o = p.with_name(p.stem + "_빨리감기" + p.suffix); n = 2
    while o.exists():
        o = p.with_name(f"{p.stem}_빨리감기({n}){p.suffix}"); n += 1
    return o


def one(p, opts):
    ext = p.suffix.lower()
    if ext not in AUDIO | VIDEO:
        print(f"  건너뜀 (영상·소리 파일이 아님): {p.name}"); return
    if not has_audio(p):
        print(f"  건너뜀 (소리가 없는 파일이라 조용한 곳을 찾을 수 없음): {p.name}"); return
    o = out_name(p)
    cmd = [sys.executable, "-W", "ignore", "-m", "unsilence", str(p), str(o), "-y", *opts]
    if ext in AUDIO: cmd.append("-ao")
    print(f"  처리 중: {p.name} → {o.name}")
    t = time.time(); subprocess.run(cmd)
    if o.exists() and o.stat().st_size > 0:
        a, b = length(p), length(o)
        print(f"  완료: {a:.1f}초 → {b:.1f}초 ({(1 - b / a) * 100 if a else 0:.0f}% 줄어듦, {time.time() - t:.1f}초 걸림)")
        if a and b > a * 0.97:
            print("  ※ 거의 줄지 않았습니다. 조용한 곳에도 잡음이 깔려 있으면 --잡음 을 붙여 다시 해 보시기 바랍니다.")
    else:
        print(f"  실패: 결과 파일이 만들어지지 않았습니다 ({p.name})")


def main():
    args = sys.argv[1:]
    opts = []
    if "--몰아보기" in args: opts += ["-as", "1.25", "-ss", "8"]
    if "--잡음" in args: opts += ["-sl", "-20"]
    files = [a for a in args if not a.startswith("--")]
    if not files:
        print(__doc__); return
    if not need(): return
    todo = []
    for f in files:
        p = Path(f)
        if p.is_dir(): todo += sorted(q for q in p.iterdir() if q.suffix.lower() in AUDIO | VIDEO and "_빨리감기" not in q.stem)
        elif p.exists(): todo.append(p)
        else: print(f"  없는 파일: {f}")
    for p in todo: one(p, opts)


if __name__ == "__main__":
    main()

# -*- coding: utf-8 -*-
"""소리효과.py — pedalboard(Spotify가 만든 무료 오디오 효과 프로그램)로 녹음에 효과를 거는 예제 파일
pedalboard에는 명령어가 없어서, 효과 이름만 골라 쓰도록 만든 예제입니다. (daily-github-pick, 2026-12-06)

사용 예 (Windows 명령 프롬프트)
  py 소리효과.py 내녹음.wav 동굴              → 내녹음_동굴.wav
  py 소리효과.py 내녹음.mp3 다람쥐 로봇        → 효과마다 파일 하나씩
  py 소리효과.py 내녹음.wav 다듬기 --mp3       → 결과를 mp3로 저장
  py 소리효과.py 내녹음.wav 원래대로 --속도 1.5 → 목소리 높이는 그대로, 1.5배 빠르게
  py 소리효과.py --목록                        → 효과 이름 보기
결과는 원본과 같은 폴더에 '원래이름_효과.wav'로 생기고, 같은 이름이 있으면 (2)를 붙여 덮어쓰지 않습니다.
원본 파일은 바뀌지 않습니다."""
import argparse, sys, time
from pathlib import Path

try:
    import numpy as np
    from pedalboard import (Pedalboard, Reverb, Delay, Chorus, Phaser, Distortion, PitchShift, HighpassFilter,
                            LowpassFilter, GSMFullRateCompressor, Bitcrush, Compressor, NoiseGate, Gain, Limiter, time_stretch)
    from pedalboard.io import AudioFile
except ImportError:
    print("pedalboard가 설치되어 있지 않습니다. 명령 창에 아래 한 줄을 넣어 설치하시기 바랍니다.")
    print("  py -m pip install pedalboard")
    sys.exit(1)

# 효과 이름 → (설명, 효과 묶음, 끝에 붙일 여운 초)
PRESETS = {
    "원래대로": ("효과 없음 (--속도와 함께 씀)", lambda: [], 0),
    "동굴":   ("넓은 동굴처럼 울림", lambda: [Reverb(room_size=0.92, damping=0.3, wet_level=0.45, dry_level=0.7)], 3.0),
    "메아리": ("산에서 외친 것처럼 0.35초마다 되돌아옴", lambda: [Delay(delay_seconds=0.35, feedback=0.45, mix=0.4)], 2.5),
    "전화기": ("옛 휴대폰 통화 소리 (실제 휴대폰 압축 방식 GSM)", lambda: [HighpassFilter(300), LowpassFilter(3400), GSMFullRateCompressor(), Gain(4)], 0),
    "라디오": ("낡은 라디오처럼 좁고 지직거림", lambda: [HighpassFilter(500), LowpassFilter(3000), Distortion(drive_db=12), Bitcrush(bit_depth=8), Gain(-6)], 0),
    "다람쥐": ("목소리를 7음 높게 (속도는 그대로)", lambda: [PitchShift(semitones=7)], 0),
    "굵은목소리": ("목소리를 5음 낮게 (속도는 그대로)", lambda: [PitchShift(semitones=-5)], 0),
    "로봇":   ("기계처럼 떨리는 목소리", lambda: [PitchShift(semitones=-2), Chorus(rate_hz=25, depth=0.6, mix=0.7), Phaser(rate_hz=1.5), Bitcrush(bit_depth=10)], 0),
    "다듬기": ("작은 잡음은 닫고 큰 소리는 눌러 고른 크기로 (팟캐스트용)", lambda: [HighpassFilter(80), NoiseGate(threshold_db=-45), Compressor(threshold_db=-24, ratio=4), Gain(8), Limiter(threshold_db=-1)], 0),
    "기타록": ("기타 소리를 찌그러뜨린 록 기타처럼", lambda: [Distortion(drive_db=24), Chorus(), Reverb(room_size=0.4, wet_level=0.2), Gain(-8)], 1.5),
}
READ_OK = {".wav", ".mp3", ".flac", ".ogg", ".aiff", ".aif"}


def free_name(p: Path) -> Path:
    if not p.exists():
        return p
    k = 2
    while (q := p.with_name(f"{p.stem}({k}){p.suffix}")).exists():
        k += 1
    return q


def run(src: Path, name: str, speed: float, mp3: bool):
    desc, make, tail = PRESETS[name]
    t0 = time.perf_counter()
    try:
        with AudioFile(str(src)) as f:
            sr, audio = f.samplerate, f.read(f.frames)
    except Exception as e:
        print(f"  ✗ {src.name}: 소리 파일을 읽지 못했습니다 ({e}).")
        print("    wav·mp3·flac·ogg로 바꿔 다시 넣으시기 바랍니다.")
        return None
    n0 = audio.shape[1]
    if tail:   # 울림·메아리가 끝에서 잘리지 않게 뒤에 조용한 시간을 붙여 처리
        audio = np.concatenate([audio, np.zeros((audio.shape[0], int(sr * tail)), audio.dtype)], axis=1)
    out = Pedalboard(make())(audio, sr) if make() else audio
    if speed != 1.0:
        out = time_stretch(out, sr, stretch_factor=speed)
    if tail:   # 뒤에 붙인 시간 중 거의 들리지 않는 끝부분(-60dB 아래)은 잘라 냄
        loud = np.where(np.abs(out).max(axis=0) > 0.001)[0]
        out = out[:, : (loud[-1] + 1 if len(loud) else out.shape[1])]
    peak = float(np.abs(out).max()) if out.size else 0
    if peak > 1.0:   # 소리가 깨지지 않게 최고점을 0.99로
        out = out / peak * 0.99
    suffix = f"_{name}" + (f"_{speed:g}배" if speed != 1.0 else "")
    dst = free_name(src.with_name(src.stem + suffix + (".mp3" if mp3 else ".wav")))
    with AudioFile(str(dst), "w", sr, out.shape[0], **({"quality": "V2"} if mp3 else {})) as f:
        f.write(out)
    sec = time.perf_counter() - t0
    print(f"  ✓ {dst.name}  ({n0 / sr:.1f}초 → {out.shape[1] / sr:.1f}초, {sec:.2f}초 걸림)")
    return dst


def main():
    ap = argparse.ArgumentParser(description="pedalboard로 녹음에 효과를 겁니다.")
    ap.add_argument("files", nargs="*", help="소리 파일(wav·mp3·flac·ogg) 하나 다음에 효과 이름들")
    ap.add_argument("--속도", type=float, default=1.0, help="빠르기 배수 (1.5 = 1.5배 빠르게, 0.8 = 느리게). 목소리 높이는 그대로")
    ap.add_argument("--mp3", action="store_true", help="결과를 mp3로 저장 (기본 wav)")
    ap.add_argument("--목록", action="store_true", help="효과 이름 보기")
    a = ap.parse_args()
    if a.목록 or not a.files:
        print("효과 이름:")
        for k, (d, _, _) in PRESETS.items():
            print(f"  {k:<6} {d}")
        print("\n예: py 소리효과.py 내녹음.wav 동굴 다람쥐")
        return
    src = Path(a.files[0]); names = a.files[1:] or ["다듬기"]
    if not src.exists():
        print(f"파일을 찾을 수 없습니다: {src}"); sys.exit(1)
    if src.suffix.lower() not in READ_OK:
        print(f"  ! {src.suffix} 파일은 컴퓨터에 따라 읽히지 않을 수 있습니다. 안 되면 wav·mp3로 바꿔 넣으시기 바랍니다.")
    bad = [n for n in names if n not in PRESETS]
    if bad:
        print("없는 효과 이름:", ", ".join(bad), "→ py 소리효과.py --목록 으로 확인"); sys.exit(1)
    if not 0.25 <= a.속도 <= 4:
        print("--속도는 0.25~4 사이로 넣으시기 바랍니다."); sys.exit(1)
    print(f"{src.name} 처리 중 …")
    for n in names:
        run(src, n, a.속도, a.mp3)


if __name__ == "__main__":
    main()

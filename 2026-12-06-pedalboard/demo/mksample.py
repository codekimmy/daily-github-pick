"""시연용 가상 자료 만들기 (모두 직접 만든 가상 자료, 저작권 걱정 없음)
- sample/가상브이로그목소리.wav : espeak-ng(npm, 인터넷·모델 없이 합성) 한국어 목소리 4문장 (모노 44.1kHz)
- sample/가상기타.wav           : 직접 계산한 기타 줄 소리(Karplus-Strong) 코드 4개 (모노 44.1kHz)
- sample/가상목소리.mp3          : 목소리를 ffmpeg로 mp3로 바꾼 것 (mp3 바로 읽기 확인용)
- sample/가상목소리.m4a          : 같은 목소리 m4a(AAC) (리눅스에서 읽히는지 확인용)
- sample/가상60분녹음.wav        : 목소리를 이어 붙인 60분 녹음 (속도 측정용, 약 317MB → 커밋하지 않음)
사용: python3 mksample.py   (tts/ 폴더에 npm install 먼저)"""
import json, subprocess, wave
from pathlib import Path
import numpy as np

HERE = Path(__file__).parent
OUT = HERE / "sample"; OUT.mkdir(exist_ok=True)
WORK = HERE / "work" / "mk"; WORK.mkdir(parents=True, exist_ok=True)
SR = 44100
LINES = ["안녕하십니까, 오늘은 동네 빵집을 소개하겠습니다.",
         "아침 일곱 시에 문을 열고, 소금빵이 가장 인기입니다.",
         "주말에는 줄이 길어서 조금 일찍 가는 것이 좋습니다.",
         "다음 영상에서 또 만나겠습니다."]


def read(p):
    with wave.open(str(p)) as w:
        sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return np.interp(np.arange(0, len(x), sr / SR), np.arange(len(x)), x).astype(np.float32)


def write(p, x):
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


# 1) 목소리
(WORK / "lines.json").write_text(json.dumps([{"id": f"s{i}", "text": t} for i, t in enumerate(LINES)], ensure_ascii=False), encoding="utf-8")
subprocess.run(["node", "tts.mjs", str(WORK / "lines.json"), str(WORK / "v")], cwd=HERE / "tts", check=True, capture_output=True)
parts = [np.zeros(int(SR * .6), np.float32)]
for i in range(len(LINES)):
    parts += [read(WORK / "v" / f"s{i}.wav"), np.zeros(int(SR * .7), np.float32)]
voice = np.concatenate(parts); voice = voice / np.abs(voice).max() * 0.7
write(OUT / "가상브이로그목소리.wav", voice)

# 2) 기타: Karplus-Strong 줄 소리로 C-G-Am-F 코드를 아래에서 위로 긁음
rng = np.random.default_rng(3)
def pluck(f, dur):
    n = int(SR * dur); p = int(SR / f); buf = rng.uniform(-1, 1, p).astype(np.float32); out = np.zeros(n, np.float32)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return out
CH = {"C": [130.81, 164.81, 196.0, 261.63, 329.63], "G": [98.0, 123.47, 146.83, 196.0, 246.94, 392.0],
      "Am": [110.0, 164.81, 220.0, 261.63, 329.63], "F": [87.31, 130.81, 174.61, 220.0, 261.63, 349.23]}
gt = np.zeros(int(SR * 8.6), np.float32)
for k, name in enumerate(["C", "G", "Am", "F"]):
    for j, f in enumerate(CH[name]):
        s = int(SR * (0.3 + 2.0 * k + 0.025 * j)); x = pluck(f, 2.3); gt[s:s + len(x)] += x[: len(gt) - s] * 0.35
gt = gt / np.abs(gt).max() * 0.7
write(OUT / "가상기타.wav", gt)

# 3) mp3 · m4a
for ext, args in ((".mp3", ["-c:a", "libmp3lame", "-b:a", "128k"]), (".m4a", ["-c:a", "aac", "-b:a", "128k"])):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(OUT / "가상브이로그목소리.wav"), *args, str(OUT / f"가상목소리{ext}")], check=True)

# 4) 60분 녹음 (목소리를 되풀이)
n = SR * 3600; rep = np.tile(voice, n // len(voice) + 1)[:n]
write(OUT / "가상60분녹음.wav", rep)
print("목소리", round(len(voice) / SR, 2), "초 · 기타", round(len(gt) / SR, 2), "초")

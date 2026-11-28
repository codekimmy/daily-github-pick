"""시연용 가상 소리 만들기 (녹음·실제 노래 아님 · 코드로 합성한 소리). 결과 → demo/sample/
- 가상노래.wav : 30초 스테레오. 0~6초 조용한 화음 → 6~14초 점점 커짐 → 14~24초 큰 후렴(박자) → 24~26초 무음 → 26~30초 마무리
                 왼쪽 = 멜로디·화음, 오른쪽 = 베이스·박자 (스테레오 두 줄 시험용)
- 가상노래.mp3 : 같은 소리를 mp3 로 (ffmpeg)
- 가상말소리.wav : 20초 모노. 말하듯 끊어지는 소리 덩어리 + 사이사이 쉼 (팟캐스트 흉내)
- 화면있는영상.mp4 : 그림(검은 화면) + 소리 (오류 시험용)
※ wav 는 크기 때문에 GitHub 저장소에 올리지 않음(.gitignore) — 이 파일을 실행하면 다시 생김"""
import os, subprocess, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); SM = os.path.join(HERE, "sample"); os.makedirs(SM, exist_ok=True)
SR = 44100
rng = np.random.default_rng(29)


def save(name, x):
    x = np.atleast_2d(x); x = x / (np.abs(x).max() + 1e-9) * 0.89
    pcm = (x.T * 32767).astype("<i2")
    with wave.open(os.path.join(SM, name), "wb") as w:
        w.setnchannels(x.shape[0]); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())


def tone(f, dur, amp=1.0):
    t = np.arange(int(SR * dur)) / SR
    return amp * (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t * 20) * np.exp(-t * 1.5)


def song(sec=30.0, stereo=True):
    n = int(SR * sec); L = np.zeros(n); R = np.zeros(n); t = np.arange(n) / SR
    chords = [(261.6, 329.6, 392.0), (220.0, 261.6, 329.6), (174.6, 220.0, 261.6), (196.0, 246.9, 293.7)]
    vol = np.interp(t % 30, [0, 6, 14, 14.01, 24, 24.01, 26, 26.01, 30], [.15, .25, .6, 1, 1, 0, 0, .3, .05])
    beat = 0.5
    for k in range(int(sec / 2)):   # 2초마다 화음 (왼쪽)
        c = chords[k % 4]; s = int(k * 2 * SR)
        for f in c:
            seg = tone(f, 2.0, .5); e = min(n, s + len(seg)); L[s:e] += seg[:e - s]
    mel = [523.3, 587.3, 659.3, 784.0, 659.3, 587.3, 523.3, 440.0]
    for k in range(int(sec / beat)):   # 0.5초마다 멜로디 (왼쪽)
        s = int(k * beat * SR); seg = tone(mel[k % 8], beat, .45); e = min(n, s + len(seg)); L[s:e] += seg[:e - s]
        bass = chords[(k // 4) % 4][0] / 2; seg = tone(bass, beat, .9); R[s:e] += seg[:e - s]   # 베이스 (오른쪽)
        if (t[s] % 30) > 14:   # 후렴부터 박자 (오른쪽, 짧은 잡음 덩어리)
            d = int(.08 * SR); e2 = min(n, s + d); R[s:e2] += rng.normal(0, .8, e2 - s) * np.exp(-np.arange(e2 - s) / (SR * .02))
    L *= vol; R *= vol
    return np.stack([L, R]) if stereo else (L + R) / 2


def talk(sec=20.0):
    n = int(SR * sec); x = np.zeros(n); pos = int(.5 * SR)
    while pos < n - SR:
        for _ in range(rng.integers(3, 8)):   # 낱말 덩어리 3~7개
            d = int(SR * rng.uniform(.15, .4)); tt = np.arange(d) / SR
            f0 = rng.uniform(110, 180); env = np.sin(np.pi * tt / tt[-1]) ** 2
            s = (np.sin(2 * np.pi * f0 * tt) + .5 * np.sin(4 * np.pi * f0 * tt) + .3 * rng.normal(0, 1, d)) * env * rng.uniform(.4, 1)
            e = min(n, pos + d); x[pos:e] += s[:e - pos]; pos += d + int(SR * rng.uniform(.03, .12))
        pos += int(SR * rng.uniform(.6, 1.4))   # 문장 사이 쉼
    return x


save("가상노래.wav", song(30.0))
save("가상말소리.wav", talk(20.0))
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(SM, "가상노래.wav"), "-b:a", "192k", os.path.join(SM, "가상노래.mp3")], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(SM, "가상말소리.wav"), "-b:a", "128k", os.path.join(SM, "가상말소리.mp3")], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=black:s=320x240:d=5", "-i", os.path.join(SM, "가상말소리.wav"),
                "-t", "5", "-c:v", "libx264", "-c:a", "aac", "-shortest", os.path.join(SM, "화면있는영상.mp4")], check=True)
for f in sorted(os.listdir(SM)): print(f, round(os.path.getsize(os.path.join(SM, f)) / 1e6, 2), "MB")

# 시연용 가상 자료 만들기 → sample/ (커밋하지 않음)
# 가상내노래.wav : 집에서 녹음한 듯한 노래 (작고·답답하고·소리가 가운데로 몰림) 40초
# 가상참고곡_신나는.wav : 크고·밝고·양옆으로 넓은 참고곡 40초 (다른 멜로디·빠르기)
# 가상참고곡_잔잔한.wav : 중간 크기·낮은 소리가 많은 잔잔한 참고곡 40초
import numpy as np, soundfile as sf, os, subprocess
from scipy.signal import butter, sosfilt
import pyloudnorm as pyln
SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "sample"); os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)

def hz(n): return 440 * 2 ** ((n - 69) / 12)
def env(n, a=0.01, d=0.3):
    t = np.arange(n) / SR
    e = np.minimum(t / a, 1) * np.exp(-t / d)
    return e
def tone(f, dur, kind="sine", a=0.01, d=0.4, detune=0.0):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f * (1 + detune)
    if kind == "sine": w = np.sin(2 * np.pi * f * t)
    elif kind == "piano": w = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.6 for k in range(1, 7))
    elif kind == "saw": w = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 18) if f * k < 16000)
    elif kind == "tri": w = sum(((-1) ** ((k - 1) // 2)) * np.sin(2 * np.pi * f * k * t) / k ** 2 for k in range(1, 12, 2))
    return w * env(n, a, d)
def kick(dur=0.35):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def hat(dur=0.08):
    n = int(dur * SR); x = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 60)
    return sosfilt(butter(4, 7000, "hp", fs=SR, output="sos"), x)
def snare(dur=0.2):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n) * np.exp(-t * 22) * 0.7 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)
    return sosfilt(butter(2, 1200, "hp", fs=SR, output="sos"), x)
def put(buf, x, start, gain=1.0, pan=0.0):
    i = int(start * SR); j = min(len(buf), i + len(x))
    if j <= i: return
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    buf[i:j, 0] += x[: j - i] * gain * l * 1.414
    buf[i:j, 1] += x[: j - i] * gain * r * 1.414

def song(bpm, chords, melody, dur, kind_chord, kind_lead, wide, hats, seed_shift=0):
    beat = 60 / bpm; bar = beat * 4
    buf = np.zeros((int(dur * SR), 2))
    nbar = int(dur / bar)
    for b in range(nbar):
        root, tri = chords[b % len(chords)]
        t0 = b * bar
        for k, nn in enumerate(tri):  # 코드
            for rep in range(2):
                pan = (-0.7 if k % 2 == 0 else 0.7) * wide
                put(buf, tone(hz(nn), bar / 2, kind_chord, 0.01, 0.9, detune=0.002 * (k - 1) * wide), t0 + rep * bar / 2, 0.11, pan)
        for q in range(4):  # 베이스
            put(buf, tone(hz(root - 24), beat, "sine", 0.005, 0.5), t0 + q * beat, 0.32)
            put(buf, kick(), t0 + q * beat, 0.55)
            if q % 2 == 1: put(buf, snare(), t0 + q * beat, 0.25, 0.1 * wide)
            if hats:
                for h in range(2): put(buf, hat(), t0 + q * beat + h * beat / 2, hats, (0.5 if h else -0.5) * wide)
        mel = melody[b % len(melody)]
        for q, nn in enumerate(mel):  # 멜로디
            if nn: put(buf, tone(hz(nn), beat * 0.95, kind_lead, 0.02, 0.6), t0 + q * beat, 0.2, 0.15 * wide)
    fade = int(1.5 * SR); buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return buf

def lufs(x): return pyln.Meter(SR).integrated_loudness(x)
def to_lufs(x, target): return x * 10 ** ((target - lufs(x)) / 20)
def soft_comp(x, drive):  # 큰 소리를 누르는 부드러운 압축
    return np.tanh(x * drive) / np.tanh(drive)

C = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]
MEL_A = [[72, 74, 76, 74], [74, 71, 67, 0], [72, 76, 79, 76], [77, 76, 74, 72]]
Am = [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])]
MEL_B = [[76, 0, 79, 81], [77, 76, 72, 0], [79, 81, 84, 79], [74, 76, 74, 71]]
Dm = [(50, [62, 65, 69]), (46, [62, 65, 70]), (41, [60, 65, 69]), (45, [61, 64, 69])]
MEL_C = [[74, 0, 72, 69], [70, 0, 69, 0], [72, 74, 77, 0], [76, 0, 73, 0]]

# ① 가상 내 노래: 답답(3kHz 위 깎음) + 가운데로 몰림 + 작게
a = song(100, C, MEL_A, 40, "piano", "tri", wide=0.15, hats=0.05)
a = sosfilt(butter(2, 2600, "lp", fs=SR, output="sos"), a, axis=0)
a = to_lufs(a, -25.0)
sf.write(os.path.join(OUT, "가상내노래.wav"), a.astype(np.float32), SR, subtype="PCM_24")

# ② 신나는 참고곡: 밝고 넓고 크게 (압축 후 최고점 -0.5dB 근처)
b = song(124, Am, MEL_B, 40, "saw", "saw", wide=1.0, hats=0.22)
b = sosfilt(butter(1, 3000, "hp", fs=SR, output="sos"), b, axis=0) * 0.6 + b
b = b / np.abs(b).max() * 0.9
b = soft_comp(b, 3.0) * 0.94
sf.write(os.path.join(OUT, "가상참고곡_신나는.wav"), b.astype(np.float32), SR, subtype="PCM_24")

# ③ 잔잔한 참고곡: 낮은 소리 많고 높은 소리 적고 중간 크기
c = song(76, Dm, MEL_C, 40, "piano", "sine", wide=0.6, hats=0.0)
c = sosfilt(butter(2, 1800, "lp", fs=SR, output="sos"), c, axis=0)
c = c + sosfilt(butter(2, 160, "lp", fs=SR, output="sos"), c, axis=0) * 0.8
c = to_lufs(c, -17.0)
sf.write(os.path.join(OUT, "가상참고곡_잔잔한.wav"), c.astype(np.float32), SR, subtype="PCM_24")

# ④ mp3·모노·같은 파일·짧은 파일·16분 파일 (예외 시험용)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(OUT, "가상내노래.wav"), "-b:a", "192k", os.path.join(OUT, "가상내노래.mp3")], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(OUT, "가상참고곡_신나는.wav"), "-b:a", "320k", os.path.join(OUT, "가상참고곡_신나는.mp3")], check=True)
sf.write(os.path.join(OUT, "가상내노래_모노.wav"), a.mean(axis=1).astype(np.float32), SR, subtype="PCM_24")
sf.write(os.path.join(OUT, "짧은파일.wav"), a[: int(0.05 * SR)].astype(np.float32), SR, subtype="PCM_16")
rep = np.tile(a, (25, 1))  # 40초 × 25 = 16분 40초
sf.write(os.path.join(OUT, "가상16분노래.wav"), rep[: int(16 * 60 * SR + 40 * SR)].astype(np.float32), SR, subtype="PCM_16")
rep = np.tile(a, (15, 1))  # 10분
sf.write(os.path.join(OUT, "가상10분노래.wav"), rep[: int(600 * SR)].astype(np.float32), SR, subtype="PCM_16")
for f in sorted(os.listdir(OUT)):
    p = os.path.join(OUT, f); print(f, round(os.path.getsize(p) / 1e6, 2), "MB")

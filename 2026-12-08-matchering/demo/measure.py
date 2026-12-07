# 소리 파일 재기: 크기(LUFS)·최고점·높은 소리(4kHz 위)·낮은 소리(150Hz 아래) 비율·좌우 넓이
import numpy as np, soundfile as sf, pyloudnorm as pyln
def measure(path):
    x, sr = sf.read(path, always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, axis=1)
    lufs = pyln.Meter(sr).integrated_loudness(x)
    peak = 20 * np.log10(np.abs(x).max() + 1e-12)
    m = x.mean(axis=1); s = (x[:, 0] - x[:, 1]) / 2
    spec = np.abs(np.fft.rfft(m)) ** 2; f = np.fft.rfftfreq(len(m), 1 / sr)
    tot = spec[f > 20].sum()
    hi = spec[f > 4000].sum() / tot * 100
    lo = spec[(f > 20) & (f < 150)].sum() / tot * 100
    width = np.sqrt((s ** 2).mean() / ((m ** 2).mean() + 1e-12)) * 100  # 가운데 소리 대비 양옆 소리(%)
    return dict(lufs=round(lufs, 1), peak=round(peak, 1), hi=round(hi, 2), lo=round(lo, 1), width=round(width, 1), sec=round(len(x) / sr, 1), sr=sr)
def bands(path, n=28):
    x, sr = sf.read(path, always_2d=True); m = x.mean(axis=1)
    spec = np.abs(np.fft.rfft(m)) ** 2; f = np.fft.rfftfreq(len(m), 1 / sr)
    edges = np.geomspace(40, 16000, n + 1)
    e = [spec[(f >= edges[i]) & (f < edges[i + 1])].sum() / len(m) for i in range(n)]
    return [round(float(10 * np.log10(v + 1e-12)), 1) for v in e], [round(float(v)) for v in edges]

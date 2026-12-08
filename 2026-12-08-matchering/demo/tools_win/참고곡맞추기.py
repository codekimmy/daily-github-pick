# -*- coding: utf-8 -*-
"""참고곡맞추기.py — matchering 예제 파일 (daily-github-pick 2026-12-08)

내 노래(녹음)를 좋아하는 참고곡과 같은 크기·소리 색깔(높낮이 균형)·좌우 넓이로 맞춥니다.
  py 참고곡맞추기.py 내노래.wav 참고곡.wav            → 내노래_맞춤.wav (16비트)
  py 참고곡맞추기.py 내노래.wav 참고곡.wav --24비트     → 24비트 wav
  py 참고곡맞추기.py 내노래.wav 참고곡.wav --mp3        → mp3로 저장
  py 참고곡맞추기.py 내노래.wav 참고곡.wav --미리듣기   → 30초 미리듣기 2개(원본·결과)도 저장
결과는 내 노래와 같은 폴더에 생기고, 같은 이름이 있으면 (2)를 붙입니다(덮어쓰지 않음). 원본은 바뀌지 않습니다.
"""
import sys, os, time

ERR = {  # matchering 오류 번호 → 한국어 안내
    4001: "내 노래 파일을 읽지 못했습니다. wav·flac·mp3로 바꿔 넣거나, m4a 같은 파일은 ffmpeg를 설치하시기 바랍니다",
    4101: "참고곡 파일을 읽지 못했습니다. wav·flac·mp3로 바꿔 넣거나, m4a 같은 파일은 ffmpeg를 설치하시기 바랍니다",
    4002: "내 노래가 15분보다 깁니다. matchering은 15분까지만 처리합니다",
    4102: "참고곡이 15분보다 깁니다. matchering은 15분까지만 처리합니다",
    4003: "내 노래가 너무 짧습니다",
    4103: "참고곡이 너무 짧습니다",
    4004: "내 노래의 채널이 3개 이상입니다. 모노·스테레오 파일만 됩니다",
    4104: "참고곡의 채널이 3개 이상입니다. 모노·스테레오 파일만 됩니다",
    4005: "내 노래와 참고곡이 같은 소리입니다. 서로 다른 파일을 넣으시기 바랍니다",
}
WARN = {
    3001: "주의: 내 노래에 소리가 찢어진(클리핑) 곳이 있습니다. 찢어지지 않은 원본이 있으면 그 파일을 쓰시기 바랍니다",
    3002: "주의: 내 노래에 이미 소리 넘침 막기(리미터)가 적용된 것 같습니다. 적용하기 전 파일이 있으면 그 파일을 쓰시기 바랍니다",
    3003: "알림: 내 노래의 샘플 레이트가 44100Hz가 아니라 바꿔서 처리했습니다",
    3004: "주의: 내 노래가 mp3처럼 손실 압축 파일입니다. wav·flac 원본을 쓰는 편이 좋습니다",
}

def new_name(path):
    if not os.path.exists(path): return path
    base, ext = os.path.splitext(path); k = 2
    while os.path.exists(f"{base}({k}){ext}"): k += 1
    return f"{base}({k}){ext}"

def main(argv):
    opts = {a for a in argv if a.startswith("--")}
    files = [a for a in argv if not a.startswith("--")]
    if len(files) != 2 or "--도움말" in opts:
        print(__doc__); return 1
    target, ref = files
    for p, what in ((target, "내 노래"), (ref, "참고곡")):
        if not os.path.isfile(p):
            print(f"{what} 파일이 없습니다: {p}"); return 1
    try:
        import matchering as mg
    except ImportError:
        print("matchering이 설치되어 있지 않습니다. 명령 창에 py -m pip install matchering 을 입력하시기 바랍니다")
        return 1
    warns = []
    def on_warn(msg):
        for code, text in WARN.items():
            if msg.startswith(str(code)): warns.append(text)
    mg.log(warning_handler=on_warn, show_codes=True)
    base = os.path.splitext(target)[0]
    if "--mp3" in opts:
        out = new_name(base + "_맞춤.mp3"); res = [mg.Result(out, "MPEG_LAYER_III")]
    elif "--24비트" in opts:
        out = new_name(base + "_맞춤.wav"); res = [mg.pcm24(out)]
    else:
        out = new_name(base + "_맞춤.wav"); res = [mg.pcm16(out)]
    kw = {}
    if "--미리듣기" in opts:
        kw["preview_target"] = mg.pcm16(new_name(base + "_미리듣기_원본.wav"))
        kw["preview_result"] = mg.pcm16(new_name(base + "_미리듣기_결과.wav"))
    print(f"맞추는 중: {os.path.basename(target)} ← 참고곡 {os.path.basename(ref)}")
    t = time.time()
    try:
        mg.process(target=target, reference=ref, results=res, **kw)
    except Exception as e:  # matchering 오류는 "번호: 영어 설명" 모양
        msg = str(e); code = msg.split(":")[0].strip()
        print("실패:", ERR.get(int(code), msg) if code.isdigit() else msg)
        return 1
    for w in dict.fromkeys(warns): print(w)
    print(f"완료 {time.time() - t:.2f}초 → {out}")
    for k in kw.values(): print("미리듣기 →", k.file)
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

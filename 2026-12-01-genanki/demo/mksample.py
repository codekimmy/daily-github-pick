"""시연용 가상 자료 만들기 (모두 직접 만든 글·그림·소리)"""
import os, math, struct, wave
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(H, 'sample'); os.makedirs(S, exist_ok=True)
W = [("apple","사과","I eat an apple every morning."),("borrow","빌리다","Can I borrow your pen?"),("careful","조심하는","Be careful on the stairs."),
("decide","결정하다","We decide the menu tonight."),("early","일찍","She gets up early."),("forget","잊다","Don't forget your umbrella."),
("guess","추측하다","Guess what I bought."),("habit","습관","Reading is a good habit."),("invite","초대하다","I will invite my friends."),
("journey","여행","The journey took five hours."),("kind","친절한","He is kind to everyone."),("library","도서관","The library opens at nine."),
("market","시장","We went to the market."),("narrow","좁은","The road is narrow."),("order","주문하다","Let's order pizza."),
("prepare","준비하다","I prepare dinner at seven."),("quiet","조용한","Please be quiet here."),("receipt","영수증","Keep the receipt."),
("save","아끼다","Save some money each month."),("thirsty","목마른","I am thirsty after running."),("umbrella","우산","Take an umbrella with you."),
("village","마을","They live in a small village."),("weather","날씨","The weather is nice today."),("yesterday","어제","I met her yesterday."),
("allow","허락하다","Dogs are not allowed inside."),("bright","밝은","The room is bright."),("cheap","값싼","This bag is cheap."),
("delay","지연","The train has a delay."),("empty","비어 있는","The box is empty."),("famous","유명한","Seoul is famous for food."),
("ground","땅","The ground is wet."),("hurry","서두르다","Hurry, the bus is coming."),("island","섬","Jeju is an island."),
("joke","농담","That was a funny joke."),("lend","빌려주다","Can you lend me a book?"),("menu","차림표","May I see the menu?"),
("neighbor","이웃","My neighbor has a cat."),("pack","짐을 싸다","Pack your bag tonight."),("rent","집세","The rent is due today."),
("schedule","일정","Check the schedule first.")]
hdr = "앞면,뒷면,예문\n"
body = "".join(f'{a},{b},"{c}"\n' for a, b, c in W)
open(os.path.join(S, '영어단어장.csv'), 'w', encoding='utf-8-sig').write(hdr + body)
open(os.path.join(S, '영어단어장_엑셀저장.csv'), 'w', encoding='cp949').write(hdr + body)
C = ["{{c1::세종대왕}}은 {{c2::1443}}년에 훈민정음을 만들었다", "훈민정음은 {{c1::1446}}년에 널리 알려졌다(반포)",
"{{c1::태조 이성계}}는 {{c2::1392}}년에 조선을 세웠다", "{{c1::왕건}}은 {{c2::918}}년에 고려를 세웠다",
"{{c1::임진왜란}}은 {{c2::1592}}년에 일어났다", "{{c1::3·1 운동}}은 {{c2::1919}}년에 일어났다",
"우리나라는 {{c1::1945}}년 8월 15일에 광복을 맞았다", "{{c1::6·25 전쟁}}은 {{c2::1950}}년에 일어났다",
"{{c1::서울 올림픽}}은 {{c2::1988}}년에 열렸다", "한글날은 {{c1::10월 9일}}이다"]
open(os.path.join(S, '한국사빈칸.txt'), 'w', encoding='utf-8').write("\n".join(C) + "\n")
P = os.path.join(S, '과일그림'); os.makedirs(P, exist_ok=True)
for name, col in [("apple", "#E0352B"), ("banana", "#F2C230"), ("grape", "#7B3FA0"), ("orange", "#F08A1C"), ("melon", "#7DBE4B")]:
    im = Image.new('RGB', (240, 240), 'white'); d = ImageDraw.Draw(im)
    if name == 'banana': d.arc((30, 20, 230, 220), 80, 200, fill=col, width=46)
    elif name == 'grape':
        for i, (x, y) in enumerate([(80,60),(130,60),(180,60),(105,105),(155,105),(130,150)]): d.ellipse((x-28,y-28,x+28,y+28), fill=col)
    else: d.ellipse((40, 40, 200, 200), fill=col)
    d.rectangle((115, 18, 125, 48), fill="#6B4423"); im.save(os.path.join(P, f'{name}.png'))
with wave.open(os.path.join(S, 'ding.wav'), 'w') as w:   # 0.4초 '딩' 소리 (시연용으로 합성)
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(22050)
    w.writeframes(b''.join(struct.pack('<h', int(9000 * math.exp(-i / 4000) * math.sin(2 * math.pi * 880 * i / 22050))) for i in range(8820)))
print('ok', len(W), len(C))

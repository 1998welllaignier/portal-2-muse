"""Desenho (para aprovação) do novo LOBBY da sala de espera em Pixel Neon (28/11/2026). Dados fictícios."""
import math, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
AQ = os.path.dirname(os.path.abspath(__file__)); VT = os.path.join(AQ, "..", "fontes", "VT323.ttf")
W, H = 1366, 768
AM, AZ, BR, VD, RX, CZ = (255, 196, 60), (90, 190, 255), (240, 240, 240), (90, 220, 130), (190, 140, 255), (110, 120, 150)
f = lambda s: ImageFont.truetype(VT, s)
a = np.zeros((H, W, 3), np.float32)
for y in range(H): a[y] = np.array([8, 10, 30]) + np.array([14, 12, 32]) * y / H
rng = np.random.default_rng(5)
for x, y in zip(rng.integers(0, W, 220), rng.integers(0, H, 220)): a[y:y + 2, x:x + 2] = (110, 130, 210)
def glow(x, y, r, cor, k):
    x0, x1, y0, y1 = max(0, int(x - 2 * r)), min(W, int(x + 2 * r)), max(0, int(y - 2 * r)), min(H, int(y + 2 * r))
    yy, xx = np.mgrid[y0:y1, x0:x1]; g = np.exp(-((xx - x) ** 2 + (yy - y) ** 2) / (2 * (r * .6) ** 2)) * k
    a[y0:y1, x0:x1] += g[..., None] * np.array(cor, np.float32) * .55
glow(250, 470, 190, (120, 170, 255), .9); glow(250, 600, 120, AM, .35)
im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
def tarja(x, y, partes, tam, centro=True):
    F = f(tam); w = sum(d.textlength(s, font=F) for s, _ in partes); x0 = x - w / 2 if centro else x
    d.rectangle([x0 - 10, y - 4, x0 + w + 10, y + tam * .86], fill=(6, 8, 20))
    for s, c in partes: d.text((x0, y - tam * .12), s, font=F, fill=c); x0 += d.textlength(s, font=F)
def painel(x0, y0, x1, y1, borda=(60, 70, 120)):
    d.rectangle([x0, y0, x1, y1], fill=(14, 16, 38), outline=borda, width=3)
def ico(x, y, tipo, s=4, cor=AM):   # ícones pixel 8×8
    G = {"estrela": ["...X....", "...X....", "XXXXXXX.", ".XXXXX..", "..XXX...", ".XX.XX..", "X.....X.", "........"],
         "trofeu": ["XXXXXXX.", "XXXXXXXX", ".XXXXX.X", ".XXXXX..", "..XXX...", "...X....", "..XXX...", ".XXXXX.."],
         "coroa": ["X..X..X.", "XX.X.XX.", "XXXXXXX.", "XXXXXXX.", "XXXXXXX.", ".XXXXX..", "........", "........"],
         "fogo": ["...X....", "..XX....", "..XXX...", ".XXXX.X.", ".XXXXXX.", "XXXXXXX.", ".XXXXX..", "..XXX..."],
         "cal": ["XXXXXXX.", "X.X.X.X.", "XXXXXXX.", "X.....X.", "X.X.X.X.", "X.....X.", "XXXXXXX.", "........"],
         "livro": ["XXX.XXX.", "X.X.X.X.", "X.X.X.X.", "X.X.X.X.", "X.X.X.X.", "XXX.XXX.", "...X....", "........"],
         "mic": ["..XXX...", "..XXX...", "..XXX...", "X.XXX.X.", "X.....X.", ".XXXXX..", "...X....", "..XXX..."],
         "raio": ["....XX..", "...XX...", "..XX....", ".XXXXX..", "...XX...", "..XX....", ".XX.....", "........"],
         "cadeado": ["..XXX...", ".X...X..", ".X...X..", "XXXXXXX.", "XXX.XXX.", "XXX.XXX.", "XXXXXXX.", "........"]}[tipo]
    for j, r in enumerate(G):
        for i, c in enumerate(r):
            if c == "X": d.rectangle([x + i * s, y + j * s, x + i * s + s - 1, y + j * s + s - 1], fill=cor)
def aluna(x, y, P):   # amostra de skin (no portal entra a skin que o aluno montou)
    G = ["...NNNNNN...", "..NNNNNNNN..", "..NssssssNN.", "..sKssssKsNN", "..ssssssssNN", "...sLLLLs.N.", "...ssssss...", "..RRRRRRRR..", ".RRRRRRRRRR.",
         "sRRRYRRYRRRs", "s.RRRRRRRR.s", "..JJJJJJJJ..", "..JJJ..JJJ..", "..JJJ..JJJ..", "..WWW..WWW..", "..KKK..KKK.."]
    C = {"N": (40, 24, 20), "s": (232, 176, 140), "K": (20, 16, 24), "L": (220, 110, 120), "R": (140, 80, 220), "Y": (255, 210, 60), "J": (30, 60, 140), "W": (240, 240, 240)}
    for j, r in enumerate(G):
        for i, c in enumerate(r):
            if c in C: d.rectangle([x + i * P, y + j * P, x + i * P + P - 1, y + j * P + P - 1], fill=C[c])
# ---- topo
tarja(683, 18, [("SALA DE ESPERA", BR), (" · ", CZ), ("9º A", AM)], 44)
d.text((24, 22), "PROF. WELINGTON LAIGNIER", font=f(26), fill=(255, 214, 40))
tarja(1240, 26, [("A AULA JÁ VAI COMEÇAR", AZ)], 26)
# ---- palquinho
d.polygon([(110, 610), (390, 610), (360, 650), (140, 650)], fill=(30, 34, 70)); d.ellipse([110, 590, 390, 632], fill=(70, 80, 150), outline=(140, 170, 255), width=4)
d.ellipse([150, 600, 350, 622], fill=(110, 130, 220))
aluna(178, 304, 18)
tarja(250, 670, [("ANA CLARA", BR)], 40)
ico(160, 718, "fogo", 4, (255, 120, 40)); d.text((200, 714), "3 AULAS SEGUIDAS!", font=f(30), fill=(255, 160, 80))
d.text((160, 110), "SUA SKIN", font=f(26), fill=CZ); d.rectangle([150, 140, 350, 176], fill=(6, 8, 20), outline=AZ, width=2); d.text((168, 140), "TROCAR A SKIN ›", font=f(28), fill=AZ)
# ---- números dele
painel(450, 80, 1340, 250); d.text((470, 88), "SEUS NÚMEROS", font=f(28), fill=CZ)
for i, (ic, cor, n, txt) in enumerate((("estrela", AM, "240", "PONTOS"), ("trofeu", AM, "4", "PÓDIOS"), ("coroa", (255, 220, 90), "2", "VEZES REI DA SALA"), ("cal", AZ, "8", "AULAS QUE VEIO"))):
    x = 480 + i * 215; ico(x, 140, ic, 6, cor); d.text((x + 60, 128), n, font=f(56), fill=BR); d.text((x, 200), txt, font=f(24), fill=CZ)
# ---- conquistas
painel(450, 266, 1340, 420); d.text((470, 274), "CONQUISTAS", font=f(28), fill=CZ)
for i, (ic, cor, txt, ok) in enumerate((("mic", RX, "LEU EM VOZ ALTA 5X", True), ("raio", AM, "TODAS AS RELÂMPAGO", True), ("livro", VD, "MISSÃO SEM DICA", True), ("trofeu", AM, "1º LUGAR 3X", False), ("estrela", AZ, "BIMESTRE COMPLETO", False))):
    x = 480 + i * 172; c = cor if ok else (60, 64, 90)
    d.rectangle([x, 314, x + 150, 400], fill=(20, 22, 50), outline=c, width=3); ico(x + 51, 322, ic if ok else "cadeado", 6, c)
    d.text((x + 75 - d.textlength(txt, font=f(19)) / 2, 374), txt, font=f(19), fill=BR if ok else (100, 104, 130))
# ---- jornada
painel(450, 436, 1340, 560); d.text((470, 444), "SUA JORNADA", font=f(28), fill=CZ)
for i, (m, est) in enumerate((("M1", "ok"), ("M2", "ok"), ("M3", "ok"), ("M4", "hoje"), ("M5", "fut"), ("REV", "fut"))):
    x = 510 + i * 140; cor = VD if est == "ok" else AM if est == "hoje" else (60, 64, 90)
    if i: d.line([(x - 104, 510), (x - 36, 510)], fill=(60, 70, 120), width=4)
    if est == "hoje": a2 = None
    d.ellipse([x - 32, 478, x + 32, 542], fill=(14, 16, 38), outline=cor, width=5); d.text((x - d.textlength(m, font=f(30)) / 2, 490), m, font=f(30), fill=cor)
    if est == "ok": d.line([(x + 14, 482), (x + 22, 492), (x + 38, 470)], fill=VD, width=5)
    if est == "hoje": d.text((x - 24, 544), "HOJE", font=f(22), fill=AM)
# ---- portas
botoes = [("JOGOS", AM), ("DESAFIO DO DIA", RX), ("ESPIAR A MISSÃO", AZ), ("VOCÊ SABIA?", VD), ("ÁLBUM (EM BREVE)", (90, 94, 120))]
x = 450
for txt, cor in botoes:
    w = d.textlength(txt, font=f(27)) + 28; d.rectangle([x + 4, 584, x + w + 4, 636], fill=(0, 0, 0)); d.rectangle([x, 580, x + w, 632], fill=(14, 16, 38), outline=cor, width=3)
    d.text((x + 14, 588), txt, font=f(27), fill=cor); x += w + 12
# ---- turma
painel(450, 652, 1340, 752); d.text((470, 656), "TURMA", font=f(26), fill=CZ)
d.text((470, 690), "RECORDE: BRUNO · 380 PTS", font=f(26), fill=AM); d.text((470, 718), "A TURMA JÁ LEU 40 TRECHOS!", font=f(24), fill=VD)
d.text((830, 656), "CHEGARAM AGORA (12 DE 18)", font=f(24), fill=CZ)
for i in range(5):
    x = 830 + i * 82; d.ellipse([x, 686, x + 52, 738], fill=(40 + i * 20, 60, 120 + i * 15), outline=BR, width=2); d.text((x + 58 - 30, 736 - 34), "", font=f(18), fill=BR)
d.rectangle([1290 - 4, 694, 1330, 734], fill=(14, 16, 38), outline=AM, width=2); d.text((1294, 698), "OI!", font=f(26), fill=AM)
im.save("/tmp/Lobby - desenho.png"); print("ok")

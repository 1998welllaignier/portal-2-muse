"""Prévia do 🟨🟩🟥 ÁRBITRO em Pixel Neon: o professor em pixel de árbitro apita (8 bits) e levanta o cartão, que gira e brilha.
Só amostra para aprovação (no portal será desenhado pelo navegador).  uso: python3 arbitro_previa.py → /tmp/Arbitro - previa.mp4"""
import json, math, os, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from boneco_arbitro import boneco, mao
AQ = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQ)
VT = os.path.join(AQ, "..", "fontes", "VT323.ttf")
PX = json.load(open("../vinheta/pixel.json")); COR = PX["cores"]
FPS, W, H = 30, 1280, 720
ease = lambda u: u * u * (3 - 2 * u); cl = lambda u: max(0.0, min(1.0, u))

# --- o professor de árbitro (base: o pixel dele da vinheta; camisa preta de juiz, apito na boca) ---
base = ["...." + r + "...." for r in PX["wel"]]
def grade(braco):
    g = [list(r) for r in base]
    for y in range(8, 12):
        for x in range(20):
            if g[y][x] == "W": g[y][x] = "Q"          # camisa preta de árbitro
    g[8][9] = g[8][10] = "W"                        # gola branca
    g[5][9] = g[5][10] = "B"; g[5][11] = "o"        # apito prateado na boca
    g[6][11] = g[7][11] = "o"                       # cordinha
    g[9][7] = g[9][12] = "Y"                        # detalhe amarelo da camisa
    if braco:                                       # braço direito levantado (o cartão vai na mão)
        g[10][15] = g[11][15] = "."; g[10][14] = g[11][14] = "Q"
        for (y, x) in ((8, 16), (7, 16)): g[y][x] = "Q"
        for (y, x) in ((6, 16), (5, 16), (4, 16)): g[y][x] = "s"
    return ["".join(r) for r in g]
FR = {False: grade(False), True: grade(True)}
def sprite(braco, px=18):
    gr = FR[braco]; im = Image.new("RGBA", (20 * px, 16 * px), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for y, r in enumerate(gr):
        for x, c in enumerate(r):
            if c != ".": d.rectangle([x * px, y * px, x * px + px - 1, y * px + px - 1], fill=COR.get(c, "#ff00ff"))
    return im

TIPOS = [("amarelo", (255, 200, 30), "CARTÃO AMARELO", "BRUNO · 2 DE 3", "NO 3º, VAI PARA A COORDENAÇÃO"),
         ("verde", (60, 220, 110), "CARTÃO VERDE", "ANA CLARA · +10 PONTOS", "3 VERDES NO BIMESTRE = CARTA RARA"),
         ("vermelho", (235, 50, 60), "CARTÃO VERMELHO", "DAVI · FIM DA AULA DE HOJE", "VÁ ATÉ A COORDENAÇÃO")]
DUR = 4.4
def fundo():
    a = np.zeros((H, W, 3), np.float32)
    for y in range(H): a[y] = np.array([8, 10, 30]) + np.array([12, 12, 28]) * y / H
    rng = np.random.default_rng(3)
    for x, y in zip(rng.integers(0, W, 160), rng.integers(0, H - 160, 160)): a[y:y + 2, x:x + 2] = (120, 140, 220)
    return a
FUNDO = fundo()
def glow(a, x, y, r, cor, f):
    x0, x1, y0, y1 = max(0, int(x - 2 * r)), min(W, int(x + 2 * r)), max(0, int(y - 2 * r)), min(H, int(y + 2 * r))
    yy, xx = np.mgrid[y0:y1, x0:x1]; g = np.exp(-((xx - x) ** 2 + (yy - y) ** 2) / (2 * (r * .6) ** 2)) * f
    a[y0:y1, x0:x1] += g[..., None] * np.array(cor, np.float32) * .55
def tarja(d, cx, y, s, tam, cor):
    f = ImageFont.truetype(VT, tam); w = d.textlength(s, font=f); d.rectangle([cx - w / 2 - 16, y - 6, cx + w / 2 + 16, y + tam * .86], fill=(6, 8, 20)); d.text((cx - w / 2, y - tam * .12), s, font=f, fill=cor)
def quadro(k, t):
    nome, cor, l1, l2, l3 = TIPOS[k]; a = FUNDO.copy()
    P = 10; entra = ease(cl(t / .45)); sx = int(-520 + (70 + 520) * entra); sy = H - 50 * P
    braco = t > 1.05; up = ease(cl((t - 1.05) / .35)); piscar = int(t * 10) % 37 == 0
    mx, my = mao(P); cw0, ch = 140, 196; cx, cy = sx + mx, sy + my - ch / 2 + 30 - 40 * up
    if braco: glow(a, cx, cy, 190 + 25 * math.sin(t * 8), cor, .95 * up)
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    spr = boneco(braco, piscar, P); im.paste(spr, (sx, sy), spr)
    if braco:
        giro = abs(math.cos(min(1, (t - 1.05) / .6) * math.pi * 2)) if t < 1.65 else 1.0; cw = cw0 * max(.08, giro)
        d.rectangle([cx - cw / 2 + 8, cy - ch / 2 + 8, cx + cw / 2 + 8, cy + ch / 2 + 8], fill=(0, 0, 0)); d.rectangle([cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2], fill=cor, outline=(255, 255, 255), width=5)
        if giro > .5: d.rectangle([cx - cw / 2 + 12, cy - ch / 2 + 12, cx - cw / 2 + 26, cy + ch / 2 - 40], fill=tuple(min(255, c + 60) for c in cor))   # reflexo
    if .45 < t < 1.2 and int(t * 10) % 2 == 0:      # "fiiiu": risquinhos do apito
        bx, by = sx + (7 + 21) * P + 6, sy + 21 * P
        for i, (dx, dy) in enumerate(((14, -14), (22, 0), (14, 14))): d.line([(bx + dx, by + dy), (bx + dx + 16, by + dy * 1.6)], fill=(240, 240, 255), width=4)
    if t > 1.3:
        u = ease(cl((t - 1.3) / .3)); X = 780 + int(30 * (1 - u))
        tarja(d, X + 200, 190, l1, 80, cor); tarja(d, X + 200, 295, l2, 56, (240, 240, 240))
        if t > 1.8: tarja(d, X + 200, 375, l3, 38, (90, 190, 255) if nome != "vermelho" else (255, 196, 60))
    f = ImageFont.truetype(VT, 36); s = "PROF. WELINGTON LAIGNIER"; w = d.textlength(s, font=f)
    for dx in (-3, 0, 3):
        for dy in (-3, 0, 3): d.text((1000 - w / 2 + dx, 660 + dy), s, font=f, fill=(0, 0, 0))
    d.text((1000 - w / 2, 660), s, font=f, fill=(255, 214, 40))
    return im

# --- som 8 bits: apito trinado (onda quadrada) + "plim" do cartão ---
SR = 44100
def quad(f, n, t0=0): t = (np.arange(n) + t0) / SR; return np.sign(np.sin(2 * np.pi * f * t))
def apito(dur, base=2350):
    n = int(SR * dur); t = np.arange(n) / SR; fq = base + 180 * np.sign(np.sin(2 * np.pi * 28 * t))   # trinado (a bolinha do apito)
    ph = np.cumsum(fq) / SR; s = np.sign(np.sin(2 * np.pi * ph)) * .16; env = np.minimum(1, t / .01) * np.minimum(1, (dur - t) / .03); return s * env
def nota(f, dur, vol=.14): n = int(SR * dur); t = np.arange(n) / SR; return quad(f, n) * vol * np.exp(-t * 6)
def som(k):
    a = np.zeros(int(SR * DUR))
    def put(t, s): i = int(SR * t); a[i:i + len(s)] += s[:len(a) - i]
    put(.45, apito(.22)); put(.75, apito(.45))                      # "priii-priiiiii"
    if k == 0: put(1.1, nota(660, .12)); put(1.22, nota(880, .18))
    if k == 1: [put(1.1 + i * .09, nota(f, .14)) for i, f in enumerate((523, 659, 784, 1047))]
    if k == 2: put(1.1, nota(196, .45, .18)); put(1.3, nota(147, .5, .18))
    return a

if __name__ == "__main__":
    N = int(DUR * FPS); aud = []
    ff = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "/tmp/arb_img.mp4"], stdin=subprocess.PIPE)
    for k in range(3):
        for i in range(N): ff.stdin.write(quadro(k, i / FPS).tobytes())
        aud.append(som(k))
    ff.stdin.close(); ff.wait()
    x = np.clip(np.concatenate(aud), -1, 1); w = wave.open("/tmp/arb.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", "/tmp/arb_img.mp4", "-i", "/tmp/arb.wav", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "/tmp/Arbitro - previa.mp4"], check=True)
    for k, t in ((0, 2.5), (1, 2.5), (2, 1.3)): quadro(k, t).save(f"/tmp/arb_{k}.png")
    print("ok")

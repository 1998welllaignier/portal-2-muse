"""🧑‍⚖️ O professor Welington em pixel art de árbitro (28/11/2026), desenhado à mão a partir da foto dele:
cabelo preto penteado para trás, sobrancelhas grossas, barba cheia, sorriso; camisa preta de juiz, apito na boca.
boneco(braco, piscar, P) → imagem RGBA (busto, do peito para cima)."""
from PIL import Image, ImageDraw
CORES = {"K": (14, 12, 18), "H": (24, 20, 28), "h": (78, 70, 92), "S": (236, 170, 140), "s": (206, 132, 106), "d": (168, 100, 80),
         "L": (250, 204, 178), "B": (36, 26, 24), "b": (70, 50, 44), "E": (22, 16, 20), "W": (250, 246, 240), "Y": (30, 22, 22),
         "M": (176, 86, 74), "Q": (20, 20, 26), "q": (44, 44, 56), "A": (255, 200, 30), "P": (196, 204, 216), "p": (120, 128, 142)}
CABECA = [
"..........KKKKKKKKKK..........",
"........KKHHHhhhHHHHKK........",
"........KHHHhhHHHHHHHK........",
".......KHHhHHHHHhhHHHHK.......",
"......KHHHHHHhHHHHHHhHHK......",
"......KHHHHHHHHHHHHHHHHK......",
".....KHHHHHHHHHHHHHHHHHHK.....",
".....KHHHHSSSSSSSSSSHHHHK.....",
".....KHHHSSLLLLSSSSSSHHHK.....",
".....KHHSSLLLLLSSSSSSSHHK.....",
".....KHHSSSSSSSSSSSSSSHHK.....",
".....KHKKKKKSSSSSSKKKKKHK.....",
".....KHSSSSSSSSSSSSSSSSSK.....",
"....KSKSWEEWSSSSSSWEEWSSKSK...",
"....KSKSSEESSSSSSSSEESSSKsK...",
"....KSKSSSSSSSdSSSSSSSSSKsK...",
".....KKSSSSSSSdSSSSSSSSsKK....",
"......KSSSSSSdSSdSSSSSssK.....",
"......KBSSSSSSddSSSSSSsBK.....",
"......KBBSSBBBBBBBBSSSBBK.....",
"......KBBBBBBBBBBBBBBBBBK.....",
"......KBBBBMMMMMMMMBBBBBK.....",
"......KBBBBMWWWWWWMBBBBBK.....",
"......KBBBBBMMMMMMBBBBBBK.....",
".......KBBBBBBBBBBBBBBBK......",
".......KBBBBBbBBBBbBBBBK......",
"........KBBBBBBBBBBBBBK.......",
".........KBBBBBBBBBBBK........",
"..........KKBBBBBBBKK.........",
"............KKKKKKK..........."]
PISCA = {13: "....KSKSSKKSSSSSSSSKKSSSKSK...", 14: "....KSKSSSSSSSSSSSSSSSSSKsK..."}
def boneco(braco=False, piscar=False, P=10):
    GW, GH = 46, 58; im = Image.new("RGBA", (GW * P, GH * P), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    def px(x, y, c): d.rectangle([x * P, y * P, x * P + P - 1, y * P + P - 1], fill=CORES[c])
    def ret(x0, y0, x1, y1, c): d.rectangle([x0 * P, y0 * P, (x1 + 1) * P - 1, (y1 + 1) * P - 1], fill=CORES[c])
    OX = 7   # cabeça centrada sobre o tronco
    # pescoço
    ret(OX + 12, 28, OX + 18, 33, "s"); ret(OX + 13, 28, OX + 17, 31, "S")
    # tronco (camisa preta de árbitro, ombros largos)
    for y in range(32, 58):
        larg = min(17, 8 + (y - 32) * 3); ret(OX + 15 - larg, y, OX + 15 + larg, y, "Q")
        ret(OX + 15 - larg, y, OX + 15 - larg, y, "K"); ret(OX + 15 + larg, y, OX + 15 + larg, y, "K")
    for y in range(36, 58): ret(OX + 3, y, OX + 4, y, "q"); ret(OX + 26, y, OX + 27, y, "q")   # brilho do tecido
    # gola branca em V e listras amarelas nos ombros
    for i in range(5): ret(OX + 11 + i, 32 + i, OX + 11 + i, 32 + i, "W"); ret(OX + 19 - i, 32 + i, OX + 19 - i, 32 + i, "W")
    ret(OX + 5, 35, OX + 9, 35, "A"); ret(OX + 21, 35, OX + 25, 35, "A")
    ret(OX + 22, 42, OX + 25, 45, "A"); ret(OX + 23, 43, OX + 24, 44, "Q")   # emblema
    # cordinha do apito (do pescoço até a boca, do lado direito)
    for (x, y) in ((OX + 19, 31), (OX + 20, 30), (OX + 21, 29), (OX + 22, 28), (OX + 22, 27), (OX + 21, 26), (OX + 20, 25), (OX + 19, 24)): px(x, y, "p")
    # cabeça
    for y, r in enumerate(CABECA):
        if piscar and y in PISCA: r = PISCA[y]
        for x, c in enumerate(r):
            if c != ".": px(OX + x, y, c)
    # apito no canto da boca
    ret(OX + 18, 21, OX + 21, 22, "P"); ret(OX + 18, 22, OX + 21, 22, "p"); px(OX + 21, 21, "W")
    # braço direito (da tela): levantado segurando o cartão, ou para baixo
    if braco:
        for y in range(25, 37): ret(OX + 31, y, OX + 34, y, "Q")                 # manga até o cotovelo (sobe do ombro)
        ret(OX + 30, 25, OX + 30, 36, "K"); ret(OX + 35, 25, OX + 35, 36, "K")
        ret(OX + 31, 13, OX + 34, 24, "S"); ret(OX + 31, 13, OX + 31, 24, "s"); ret(OX + 30, 13, OX + 30, 24, "K"); ret(OX + 35, 13, OX + 35, 24, "K")
        ret(OX + 30, 8, OX + 35, 12, "S"); ret(OX + 30, 8, OX + 35, 8, "s"); ret(OX + 29, 8, OX + 29, 12, "K"); ret(OX + 36, 8, OX + 36, 12, "K")   # mão
    return im
def mao(P=10, OX=7):   # onde fica a mão (para o cartão), em pixels da imagem
    return ((OX + 32.5) * P, 8 * P)
if __name__ == "__main__":
    a = boneco(True); b = boneco(False, True); s = Image.new("RGBA", (a.width * 2 + 40, a.height), (30, 30, 50, 255)); s.paste(a, (0, 0), a); s.paste(b, (a.width + 40, 0), b); s.save("/tmp/boneco.png")

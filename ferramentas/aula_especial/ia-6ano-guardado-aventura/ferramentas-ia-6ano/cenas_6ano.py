#!/usr/bin/env python3
"""🚪 Cenas do 💡 Para começar do 6º ano (aula especial "Quem inventou a IA?" · as peças perdidas). Estilo B (linha clara):
contorno preto, cores vivas e chapadas, sombras sólidas, cena em planos.
  1. "O corredor das portas do tempo" (âncora: 1º parágrafo): o corredor do Museu da IA à noite, com 9 portas do tempo em arco
     (cada uma com o seu redemoinho, o ano e o símbolo); as 8 peças brilhando, escondidas nas portas; o Cronobô DESMONTADO
     (peito vazio) fazendo "bip-bop?", o radar de peças apitando e o relógio "abre às 8h".
  2. "Receita e programa" (âncora: 2º parágrafo): comparação lado a lado — a receita de bolo (passos numerados) e o programa
     do Cronobô (ordens numeradas) — "a mesma ideia: ordens em sequência"; embaixo, o ✘ da ordem trocada.
  3. "A IA também erra" (âncora: 3º parágrafo): dois quadros do vídeo (o Cronobô fala "Ada Lovelace inventou o celular!" →
     "Confira a fonte"), ligados por seta, com as etiquetas por código.
A 🎬 cena de abertura (âncora vazia, da 🎨 Ilustrações) fica sempre em 1º lugar, se existir.
Uso: python3 ferramentas/aula_especial/ia-6ano/cenas_6ano.py   ·   Professor Welington Laignier · 30/11/2026"""
import json, math, os, re, unicodedata

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
AID = "informatica-6ano-ia"
ARQ = os.path.join(RAIZ, "dados/ilustracoes", AID + ".js")
MOD7 = os.path.join(RAIZ, "dados/ilustracoes/informatica-7ano-ia.js")
F = "Inter, 'Segoe UI', Arial, sans-serif"
TINTA = "#1c1f22"


def t(x, y, s, size=26, w=800, fill=TINTA, anchor="middle", extra=""):
    return f'<text x="{x}" y="{y}" font-family="{F}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}" {extra}>{s}</text>'


def caixa(x, y, w, h, fill, r=14, sw=5, sombra=True, stroke=TINTA, extra=""):
    s = f'<rect x="{x+7}" y="{y+7}" width="{w}" height="{h}" rx="{r}" fill="#000" opacity=".25"/>' if sombra else ""
    return s + f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'


def brilho(cx, cy, r, cor="#fde047"):
    """Estrelinha de brilho (4 pontas) em Estilo B."""
    p = f"M{cx} {cy-r} Q{cx+r*.18} {cy-r*.18} {cx+r} {cy} Q{cx+r*.18} {cy+r*.18} {cx} {cy+r} Q{cx-r*.18} {cy+r*.18} {cx-r} {cy} Q{cx-r*.18} {cy-r*.18} {cx} {cy-r}Z"
    return f'<path d="{p}" fill="{cor}" stroke="{TINTA}" stroke-width="2.5" stroke-linejoin="round"/>'


# =====================================================================================================
# 1 · O CORREDOR DAS PORTAS DO TEMPO
# =====================================================================================================
def corredor():
    W, H = 1536, 1000
    out = []
    A = out.append
    A('<defs><clipPath id="pt6-cro"><rect x="560" y="560" width="300" height="380" rx="20"/></clipPath>'
      '<marker id="pt6-seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#fde047" stroke="#1c1f22" stroke-width="1"/></marker></defs>')
    # ---------- FUNDO: parede do corredor ----------
    A(f'<rect width="{W}" height="{H}" rx="28" fill="#1e1b4b"/>')
    A(f'<rect x="0" y="0" width="{W}" height="660" rx="28" fill="#2b2770"/>')
    A(caixa(40, 26, 520, 90, "#fbbf24", r=16, sw=6))
    A(t(300, 66, "🏛️ MUSEU DA IA", 38, 900))
    A(t(300, 102, "o corredor das portas do tempo", 23, 800, "#422006"))
    # relógio (meia-noite) e a placa "abre às 8h"
    CX, CY = 1180, 78
    A(f'<circle cx="{CX}" cy="{CY}" r="54" fill="#000" opacity=".25" transform="translate(6 6)"/><circle cx="{CX}" cy="{CY}" r="54" fill="#fff7ed" stroke="#1c1f22" stroke-width="7"/>')
    for h in range(12):
        a = math.radians(h * 30)
        A(f'<line x1="{CX + 41 * math.sin(a):.1f}" y1="{CY - 41 * math.cos(a):.1f}" x2="{CX + 48 * math.sin(a):.1f}" y2="{CY - 48 * math.cos(a):.1f}" stroke="#1c1f22" stroke-width="{5 if h % 3 == 0 else 3}"/>')
    A(f'<line x1="{CX}" y1="{CY}" x2="{CX}" y2="{CY-28}" stroke="#1c1f22" stroke-width="8" stroke-linecap="round"/><line x1="{CX}" y1="{CY}" x2="{CX}" y2="{CY-40}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><circle cx="{CX}" cy="{CY}" r="6" fill="#1c1f22"/>')
    A(caixa(1262, 40, 230, 46, "#fde047", r=10, sw=4))
    A(t(1377, 72, "ABRE ÀS 8H", 24, 900))
    A(t(1377, 120, "agora: meia-noite!", 22, 900, "#fde68a"))
    # ---------- PLANO MÉDIO: as 9 portas do tempo ----------
    PORTAS = [("1843", "⚙️", "#f59e0b"), ("1943", "⚡", "#22c55e"), ("1950", "💬", "#3b82f6"), ("1956", "🏷️", "#a855f7"), ("1958", "🔁", "#ec4899"),
              ("❄️", "☃️", "#38bdf8"), ("1997", "♞", "#ef4444"), ("2009", "👁️", "#06b6d4"), ("hoje", "🔊", "#eab308")]
    PW, PH, Y0 = 138, 270, 220
    passo = (W - 80 - PW) / 8
    PECA_EM = {0: "🗂️", 1: "⚡", 2: "💬", 3: "🏷️", 4: "🔁", 6: "♞", 7: "👁️", 8: "🔊"}
    for i, (ano, ic, cor) in enumerate(PORTAS):
        x = 40 + i * passo
        cx = x + PW / 2
        A(f'<path d="M{x+7} {Y0+PH+7} L{x+7} {Y0+70+7} A{PW/2} {PW/2} 0 0 1 {x+PW+7} {Y0+70+7} L{x+PW+7} {Y0+PH+7} Z" fill="#000" opacity=".3"/>')
        A(f'<path d="M{x} {Y0+PH} L{x} {Y0+70} A{PW/2} {PW/2} 0 0 1 {x+PW} {Y0+70} L{x+PW} {Y0+PH} Z" fill="#0b1026" stroke="{TINTA}" stroke-width="6"/>')
        # redemoinho do tempo (anéis)
        for k, rr in enumerate((52, 40, 28, 16)):
            A(f'<path d="M{cx - rr} {Y0+150} A{rr} {rr} 0 1 1 {cx} {Y0+150+rr}" fill="none" stroke="{cor}" stroke-width="{7 - k}" stroke-linecap="round" opacity="{0.95 - k*0.15:.2f}"/>')
        # moldura dourada e placa do ano
        A(f'<path d="M{x-8} {Y0+PH} L{x-8} {Y0+70} A{PW/2+8} {PW/2+8} 0 0 1 {x+PW+8} {Y0+70} L{x+PW+8} {Y0+PH}" fill="none" stroke="#a16207" stroke-width="8"/>')
        A(caixa(cx - 52, Y0 - 34, 104, 40, cor, r=10, sw=4))
        A(t(cx, Y0 - 6, ano, 23 if ano != "❄️" else 22, 900, "#fff" if cor not in ("#eab308", "#22c55e", "#38bdf8") else TINTA))
        A(f'<circle cx="{cx}" cy="{Y0+234}" r="24" fill="#fff" stroke="{TINTA}" stroke-width="3"/>' + t(cx, Y0 + 245, ic, 28, 400))
        if i in PECA_EM:   # a peça perdida brilha dentro da porta
            A(f'<circle cx="{cx}" cy="{Y0+150}" r="26" fill="#fde047" opacity=".35"/>')
            A(f'<rect x="{cx-22}" y="{Y0+132}" width="44" height="36" rx="8" fill="{cor}" stroke="{TINTA}" stroke-width="4" transform="rotate({(-12, 10, -8, 14, -10, 0, 8, -14, 12)[i]} {cx} {Y0+150})"/>')
            A(t(cx, Y0 + 160, PECA_EM[i], 22, 400))
            A(brilho(cx + 36, Y0 + 116, 11))
        else:              # a porta do inverno: neve, sem peça
            for (sx, sy) in ((-30, 110), (20, 128), (-8, 180), (32, 196), (-36, 214)):
                A(t(cx + sx, Y0 + sy, "❄", 20, 400, "#e0f2fe"))
    A(t(W / 2, 560, "9 portas, 8 peças perdidas (uma porta só tem neve)", 24, 800, "#fde68a"))
    # ---------- CHÃO ----------
    A(f'<path d="M0 660 L{W} 660 L{W} {H-28} Q{W} {H} {W-28} {H} L28 {H} Q0 {H} 0 {H-28} Z" fill="#4c1d95"/>')
    for k in range(-10, 30):
        A(f'<line x1="{W/2 + k*64:.0f}" y1="660" x2="{W/2 + (k-12)*150:.0f}" y2="{H}" stroke="#3b0f7a" stroke-width="3"/>')
    A(f'<rect x="0" y="652" width="{W}" height="14" fill="#2e1065"/>')
    A(f'<path d="M380 {H} L560 660 L976 660 L1156 {H} Z" fill="#b91c1c" opacity=".85"/>')   # tapete vermelho
    A(f'<path d="M400 {H} L566 668 L970 668 L1136 {H}" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="14 10"/>')
    # ---------- PRIMEIRO PLANO: o Cronobô desmontado ----------
    A('<ellipse cx="710" cy="945" rx="140" ry="18" fill="#000" opacity=".3"/>')
    A('<image href="img/especial-ia/pioneiros/cronobo0.webp" x="560" y="560" width="300" height="380" preserveAspectRatio="xMidYMax meet" clip-path="url(#pt6-cro)"/>')
    A(t(712, 976, "o Cronobô, sem as peças do peito", 22, 800, "#fde68a"))
    # balão "bip-bop?"
    A(caixa(866, 600, 210, 84, "#fff", r=30, sw=5))
    A('<path d="M880 670 L838 704 L912 676 Z" fill="#fff" stroke="#1c1f22" stroke-width="5" stroke-linejoin="round"/><rect x="876" y="664" width="40" height="12" fill="#fff"/>')
    A(t(971, 653, "bip-bop?", 34, 900, "#7c3aed"))
    # parafusos e molas no chão (do tombo)
    for (bx, by, r) in ((470, 900, 20), (520, 940, -30), (940, 920, 10), (995, 950, 45)):
        A(f'<g transform="rotate({r} {bx} {by})"><rect x="{bx-6}" y="{by-18}" width="12" height="30" rx="3" fill="#94a3b8" stroke="{TINTA}" stroke-width="3"/><rect x="{bx-11}" y="{by-22}" width="22" height="9" rx="3" fill="#cbd5e1" stroke="{TINTA}" stroke-width="3"/></g>')
    A('<path d="M1040 880 q10 -14 20 0 q10 14 20 0 q10 -14 20 0" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>')
    # ---------- PRIMEIRO PLANO: o radar de peças ----------
    A(caixa(150, 700, 250, 200, "#111827", r=24, sw=6))
    A('<circle cx="275" cy="790" r="74" fill="#052e16" stroke="#22c55e" stroke-width="4"/><circle cx="275" cy="790" r="48" fill="none" stroke="#22c55e" stroke-width="2" opacity=".7"/><circle cx="275" cy="790" r="22" fill="none" stroke="#22c55e" stroke-width="2" opacity=".7"/>')
    A('<path d="M275 790 L338 752 A74 74 0 0 1 349 790 Z" fill="#22c55e" opacity=".45"/><line x1="275" y1="790" x2="338" y2="752" stroke="#86efac" stroke-width="4"/>')
    for (dx, dy) in ((310, 760), (240, 820), (300, 830), (250, 755)):
        A(f'<circle cx="{dx}" cy="{dy}" r="7" fill="#fde047" stroke="{TINTA}" stroke-width="2"/>')
    A(t(275, 888, "📡 radar de peças", 20, 900, "#86efac"))
    for k in range(3):
        A(f'<path d="M{410 + k*16} {740 - k*6} q 14 30 0 60" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>')
    A(t(470, 720, "pi! pi! pi!", 24, 900, "#fde047", "start"))
    A(t(275, 940, "apita mais forte perto de cada peça", 18, 800, "#fde68a"))
    # ---------- etiqueta com a missão ----------
    A(caixa(1150, 760, 340, 120, "#fff", r=20, sw=5))
    A(t(1320, 806, "🧩 Missão:", 26, 900, "#7c3aed"))
    A(t(1320, 844, "achar as 8 peças", 26, 900))
    A(t(1320, 872, "antes das 8h!", 22, 800, "#b91c1c"))
    A(f'<path d="M1170 770 Q 1080 640 {40 + 0*passo + PW/2 + 1250} 520" fill="none" stroke="#fde047" stroke-width="0"/>')
    rot = ("O corredor do Museu da IA à meia-noite. Na parede, 9 portas do tempo em arco, cada uma com um redemoinho colorido e a placa do ano: "
           "1843, 1943, 1950, 1956, 1958, a porta do inverno (só com neve), 1997, 2009 e hoje. Dentro de 8 portas brilha uma peça perdida do Cronobô: "
           "programa, neurônio, pergunta, nome IA, exemplos, estratégia, olhos e voz. No tapete vermelho, o Cronobô, com o peito vazio, diz: bip-bop? "
           "Em volta, parafusos e uma mola do tombo. À esquerda, o radar de peças apita: pi! pi! pi! À direita, a missão: achar as 8 peças antes das 8h. "
           "No alto, o relógio na meia-noite e a placa: abre às 8h.")
    svg = f'<svg role="img" aria-label="{rot}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">' + "".join(out) + '</svg>'
    return {"missao": "ae", "pagina": "comecar", "ancora": "Você acabou de ver o Cronobô tropeçar", "rotulo": "O corredor das portas do tempo",
            "html": '<figure class="cena-ia">' + svg + '<figcaption>Atrás de cada porta do tempo, uma época. Em 8 delas, uma peça perdida do Cronobô.</figcaption></figure>'}


# =====================================================================================================
# 2 · RECEITA E PROGRAMA (lado a lado)
# =====================================================================================================
def receita():
    W, H = 1536, 900
    out = []
    A = out.append
    A('<defs><marker id="rp6-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="#1c1f22"/></marker></defs>')
    A(f'<rect width="{W}" height="{H}" rx="28" fill="#f8fafc"/>')
    A(t(768, 64, "Programa = ordens em sequência, como uma receita", 42, 900))
    LADOS = [("🍰 A receita do bolo", "#f59e0b", "#fffbeb", [("🥣", "Pegar a tigela"), ("🥚", "Pôr os ingredientes"), ("🥄", "Mexer a massa"), ("🔥", "Assar o bolo")]),
             ("🤖 O programa do Cronobô", "#3b82f6", "#eff6ff", [("🚶", "Andar até a porta"), ("🚪", "Abrir a porta"), ("🧩", "Pegar a peça"), ("↩️", "Voltar ao museu")])]
    for k, (tit, cor, fundo, passos) in enumerate(LADOS):
        X = 60 + k * 738
        A(caixa(X, 100, 678, 560, fundo, r=26, sw=6, stroke=cor))
        A(f'<rect x="{X}" y="100" width="678" height="68" rx="26" fill="{cor}" stroke="{cor}" stroke-width="6"/><rect x="{X}" y="140" width="678" height="28" fill="{cor}"/>')
        A(t(X + 339, 146, tit, 32, 900, "#fff"))
        for i, (ic, txt) in enumerate(passos):
            yy = 196 + i * 112
            A(caixa(X + 40, yy, 598, 92, "#fff", r=18, sw=4))
            A(f'<circle cx="{X + 92}" cy="{yy + 46}" r="30" fill="{cor}" stroke="{TINTA}" stroke-width="4"/>' + t(X + 92, yy + 58, str(i + 1), 32, 900, "#fff"))
            A(t(X + 160, yy + 60, ic, 40, 400))
            A(t(X + 206, yy + 58, txt, 30, 800, TINTA, "start"))
            if i < 3:
                A(f'<line x1="{X + 339}" y1="{yy + 96}" x2="{X + 339}" y2="{yy + 114}" stroke="{TINTA}" stroke-width="5" marker-end="url(#rp6-t)"/>')
    A(caixa(728, 330, 80, 80, "#22c55e", r=40, sw=5))
    A(t(768, 384, "=", 52, 900, "#fff"))
    # embaixo: o ✘ da ordem trocada
    A(caixa(60, 690, 1416, 180, "#fee2e2", r=24, sw=6, stroke="#dc2626"))
    A(t(110, 748, "✘ Se a ordem muda, tudo dá errado:", 32, 900, "#7f1d1d", "start"))
    for i, (ic, txt) in enumerate([("🔥", "assar"), ("🥄", "mexer"), ("🥣", "tigela"), ("🥚", "ingredientes")]):
        x = 110 + i * 262
        A(caixa(x, 774, 228, 70, "#fff", r=14, sw=4, sombra=False, stroke="#dc2626"))
        A(t(x + 114, 820, f"{ic} {txt}", 24, 800, "#7f1d1d"))
        if i < 3:
            A(f'<line x1="{x + 230}" y1="809" x2="{x + 258}" y2="809" stroke="#dc2626" stroke-width="5" marker-end="url(#rp6-t)"/>')
    A(t(1340, 790, "🤢", 58, 400))
    A(t(1340, 850, "bolo cru e queimado!", 22, 900, "#7f1d1d"))
    rot = ("Comparação lado a lado. À esquerda, a receita do bolo em 4 passos numerados: 1 pegar a tigela, 2 pôr os ingredientes, 3 mexer a massa, 4 assar o bolo. "
           "À direita, o programa do Cronobô em 4 ordens numeradas: 1 andar até a porta, 2 abrir a porta, 3 pegar a peça, 4 voltar ao museu. No meio, um sinal de igual: "
           "programa é uma lista de ordens em sequência, como uma receita. Embaixo, em vermelho: se a ordem muda (assar, mexer, tigela, ingredientes), tudo dá errado: bolo cru e queimado.")
    svg = f'<svg role="img" aria-label="{rot}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">' + "".join(out) + '</svg>'
    return {"missao": "ae", "pagina": "comecar", "ancora": "Cada peça deu um poder ao Cronobô", "rotulo": "Receita e programa",
            "html": '<figure class="cena-ia">' + svg + '<figcaption>Receita e programa: os dois são ordens em sequência. Trocou a ordem? Deu errado!</figcaption></figure>'}


# =====================================================================================================
# 3 · A IA TAMBÉM ERRA (dois quadros do vídeo, com etiquetas por código)
# =====================================================================================================
def erra():
    W, H = 1536, 700
    out = []
    A = out.append
    A('<defs><clipPath id="ie6-a"><rect x="60" y="110" width="640" height="330" rx="18"/></clipPath><clipPath id="ie6-b"><rect x="836" y="110" width="640" height="330" rx="18"/></clipPath>'
      '<marker id="ie6-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="#1c1f22"/></marker></defs>')
    A(f'<rect width="{W}" height="{H}" rx="28" fill="#f8fafc"/>')
    A(t(768, 66, "A IA ajuda, mas também erra: quem confere é você!", 40, 900))
    for k, (img, cl, cor, num, tit, sub) in enumerate([("alucinacao", "ie6-a", "#dc2626", "1", "A IA também erra", "Ada inventou o celular? ERRADO!"),
                                                       ("confira", "ie6-b", "#15803d", "2", "Quem confere é você", "num site confiável, que diz quem escreveu")]):
        X = 60 + k * 776
        A(caixa(X, 110, 640, 330, "#0b1026", r=18, sw=6, stroke=cor))
        A(f'<image href="img/especial-ia/cenas/{img}.webp" x="{X}" y="110" width="640" height="330" preserveAspectRatio="xMidYMid slice" clip-path="url(#{cl})"/>')
        A(f'<rect x="{X}" y="110" width="640" height="330" rx="18" fill="none" stroke="{cor}" stroke-width="7"/>')
        A(caixa(X, 470, 640, 150, "#fff", r=20, sw=5, stroke=cor))
        A(f'<circle cx="{X + 60}" cy="{545}" r="36" fill="{cor}" stroke="{TINTA}" stroke-width="4"/>' + t(X + 60, 559, num, 40, 900, "#fff"))
        A(t(X + 116, 534, tit, 34, 900, cor, "start"))
        A(t(X + 116, 578, sub, 24, 800, "#334155", "start"))
    A(f'<line x1="712" y1="275" x2="822" y2="275" stroke="{TINTA}" stroke-width="9" stroke-linecap="round" marker-end="url(#ie6-t)"/>')
    rot = ("Dois quadros ligados por uma seta. 1, em vermelho: o Cronobô, no corredor do museu, diz que Ada Lovelace inventou o celular em 1843; está errado, a IA também erra. "
           "2, em verde: o Cronobô com a placa Confira a fonte e um X vermelho; quem confere é você, num site confiável, que diz quem escreveu.")
    svg = f'<svg role="img" aria-label="{rot}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">' + "".join(out) + '</svg>'
    return {"missao": "ae", "pagina": "comecar", "ancora": "Mas cuidado: a IA também erra", "rotulo": "A IA também erra",
            "html": '<figure class="cena-ia">' + svg + '<figcaption>O próprio Cronobô errou! A IA ajuda, mas quem confere é você.</figcaption></figure>'}


if __name__ == "__main__":
    s7 = open(MOD7, encoding="utf-8").read()
    defs = json.loads(s7[s7.index("{"):s7.rindex("}") + 1])["defs"]
    novas = [corredor(), receita(), erra()]
    if os.path.exists(ARQ):
        s = open(ARQ, encoding="utf-8").read()
        d = json.loads(s[s.index("{"):s.rindex("}") + 1])
    else:
        d = {"defs": defs, "figuras": []}
    abertura = [f for f in d["figuras"] if f.get("ancora") == ""]   # 🎬 cena de abertura (🎨 Ilustrações) sempre no topo
    outras = [f for f in d["figuras"] if f.get("ancora") != "" and f["ancora"] not in {n["ancora"] for n in novas}]
    d["figuras"] = abertura + novas + outras
    cab = '/* 🚪 Ilustrações do "Para começar" da aula especial "Quem inventou a IA?" (6º ano · as peças perdidas), 30/11/2026. Geradas por ferramentas/aula_especial/ia-6ano/cenas_6ano.py. Professor Welington Laignier. */\nPORTAL.registrarIlustracoes("' + AID + '", '
    open(ARQ, "w", encoding="utf-8").write(cab + json.dumps(d, ensure_ascii=False) + ");\n")
    for n in novas:
        nome = re.sub(r"\W+", "_", unicodedata.normalize("NFKD", n["rotulo"].lower()).encode("ascii", "ignore").decode())
        svg = n["html"][n["html"].index("<svg"):n["html"].index("</svg>") + 6]
        open(os.path.join(os.path.dirname(__file__), nome + ".svg"), "w", encoding="utf-8").write(svg)
    print("ok:", [f["rotulo"] for f in d["figuras"]])

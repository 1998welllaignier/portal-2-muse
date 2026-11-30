#!/usr/bin/env python3
"""🏛️ Cena do 7º ano (aula especial "Quem inventou a IA?"): o corredor do Museu da IA à noite, com a linha do tempo
pendurada no varal, as placas verdadeiras em ordem e as 3 placas de MITO carimbadas indo para a lixeira.
Estilo B (linha clara): contorno preto, cores vivas e chapadas, sombras sólidas. Cena em planos:
fundo (parede, janelas com chuva e raio, relógio) · plano médio (varal com as placas) · primeiro plano (Cronobô, lixeira, semáforo).
Gera o html da figura e grava como 2ª figura em dados/ilustracoes/informatica-7ano-ia.js (âncora: 1ª frase do Para começar).
Uso: python3 ferramentas/aula_especial/ia-7ano/cena_linha_do_tempo.py   ·   Professor Welington Laignier · 30/11/2026"""
import json, math, os, re

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
ARQ = os.path.join(RAIZ, "dados/ilustracoes/informatica-7ano-ia.js")
F = "Inter, 'Segoe UI', Arial, sans-serif"
TINTA = "#1c1f22"
W, H = 1536, 1000

def t(x, y, s, size=26, w=800, fill=TINTA, anchor="middle", extra=""):
    return f'<text x="{x}" y="{y}" font-family="{F}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}" {extra}>{s}</text>'

def caixa(x, y, w, h, fill, r=14, sw=5, sombra=True, stroke=TINTA, extra=""):
    s = f'<rect x="{x+7}" y="{y+7}" width="{w}" height="{h}" rx="{r}" fill="#000" opacity=".25"/>' if sombra else ""
    return s + f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'

out = []
A = out.append
# ---------- defs próprios (ids com prefixo lt7- para não colidir) ----------
A('<defs><clipPath id="lt7-cro"><rect x="70" y="560" width="300" height="360" rx="20"/></clipPath>'
  '<marker id="lt7-seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#fde047" stroke="#1c1f22" stroke-width="1"/></marker>'
  '<marker id="lt7-tempo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#fff"/></marker></defs>')
# ---------- FUNDO: parede do corredor à noite ----------
A(f'<rect width="{W}" height="{H}" rx="28" fill="#1e1b4b"/>')
A(f'<rect x="0" y="0" width="{W}" height="690" rx="28" fill="#312e81"/>')
for i in range(0, W, 128):   # painéis de madeira escura na parede
    A(f'<rect x="{i+6}" y="430" width="116" height="250" rx="6" fill="#3b3794" stroke="#24215f" stroke-width="3"/>')
A(f'<rect x="0" y="420" width="{W}" height="14" fill="#a16207" stroke="{TINTA}" stroke-width="3"/>')   # moldura (rodameio)
# janelas com chuva, lua atrás das nuvens e o raio
for jx in (560, 900):
    A(caixa(jx, 40, 220, 150, "#0b1026", r=10, sw=6))
    A(f'<line x1="{jx+110}" y1="40" x2="{jx+110}" y2="190" stroke="{TINTA}" stroke-width="6"/><line x1="{jx}" y1="115" x2="{jx+220}" y2="115" stroke="{TINTA}" stroke-width="6"/>')
    for k in range(9):
        x0 = jx + 14 + k * 23
        A(f'<line x1="{x0}" y1="{52 + (k % 3) * 9}" x2="{x0 - 9}" y2="{80 + (k % 3) * 9}" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" opacity=".8"/>')
        A(f'<line x1="{x0 + 6}" y1="{128 + (k % 2) * 12}" x2="{x0 - 3}" y2="{156 + (k % 2) * 12}" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" opacity=".8"/>')
A('<circle cx="1080" cy="78" r="22" fill="#fef9c3" stroke="#1c1f22" stroke-width="3"/><ellipse cx="1060" cy="92" rx="40" ry="16" fill="#64748b" stroke="#1c1f22" stroke-width="3"/>')
A('<path d="M640 46 L612 104 L638 104 L616 170 L672 92 L644 92 L666 46 Z" fill="#fde047" stroke="#1c1f22" stroke-width="4" stroke-linejoin="round"/>')   # raio
A(t(675, 178, "⚡ o raio", 20, 800, "#fde047", "start"))
# relógio de parede "abre às 8h"
A('<circle cx="1330" cy="110" r="70" fill="#000" opacity=".25" transform="translate(6 6)"/><circle cx="1330" cy="110" r="70" fill="#fff7ed" stroke="#1c1f22" stroke-width="7"/>')
for h in range(12):
    a = math.radians(h * 30)
    A(f'<line x1="{1330 + 56 * math.sin(a):.1f}" y1="{110 - 56 * math.cos(a):.1f}" x2="{1330 + 64 * math.sin(a):.1f}" y2="{110 - 64 * math.cos(a):.1f}" stroke="#1c1f22" stroke-width="{5 if h % 3 == 0 else 3}"/>')
A('<line x1="1330" y1="110" x2="1312" y2="141" stroke="#1c1f22" stroke-width="8" stroke-linecap="round"/><line x1="1330" y1="110" x2="1330" y2="56" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="1330" cy="110" r="7" fill="#1c1f22"/>')
A(caixa(1240, 192, 180, 44, "#fde047", r=10, sw=4))
A(t(1330, 223, "ABRE ÀS 8H", 24, 900))
# título do museu (placa dourada na parede)
A(caixa(40, 34, 470, 96, "#fbbf24", r=16, sw=6))
A(t(275, 76, "🏛️ MUSEU DA IA", 38, 900))
A(t(275, 112, "a linha do tempo do corredor", 24, 700, "#422006"))
# luminárias do teto (cones de luz sólidos e suaves)
for lx in (190, 520, 860, 1190):
    A(f'<path d="M{lx-24} 0 L{lx+24} 0 L{lx+150} 420 L{lx-150} 420 Z" fill="#fef3c7" opacity=".07"/>')
# ---------- PLANO MÉDIO: varal com as 9 placas verdadeiras ----------
x0, x1, yv = 70, 1466, 270
A(f'<path d="M{x0} {yv} Q {W/2} {yv+60} {x1} {yv}" fill="none" stroke="#e7e5e4" stroke-width="6"/>')
A(f'<circle cx="{x0}" cy="{yv}" r="12" fill="#a8a29e" stroke="{TINTA}" stroke-width="4"/><circle cx="{x1}" cy="{yv}" r="12" fill="#a8a29e" stroke="{TINTA}" stroke-width="4"/>')
PLACAS = [("1843", "⚙️", ["1º programa"], "#f59e0b"), ("1943", "⚡", ["neurônio", "artificial"], "#22c55e"), ("1950", "💬", ["jogo de", "Turing"], "#3b82f6"),
          ("1956", "🏷️", ["nome:", "IA"], "#a855f7"), ("1958", "🔁", ["aprende com", "exemplos"], "#ec4899"), ("❄️", "☃️", ["inverno", "da IA"], "#38bdf8"),
          ("1997", "♞", ["Deep Blue", "no xadrez"], "#ef4444"), ("2009", "🖼️", ["milhões", "de fotos"], "#06b6d4"), ("2022", "📱", ["assistentes", "de IA"], "#eab308")]
PW, PH = 140, 172
n = len(PLACAS)
for i, (ano, ic, txt, cor) in enumerate(PLACAS):
    cx = x0 + 70 + i * (x1 - x0 - 140) / (n - 1)
    u = (cx - x0) / (x1 - x0)
    cy = (1 - u) ** 2 * yv + 2 * (1 - u) * u * (yv + 60) + u ** 2 * yv   # ponto do varal (curva)
    rot = (-3, 2, -2, 3, -1, 2, -3, 1, -2)[i]
    if ano == "1956":   # 🕳️ a vaga da placa que o Cronobô está pendurando (é a Sala 4)
        A(f'<rect x="{cx-PW/2:.0f}" y="{cy+8:.0f}" width="{PW}" height="{PH}" rx="12" fill="#ffffff" fill-opacity=".08" stroke="#fde047" stroke-width="4" stroke-dasharray="12 9"/>'
          + t(cx, cy + 80, "?", 64, 900, "#fde047") + t(cx, cy + 130, "falta", 20, 800, "#fde047") + t(cx, cy + 153, "esta placa!", 20, 800, "#fde047"))
        A(f'<path d="M{cx-20:.0f} {cy+190:.0f} Q {cx-120:.0f} {cy+300:.0f} 470 640" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="10 8" marker-end="url(#lt7-seta)"/>')
        continue
    g = [f'<g transform="rotate({rot} {cx:.0f} {cy:.0f})">']
    g.append(f'<rect x="{cx-7:.0f}" y="{cy-16:.0f}" width="14" height="30" rx="3" fill="#d97706" stroke="{TINTA}" stroke-width="3"/>')   # prendedor
    g.append(caixa(cx - PW / 2, cy + 8, PW, PH, "#fffbeb", r=12, sw=5))
    g.append(f'<rect x="{cx-PW/2:.0f}" y="{cy+8:.0f}" width="{PW}" height="40" rx="12" fill="{cor}" stroke="{TINTA}" stroke-width="5"/>')
    g.append(t(cx, cy + 40, ano, 28 if ano != "❄️" else 26, 900, "#fff" if ano != "❄️" else TINTA))
    g.append(t(cx, cy + 98, ic, 40, 400))
    for k, l in enumerate(txt): g.append(t(cx, cy + 134 + k * 23, l, 18 if len(l) > 10 else 20, 800))
    g.append('</g>')
    A("".join(g))
# seta do tempo (do mais antigo para o mais novo)
A(f'<line x1="110" y1="530" x2="1420" y2="530" stroke="#fff" stroke-width="6" stroke-linecap="round" marker-end="url(#lt7-tempo)"/>')
A(caixa(540, 503, 470, 54, "#1e1b4b", r=27, sw=4, sombra=False, stroke="#fff"))
A(t(775, 538, "⏳ do mais antigo → para o mais novo", 24, 800, "#fff"))
# ---------- CHÃO ----------
A(f'<path d="M0 690 L{W} 690 L{W} {H-28} Q{W} {H} {W-28} {H} L28 {H} Q0 {H} 0 {H-28} Z" fill="#78350f"/>')
for k in range(-8, 26):
    A(f'<line x1="{W/2 + k*70:.0f}" y1="690" x2="{W/2 + (k-11)*170:.0f}" y2="{H}" stroke="#5b2a0c" stroke-width="3"/>')
for yy in (730, 790, 870):
    A(f'<line x1="0" y1="{yy}" x2="{W}" y2="{yy}" stroke="#5b2a0c" stroke-width="3"/>')
A(f'<rect x="0" y="682" width="{W}" height="14" fill="#451a03"/>')
# ---------- PRIMEIRO PLANO: Cronobô segurando a placa ----------
A('<ellipse cx="220" cy="925" rx="130" ry="18" fill="#000" opacity=".3"/>')
A('<image href="img/especial-ia/pioneiros/cronobo3.webp" x="70" y="560" width="300" height="360" preserveAspectRatio="xMidYMax meet" clip-path="url(#lt7-cro)"/>')
A('<g transform="rotate(-6 400 690)">' + caixa(330, 640, 130, 120, "#fffbeb", r=12, sw=5)
  + '<rect x="330" y="640" width="130" height="38" rx="12" fill="#a855f7" stroke="#1c1f22" stroke-width="5"/>'
  + t(395, 670, "1956", 26, 900, "#fff") + t(395, 722, "🏷️", 34, 400) + t(395, 750, "nome: IA", 18, 800) + '</g>')
A(caixa(380, 560, 330, 66, "#fff", r=33, sw=5))
A('<path d="M420 620 L400 650 L452 622 Z" fill="#fff" stroke="#1c1f22" stroke-width="5" stroke-linejoin="round"/><rect x="415" y="612" width="44" height="12" fill="#fff"/>')
A(t(545, 603, "Cada placa no seu ano!", 25, 900))
A(t(220, 958, "o Cronobô, o robô do tempo", 22, 800, "#fde68a"))
# ---------- PRIMEIRO PLANO: semáforo de mito ou verdade ----------
A(caixa(760, 640, 84, 214, "#111827", r=18, sw=6))
A('<circle cx="802" cy="688" r="40" fill="#ef4444" opacity=".3"/><circle cx="802" cy="688" r="28" fill="#ef4444" stroke="#1c1f22" stroke-width="4"/>'
  '<circle cx="802" cy="748" r="26" fill="#3f3f46" stroke="#1c1f22" stroke-width="4"/><circle cx="802" cy="808" r="26" fill="#14532d" stroke="#1c1f22" stroke-width="4"/>')
A(f'<rect x="794" y="854" width="16" height="76" fill="#52525b" stroke="{TINTA}" stroke-width="4"/>')
A(t(802, 958, "🚦 mito ou verdade?", 22, 800, "#fde68a"))
A(t(745, 697, "MITO 🔴", 24, 900, "#fca5a5", "end") + t(745, 817, "VERDADE 🟢", 24, 900, "#86efac", "end"))
# ---------- PRIMEIRO PLANO: lixeira e as 3 placas de MITO ----------
A('<ellipse cx="1340" cy="932" rx="120" ry="16" fill="#000" opacity=".3"/>')
A(f'<path d="M1250 760 L1430 760 L1410 930 L1270 930 Z" fill="#64748b" stroke="{TINTA}" stroke-width="6" stroke-linejoin="round"/>')
for k in range(4):
    A(f'<line x1="{1286 + k*36}" y1="782" x2="{1290 + k*32}" y2="910" stroke="#334155" stroke-width="5"/>')
A(caixa(1234, 740, 212, 30, "#94a3b8", r=10, sw=6, sombra=False))
A(t(1340, 878, "🗑️", 48, 400))
MITOS = [(["A IA nasceu", "em 2022!"], 1000, 640, -12), (["Um robô", "inventou a IA!"], 1190, 590, 8), (["A máquina aprende", "sozinha!"], 1395, 640, -7)]
for (txt, mx, my, r) in MITOS:
    g = [f'<g transform="rotate({r} {mx} {my})">', caixa(mx - 112, my - 60, 224, 124, "#e7e5e4", r=6, sw=5)]
    for k in range(3): g.append(f'<path d="M{mx-100 + k*80} {my-60} l 10 14 l -8 8" fill="none" stroke="#78716c" stroke-width="3"/>')   # amassado
    for k, l in enumerate(txt): g.append(t(mx, my - 22 + k * 25, l, 21, 900, "#44403c"))
    g.append(f'<g transform="rotate(-10 {mx} {my+38})"><rect x="{mx-62}" y="{my+16}" width="124" height="40" rx="6" fill="#fff" fill-opacity=".6" stroke="#dc2626" stroke-width="5"/>' + t(mx, my + 47, "MITO!", 28, 900, "#dc2626") + '</g>')
    g.append('</g>')
    A("".join(g))
for (sx, sy) in ((1060, 712), (1200, 664), (1380, 712)):
    A(f'<path d="M{sx} {sy} Q {sx+40} {sy+30} {1320 if sx < 1300 else 1345} 745" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="10 8" marker-end="url(#lt7-seta)"/>')
A(t(1340, 975, "os mitos vão para a lixeira", 22, 800, "#fde68a"))
# ---------- etiquetas que explicam (setas) ----------
A(caixa(150, 466, 300, 36, "#fde047", r=18, sw=4, sombra=False))
A(t(300, 491, "placa verdadeira: ano certo", 20, 900))
A(f'<path d="M210 466 L180 452" stroke="#fde047" stroke-width="5" marker-end="url(#lt7-seta)"/>')

svg = (f'<svg role="img" aria-label="O corredor do Museu da IA à noite, com chuva e um raio na janela. Num varal, a linha do tempo com as placas na ordem: '
       f'1843 primeiro programa, 1943 neurônio, 1950 jogo de Turing, a vaga de 1956 (nome IA) esperando a placa, 1958 aprende com exemplos, inverno, 1997 xadrez, 2009 milhões de fotos e 2022 assistentes. '
       f'Embaixo, o Cronobô segura a placa de 1956 e diz: cada placa no seu ano. Ao lado, um semáforo de mito ou verdade e uma lixeira, para onde vão três placas carimbadas MITO: '
       f'a IA nasceu em 2022, um robô inventou a IA e a máquina aprende sozinha. Na parede, o relógio: abre às 8h." viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">'
       + "".join(out) + '</svg>')
fig = {"missao": "ae", "pagina": "comecar", "ancora": "Você acabou de ver o Cronobô correr pelo museu", "rotulo": "A linha do tempo do museu",
       "html": '<figure class="cena-ia">' + svg + '<figcaption>A linha do tempo do Museu da IA: cada placa verdadeira no seu ano, e os mitos carimbados vão para a lixeira.</figcaption></figure>'}

s = open(ARQ, encoding="utf-8").read()
cab, js = s[:s.index("{")], s[s.index("{"):s.rindex("}") + 1]
d = json.loads(js)
d["figuras"] = [f for f in d["figuras"] if f.get("ancora") != fig["ancora"]]
d["figuras"].insert(sum(1 for f in d["figuras"] if f.get("ancora") == ""), fig)   # depois da 🎬 cena de abertura (âncora vazia), que fica sempre no topo
# a 1ª figura (3 grandes ideias) herdou a descrição do 9º: corrige a descrição para o 7º
for f in d["figuras"]:
    if f["ancora"].startswith("Dá para lembrar"):
        f["html"] = re.sub(r'aria-label="[^"]*"', 'aria-label="Três quadros ligados por setas: 1, segue ordens (programa, como uma receita), com Ada Lovelace em 1843; 2, aprende com exemplos (errou, ajusta; acertou, mantém), com o Perceptron em 1958; 3, conversa com a gente, com os assistentes de 2022. Embaixo, um aviso: a IA também erra (alucinação); regra do Cronobô: antes de acreditar, confira."', f["html"], count=1)
open(ARQ, "w", encoding="utf-8").write(cab + json.dumps(d, ensure_ascii=False) + ");\n")
open(os.path.join(os.path.dirname(__file__), "cena_linha_do_tempo.svg"), "w", encoding="utf-8").write(svg)
print("ok:", len(svg), "caracteres")

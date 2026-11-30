#!/usr/bin/env python3
"""🕵️ Cenas do 💡 Para começar do 8º ano (aula especial "Quem inventou a IA?" · fato ou fake). Estilo B (linha clara):
contorno preto, cores vivas e chapadas, sombras sólidas, cena em planos.
  1. "O mural do detetive" (âncora: 1º parágrafo): a sala do Museu da IA de madrugada; no quadro de cortiça, a postagem viral
     carimbada FAKE no meio e as 8 provas presas com tachinhas, ligadas por linhas vermelhas; o Cronobô com a lupa; na mesa,
     o celular esquecido (contador de compartilhamentos) e o caderno do detetive com as hipóteses riscadas.
  2. "As 3 grandes ideias" (âncora: 2º parágrafo): a mesma figura aprovada no 7º (programa → exemplos → conversa).
  3. "A regra do detetive" (âncora: 3º parágrafo): comparação lado a lado com a MESMA postagem: ✘ compartilhar sem checar
     (a fake se espalha) × ✔ checar com as 4 perguntas (não compartilha e responde com a fonte).
A 🎬 cena de abertura (âncora vazia, da 🎨 Ilustrações) fica sempre em 1º lugar, se existir.
Uso: python3 ferramentas/aula_especial/ia-8ano/cenas_8ano.py   ·   Professor Welington Laignier · 30/11/2026"""
import json, math, os, re

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
AID = "informatica-8ano-ia"
ARQ = os.path.join(RAIZ, "dados/ilustracoes", AID + ".js")
MOD7 = os.path.join(RAIZ, "dados/ilustracoes/informatica-7ano-ia.js")
F = "Inter, 'Segoe UI', Arial, sans-serif"
TINTA = "#1c1f22"


def t(x, y, s, size=26, w=800, fill=TINTA, anchor="middle", extra=""):
    return f'<text x="{x}" y="{y}" font-family="{F}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}" {extra}>{s}</text>'


def caixa(x, y, w, h, fill, r=14, sw=5, sombra=True, stroke=TINTA, extra=""):
    s = f'<rect x="{x+7}" y="{y+7}" width="{w}" height="{h}" rx="{r}" fill="#000" opacity=".25"/>' if sombra else ""
    return s + f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'


def tachinha(x, y, cor="#dc2626"):
    return (f'<circle cx="{x+3}" cy="{y+3}" r="11" fill="#000" opacity=".3"/><circle cx="{x}" cy="{y}" r="11" fill="{cor}" stroke="{TINTA}" stroke-width="3"/>'
            f'<circle cx="{x-3}" cy="{y-3}" r="3.5" fill="#fff" opacity=".8"/>')


def celular(x, y, w, h, conteudo, rot=0):
    """Celular em Estilo B: corpo preto, tela clara, câmera no alto."""
    g = f'<g transform="rotate({rot} {x + w/2} {y + h/2})">' + caixa(x, y, w, h, "#111827", r=26, sw=5)
    g += f'<rect x="{x+12}" y="{y+30}" width="{w-24}" height="{h-56}" rx="10" fill="#f8fafc" stroke="{TINTA}" stroke-width="3"/>'
    g += f'<circle cx="{x + w/2}" cy="{y+16}" r="5" fill="#334155"/><rect x="{x + w/2 - 22}" y="{y + h - 18}" width="44" height="6" rx="3" fill="#475569"/>'
    return g + conteudo + '</g>'


def postagem(x, y, w, escala=1.0):
    """A postagem viral (inventada pela história), dentro de uma tela. Devolve svg."""
    s = escala
    o = [f'<circle cx="{x + 26*s}" cy="{y + 26*s}" r="{18*s}" fill="#ef4444" stroke="{TINTA}" stroke-width="3"/>',
         t(x + 26*s, y + 34*s, "🔥", 20*s, 400),
         t(x + 52*s, y + 22*s, "@noticias_urgentes", 17*s, 900, TINTA, "start"),
         t(x + 52*s, y + 42*s, "há 2 h · sem fonte", 14*s, 700, "#6b7280", "start"),
         t(x + 8*s, y + 80*s, "🚨 URGENTE!!!", 24*s, 900, "#dc2626", "start"),
         t(x + 8*s, y + 110*s, "A IA foi inventada por", 19*s, 800, TINTA, "start"),
         t(x + 8*s, y + 136*s, "UM ÚNICO GÊNIO, numa", 19*s, 900, TINTA, "start"),
         t(x + 8*s, y + 162*s, "ÚNICA NOITE!!!", 19*s, 900, TINTA, "start"),
         t(x + 8*s, y + 190*s, "Compartilhe!!!", 18*s, 800, "#dc2626", "start"),
         f'<line x1="{x}" y1="{y + 206*s}" x2="{x + w}" y2="{y + 206*s}" stroke="#cbd5e1" stroke-width="2"/>',
         t(x + 8*s, y + 230*s, "🔁 12.480  ❤️ 30 mil", 16*s, 800, "#475569", "start")]
    return "".join(o)


# =====================================================================================================
# 1 · O MURAL DO DETETIVE
# =====================================================================================================
def mural():
    W, H = 1536, 1000
    out = []
    A = out.append
    A('<defs><clipPath id="md8-cro"><rect x="40" y="520" width="330" height="420" rx="20"/></clipPath>'
      '<marker id="md8-seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#fde047" stroke="#1c1f22" stroke-width="1"/></marker></defs>')
    # ---------- FUNDO: parede da sala à noite ----------
    A(f'<rect width="{W}" height="{H}" rx="28" fill="#1e1b4b"/>')
    A(f'<rect x="0" y="0" width="{W}" height="700" rx="28" fill="#2e2a6e"/>')
    for i in range(0, W, 128):
        A(f'<rect x="{i+6}" y="470" width="116" height="220" rx="6" fill="#37338a" stroke="#24215f" stroke-width="3"/>')
    A(f'<rect x="0" y="460" width="{W}" height="14" fill="#a16207" stroke="{TINTA}" stroke-width="3"/>')
    # janela com a lua (canto esquerdo)
    A(caixa(48, 40, 200, 170, "#0b1026", r=10, sw=6))
    A(f'<line x1="148" y1="40" x2="148" y2="210" stroke="{TINTA}" stroke-width="6"/><line x1="48" y1="125" x2="248" y2="125" stroke="{TINTA}" stroke-width="6"/>')
    A('<circle cx="98" cy="82" r="24" fill="#fef9c3" stroke="#1c1f22" stroke-width="3"/><circle cx="108" cy="76" r="20" fill="#0b1026"/>')
    for (sx, sy) in ((180, 70), (210, 160), (80, 175), (200, 100), (120, 150)):
        A(f'<circle cx="{sx}" cy="{sy}" r="3" fill="#fde68a"/>')
    # relógio: quase 8h
    A('<circle cx="1420" cy="118" r="66" fill="#000" opacity=".25" transform="translate(6 6)"/><circle cx="1420" cy="118" r="66" fill="#fff7ed" stroke="#1c1f22" stroke-width="7"/>')
    for h in range(12):
        a = math.radians(h * 30)
        A(f'<line x1="{1420 + 52 * math.sin(a):.1f}" y1="{118 - 52 * math.cos(a):.1f}" x2="{1420 + 60 * math.sin(a):.1f}" y2="{118 - 60 * math.cos(a):.1f}" stroke="#1c1f22" stroke-width="{5 if h % 3 == 0 else 3}"/>')
    A(f'<line x1="1420" y1="118" x2="{1420 + 30*math.sin(math.radians(235)):.1f}" y2="{118 - 30*math.cos(math.radians(235)):.1f}" stroke="#1c1f22" stroke-width="8" stroke-linecap="round"/>'
      f'<line x1="1420" y1="118" x2="{1420 + 50*math.sin(math.radians(300)):.1f}" y2="{118 - 50*math.cos(math.radians(300)):.1f}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="1420" cy="118" r="7" fill="#1c1f22"/>')
    A(caixa(1336, 196, 168, 42, "#fde047", r=10, sw=4))
    A(t(1420, 226, "ABRE ÀS 8H", 23, 900))
    # luminária pendente sobre o mural
    A('<line x1="768" y1="0" x2="768" y2="26" stroke="#1c1f22" stroke-width="5"/>'
      '<path d="M720 26 L816 26 L800 52 L736 52 Z" fill="#facc15" stroke="#1c1f22" stroke-width="4" stroke-linejoin="round"/>'
      '<path d="M736 52 L800 52 L1150 470 L386 470 Z" fill="#fef3c7" opacity=".09"/>')
    # ---------- PLANO MÉDIO: o quadro de cortiça ----------
    QX, QY, QW, QH = 300, 64, 990, 556
    A(caixa(QX - 18, QY - 18, QW + 36, QH + 36, "#92400e", r=16, sw=6))                 # moldura de madeira
    A(f'<rect x="{QX}" y="{QY}" width="{QW}" height="{QH}" rx="6" fill="#d6a46c" stroke="{TINTA}" stroke-width="4"/>')   # cortiça
    for k in range(260):   # pintinhas da cortiça (determinístico)
        px = QX + 10 + (k * 97) % (QW - 20); py = QY + 10 + (k * 61) % (QH - 20)
        A(f'<circle cx="{px}" cy="{py}" r="{2 + (k % 3)}" fill="#b7814a" opacity=".55"/>')
    A(caixa(QX + 330, QY - 34, 330, 52, "#fef08a", r=8, sw=4))
    A(t(QX + 495, QY - 0, "🕵️ CASO: FATO OU FAKE?", 26, 900))
    # postagem viral no meio (print preso)
    PX, PY, PW, PH = 640, 210, 300, 300
    cx0, cy0 = PX + PW / 2, PY + PH / 2
    # 8 provas (polaroides) em volta
    PROVAS = [("1843", "⚙️", "1º programa", "#f59e0b", 330, 96, -4), ("1943", "⚡", "neurônio", "#22c55e", 486, 90, 3),
              ("1950", "💬", "jogo de Turing", "#3b82f6", 960, 90, -3), ("1956", "🏷️", "nome: IA", "#a855f7", 1118, 96, 4),
              ("1958", "🔁", "exemplos", "#ec4899", 330, 290, 3), ("1997", "♞", "Deep Blue", "#ef4444", 470, 446, -3),
              ("2009", "🖼️", "milhões de fotos", "#06b6d4", 975, 446, 3), ("2022", "📱", "assistentes", "#eab308", 1118, 290, -4)]
    BW, BH = 140, 150
    # linhas vermelhas (barbante) primeiro, por baixo
    for (_, _, _, _, bx, by, _) in PROVAS:
        A(f'<path d="M{bx + BW/2} {by - 2} Q {(bx + BW/2 + cx0)/2} {(by + cy0)/2 + 26} {cx0} {cy0}" fill="none" stroke="#b91c1c" stroke-width="5" stroke-linecap="round"/>')
    for (ano, ic, rot_, cor, bx, by, r) in PROVAS:
        g = [f'<g transform="rotate({r} {bx + BW/2} {by + BH/2})">', caixa(bx, by, BW, BH, "#fffbeb", r=6, sw=4)]
        g.append(f'<rect x="{bx}" y="{by}" width="{BW}" height="40" rx="6" fill="{cor}" stroke="{TINTA}" stroke-width="4"/>')
        g.append(t(bx + BW/2, by + 30, ano, 26, 900, "#fff" if cor not in ("#eab308", "#22c55e") else TINTA))
        g.append(t(bx + BW/2, by + 92, ic, 40, 400))
        g.append(t(bx + BW/2, by + 132, rot_, 17 if len(rot_) > 11 else 19, 800))
        g.append('</g>')
        A("".join(g))
        A(tachinha(bx + BW/2, by - 2))
    # nevinho dos invernos (bilhete pequeno)
    A('<g transform="rotate(-6 745 560)">' + caixa(670, 532, 170, 64, "#e0f2fe", r=6, sw=4) + t(755, 560, "❄️ invernos", 20, 900) + t(755, 584, "pausa, não fim", 16, 800, "#0c4a6e") + '</g>')
    A(tachinha(755, 538, "#2563eb"))
    # o print da postagem
    A('<g transform="rotate(2 790 360)">' + caixa(PX, PY, PW, PH, "#fff", r=10, sw=5) + postagem(PX + 14, PY + 18, PW - 28, 1.0) + '</g>')
    A(tachinha(cx0, PY + 6, "#facc15"))
    # carimbo FAKE
    SY = cy0 + 82
    A(f'<g transform="rotate(-12 {cx0 + 40} {SY})"><rect x="{cx0 - 70}" y="{SY - 40}" width="220" height="80" rx="12" fill="#fff" fill-opacity=".85" stroke="#dc2626" stroke-width="8"/>'
      f'<rect x="{cx0 - 60}" y="{SY - 30}" width="200" height="60" rx="8" fill="none" stroke="#dc2626" stroke-width="3"/>'
      + t(cx0 + 40, SY + 20, "FAKE!", 52, 900, "#dc2626", extra='letter-spacing="4"') + '</g>')
    # ---------- CHÃO ----------
    A(f'<path d="M0 700 L{W} 700 L{W} {H-28} Q{W} {H} {W-28} {H} L28 {H} Q0 {H} 0 {H-28} Z" fill="#78350f"/>')
    for k in range(-8, 26):
        A(f'<line x1="{W/2 + k*70:.0f}" y1="700" x2="{W/2 + (k-11)*170:.0f}" y2="{H}" stroke="#5b2a0c" stroke-width="3"/>')
    for yy in (740, 800, 880):
        A(f'<line x1="0" y1="{yy}" x2="{W}" y2="{yy}" stroke="#5b2a0c" stroke-width="3"/>')
    A(f'<rect x="0" y="692" width="{W}" height="14" fill="#451a03"/>')
    # ---------- PRIMEIRO PLANO: o Cronobô com a lupa ----------
    A('<ellipse cx="205" cy="938" rx="140" ry="18" fill="#000" opacity=".3"/>')
    A('<image href="img/especial-ia/pioneiros/cronobo8.webp" x="40" y="520" width="330" height="420" preserveAspectRatio="xMidYMax meet" clip-path="url(#md8-cro)"/>')
    # lupa na mão direita dele (lado direito da imagem)
    A('<g transform="rotate(-30 360 720)"><rect x="350" y="736" width="22" height="92" rx="9" fill="#92400e" stroke="#1c1f22" stroke-width="5"/>'
      '<circle cx="361" cy="694" r="52" fill="#bae6fd" fill-opacity=".55" stroke="#1c1f22" stroke-width="9"/><circle cx="361" cy="694" r="52" fill="none" stroke="#facc15" stroke-width="4"/>'
      '<path d="M334 672 Q344 656 362 654" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>')
    # balão de fala
    A(caixa(430, 760, 400, 108, "#fff", r=30, sw=5))
    A('<path d="M440 790 L392 770 L442 828 Z" fill="#fff" stroke="#1c1f22" stroke-width="5" stroke-linejoin="round"/><rect x="434" y="786" width="14" height="46" fill="#fff"/>')
    A(t(630, 802, "Um gênio, numa noite?", 26, 900))
    A(t(630, 840, "As provas dizem outra coisa!", 24, 800, "#b91c1c"))
    A(t(40, 975, "o Cronobô, o robô do tempo, investigando", 21, 800, "#fde68a", "start"))
    # ---------- PRIMEIRO PLANO: a mesa com o celular e o caderno ----------
    A(caixa(880, 830, 610, 36, "#a16207", r=8, sw=5))                       # tampo
    A(f'<rect x="910" y="866" width="30" height="100" fill="#78350f" stroke="{TINTA}" stroke-width="5"/><rect x="1430" y="866" width="30" height="100" fill="#78350f" stroke="{TINTA}" stroke-width="5"/>')
    # celular esquecido, vibrando (tela com o contador)
    A('<g transform="rotate(-8 1018 770)">' + caixa(940, 706, 156, 128, "#111827", r=22, sw=5)
      + f'<rect x="952" y="718" width="132" height="104" rx="8" fill="#f8fafc" stroke="{TINTA}" stroke-width="3"/>'
      + t(1018, 744, "🔁 compartilhados", 13, 900, "#475569") + t(1018, 784, "12.480", 34, 900, "#dc2626") + t(1018, 810, "▲ subindo…", 14, 800, "#dc2626") + '</g>')
    for (vx, vy) in ((924, 730), (918, 770), (1110, 712), (1116, 752)):
        A(f'<path d="M{vx} {vy} q -8 8 0 16 q 8 8 0 16" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>')   # vibração
    A(t(1018, 924, "o celular esquecido", 21, 800, "#fde68a"))
    # caderno do detetive (aberto)
    A('<g transform="translate(14 64) rotate(4 1300 700)">' + caixa(1140, 590, 330, 196, "#fefce8", r=8, sw=5)
      + f'<line x1="1305" y1="590" x2="1305" y2="786" stroke="{TINTA}" stroke-width="4"/>'
      + "".join(f'<line x1="1152" y1="{632 + k*26}" x2="1296" y2="{632 + k*26}" stroke="#93c5fd" stroke-width="2"/><line x1="1314" y1="{632 + k*26}" x2="1458" y2="{632 + k*26}" stroke="#93c5fd" stroke-width="2"/>' for k in range(6))
      + t(1224, 620, "QUEM? QUANDO?", 17, 900, "#1d4ed8") + t(1224, 652, "QUAL A FONTE?", 17, 900, "#1d4ed8")
      + t(1160, 694, "1 gênio?", 19, 800, TINTA, "start") + f'<line x1="1158" y1="688" x2="1250" y2="688" stroke="#dc2626" stroke-width="4"/>' + t(1258, 696, "✘", 22, 900, "#dc2626", "start")
      + t(1160, 728, "1 noite?", 19, 800, TINTA, "start") + f'<line x1="1158" y1="722" x2="1246" y2="722" stroke="#dc2626" stroke-width="4"/>' + t(1258, 730, "✘", 22, 900, "#dc2626", "start")
      + t(1320, 640, "muita gente", 18, 900, "#15803d", "start") + t(1320, 666, "180+ anos", 18, 900, "#15803d", "start") + t(1440, 668, "✔", 24, 900, "#15803d")
      + t(1320, 712, "fonte:", 17, 800, TINTA, "start") + t(1320, 736, "o museu", 18, 900, "#15803d", "start") + '</g>')
    A('<path d="M1460 606 L1478 596" stroke="#1c1f22" stroke-width="0"/>')
    A(t(1314, 924, "o caderno do detetive", 21, 800, "#fde68a"))
    # ---------- etiqueta que explica ----------
    A(caixa(QX + 130, QY + QH + 26, 330, 42, "#fde047", r=21, sw=4, sombra=False))
    A(t(QX + 295, QY + QH + 55, "8 provas, de 1843 até hoje", 21, 900))
    rot = ("A sala do Museu da IA de madrugada, com o relógio quase nas 8h. Num quadro de cortiça, o mural do detetive: no meio, o print da postagem viral "
           "“URGENTE! A IA foi inventada por um único gênio, numa única noite! Compartilhe!”, de um perfil sem fonte, com 12.480 compartilhamentos, carimbado FAKE em vermelho. "
           "Em volta, presas com tachinhas e ligadas à postagem por linhas vermelhas, as 8 provas: 1843 primeiro programa, 1943 neurônio, 1950 jogo de Turing, 1956 nome IA, "
           "1958 exemplos, 1997 Deep Blue, 2009 milhões de fotos e 2022 assistentes; e um bilhete: invernos, pausa, não fim. "
           "Na frente, o Cronobô segura uma lupa e diz: um gênio, numa noite? As provas dizem outra coisa! Na mesa, o celular esquecido vibra com o contador subindo "
           "e o caderno do detetive mostra as perguntas quem, quando e qual a fonte, com “1 gênio” e “1 noite” riscados e “muita gente, mais de 180 anos, fonte: o museu” marcado com ✔.")
    svg = f'<svg role="img" aria-label="{rot}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">' + "".join(out) + '</svg>'
    return {"missao": "ae", "pagina": "comecar", "ancora": "Você acabou de ver o Cronobô investigar", "rotulo": "O mural do detetive",
            "html": '<figure class="cena-ia">' + svg + '<figcaption>O mural do detetive: as 8 provas do museu, de 1843 até hoje, contra a postagem viral sem fonte. Veredito: FAKE.</figcaption></figure>'}


# =====================================================================================================
# 3 · A REGRA DO DETETIVE (comparação lado a lado, a mesma postagem)
# =====================================================================================================
def regra():
    W, H = 1536, 960
    out = []
    A = out.append
    A('<defs><marker id="rd8-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="#dc2626"/></marker>'
      '<marker id="rd8-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="#15803d"/></marker></defs>')
    A(f'<rect width="{W}" height="{H}" rx="28" fill="#f8fafc"/>')
    A(t(768, 66, "A regra do detetive: antes de compartilhar, cheque!", 44, 900))
    for lado in (0, 1):
        X = 40 + lado * 748
        cor, fundo, tit = (("#dc2626", "#fef2f2", "✘ Sem checar") if lado == 0 else ("#15803d", "#f0fdf4", "✔ Com a regra do detetive"))
        A(caixa(X, 100, 708, 820, fundo, r=26, sw=6, stroke=cor))
        A(f'<rect x="{X}" y="100" width="708" height="70" rx="26" fill="{cor}" stroke="{cor}" stroke-width="6"/><rect x="{X}" y="140" width="708" height="30" fill="{cor}"/>')
        A(t(X + 354, 150, tit, 34, 900, "#fff"))
        # a MESMA postagem nos dois lados
        A(celular(X + 40, 200, 300, 400, postagem(X + 62, 246, 256, 0.98)))
        if lado == 0:
            # dedo apertando "Compartilhar" + a fake se espalhando para vários celulares
            A(caixa(X + 70, 616, 240, 58, "#2563eb", r=29, sw=5))
            A(t(X + 190, 654, "🔁 Compartilhar", 26, 900, "#fff"))
            A(t(X + 300, 700, "👆", 54, 400))
            for k, (mx, my) in enumerate(((X + 440, 220), (X + 560, 300), (X + 440, 400), (X + 590, 470), (X + 470, 560))):
                A(f'<path d="M{X + 344} {380 + k*14} Q {mx - 40} {my + 40} {mx - 4} {my + 40}" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="9 7" marker-end="url(#rd8-v)"/>')
                A(f'<g transform="rotate({(-8, 6, -4, 8, -6)[k]} {mx + 40} {my + 40})">' + caixa(mx, my, 80, 100, "#111827", r=14, sw=4)
                  + f'<rect x="{mx + 8}" y="{my + 14}" width="64" height="72" rx="6" fill="#fee2e2" stroke="{TINTA}" stroke-width="2"/>' + t(mx + 40, my + 50, "🚨", 26, 400) + t(mx + 40, my + 76, "FAKE", 15, 900, "#dc2626") + '</g>')
            A(caixa(X + 40, 744, 628, 150, "#fff", r=18, sw=4, stroke="#dc2626"))
            A(t(X + 354, 790, "Em segundos, a mentira", 30, 900, "#7f1d1d"))
            A(t(X + 354, 828, "chega a milhares de pessoas.", 30, 900, "#7f1d1d"))
            A(t(X + 354, 870, "Muitos compartilhamentos não provam nada.", 23, 700, "#991b1b"))
        else:
            PERG = [("🗣️", "Quem disse?", "perfil sem nome", False), ("📅", "Quando?", "não diz quando foi", False),
                    ("🔗", "Qual é a fonte?", "nenhuma", False), ("🔎", "Outros sites confiáveis?", "o museu diz o contrário", False)]
            for k, (ic, p, r, ok) in enumerate(PERG):
                yy = 206 + k * 98
                A(caixa(X + 356, yy, 324, 82, "#fff", r=14, sw=4))
                A(t(X + 384, yy + 50, ic, 30, 400))
                A(t(X + 412, yy + 34, p, 20, 900, TINTA, "start"))
                A(t(X + 412, yy + 64, r, 18, 800, "#b91c1c", "start"))
                A(f'<circle cx="{X + 656}" cy="{yy + 58}" r="15" fill="#dc2626" stroke="{TINTA}" stroke-width="3"/>' + t(X + 656, yy + 65, "✘", 18, 900, "#fff"))
            A(f'<path d="M{X + 520} 600 L{X + 520} 640" stroke="#15803d" stroke-width="6" marker-end="url(#rd8-g)"/>')
            A(caixa(X + 370, 648, 300, 62, "#dc2626", r=14, sw=4))
            A(t(X + 520, 690, "⚖️ Veredito: FAKE", 27, 900, "#fff"))
            A(caixa(X + 40, 616, 300, 94, "#fff", r=18, sw=4))
            A(t(X + 190, 652, "🚫 Não compartilhado", 24, 900, "#b91c1c"))
            A(t(X + 190, 690, "a fake para aqui!", 21, 800, "#475569"))
            A(caixa(X + 40, 744, 628, 150, "#fff", r=18, sw=4, stroke="#15803d"))
            A(t(X + 354, 788, "💬 Resposta com fonte:", 26, 900, "#14532d"))
            A(t(X + 354, 828, "“✅ Checado: a IA foi construída", 25, 800, "#14532d"))
            A(t(X + 354, 864, "por muita gente. Fonte: o museu.”", 25, 800, "#14532d"))
    rot = ("Comparação lado a lado com a mesma postagem viral no celular: URGENTE! A IA foi inventada por um único gênio, numa única noite! Compartilhe! "
           "À esquerda, em vermelho, sem checar: um dedo aperta Compartilhar e a postagem fake se espalha para vários celulares; aviso: em segundos, a mentira chega a milhares de pessoas, "
           "e muitos compartilhamentos não provam nada. À direita, em verde, com a regra do detetive: as 4 perguntas, quem disse (perfil sem nome), quando (não diz quando foi), "
           "qual é a fonte (nenhuma) e outros sites confiáveis (o museu diz o contrário), levam ao veredito FAKE; a postagem não é compartilhada e o detetive responde: "
           "checado, a IA foi construída por muita gente, fonte: o museu.")
    svg = f'<svg role="img" aria-label="{rot}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">' + "".join(out) + '</svg>'
    return {"missao": "ae", "pagina": "comecar", "ancora": "Mas a própria IA também pode inventar informação", "rotulo": "A regra do detetive",
            "html": '<figure class="cena-ia">' + svg + '<figcaption>A mesma postagem, dois caminhos: compartilhar sem checar espalha a fake; a regra do detetive para a fake e responde com fonte.</figcaption></figure>'}


def ideias():
    """A figura das 3 grandes ideias aprovada no 7º (mesmo desenho), com a âncora do 8º."""
    s = open(MOD7, encoding="utf-8").read()
    d = json.loads(s[s.index("{"):s.rindex("}") + 1])
    f = next(x for x in d["figuras"] if x["ancora"].startswith("Dá para lembrar"))
    return dict(f, ancora="Dá para lembrar essa história em três grandes ideias"), d["defs"]


if __name__ == "__main__":
    fi, defs = ideias()
    novas = [mural(), fi, regra()]
    if os.path.exists(ARQ):
        s = open(ARQ, encoding="utf-8").read()
        d = json.loads(s[s.index("{"):s.rindex("}") + 1])
    else:
        d = {"defs": defs, "figuras": []}
    abertura = [f for f in d["figuras"] if f.get("ancora") == ""]   # 🎬 cena de abertura (🎨 Ilustrações) sempre no topo
    outras = [f for f in d["figuras"] if f.get("ancora") != "" and f["ancora"] not in {n["ancora"] for n in novas}]
    d["figuras"] = abertura + novas + outras
    cab = '/* 🕵️ Ilustrações do "Para começar" da aula especial "Quem inventou a IA?" (8º ano · fato ou fake), 30/11/2026. Geradas por ferramentas/aula_especial/ia-8ano/cenas_8ano.py. Professor Welington Laignier. */\nPORTAL.registrarIlustracoes("' + AID + '", '
    open(ARQ, "w", encoding="utf-8").write(cab + json.dumps(d, ensure_ascii=False) + ");\n")
    for n in novas[::2]:
        nome = re.sub(r"\W+", "_", n["rotulo"].lower())
        svg = n["html"][n["html"].index("<svg"):n["html"].index("</svg>") + 6]
        open(os.path.join(os.path.dirname(__file__), nome + ".svg"), "w", encoding="utf-8").write(svg)
    print("ok:", [f["rotulo"] for f in d["figuras"]])

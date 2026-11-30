#!/usr/bin/env python3
"""🎬 Cenas de abertura das aulas especiais "Quem inventou a IA?" (🎨 Ilustrações, 30/11/2026).
Regra de ouro 4: toda aula nova abre com uma cena. A IMAGEM é do ChatGPT (ficha da turma + Cronobô como
referência, sem nenhuma letra dentro); as ETIQUETAS e setas ficam por cima, por código (ferramentas/ilustracoes_2027/cenas.py).
A etiqueta faz a pergunta da aula e nunca entrega resposta.
A cena entra como 1ª figura da missão "ae" com âncora vazia → vai para o topo do 💡 Para começar.
Imagem: img/cenas/<apostila>/ae.webp (1536 × 1024).
Uso: python3 ferramentas/aula_especial/cenas_abertura_ia.py [apostila ...]   (sem argumento: todas as que têm imagem)
Professor Welington Laignier."""
import json, os, sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
sys.path.insert(0, os.path.join(RAIZ, "ferramentas/ilustracoes_2027"))
from cenas import cenas, etiqueta, seta, contorno, balao  # noqa: E402

C = {}

# ---------------- 7º ano · Quem inventou a IA? (Museu da IA, Cronobô, mito ou verdade) ----------------
C["informatica-7ano-ia"] = ("ae",
    "Manhã cedo no corredor do Museu da IA, depois do raio da noite: o varal da linha do tempo caiu e as placas estão espalhadas pelo chão, "
    "algumas com um X vermelho. O Cronobô, aflito, segura uma placa e pede ajuda; a Bia aponta o varal, a Lara pega uma placa, "
    "o Kauã leva as mãos à cabeça, o Davi olha uma placa com X e a Yara pensa. O relógio da parede marca quase 8 horas.",
    None,  # camada definida em CAMADA (ajustada às posições da imagem)
    "Um raio derrubou a linha do tempo do museu, e o museu abre às 8h. Vamos ajudar o Cronobô?")

# ---------------- 8º ano · Quem inventou a IA? (fato ou fake: o celular esquecido no museu) ----------------
C["informatica-8ano-ia"] = ("ae",
    "Meia-noite no Museu da IA: num banco, um celular esquecido brilha com uma postagem viralizando, cheia de corações, fogo e setas de compartilhar. "
    "O Cronobô se inclina sobre ele com uma lupa e um caderno de anotações. O Kauã estica o dedo para compartilhar e a Yara segura o braço dele; "
    "a Bia cruza os braços desconfiada, a Lara olha a tela com a mão no queixo e o Davi aponta para o relógio, que marca meia-noite.",
    None,
    "Uma postagem viral diz que um único gênio inventou a IA numa noite só. Antes de compartilhar: fato ou fake?")

# ---------------- 6º ano · Quem inventou a IA? (caça às peças perdidas) ----------------
C["informatica-6ano-ia"] = ("ae",
    "Meia-noite no Museu da IA: o Cronobô levou um tombo e está sentado no chão, tonto, com o peito vazio. As 8 peças coloridas do peito "
    "voam em direção a portas do tempo que brilham: velas e engrenagens, neve, xadrez e uma sala com celulares. O Davi segura um radar, "
    "a Bia tenta pegar uma peça no ar, a Lara ajuda o Cronobô, o Kauã aponta para uma porta e a Yara ilumina o caminho com uma lanterna.",
    None,
    "As 8 peças do Cronobô sumiram pelas portas do tempo. Vamos achar todas antes de o museu abrir?")

# ---------------- 9º ano · Quem inventou a IA? (o Cronobô acorda na vitrine e não sabe quem o inventou) ----------------
C["informatica-9ano-ia"] = ("ae",
    "Meia-noite no Museu da IA: o Cronobô acorda dentro de uma vitrine de vidro e coça a cabeça, confuso; na plaquinha do pedestal, só três pontos de "
    "interrogação. A turma chega com lanternas: a Bia ilumina o robô, o Davi segura um bilhete dobrado, a Lara cobre a boca de espanto, a Yara se aproxima "
    "do vidro e o Kauã espia atrás de uma coluna.",
    None,
    "Meia-noite no museu: o Cronobô acorda e não sabe quem o inventou. E você, sabe?")

CAMADA = {
    "informatica-7ano-ia": lambda: (
        etiqueta(24, 22, 560, "roxo", "Quem inventou a IA?", ["A linha do tempo caiu no chão!"])
        + balao(170, 214, 560, "Socorro! O museu abre às 8h!", "vermelho", ponta=(300, 400))
        + contorno(752, 44, 220, 220, "amarelo", 110)
        + etiqueta(1000, 22, 512, "vermelho", "Verdade ou mito?", ["Três placas são falsas!"])
        + contorno(450, 720, 340, 150, "vermelho", 30)
        + seta(1120, 168, 790, 730, "vermelho", curva=-260)),
    "informatica-8ano-ia": lambda: (
        etiqueta(24, 22, 700, "vermelho", "Fato ou fake?", ["Um gênio inventou a IA numa noite só?"])
        + contorno(690, 680, 350, 230, "vermelho", 40)
        + balao(960, 40, 440, "Compartilha logo!", "amarelo", ponta=(1090, 400))
        + balao(1236, 236, 276, "Espera aí!", "roxo", ponta=(1350, 372))),
    "informatica-9ano-ia": lambda: (
        etiqueta(24, 24, 600, "amarelo", "Quem inventou a IA?", ["Uma máquina pode pensar?"])
        + contorno(686, 762, 260, 106, "amarelo", 18)
        + balao(1066, 110, 400, "Eu… não sei!", "azul", ponta=(960, 372))),
    "informatica-6ano-ia": lambda: (
        etiqueta(24, 22, 500, "amarelo", "Cadê as 8 peças?", ["Elas voaram pelas portas!"])
        + etiqueta(1030, 22, 480, "roxo", "Quem inventou a IA?")
        + contorno(662, 758, 172, 150, "vermelho", 24)
        + balao(860, 770, 230, "Bip-bop!", "azul", ponta=(806, 712))),
}


def gravar(aid):
    m, rotulo, _, legenda = C[aid]
    camada = CAMADA[aid]()
    fig = cenas(aid, [(m, rotulo, camada, legenda)])[0]
    arq = os.path.join(RAIZ, "dados/ilustracoes", aid + ".js")
    if not os.path.exists(arq):   # a apostila ainda não tem arquivo de ilustrações: cria o mínimo (defs com as setas p27-*)
        base = open(os.path.join(RAIZ, "dados/ilustracoes/informatica-7ano-ia.js"), encoding="utf-8").read()
        defs = json.loads(base[base.index("{"):base.rindex("}") + 1]).get("defs", "")
        open(arq, "w", encoding="utf-8").write(f'PORTAL.registrarIlustracoes("{aid}", ' + json.dumps({"defs": defs, "figuras": []}, ensure_ascii=False) + ");\n")
    s = open(arq, encoding="utf-8").read()
    cab, js = s[:s.index("{")], s[s.index("{"):s.rindex("}") + 1]
    d = json.loads(js)
    d["figuras"] = [f for f in d["figuras"] if not (f["missao"] == m and f["ancora"] == "")]
    d["figuras"].insert(0, fig)   # âncora vazia precisa ser a 1ª da missão para ir ao topo
    open(arq, "w", encoding="utf-8").write(cab + json.dumps(d, ensure_ascii=False) + ");\n")
    print("ok", aid)


if __name__ == "__main__":
    alvo = sys.argv[1:] or [a for a in C if os.path.exists(os.path.join(RAIZ, "img/cenas", a, C[a][0] + ".webp"))]
    for a in alvo:
        gravar(a)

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

CAMADA = {
    "informatica-7ano-ia": lambda: (
        etiqueta(24, 22, 560, "roxo", "Quem inventou a IA?", ["A linha do tempo caiu no chão!"])
        + balao(170, 214, 560, "Socorro! O museu abre às 8h!", "vermelho", ponta=(300, 400))
        + contorno(752, 44, 220, 220, "amarelo", 110)
        + etiqueta(1000, 22, 512, "vermelho", "Verdade ou mito?", ["Três placas são falsas!"])
        + contorno(450, 720, 340, 150, "vermelho", 30)
        + seta(1120, 168, 790, 730, "vermelho", curva=-260)),
}


def gravar(aid):
    m, rotulo, _, legenda = C[aid]
    camada = CAMADA[aid]()
    fig = cenas(aid, [(m, rotulo, camada, legenda)])[0]
    arq = os.path.join(RAIZ, "dados/ilustracoes", aid + ".js")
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

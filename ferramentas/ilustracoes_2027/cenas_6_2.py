"""🎬 Cenas de abertura — 6º ano — 2º bimestre de 2027 (🎨 Ilustrações, 30/11/2026).
Imagens em img/cenas/informatica-6ano-2027-2bim/m1..m8.webp (geradas no ChatGPT com a ficha da turma, sem letras).
Cada cena mostra a SITUAÇÃO-PROBLEMA da missão; a camada (por código) faz a pergunta, sem entregar a resposta das atividades.
Entram no topo de cada missão pelo i6_2.py (F[:0] = CENAS)."""
from cenas import cenas, etiqueta, seta, contorno

AID = "informatica-6ano-2027-2bim"

L = []

# Missão 1 — Algoritmos do dia a dia
L.append(("m1",
    "Na cozinha da escola, um robozinho de cozinha fez uma bagunça: copo virado, pó de suco espalhado, água transbordando da jarra e a colher no chão; "
    "pontos de interrogação giram em volta dele. A Bia leva as mãos à cabeça, o Kauã ri, a Yara segura um pano, e a Lara mostra um cartão com quatro "
    "desenhos de passos ligados por setas, para onde o Davi aponta.",
    etiqueta(1046, 20, 474, "vermelho", "“Faz o suco aí!”", ["Por que virou bagunça?"])
    + seta(1150, 160, 1090, 268, "vermelho")
    + contorno(400, 596, 440, 176, "verde", 20)
    + etiqueta(330, 898, 600, "verde", "Como o robô entende?", ["Um passo de cada vez…"])
    + seta(620, 894, 620, 782, "verde"),
    "O robô não adivinha: com uma ordem vaga, ele não sabe o que fazer."))

F = cenas(AID, L)

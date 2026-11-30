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

# Missão 2 — Sequência: a ordem importa
L.append(("m2",
    "No corredor da escola, o Davi está sentado no banco com as meias calçadas por cima dos tênis e coça a cabeça, confuso; o Kauã ri e aponta para os pés dele, "
    "a Lara ri com a mão na boca, a Bia mostra uma meia numa mão e um tênis na outra, e, mais ao fundo, a Yara encostou a testa numa porta fechada.",
    etiqueta(24, 22, 470, "vermelho", "A ordem importa?", ["O que deu errado aqui?"])
    + contorno(445, 800, 270, 196, "vermelho", 30)
    + etiqueta(1000, 22, 500, "amarelo", "E a Yara?", ["O que ela esqueceu?"])
    + seta(1290, 146, 1330, 270, "amarelo"),
    "Meia, tênis, porta: trocar a ordem dos passos dá errado."))

# Missão 3 — Repetição: o comando repita
L.append(("m3",
    "Na sala de informática, um labirinto de papelão no chão e um robozinho azul na entrada. A Bia, cansada e suada, cola no chão uma fila enorme de cartões "
    "de seta todos iguais; o Davi segura uma pilha alta de cartões de seta; o Kauã boceja; a Lara, com uma lâmpada acesa sobre a cabeça, levanta um cartão "
    "com uma seta que dá a volta e uma setinha no meio, e a Yara aponta para ele.",
    etiqueta(24, 16, 590, "vermelho", "Tudo isso de seta igual?")
    + contorno(600, 530, 180, 230, "vermelho", 30)
    + etiqueta(1074, 16, 440, "verde", "Dá para encurtar?")
    + contorno(918, 168, 210, 218, "verde", 24),
    "Uma fila enorme de passos iguais… ou um cartão que manda repetir?"))

# Missão 4 — Seleção: se… então… senão
L.append(("m4",
    "Na saída da escola, metade do céu tem nuvens e chuva e a outra metade tem sol. A Yara abre um guarda-chuva; o Davi, sem guarda-chuva, sente os pingos "
    "com a mão; a Bia vê no celular o desenho de uma nuvem com chuva; o Kauã quer atravessar correndo e a Lara segura o braço dele, apontando para o semáforo "
    "de pedestres com o bonequinho vermelho aceso. Na calçada, o caminho se divide em dois.",
    etiqueta(24, 16, 470, "azul", "Está chovendo?")
    + contorno(690, 420, 100, 130, "azul", 18)
    + etiqueta(760, 16, 450, "vermelho", "Posso atravessar?")
    + seta(1210, 54, 1366, 150, "vermelho")
    + contorno(1372, 112, 108, 104, "vermelho", 16),
    "Sim ou não? Cada resposta leva a um caminho diferente."))

F = cenas(AID, L)

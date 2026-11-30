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

# Missão 5 — Entradas e saídas de um problema
L.append(("m5",
    "Na cozinha da escola, a turma vai fazer um bolo: na bancada há farinha, açúcar, leite, fermento, uma tigela, uma colher de pau e uma forma. "
    "A Bia abre a caixa de ovos e ela está vazia; a Lara mostra um cartão com os desenhos dos ingredientes; o Kauã aponta para o forno; o Davi pensa "
    "com uma folha em branco e um lápis; e a Yara imagina, num balão de pensamento, o bolo pronto.",
    etiqueta(24, 22, 500, "azul", "Do que eu preciso?", ["Falta alguma coisa?"])
    + contorno(368, 606, 228, 166, "vermelho", 20)
    + etiqueta(870, 22, 640, "verde", "E o que eu quero no fim?")
    + seta(1350, 100, 1350, 170, "verde")
    + contorno(1236, 186, 280, 190, "verde", 60),
    "Antes de começar: do que eu preciso e o que eu quero conseguir no fim?"))

# Missão 6 — Decompor: dividir para resolver
L.append(("m6",
    "A sala de aula sendo arrumada para a festa de aniversário: a Bia enche balões e a Lara pendura bandeirinhas; o Davi arruma o bolo e os salgados na mesa; "
    "o Kauã escolhe músicas no celular ao lado de uma caixinha de som; a Yara varre e recolhe o lixo. No quadro, um círculo dividido em quatro partes, "
    "com um balão, um bolo, uma nota musical e uma vassoura.",
    etiqueta(24, 16, 560, "vermelho", "Muita coisa para fazer?")
    + etiqueta(1104, 16, 416, "verde", "Dá para dividir?")
    + seta(1180, 96, 1040, 200, "verde")
    + contorno(690, 76, 346, 344, "verde", 172),
    "Um problema grande fica fácil quando cada parte vai para uma pessoa."))

# Missão 7 — Extra: Caça ao erro
L.append(("m7",
    "Num museu, diante de um computador antigo e enorme, cheio de válvulas, fios e luzes, a Yara encontra com uma lupa uma mariposa presa dentro de um painel "
    "aberto; a Bia ilumina com uma lanterna, a Lara aponta surpresa, o Kauã faz careta de nojo e o Davi segura um caderno antigo com uma mariposa colada na página.",
    etiqueta(24, 22, 530, "vermelho", "Onde está o erro?", ["O computador deu defeito…"])
    + contorno(744, 394, 178, 178, "vermelho", 89)
    + contorno(134, 566, 290, 176, "amarelo", 20)
    + etiqueta(940, 16, 576, "amarelo", "Erro com nome de inseto?"),
    "Até os computadores gigantes erravam. Como se acha o erro?"))

# Missão 8 — Extra: Desenho com a tartaruga
L.append(("m8",
    "Na quadra da escola, um quadriculado de giz no chão. Uma tartaruga-robô verde, com um giz amarelo embaixo da barriga, deixa um rastro que forma um quadrado "
    "com três lados prontos e um faltando. O Kauã segura um controle com quatro botões de setas; a Bia aponta para o lado que falta; a Yara, agachada, sorri; "
    "o Davi e a Lara torcem.",
    etiqueta(24, 22, 500, "verde", "Que desenho vai sair?")
    + contorno(368, 818, 600, 170, "amarelo", 24)
    + etiqueta(890, 16, 626, "azul", "Para onde ela anda agora?"),
    "Cada seta anda uma casa, e o rastro da tartaruga vira desenho."))

F = cenas(AID, L)

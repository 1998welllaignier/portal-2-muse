"""🎬 Cenas de abertura — 7º ano — 2º bimestre de 2027 (🎨 Ilustrações, 30/11/2026).
Imagens em img/cenas/informatica-7ano-2027-2bim/m1..m8.webp (ChatGPT com a ficha da turma, sem letras).
A camada (por código) faz a pergunta da missão, sem entregar a resposta das atividades. Ideias aprovadas pelo professor
em 30/11/2026 (ver CENAS-2027-PLANO.md). Entram no topo de cada missão pelo i7_2.py (F[:0] = CENAS)."""
from cenas import cenas, etiqueta, seta, contorno, balao

AID = "informatica-7ano-2027-2bim"

L = []

# Missão 1 — Grafos: pontos e ligações
L.append(("m1",
    "Na sala de aula, um mapa desenhado de um bairro na parede: o Davi, em cima de um banquinho, espeta alfinetes coloridos em alguns lugares e liga um ao outro "
    "com barbante vermelho; a Lara segura o novelo, o Kauã a caixinha de alfinetes, a Bia observa e a Yara desenha no caderno só bolinhas ligadas por traços.",
    etiqueta(24, 24, 566, "azul", "Como o computador vê?", ["Um mapa… ou pontos e linhas?"])
    + contorno(96, 818, 356, 160, "verde", 20)
    + etiqueta(1040, 24, 476, "verde", "Que desenho é esse?")
    + seta(1220, 104, 1050, 360, "verde", curva=-40),
    "O mapa virou pontos ligados por linhas. Que desenho é esse?"))

# Missão 2 — O caminho mais curto
L.append(("m2",
    "De manhã, numa esquina do bairro, a turma está atrasada: ao fundo, a escola com um relógio na fachada. Um caminho reto passa pela padaria e outro, cheio de "
    "curvas, dá a volta pela praça. O Kauã já saiu correndo pelo caminho de curvas; a Bia aponta o caminho reto; a Lara mostra no celular um mapa com duas linhas; "
    "o Davi olha o relógio de pulso e a Yara abre as mãos, comparando.",
    etiqueta(24, 16, 640, "azul", "Qual caminho é mais curto?")
    + etiqueta(1060, 16, 456, "amarelo", "E o Kauã?", ["Escolheu bem?"])
    + seta(1220, 134, 1110, 330, "amarelo")
    + contorno(490, 700, 140, 210, "azul", 18),
    "Dois caminhos até a escola: como saber qual é o menor?"))

F = cenas(AID, L)

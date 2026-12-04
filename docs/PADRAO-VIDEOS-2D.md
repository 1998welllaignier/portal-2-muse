# 🎬 Padrão dos vídeos das missões — estilo 2D com bonequinhos

Aprovado pelo professor em 09/11/2026 ("é disso que eu estou falando desde o começo").
Ficou melhor que o 3D e gasta bem menos. **Todo vídeo novo de missão segue este padrão.**
Modelo de referência: `ferramentas/video2d/modelo-cabo-submarino.html` (8º ano · Missão 2, cena do cabo submarino).

## Regra nº 1: edutretenimento (pedido do professor em 18/11/2026)
- Referência: o **Especial Teclado** do 6º ano (2027), em que o teclado vira a "Cidade Teclado", com bairros. O professor quer que, quando alguém pensar no Portal da Informática, venha à cabeça esse tipo de vídeo.
- Não é copiar o "bairro": é o **jeito de abordar**. Transformar um assunto que costuma ser explicado de forma tradicional e maçante num "mundo" com regras próprias, personagens, humor e surpresa (cidade, estádio, viagem, caça ao tesouro…). A ferramenta principal é a **metáfora**: explicar o novo por meio de algo que o aluno já conhece.
- O vídeo tem que ser prazeroso de ver e, ao mesmo tempo, rico em conhecimento verificado. O aluno aprende se divertindo, quase sem perceber (**edutretenimento**, *edutainment*; **aprendizagem lúdica**).

## 🎨 Os 3 estilos de vídeo e seus nomes (nomes escolhidos pelo professor em 27/11/2026)
Quando o professor disser o nome, é exatamente este estilo. A voz (Gemini) e a vinheta pixel de abertura valem para os três.

| Nome | Como é | Referência |
|---|---|---|
| **Clássico** | O padrão atual: 2D com bonequinhos, câmera que se mexe e entra nas coisas, letra lisa, conceito em letras amarelas, selo do professor ("selo Tabajara", descrito neste documento) | `2027-7ano-m3/` (7º ano · M3 Registros) |
| **Pixel Grande** | Pixel art em tela de 320×180 ampliada 4×, letra quadradona (Press Start 2P), zoom e vista explodida. O professor achou o zoom grande demais e a letra difícil de ler de longe: não usar como padrão | `pixel-grande-7ano-b3-m4/` (M4 Golpes) e `pixel-neon-7ano-m3/render.py` |
| **Pixel Neon** | Pixel art com câmera mais aberta (cena em 85% da tela, pixels menores), letra pixel estreita (VT323, lê de longe e mostra acento), títulos curtos em tarja escura, brilho (glow) nos destaques, um assunto por vez. Mascote "faísca" viajando por um fio **só** quando o assunto tem caminho (ler/enviar dado, internet, hardware); sem poste/luz quando não tem a ver. Inspirado num reel de pixel art sobre a fiação da casa | `pixel-neon-7ano-m3/estilo_reel.py` (+ `estilo_cosmos.py`, a cena da faísca) |

- **Situação em 27/11/2026:** o Clássico continua o padrão. O Pixel Neon foi aprovado pelo professor ("ficou muito bom") como teste no 7º ano · M3; falta ele decidir se vira padrão de 2027.
- **Pixel Neon reaproveita a voz** do vídeo Clássico sem gerar de novo (corta a cena pelas pausas de `voz/voz_pausas.wav`): custo zero de voz. Para refazer: copiar `voz/voz_pausas.wav` e `voz/cenas/??.wav` da pasta Clássico para `voz/` e rodar `python3 estilo_reel.py` (os áudios ficam fora do git, como em todas as pastas de vídeo).
- **Cuidado de conteúdo:** ler um campo faz CÓPIA; a ficha continua com o valor (a faísca leva uma cópia, o valor fica na gaveta).
- Fontes em `ferramentas/video2d/fontes/` (VT323 e Press Start 2P, licença livre OFL).

## O que faz o padrão
- **Historinha com bonequinho**, no estilo "problema → solução": o aluno (bonequinho) tem uma dúvida, a câmera vai até onde a coisa acontece e a resposta aparece.
- **Câmera que se mexe e entra nas coisas**: mergulho da superfície até o fundo do mar, câmera andando de lado, zoom que entra dentro do objeto (o cabo, o computador, o roteador…) e mostra o que tem lá dentro.
- **Profundidade sem 3D**: camadas que andam em velocidades diferentes (o que está na frente anda mais rápido), peixes/objetos atravessando, bolhas, luz.
- **Bonequinho vivo**: pisca, mexe os braços, aponta, nada, se surpreende (boca em "O"), comemora. Pode usar acessórios da cena (máscara de mergulho, capacete…).
- **Conceito em letras grandes amarelas** com contorno azul-escuro, entrando com um "pulinho" no momento em que a voz fala dele.
- **Etiquetas amarelas com seta** apontando as partes do desenho (ex.: PROTEÇÃO, AÇO, FIBRA ÓPTICA).
- **Balões de fala brancos** curtos (o que o bonequinho pensa ou diz).
- **Etiqueta da etapa** no canto superior esquerdo (ex.: O PEDIDO, O CABO SUBMARINO, DENTRO DO CABO).
- **Selo do professor sempre visível** no canto superior direito: "Prof. Welington Laignier" + série e turmas. Cartão final com o nome dele. A escola só aparece em segundo plano.
- Visual: cores vivas e chapadas, fonte Poppins bem grossa, formato **horizontal 1280×720 (16:9)**, 30 quadros por segundo.

## Regras que não mudam (de antes)
- Vídeo só para o professor projetar (aba 🎤 Aula do painel); os computadores dos alunos não têm som.
- Voz: o professor gera no HeyGen (ou no ChatGPT) e manda o MP3. **Nunca esticar nem alterar a voz**: as cenas é que se ajustam à voz. Música de fundo baixinha, em volume fixo. Vinheta de abertura e de encerramento.
- Toda sigla e todo termo técnico explicados; "Onde eu uso isso?" no fim.
- Cada vídeo pronto vai para o YouTube (não listado, conteúdo para crianças, playlist da série) e o id entra em `P.videosMissao` (`js/historia.js`).

## Como fazer (para o Claude)
1. Copiar `ferramentas/video2d/modelo-cabo-submarino.html` e reaproveitar as peças prontas: `boneco()`, `balao()`, `palavra()`, `etiqueta()`, `chip()`, `selo()`, cenários e a função `render(t)` com a linha do tempo.
2. Escrever as cenas da missão (falas = as da História em `dados/historias/`), uma ideia por cena, com movimento de câmera.
3. Antes de gravar: desenhar alguns quadros nos momentos mais cheios e conferir (nada cobrindo nada, texto legível).
4. Gravar: `python3 ferramentas/video2d/gravar.py <cena.html> <saida.mp4>` (Chrome sem tela + ffmpeg). Depois juntar a voz e a música com `-c:v copy`.
5. Versão: os vídeos v3 (estilo antigo) estão no YouTube; os refeitos neste padrão são a **v4**.

## 💬 Legenda de UMA linha (26/11/2026, pedido do professor)
A legenda do rodapé tem **uma linha só**: o texto da cena é dividido em trechos que cabem numa linha (primeiro frase por frase, depois nas vírgulas, e só então em partes de tamanho parecido); as palavras acendem conforme a voz e, quando o trecho acaba, entra o próximo. Ocupa só a faixa de baixo (y ≈ 640 a 718) e não cobre metade da tela como a de várias linhas. Está no `modelo-v4.html` (função `legenda`); todo `video.html` é gerado de novo com `novo_video.py` para pegar a mudança.

## 🎙️ Voz Gemini e crivo da narração (26/11/2026)
- **🎯 Voz de referência:** a do 7º ano · Missão 3 (Registros). Marcações de emoção automáticas do `narrar.py` (poucas, por bloco); não marcar frase por frase à mão no `emocoes.json`, que deixa a voz artificial (teste pixel de 27/11).
- **Voz:** `gemini-2.5-pro-tts`, voz **Charon**, a mesma para todos os vídeos; o estilo (sorriso na voz, pausas antes das palavras importantes, sem tom de desenho animado) e o ajuste leve por série estão em `ferramentas/video2d/vozes/estilos.json`. A chave fica só em `~/.segredos/` (nunca no repositório).
- **Emoção por momento:** antes de cada trecho vai uma direção entre colchetes — `[suspense]`, `[animado]`, `[explicando]`, `[surpresa]` — que a voz usa e não lê. `narrar.py` marca sozinho (problema = suspense, descoberta = surpresa, conceito = explicando, abertura, "Onde eu uso isso?" e fim = animado); para acertar uma cena à mão: `<pasta>/emocoes.json` com `{"3": "[suspense] texto…"}`.
- **Comando:** `python3 vozes/narrar.py <pasta> <série> --montar <saida.mp4>` (gera cena por cena, passa pelo crivo, junta as cenas e chama `finalizar.py --usar-cortes`, que põe a vinheta).
- **✅ Crivo obrigatório (não deixar passar nada):**
  1. **Palavras extras, trocadas ou faltando:** cada cena é transcrita (Whisper local) e comparada palavra por palavra com o texto (números por extenso e em algarismos contam como iguais). Diferença → a cena é gerada de novo (até 3 vezes); se continuar, o vídeo **não é montado** e a cena é revista. Ex.: no teste de 26/11 a voz disse "na sétima *gaveta*" sem a palavra estar no texto.
  2. **Segundos:** duração e velocidade (palavras por segundo) de cada cena, numa faixa normal; o custo é por segundo de áudio, e o suspense alonga um pouco.
  3. **Gasto:** toda chamada vai para `vozes/custos.csv` (tokens de texto, tokens de áudio, segundos, US$), com limite de segurança (`--limite-usd`, padrão US$ 10) que interrompe a geração; a cada lote, conferir o gasto real no Google Cloud (Faturamento › Relatórios) e avisar o professor. Preço: US$ 1 por milhão de tokens de texto e US$ 20 por milhão de tokens de áudio (cerca de 25 tokens por segundo).
  4. **🟢🔴 Desvio inofensivo vs. desvio que muda o sentido (27/11/2026, `vozes/crivo_verde.py`):** a voz vem primeiro e o vídeo se encaixa nela. Quando a voz foge do texto, o crivo classifica:
     - 🟢 **verde (aceita sem gerar de novo):** até 2 palavras de apoio a mais ou a menos ("já", "bem", "então", "aí", "agora", "né"…), fora do começo da frase. O `narrar.py` corrige o texto para o que a voz falou: `falas.txt`, `emocoes.json`, as constantes `F<n>` e as legendas próprias parecidas (cenas.js/video.html), e registra tudo em `voz/aceitas.json`. Economiza a chamada e o dinheiro.
     - 🔴 **vermelho (gera de novo, como antes):** número, negação ("não", "nunca", "só"…), termo técnico de `vozes/protegidas.txt`, nome próprio, palavra nova que não é de apoio, palavra trocada, mais de 2 palavras, mudança no começo da frase ou em palavra que dispara efeito/placa (`em(F<n>, "…")`).
     - Na dúvida é vermelho. `--sem-verde` desliga o verde. Testado em 27/11 sem gastar nada: 🟢 "já"/"bem" aceitos e textos corrigidos; 🔴 "link"→"site" barrado e parou no limite; pasta sem diferença ficou idêntica.

## Custo
- O primeiro vídeo de cada série gasta um pouco mais (criar cenários novos).
- Os seguintes reaproveitam bonequinho, balões, etiquetas e selo: custo parecido com o da História de antes.
- O 3D foi descartado (gasta muito mais e ficou pior que este).

## Peças prontas e cuidados (6º ano · Missão 1 v4, 09/11/2026)
- `ferramentas/video2d/lib.js`: bonequinho (`boneco`, com `camisa`, `cabelo:"longo"` para meninas), balões, palavras, etiquetas, selo.
- `ferramentas/video2d/6ano-m1/`: o vídeo completo (16 cenas), `audio.py` (música e efeitos sintetizados, sem arquivos de terceiros), `alinhar.py` (acha as pausas da voz e define o tempo de cada cena) e `durs.json` (tempos usados).
- Cuidados aprendidos: o cabelo comprido não pode passar por baixo do queixo (parece barba); mão sempre de desenho animado (estilo emoji 👉, com contorno macio e dobrinhas), apontando de lado com os outros dedos dobrados (`maoApontando`), nunca um dedo sozinho em pé (parece gesto obsceno). Nada importante no rodapé, onde fica a legenda.
- Fluxo: falas → o professor gera o MP3 (pausa de 1 s entre parágrafos) → `alinhar.py` → `gravar.py <saida> durs.json` → `audio.py` → mistura com a voz (música cerca de 18 dB abaixo da voz).

## Abertura de todo vídeo (pedido do professor em 09/11/2026)
- A abertura tem que ser **"digna de um Oscar"**: enquanto a voz fala o título, o título e o problema da aula aparecem **com destaque e efeito**, numa mini cena criada para o tema daquela missão. **Não precisa ser sobre mistério**: cada vídeo tem a sua ideia própria (aventura, desafio, corrida, viagem, alerta…). O exemplo do 6º ano M1 é um mistério: o nome da missão em cima, uma mini cena do mistério no centro (ex.: no 6º M1, o arquivo pisca e some, fica o contorno tracejado e um "?" grande com interrogações voando) e o **subtítulo do problema em letras grandes amarelas** com uma tremidinha (ex.: "O MISTÉRIO DO TRABALHO QUE SUMIU!").
- Recursos que ajudam: holofote, efeito sonoro curto combinando com o clima da abertura (ex.: `misterio` em `audio.py` para suspense) e o bonequinho reagindo no canto.
- O nome **Prof. Welington Laignier** fica em destaque na abertura (faixa amarela embaixo), além do selo de sempre.

## Pausa entre assuntos (pedido do professor em 09/11/2026, a partir do 8º ano)
- Ao trocar de assunto ou tópico (ex.: do último conceito para o "Onde eu uso isso?"), tem que haver uma **pausa perceptível**.
- No texto para a voz: pedir **2 segundos de pausa entre os parágrafos** (cada parágrafo é uma cena).
- Na montagem: além da pausa da voz, inserir **cerca de 0,7 s de silêncio** em cada troca de cena (só separando os trechos da voz, sem esticar nem alterar a voz), com o "vush" de transição e a troca de cena acontecendo nesse respiro.

## A legenda nunca cobre nada (pedido do professor em 09/11/2026)
- A legenda fixa do rodapé **nunca** pode ficar por cima de texto ou informação da cena (no 7º ano, a etiqueta "A NOSSA SALA DE INFORMÁTICA" ficou coberta).
- Regra: **nenhum vídeo é gravado sem passar pelo verificador**: `python3 ferramentas/video2d/verificar_legenda.py <pasta_do_video> <durs.json>`. Ele percorre o vídeo a cada 0,1 s, mede onde a legenda está e onde há texto na cena, e lista cada conflito (texto e segundos). Só gravar quando ele disser "OK".
- O verificador só enxerga textos; para desenhos importantes (bonequinho, telas, objetos), conferir os quadros com `quadros.py` e deixar tudo acima da faixa da legenda (cerca de y = 570 em 720).

## Legenda escrita do jeito certo (pedido do professor em 09/11/2026)
- O texto para a voz pode trazer as siglas escritas do jeito que se fala ("dê ene ésse", "í pê", "tê cê pê barra í pê"), para a narração pronunciar certo.
- A **legenda** do vídeo mostra sempre a forma escrita correta (DNS, IP, TCP/IP, HTTPS, Ctrl + S). Em cada cena: `fala` = texto falado; `legenda` = texto escrito (usado na tela quando existe).

## Legenda sincronizada com a voz (anotado pelo professor em 10/11/2026)
- Nos 8 vídeos de 10/11, voz e efeitos sonoros ficaram no lugar certo, mas **em alguns momentos a legenda ficou fora de sincronia** com a fala.
- Causa: as palavras da legenda acendem num ritmo igual ao longo da cena, e a voz não fala num ritmo igual (respira nas vírgulas e nos pontos, acelera em listas).
- **Feito a partir do vídeo extra do 8º M1 (10/11):** `alinhar_frases.py` alinha cada frase às pausas da voz (rápido, funciona mesmo quando a voz não faz pausa longa entre parágrafos) e confere pelos "núcleos de sílaba" do áudio; `fala_sync.py` grava no `video.html` o início real de cada palavra (`window.FALA`). A legenda acende pela fala real e os desenhos e efeitos são marcados por palavra (`A("palavra")`), então tudo acompanha a voz. Montagem: `alinhar_frases.py` → `fala_sync.py` → `finalizar.py --usar-cortes`.
- Correção para os próximos: usar as pausas que o `finalizar.py` já encontra dentro de cada parágrafo para acender a legenda por trecho (cada trecho entre duas pausas acende no tempo real em que é falado, dividido pelas sílabas) e, antes de entregar, conferir quadros em 2 ou 3 pontos de cada vídeo.

## Vídeo extra "ultra explicado" (combinado em 10/11/2026)
- **Não é o padrão.** O padrão continua sendo o videozinho curto de cada missão.
- O vídeo extra é um reforço que o professor pede **só quando o assunto exigir** (quando ele perceber que a turma vai ter dificuldade mesmo com a explicação e o vídeo curto).
- Como é: explica a missão inteira do começo ao fim, passo a passo, como para uma criança, com historinha (ex.: Bia e o robozinho Bit com cartas numeradas), usando os mesmos exemplos das tarefas do portal. Pode ser mais longo (o do 8º M1 tem cerca de 6 minutos).
- Primeiro: `ferramentas/video2d/8ano-m1-extra/` (Listas: busca sequencial, busca binária e método da bolha).

## ✅ Lista de conferência obrigatória (25/11/2026, cobrança do professor: "não temos motivo para economizar")
Em 25/11/2026 a varredura achou 30 vídeos de 2027 abaixo do padrão (9 a 10 cenas, sem câmera, cara de slide). Nenhum vídeo sai sem cumprir TODOS os itens:

**Roteiro (o vídeo tem que prender E ensinar)**
1. Uma história com começo, meio e fim que atravessa o vídeo inteiro (o personagem tenta, erra, descobre e vence), não só a 1ª e a última cena.
2. Um "mundo" ou metáfora para o tema (ex.: 8º M4 = programa de auditório "Show do Meio"; Especial Teclado = Cidade Teclado).
3. O conteúdo da apostila inteiro e correto: todo conceito, termo e exemplo da missão aparece, explicado e demonstrado (não basta citar).
4. Ritmo: frases curtas, surpresa e humor; uma ideia por cena; 12 a 20 cenas, conforme o conteúdo.

**Visual**
5. Abertura "digna de Oscar": mini cena própria do tema, com o título, o subtítulo do problema e o nome do professor em destaque.
6. Câmera que se mexe: aproxima, afasta, passeia e entra nas coisas (função `camera()`), em quase todas as cenas.
7. Profundidade: cenário em camadas (fundo, meio, frente), luz e objetos atravessando.
8. Mostrar acontecendo: o bonequinho FAZ (as coisas caem, acendem, pulam), em vez de cartão ou tabela de texto. Tabela só como resumo.
9. Bonequinho vivo e presente na maioria das cenas, reagindo (pisca, aponta, comemora, se assusta).
10. Conceito em letras grandes amarelas, etiquetas com seta e balões de fala.
11. Legenda não cobre nada (verificador) e quadros conferidos antes de entregar.
12. **Narração passou no crivo** (`vozes/narrar.py`, 26/11/2026): nenhuma palavra extra, trocada ou faltando; segundos e velocidade de cada cena conferidos; custo registrado em `vozes/custos.csv` e gasto real conferido no Google Cloud a cada lote.

### 🤖 Verificador automático (obrigatório, 25/11/2026)
`python3 ferramentas/video2d/verificador.py <pasta>` (ou `todos`). Desenha o vídeo de verdade e espiona cada texto e cada fundo pintado no canvas. **Só entrega quem sair ✅ APROVADO (zero erros).**
- ❌ Reprova: legenda cobrindo texto; texto maior que o fundo/barra/contorno atrás dele; texto embaixo do selo; abertura sem mini cena; sem cartão final; câmera parada (menos de 40% das cenas); poucos personagens (menos de 30%); poucas palavras-conceito amarelas (menos de 25%); falta "Onde eu uso isso?" em cena própria; cena sem movimento; roteiro curto; conceitos da apostila faltando (mais de 40% das palavras-chave do resumo).
- ⚠️ Avisa: ortografia (dicionário pt-BR do LibreOffice; nomes próprios aceitos ficam em `verificador-palavras.txt`), número por extenso sem legenda em algarismos, texto cortado na borda, textos sobrepostos, poucas setas/balões, cena sem efeito sonoro, sem "Missão cumprida".

Piloto no padrão completo: `ferramentas/video2d/2027-8ano-m4/` (13 cenas, câmera, palco em camadas, plateia que reage).

## 🎮 Vinheta de entrada (aprovada em 25/11/2026: versão de 10 s)
Antes de todo vídeo de missão: o Prof. Welington em pixel art (o do jogo Byte) corre numa mini fase pegando chips com placar, bate no bloco ?, o balão escreve “BEM-VINDO À MISSÃO!” letra por letra, missão e título digitados (acentos desenhados ponto a ponto), o Byte chega e os dois comemoram, START! e a tela se desfaz em quadradinhos. Música e efeitos de 8 bits do jogo. `python3 ferramentas/video2d/vinheta/gerar_vinheta.py "MISSÃO 6" "TÍTULO" "8º ANO · 1º BIM. 2027" vinheta.mp4 [video.mp4 final.mp4]` — é colada ANTES do vídeo, então a voz e a legenda do vídeo não mudam.

### Selo do professor (26/11/2026)
- O verificador reprova qualquer texto que **encoste** no selo (antes só reprovava quando cobria mais de 15% do texto).
- `palavra()` (lib.js) desvia sozinha do selo: desliza para a esquerda ou, se não couber, desce.
- A placa do "MISSÃO CUMPRIDA!" foi para `rr(70, 92, 860, 112)`, com o texto em (500, 148), longe do selo.

## 🏝️ REGRA: cada série é uma ilha (30/11/2026, pedido do professor)
Um aluno de uma série **não assiste nem lê** o material de outra série, e não lembra o que viu um ano antes. Então:
- **Nunca** escrever "no 7º ano você viu…", "como você aprendeu no 6º ano…", "lembra do ano passado?", nem comparar com o vídeo ou a aula de outra série ("o aviso de vocês é diferente").
- Quando o conteúdo depende de algo de outra série, **explique de novo, completo**, como se fosse a primeira vez ("Uma lista guarda vários dados em ordem…"). No máximo use "Você sabia?" ou "Relembrando:", sem citar a série.
- Vale para apostila (original e ilustrada), roteiro, guia, vídeo, prova e jogos.

## 📢 Vídeos de AVISO (30/11/2026, ideia do professor) — regras próprias e verificador próprio
Aviso = vídeo curto em que o **Prof. Welington em desenho** (o mesmo do pixel da vinheta, no estilo das apostilas: cabelo escuro curto, barba, camisa branca com crachá "PROF", calça azul; função `profW()` em `ferramentas/video2d/aviso-ultima-semana/pecas.js`) dá um recado à turma. Passa no começo da aula, antes do vídeo da aula, em sincronia (projetor + tela dos alunos, com legenda, porque os PCs dos alunos não têm som).
- Pasta começa com `aviso-` e o título da aba com `Aviso · …`; **sem vinheta** (`finalizar.py … --sem-vinheta`).
- 15 a 75 s; a 1ª fala começa com "Atenção…"; o professor aparece em pelo menos metade das cenas; a mensagem principal aparece **escrita na tela** em pelo menos 60% das cenas; a última cena tem um fecho (frase final ou comemoração).
- 🏝️ Cada série é uma ilha: o aviso nunca compara com outras turmas ou séries.
- Não tem "Onde eu uso isso?", abertura de Oscar, cartão final nem "Missão cumprida". As regras visuais (legenda que não cobre nada, texto dentro do fundo, nada cortado, movimento sem travar) e a ortografia valem igual.
- O `verificador.py` reconhece sozinho a pasta `aviso-*` e aplica estas regras (`avisos_regras()`).
- **🔁 Fluxo de um aviso novo (combinado com o professor em 30/11/2026):** (1) ele explica o recado e para quais séries; (2) o Claude escreve o roteiro e ele aprova; (3) o Claude monta o vídeo, passa no verificador, sobe no YouTube (Não listado, para crianças) e entrega numa pasta nova do Downloads; (4) o Claude deixa configurado no painel (🎤 Aula › 🚦 Sala de espera › **📢 Aviso da semana**: códigos dos vídeos, texto da faixa do lobby e data final). Na aula é automático: a faixa aparece no lobby, o 🎬 Começar pelo vídeo toca o aviso e depois o vídeo da aula, e tudo some sozinho depois da data final. O professor pode ajustar sozinho na mesma gaveta.

## 🎨 Animação em código e o cardápio de estilos (03/12/2026, aprovado pelo professor: "que salto gigantesco… ficou muito melhor")
- A partir do teste antes × depois do 6º ano 2027 · M2, os vídeos podem ser feitos com a **animação em código** (`ferramentas/animacao/`): personagem com emoções atuadas (antecipação, reação e acomodação; nunca parado), **isométrico 2.5D** para lugares e caminhos e **adesivo explicativo** (cartões com borda branca, câmera passeando numa tela grande) para conceitos, listas e etapas.
- **Quem escolhe o estilo de cada cena é o Claude**, como diretor de arte, pela régua de `docs/CARDAPIO-ANIMACAO.md` (tipo de cena → estilo). O professor aprova só o **mapa do vídeo** (uma linha por cena) e o resultado. Estilo usado pela primeira vez → amostra de 20–30 s antes.
- Toda conversa de vídeo segue a skill **"diretor-de-animacao"**. Todas as regras deste documento continuam valendo (voz, crivo, legenda, sem congelar, termo em inglês, regra do jogo, nome do professor, cada série é uma ilha, vídeo reaproveitável).
- Montagem e conferências num comando: `bash ferramentas/animacao/montar.sh <pasta> [--vinheta …]` (verificador de legenda/selo/etapa, freezedetect, telas pretas, volume e folha de contato).
- Vídeo feito assim **não substitui** o vídeo atual no portal nem no YouTube sem o "sim" do professor; quando for troca, entregar o **antes × depois**.

## 📌 Regras do professor sobre vídeos (trazidas da memória do Claude em 28/11/2026, para a memória ficar mais leve)

- **📁 Entrega no computador do professor (30/11/2026):** tudo o que vai para a pasta Downloads dele vai **numa pasta nova, só daquela entrega**, com nome bem claro: `SUBIR <dd-mm> - <o que é> (<título>)`, por exemplo `SUBIR 30-11 - Video aula IA 7o ano (Quem inventou a IA)`. Nunca misturar arquivo novo com coisa antiga numa pasta que já existe.
Estas regras valem em toda conversa. A memória do Claude passou a apontar para esta seção.
- Os slides foram substituídos por vídeos narrados das missões, um por missão, no padrão 2D (18/11/2026). Eles são projetados na sala (os PCs dos alunos não têm som) e ficam no painel do professor; quem estuda em casa assiste no portal.
- Vinheta de abertura e de encerramento em todos os vídeos, com música baixinha; a de entrada é a de 10 s em pixel art com o professor, no estilo do jogo Byte (ferramentas/video2d/vinheta), desde 25/11/2026.
- Voz: Gemini TTS (gemini-2.5-pro-tts, voz Charon), a mesma em todos os vídeos, com ajuste leve de tom por série (26/11/2026). As cenas se encaixam na voz, sem esticar nem alterar a voz; música de fundo baixinha em volume fixo; o nome do professor, com a série e as turmas, em destaque em todos os vídeos.
- Narração um pouco mais animada onde couber, com surpresa e suspense nos momentos certos (direções de emoção entre colchetes, que a voz não lê) (26/11/2026).
- Crivo da narração, sem deixar passar nada: transcrever e comparar com o texto. Um desvio pequeno e inofensivo é aceito e a legenda se ajusta (desde 27/11/2026). Mudou sentido, termo técnico, número ou nome: gerar de novo. Conferir os segundos e o custo (por segundo de áudio) e fiscalizar o gasto real no Google Cloud a cada lote.
- Padrão de qualidade ("selo Tabajara", 09/11/2026): historinha problema → solução, câmera que entra nas coisas, profundidade, bonequinho que pisca, aponta e reage, conceito em letras grandes amarelas, etiquetas com seta, balões e o selo do professor. Abertura "digna de um Oscar": título e problema da aula com uma mini cena própria de cada missão, e o nome do professor em destaque. 3D descartado.
- Pausa perceptível ao mudar de assunto; a legenda nunca cobre informação da cena; a legenda fica sincronizada com a voz ao milésimo.
- Duração de até uns 16 min não é problema, desde que prenda a atenção. O vídeo "ultra explicado" é extra, só quando o professor pedir.
- Nunca simplificar o padrão por conta própria: abaixo do padrão, refaz (mesmo que seja preciso refazer o áudio).
- O professor não confere vídeo por vídeo: tudo passa pelo verificador (ferramentas/video2d/verificador.py), e se passar é só avisar e seguir.
- **🎙️ Primeiro a voz, depois a montagem (regra do professor, 29/11/2026):** a voz pode sair com palavrinhas a mais ou a menos ("já", "bem", "então"…), e o crivo 🟢 verde aceita e **muda o texto da fala e da legenda** para ficar igual ao que a voz disse. Por isso a ordem é sempre: (1) roteiro e cenas desenhadas, verificador sem voz; (2) **voz** cena por cena com o crivo completo (`narrar.py`); (3) só então a **montagem final** (`--montar`), o verificador de novo e a conferência dos quadros (legenda e sincronia). Nunca montar, conferir a legenda final, subir no YouTube nem ligar no portal antes de a voz passar no crivo; se a voz for refeita, refazer também a montagem.
- **⭐ Vídeo de referência (30/11/2026):** a aula especial "Quem inventou a IA?" (8º e 9º ano) é o estilo que o professor procurava desde o começo ("agora sim tá no ponto que eu queria"): roteiro em mundo/história, desenhos em camadas, voz Gemini Charon com emoção, legenda na palavra exata e movimentos suaves. Na dúvida sobre o padrão de um vídeo novo, comparar com ela (pastas `especial-ia-8ano` e `especial-ia-9ano`, ramos `aula-especial-ia*`).
- **🇺🇸 Termo em inglês falado em inglês, depois em português, depois a explicação (regra do professor, 30/11/2026):** quando o assunto tiver um termo que nasceu em inglês, a narração diz o termo **em inglês, com pronúncia de inglês** (como "Artificial Intelligence" no vídeo do 9º ano da aula especial da IA, que o professor adorou), depois a **palavra em português** ("inteligência artificial") e só então a **explicação** em português. Na tela, o termo em inglês aparece escrito em destaque junto com a fala. Vale para os próximos vídeos (o do 8º da aula especial não precisa ser refeito). Seguir a regra das traduções: traduzir só quando a tradução faz sentido (ex.: *machine learning* → aprendizado de máquina); quando não há tradução útil (ex.: *software*), dizer o termo em inglês e ir direto para a explicação. Na voz Gemini, escrever o termo em inglês normalmente no texto da fala (ela já pronuncia em inglês) e conferir no crivo que saiu em inglês.
- **🧭 A regra do jogo logo no começo (organizador prévio, regra do professor, 30/11/2026):** toda história com um objetivo que se acumula (peças que voltam ao robô, placas no varal, provas do detetive, figurinhas…) **explica no começo, na fala e na tela, como a aventura funciona** — o que o herói vai juntar, onde isso aparece (ex.: os 8 encaixes vazios no peito do Cronobô) e como fica no fim. Nunca contar com o aluno ter visto o vídeo de outra série (🏝️ cada série é uma ilha). Nasceu do vídeo do 7º da aula de IA, que só dizia no fim que as placas devolviam as peças ao Cronobô; corrigido em 30/11 com a fala da missão e a cena dos encaixes. Conferir isso ao aprovar o roteiro.
- **🎯 Todo vídeo tem a sincronia fina com movimento suave (regra do professor, 30/11/2026 — "ficou muito bom mesmo"):** é o padrão de TODOS os vídeos, novos e refeitos: legenda acendendo na palavra exata da voz e movimentos suaves que acompanham o ritmo da fala, sem parar. Já vem pronto: o `modelo-v4.html` (usado pelo `novo_video.py`) tem o motor com `window.SYNC`, e o `finalizar.py --usar-cortes` roda o `sync_cenas.py` sozinho depois da voz. Vídeo antigo que for remontado ganha o mesmo motor (copiar o bloco do `render()` do modelo para o `video.html` dele).
- **🎬 Movimentos nunca travam (regra do professor, 30/11/2026):** a legenda pode (e deve) seguir a palavra exata que a voz está falando, mas o **relógio dos movimentos/efeitos nunca pode parar** nas pausas da voz (vírgula, ponto, respiração). Ele só pode desacelerar, de forma suave. Erro real que aconteceu: na aula especial "Quem inventou a IA?" (8º e 9º), a sincronia fina fez o relógio da cena seguir a palavra falada; em cada pausa tudo parava e o professor sentiu o vídeo "engasgando, como se estivesse travando". Correção: legenda na palavra exata; efeitos com a média do relógio sincronizado numa janela de 3 s (`sync_cenas.py` + `render()` do `modelo-v4.html`). **Conferência obrigatória antes de entregar** qualquer mudança no tempo do vídeo: contar os congelamentos com `ffmpeg -i video.mp4 -vf "freezedetect=n=0.0005:d=0.4" -map 0:v -f null - 2>&1 | grep -c freeze_start` e comparar com a versão anterior; se subir, há travamento — corrigir antes de mandar.
- **Vídeo reaproveitável (28/11/2026):** dentro do vídeo não vai nada que mude de ano para ano (ano, bimestre, turma, data, "na aula passada"). O vídeo fala só do conteúdo da missão; essas informações aparecem pelo portal, por cima (barra de título, vinheta, letreiro). O nome do professor continua em destaque dentro do vídeo. A Revisão é feita **em partes, uma por missão** ("Rev M1", "Rev M2"…), e o portal emenda a vinheta e só as partes das missões que a turma viu. **Formato aprovado (28/11/2026): 🚂 Trem da Revisão** (cada parte é uma estação, uns 2 min; peças em `ferramentas/video2d/revisao-2026/helpers-revisao.js`, montagem com `revisao-2026/montar.sh`; o verificador tem regra própria para as pastas `rev-*`). Sobe a versão **sem vinheta** (o portal já toca a vinhetinha da Aula ao vivo).
- **🧩 Versões do mesmo assunto para séries diferentes são independentes (29/11/2026, regra do professor, corrigida por ele no mesmo dia):** quando o **mesmo assunto** ganha um vídeo para cada série (ex.: a aula especial "Quem inventou a IA?" no 6º, 7º, 8º e 9º), nenhuma versão é continuação da outra: cada uma apresenta tudo do zero (personagens, mundo, cada termo), como se o aluno nunca tivesse visto as outras. **Já dentro da mesma série**, quando um vídeo é de fato a sequência de outro (ex.: missões seguidas, uma semana depois da outra), ele **pode** continuar a história.

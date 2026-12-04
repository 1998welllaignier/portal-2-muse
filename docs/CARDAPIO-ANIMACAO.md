# 🎨 Cardápio de animação: que estilo usar em cada cena

> **Para que serve:** o professor não precisa olhar repositório nenhum. Quem decide o estilo de cada cena é o **Claude, no papel de diretor de arte**, seguindo esta régua escrita. O professor aprova só o **mapa do vídeo** (uma linha por cena) e o resultado.
> Nasceu em 03/12/2026, depois do teste "antes × depois" do 6º ano 2027 · M2. A reação do professor foi: "Nossa senhora, que salto gigantesco… ficou muito melhor."
> Vale **junto** com `docs/PADRAO-VIDEOS-2D.md` (as regras de vídeo do professor continuam todas valendo) e com a Regra de ouro 0 do `docs/PADRAO-DE-QUALIDADE.md` (edutretenimento: cada vídeo tem um mundo próprio).
> Quem segue isto é a **skill "diretor-de-animacao"**. As peças prontas ficam em `ferramentas/animacao/`.

---

## 1. Quem decide o quê

| Decisão | Quem | Como |
|---|---|---|
| O **mundo** do vídeo (a metáfora: cidade, viagem, fábrica, show…) | Claude propõe, professor aprova | Nasce do assunto, nunca se repete de um vídeo para outro (Regra de ouro 0) |
| O **tipo** de cada cena | Claude | Lendo a fala da cena, pela tabela da seção 3 |
| O **estilo** de cada cena | Claude | O tipo já diz o estilo (seção 3); as fichas (seção 4) dizem como fazer |
| A **emoção** do personagem em cada momento | Claude | Pela fala (seção 5.4) |
| **Aprovar** | Professor | Recebe o **mapa** (seção 6): responde "pode" ou muda uma linha. Estilo usado pela primeira vez → recebe antes uma **amostra de 20–30 s** |

O professor nunca precisa saber de onde veio cada técnica. Se ele não estiver presente para aprovar o mapa, o Claude segue a régua, monta e avisa no fim o que decidiu.

---

## 2. O caminho de um vídeo (do roteiro à entrega)

1. **Roteiro e voz já existem** (fluxo de sempre: `PADRAO-VIDEOS-2D.md`, voz Gemini/Charon, crivo). A animação **não mexe na voz**: as cenas se encaixam nela.
2. **Mundo**: uma frase. Ex.: 6º M2: "dentro do computador há uma cidade; o 2 + 3 viaja de trem pelas três estações".
3. **Tipo de cada cena** (seção 3) → **estilo** → **mapa** (seção 6) → professor aprova.
4. **Amostra** de 20–30 s da parte mais difícil (sempre que houver estilo novo ou mundo novo).
5. **Tempos das palavras**: `python3 ferramentas/animacao/tempos.py <pasta>` (gera `palavras.js`).
6. **Cenas** em `ferramentas/animacao/videos/<nome>/cenas.js` (copiar de `ferramentas/animacao/modelo/`). **Tudo** é marcado pela palavra falada: `wt(cena, "palavra")`.
7. **Montagem com conferências**: `bash ferramentas/animacao/montar.sh <pasta> [--de X --ate Y] [--vinheta "MISSÃO 2" "TÍTULO" "6º ANO"]`
   (verificador de legenda/selo/etapa → imagem → música e efeitos → voz → congelamentos, telas pretas, volume → folha de contato).
8. **Olhar** a folha de contato e os quadros-chave (seção 8). **Júri independente** em vídeo importante (seção 8.3).
9. Entregar numa **pasta nova** do Downloads (`VER dd-mm - …` para aprovar, `SUBIR dd-mm - …` para o YouTube) e, quando for troca de vídeo, com o **antes × depois**. Nada substitui o vídeo atual no portal nem no YouTube sem o "sim" do professor.

---

## 3. 🧭 A régua: tipo de cena → estilo

Leia a fala da cena e procure os **sinais**. Uma cena tem **um tipo principal** (uma ideia por cena). Quando dois tipos aparecem, a cena começa num estilo e **passa para o outro com uma transição do próprio meio** (ex.: a cidade isométrica vira a tela grande dos adesivos com a cortina diagonal).

| # | Tipo de cena | Sinais na fala | Estilo | Peça pronta |
|---|---|---|---|---|
| T1 | **Abertura** | o título da missão | **Abertura de Oscar** no próprio mundo: mini cena + título + problema em amarelo + faixa com "Prof. Welington Laignier" | `palavra`, faixa (modelo) |
| T2 | **Problema / mistério / gancho** | "X fez…, e aconteceu…", "mas por quê?", "o que aconteceu?" | **Personagem atuando** num cenário real (sala, casa, rua), câmera fecha no rosto na reação | `pose` + `personagem` |
| T3 | **Entrar / mergulhar / mudar de escala** | "vamos entrar", "lá dentro", "por dentro", "dentro do cabo" | **Mergulho**: a câmera entra no objeto (tela, cabo, peça) e sai no outro mundo, com clarão ou túnel | `camAt` (zoom "in") + `clarao` |
| T4 | **Lugar, sistema, caminho entre partes** | "parece uma cidade", "cada parte tem um trabalho", "vai de… até…", "passa por", rede, hardware, internet | **Isométrico 2.5D** (cidadezinha, ilha, maquete), com a informação viajando pelas trilhas | `isometrico.js` |
| T5 | **Conceito com nome, etapas, classificação, lista de exemplos, comparação** | "são três etapas", "X, Y e Z são…", "existem dois tipos", "a diferença é" | **Adesivo explicativo**: cartões com borda branca colando na tela grande, câmera passeando | `adesivo`, `cartaoAdesivo`, `telaGrandeFundo` |
| T6 | **Termo em inglês** | palavra que nasceu em inglês (*touchscreen*, *software*, *download*) | **Placa do termo** (regra 🇺🇸): termo em inglês grande → tradução (só se fizer sentido) → explicação | `termoIngles` |
| T7 | **Como fazer no computador** (atalho, clique, menu, programa) | "aperte", "clique", "abra", "Ctrl + …" | **Tela viva**: janela do Windows redesenhada em código (nítida em qualquer zoom), cursor = o aluno, teclas grandes acendendo | *a construir* (ref.: `lemo-opuscar/styles/living-screencast`) |
| T8 | **Processo em sequência** (algo que se transforma em etapas) | "primeiro… depois… no fim", "o arquivo vira…" | **Linha de montagem**: corte de uma fábrica, a "carga" anda numa só direção, cada sala é uma etapa | *a construir* (ref.: `styles/assembly-line-diagram`) |
| T9 | **Peça por dentro** (hardware) | "dentro do gabinete", "as partes do…" | **Vista explodida 2D**: as camadas se separam num eixo, com setas e nomes | *a construir* (ref.: `styles/teardown`, `hardcore-info`) |
| T10 | **Rede, rotas, muitos lugares ligados** | internet, roteador, "o pacote viaja", Wi-Fi | **Mapa de metrô** ou **placa de circuito** (a informação é luz correndo nas linhas) | *a construir* (ref.: `styles/transit-map`, `circuit-board`) |
| T11 | **Número, tamanho, quantidade** | "mil vezes", "quanto cabe", "megabyte, gigabyte" | **Objetos contáveis** que se empilham em escala (cada bloquinho = 1 unidade) | *a construir* (ref.: `styles/data-physical`, `dataviz`) |
| T12 | **Alerta, regra de ouro, segurança** | "cuidado", "nunca", "regra de ouro", "perdeu" | **Personagem atuando** (susto → solução) + **placa da regra** em adesivo + som de alerta | `pose`, `adesivo`, `marca` |
| T13 | **Recapitular** | "viu o caminho?", "resumindo", "a viagem completa" | **Volta à tela grande** com tudo carimbado (✓): rima com a regra do jogo da abertura | `telaGrandeFundo`, `cartaoAdesivo(…, carimbo)` |
| T14 | **Vitória / missão cumprida** | "missão cumprida", "conseguiu", "agora sabe" | **Personagem feliz** + confete + o mundo inteiro aceso; o final ecoa o começo | `pose("feliz")`, `confete` |
| T15 | **Onde eu uso isso?** | "Onde eu uso isso?" | **Adesivos do dia a dia** na tela grande (mercado, celular, escola…), cada um com uma mini cena que mexe | `adesivo` |
| T16 | **Chamada final** | "agora é com vocês", "abram a Missão" | **Cartão final** com o nome do professor em destaque | `palavra`, faixa |
| T17 | **Pergunta para a turma / desafio** | "e você, sabe…?", "qual destes…?" | **Show de perguntas**: placas que caem no ritmo, contagem, resposta revelada | *a construir* (ref.: `styles/game-show`) |

**Sempre, em todas as cenas:** legenda de uma linha acendendo na palavra exata, selo do professor, etiqueta da etapa no canto, nada parado, música baixinha e um som para cada ação.

---

## 4. Fichas dos estilos

Cada ficha diz quando usar, quando **não** usar, a **assinatura** (o que tem de aparecer para o estilo ser reconhecido) e os cuidados. "Pronto" = já está em `ferramentas/animacao/`; "a construir" = na primeira vez, monte a peça na biblioteca (e mostre a amostra ao professor).

### 4.1 Personagem atuando — pronto (`personagem.js`)
- **Quando:** problema, susto, dúvida, descoberta, alerta e vitória; ou seja, toda virada da história. O personagem fixo da série aparece em pelo menos metade das cenas, nem que seja pequeno num canto do mundo.
- **Assinatura (técnica do ClaudeAnimationBase):** **antecipação** (encolhe e aperta os olhos uns 0,3 s antes de mudar) → **reação** (estica, dá um pulinho, os olhos abrem) → **acomodação** (passa um pouco do ponto e volta). Cada emoção tem o **seu movimento** e ele nunca fica parado. Os **olhos lideram**, o corpo segue e o cabelo chega por último.
- **Emoções prontas:** foco, surpresa, curiosa, pensando, animada, maravilhada, feliz, orgulhosa, triste, preocupada, assustada, confusa, explicando. Use `pose(t, [[t0, "foco"], [wt(k, "arregalou") - .05, "surpresa"], …])`.
- **Marcas pintadas** junto da cabeça: `!` (susto), `?` (dúvida), estrelas (alegria), brilho, gota (aflição), coração, lâmpada (ideia).
- **Cuidados:** a mudança cai **na palavra** que a provoca (−0,05 s). Uma leitura de cada vez: a reação precisa de tempo para ser vista (≥ 0,8 s). Na reação forte, a câmera **fecha no rosto** (a cabeça ocupa pelo menos ⅓ da altura da tela). **Sobrancelha:** "preocupada" e "brava" são o mesmo traço invertido, então confira o quadro de perto. Mão nunca com um dedo só em pé. Os dois braços nunca na mesma pose ao mesmo tempo. **Nunca** usar o boneco do kit (Clawd, mascote de marca).

### 4.2 Isométrico 2.5D — pronto (`isometrico.js`)
- **Quando:** lugar, sistema ou caminho: o "dentro" de algo (computador, rede, escola, internet), peças com função, informação indo de um lugar a outro.
- **Não quando:** a ideia é uma lista ou uma definição (use adesivo), ou não há lugar nenhum.
- **Assinatura:** projeção 2:1 sem perspectiva; uma ilha (placa) flutuando; prédios que **nascem em onda** com pulinho (`cresce`); cada prédio com um **detalhe que conta o que ele faz** (teclado no telhado da entrada, engrenagens e "CPU" na fábrica, telão na saída); **pulsos de luz** que nunca param nas trilhas (`pulsos`); nomes em **adesivo** em cima de cada prédio; câmera em **deslizes paralelos** (sem girar), afastando no fim para mostrar a ilha inteira.
- **Cuidados:** desenhe de trás para a frente (ordene por i + j). Paradas da mesma rota em i + j constante ficam lado a lado na tela. O personagem pequeno na praça (escala ~0,2) mostra a escala.

### 4.3 Adesivo explicativo — pronto (`adesivo`, `cartaoAdesivo`, `telaGrandeFundo`, `setaTracejada`, `bilhete`)
- **Quando:** conceitos com nome, etapas, listas de exemplos, comparações, classificações, recapitulação e "Onde eu uso isso?".
- **Assinatura (estilo "PaperClip"):** tudo vira **adesivo com borda branca grossa e sombra macia**; os adesivos **colam na palavra** com "passa e volta"; vivem numa **tela grande** (fundo claro com grade) e a **câmera passeia** de um ponto a outro, sem cortar; 2 a 3 cores, título em amarelo com contorno; cada frase da voz traz um elemento novo.
- **Regra do jogo (organizador prévio):** quando a história junta coisas (paradas, peças, provas), mostre logo no começo as **vagas tracejadas** e o **espaço do carimbo ✓** em cada cartão, e use `cartaoAdesivo(…, carimbo)` para carimbar quando a história passar por ali.
- **Cuidados:** um adesivo por palavra; a câmera chega **antes** do adesivo colar (o olho já está lá); texto curto (lido em 1,5 s + letras ÷ 15).

### 4.4 Mergulho — pronto (`camAt` com entrada "in", `clarao`, `iris`, `cortinaDiagonal`)
- **Quando:** ao passar do mundo real para o mundo da metáfora (e na volta).
- **Assinatura:** a câmera acelera para dentro do objeto (zoom até ~9×), o conteúdo da tela vira um túnel e um clarão branco abre o mundo novo, que começa bem perto e se afasta.
- **Volta:** o caminho inverso ("A Lara saiu do computador…"), para o final rimar com o começo.

### 4.5 Termo em inglês — pronto (`termoIngles`)
- Regra do professor (30/11/2026): a voz diz o termo **em inglês**, depois em português e depois explica. Na tela: o termo grande em amarelo, "= tradução" (só quando faz sentido) e uma linha de explicação, colando na palavra em que a voz diz o termo.

### 4.5.1 Todo termo e toda sigla explicados na própria voz (regra do professor, 03/12/2026)
Ao aprovar o mapa do 6º M2, o professor lembrou: **nos próximos vídeos, cada termo tem de ser explicado sempre**. Por isso, já no **roteiro**, antes de gerar a voz:
- **Sigla:** a voz diz a sigla, o que cada letra significa (em inglês, com pronúncia de inglês, quando a sigla vem do inglês), a tradução e para que serve. Ex.: "CPU, *Central Processing Unit*, a unidade central de processamento: o cérebro que faz as contas".
- **Termo em inglês:** em inglês → em português (quando a tradução faz sentido) → a explicação (regra 🇺🇸 do `PADRAO-VIDEOS-2D.md`).
- A placa da tela (`termoIngles`) mostra **o que a voz disse**: nunca uma informação que só aparece escrita.
- Conferir o significado de cada sigla em fonte confiável (Regra de ouro 1).
O mapa ganha uma coluna mental: "que termo aparece aqui e onde ele é explicado?". Se um termo não tem explicação na fala, o roteiro volta para ajuste **antes** da voz.

### 4.6 A construir (quando o assunto pedir) — referências já baixadas
| Estilo | Para | Onde aprender (só a técnica, nunca copiar desenhos) |
|---|---|---|
| Tela viva | uso de programas, atalhos, menus, Windows | `lemo-opuscar/styles/living-screencast`, `dark-keynote` |
| Linha de montagem | processos: compactar, imprimir, converter, enviar | `lemo-opuscar/styles/assembly-line-diagram` |
| Vista explodida 2D | hardware por dentro (gabinete, celular, HD × SSD) | `lemo-opuscar/styles/teardown`, `hardcore-info`, `hologram-hud` |
| Mapa de metrô / placa de circuito | internet, redes, Wi-Fi, rotas de pacotes | `lemo-opuscar/styles/transit-map`, `circuit-board` |
| Objetos contáveis | bits e bytes, tamanhos de arquivo, quantidades | `lemo-opuscar/styles/data-physical`, `dataviz`, `iso-infographic` (números feitos de ícones) |
| Show de perguntas | revisão, desafio para a turma | `lemo-opuscar/styles/game-show`, `microgame` |
| Detetive / dossiê | golpes, segurança, *fake news* | `lemo-opuscar/styles/halftone-dossier`, `visual-investigation`, `security-xray` |
| Lousa que se escreve sozinha | conta, raciocínio passo a passo, lógica | `lemo-opuscar/styles/chalkboard`, `marker-paper`, `whiteboard` |
| Pessoas de palito com sistema | convivência digital, regras de grupo | `lemo-opuscar/styles/stick-explainer` |
| Morfose (uma forma vira outra) | "isto vira aquilo" (arquivo → pacote → arquivo) | `mg-styles-15/prompts/08-morph.md` |
| Letreiro de reação (花字) | ênfase cômica rápida | `mg-styles-15/prompts/18-hanazi.md` |
Primeiro uso de qualquer um deles → peça nova na biblioteca + amostra de 20–30 s para o professor aprovar.

### 4.7 Fora do cardápio (não usar)
- **3D de verdade** (o professor descartou o 3D em 09/11/2026); **Pixel Grande** como padrão (o zoom ficou grande demais e a letra difícil de ler de longe).
- Qualquer personagem, desenho, logotipo ou marca dos repositórios (o Clawd, mascotes, demos): só a **técnica**.
- Estilos "de época" sem função pedagógica (filme mudo, VHS, cinema soviético…), a não ser como uma citação rápida e com motivo.

---

## 5. Regras de direção (valem para todo estilo)
Tiradas do `DIRECTOR.md` do lemo-opuscar, do `ANIMATION_GUIDE.md` do ClaudeAnimationBase e da régua de avaliação do mg-styles-15, ajustadas às regras do professor.

### 5.1 Leitura (o aluno vê uma vez só, na velocidade normal)
- **Uma leitura de cada vez.** Antes de cada coisa importante, leve o olho até ela: a câmera chega, o personagem olha para lá ou a coisa acende primeiro. Nunca duas novidades importantes ao mesmo tempo.
- **Movimento rápido, sentido devagar:** o gesto pode ser rápido se tiver antecipação, mas o resultado fica na tela o tempo de ser entendido.
- Texto que entra fica pelo menos **1,5 s + letras ÷ 15**. Palavra-conceito amarela: pelo menos 1,2 s.
- No momento importante, o assunto ocupa **pelo menos ⅓ da altura** da tela, sem nada disputando a atenção.

### 5.2 Ritmo
- Alternar rápido e devagar; pelo menos **um respiro** por vídeo (uma pausa segurada antes da virada).
- Tudo marcado na palavra: `wt(cena, "palavra")`. Nada com tempo "chutado".

### 5.3 Câmera
- Pelo menos **4 movimentos diferentes** no vídeo (aproximar, afastar, deslizar, mergulhar, passear) e **um plano assinatura** que o aluno vai lembrar (no 6º M2: o mergulho na tela da calculadora).
- A câmera nunca fica morta: `aplicaCam` tem uma deriva leve, sempre.
- Transições **do próprio meio** (mergulho, cortina diagonal, íris, o adesivo que cobre a tela); nada de corte seco sem motivo.

### 5.4 Personagem e emoção
- A emoção segue a fala: problema → curiosa ou preocupada; "arregalou" ou "de repente" → surpresa; "por quê?" → curiosa ou pensando; "ideia" ou "descobriu" → animada com lâmpada; "perdeu" ou "sumiu" → triste ou assustada; "conseguiu" → feliz ou orgulhosa; explicando para a turma → explicando.
- Pense o arco do vídeo inteiro (ex.: curiosa → maravilhada → preocupada → orgulhosa), não cena por cena.

### 5.5 Som
- **Toda ação visível tem um som** (`sons()` de cada cena): colar = pop, tecla = click, revelar = ding, viagem = whoosh, descoberta = festa, perigo = alerta, suspense = misterio.
- Música baixinha em volume fixo (regra do professor); a voz sempre por cima.

### 5.6 Regras do professor que continuam (de `PADRAO-VIDEOS-2D.md`)
Legenda de uma linha, sincronizada e que nunca cobre nada · nada congela (freezedetect = 0) · termo em inglês falado em inglês, depois em português, depois explicado · regra do jogo logo no começo · nome do professor em destaque (selo + abertura + final) · cada série é uma ilha · vídeo reaproveitável (sem ano, bimestre, turma ou data dentro do vídeo) · só fatos verificados · ortografia revisada · vinheta pixel antes.

---

## 6. 🗺️ O mapa do vídeo (o que o professor aprova)

Uma linha por cena, curta, em português simples. Modelo (6º ano · M2):

| Cena | O que a voz diz | Tipo | Estilo | O que acontece |
|---|---|---|---|---|
| 0 | Título | T1 Abertura | Isométrico | A cidade acende em onda, o "2 + 3" passa de trem, título e faixa com o nome do professor |
| 1 | A Lara digitou 2 + 3… | T2 Problema → T3 Mergulho | Personagem atuando | Lara digita, pisca, leva um susto, fica curiosa, comemora e a câmera mergulha na tela |
| 2 | Lá dentro parece uma cidade… três etapas | T4 Lugar → T5 Conceito | Isométrico → Adesivo | A cidade nasce, os nomes colam; a tela grande mostra as 3 vagas e os 3 cartões |
| … | … | … | … | … |

Junto do mapa vai **uma frase com o mundo** do vídeo e, quando houver, o que o Claude não tem certeza.

---

## 7. Biblioteca (`ferramentas/animacao/`)
| Arquivo | O que tem |
|---|---|
| `nucleo.js` | tempo das cenas e palavras (`wt`), legenda de uma linha na palavra exata, selo, etiqueta da etapa, `palavra`, `balao`, `etiqueta`, `marca`, `confete`, câmera (`camAt`, `aplicaCam`, `naTela`), transições (`clarao`, `cortinaDiagonal`, `iris`), adesivos (`adesivo`, `cartaoAdesivo`, `telaGrandeFundo`, `setaTracejada`, `bilhete`), `termoIngles`, registro de textos para o verificador e `iniciarVideo(CENAS)` |
| `personagem.js` | `POSES` (13 emoções), `pose(t, partitura)`, `personagem(cfg, …)` (cabelo longo ou curto, corpo inteiro ou da cintura para cima, braços separados para ficar por cima da mesa) |
| `isometrico.js` | `IP`, `caixaI`, `noChao`, `naParedeE`, `ilhaI`, `trilhaI`, `rotaI`, `noCaminho`, `pulsos`, `capacitor`, `engrI`, `ledsI`, `ceuDentro`, `cresce` |
| `tempos.py` | tempo de cada palavra da voz → `palavras.js` (mesmo método do `fala_sync.py`) |
| `sons.js` + `audio.py` | lista de efeitos de cada cena + música e efeitos sintetizados (sem arquivos de terceiros) |
| `verificar.mjs` | texto embaixo da legenda, do selo ou da etapa (❌), texto passando pela borda (⚠️), palavra marcada errada (❌), erro na página (❌) |
| `montar.sh` | tudo em um comando, com as conferências |
| `modelo/` | o ponto de partida de um vídeo novo |
| `videos/6ano-m2/` | o primeiro vídeo feito assim (referência) |

Renderizador: `mg-styles-15/harness/render.mjs` (o `montar.sh` baixa sozinho se faltar). Repositórios de estudo: `ferramentas/estudo-animacao/LEIA-ME.md`.

---

## 8. Conferência antes de entregar

### 8.1 Automática (o `montar.sh` faz e para se falhar)
- verificador ✅ (nada embaixo da legenda, do selo ou da etapa; nenhuma palavra marcada errada; nenhum erro na página);
- congelamentos = 0; telas pretas = 0 (ou só as de propósito); volume parecido entre os vídeos.

### 8.2 Com os olhos (obrigatória)
1. **Folha de contato** (`out/folha.png`, um quadro a cada 2 s): a história se entende só pelas figuras? O personagem aparece? Tem algo pequeno demais, escuro demais ou cor sobre a mesma cor?
2. **Quadros-chave em tamanho real** (`render.mjs --stills t1,t2,…`): cada troca de emoção (rosto e sobrancelha), cada adesivo colando, cada transição (início e fim), os avisos ⚠️ do verificador.
3. **Tira de 0,2 em 0,2 s** nas ações principais (susto, mergulho, carimbo): tem antecipação e acomodação? Algo pula ou "estala"?
4. Conferir texto de tela com a **ortografia** e os **fatos** (Regras de ouro 1 e 2).

### 8.3 Júri independente (vídeos novos de estilo ou mundo, e qualquer vídeo que o professor vá comparar)
Um agente separado, que **não fez** o vídeo, olha a folha de contato e os quadros e dá nota de 1 a 10 em: fidelidade ao estilo, ideia e gancho, movimento, composição e letras, acabamento, som e sincronia, parte técnica. Também lista de 5 a 10 consertos por ordem de impacto (base: `mg-styles-15/rubric.md`). O Claude faz **uma rodada de consertos**, confere de novo e entrega dizendo o que mudou.

---

## 9. Histórico
- **03/12/2026 (noite):** vídeo completo do 6º M2 pela régua (15 cenas): 0 congelamentos (o atual tinha 49), verificador sem ❌. Aprendido: (1) rótulos e nomes de peça somem com suavidade perto do selo, da etapa e da legenda (`zonaLivre`), em vez de ficar embaixo; (2) na tela grande, as peças precisam de escala ~1,3–1,5 (antes ficaram pequenas demais); (3) o que fica atrás de um túnel/portal vai sumindo junto (não só coberto), senão o verificador acusa. Júri independente (notas 6–7, "melhor que o antigo, e com folga") → consertos aplicados: tarja da legenda **opaca** (`#141a2e`) e palavras ainda não ditas em `#c9d1e0`; nada de texto menor que ~20 px na tela (o painel de progresso virou 3 pílulas legíveis); placa de sigla fica na tela até a explicação acabar (≥ 4 s); objeto que está sendo falado fica acima da legenda; título que sai some esmaecendo (não encolhe até virar um ponto); confete atrás do texto; limitador do som em −1,4 dB. Ponto que não dava para consertar sem refazer a voz: o termo em inglês dito na fala (regra 4.5.1, já valendo para os próximos).
- **03/12/2026:** criado. Primeiro vídeo: 6º ano 2027 · M2 (amostra das cenas 1 e 2 aprovada no antes × depois).

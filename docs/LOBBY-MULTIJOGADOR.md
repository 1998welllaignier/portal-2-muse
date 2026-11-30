# 🎮 Lobby multijogador: plano em etapas (28/11/2026)

Pacote aprovado pelo professor Welington Laignier em 28/11/2026 (6 interações, 21 jogos de fazer juntos, de mesa e de turma,
categorias por número de jogadores, tutorial pulável e tela cheia com Sair). Ele pediu para **subir tudo de uma vez** no fim e
deixou a ordem a critério do Claude ("sigo o que você achar melhor").

## Decisão de publicação
- A Etapa 0 subiu junto com a Célia nova (28/11), e por enquanto só aparece o botão 🎉/🔕 no painel; a Etapa 1 sobe quando ficar pronta; as etapas 2 a 5 sobem de uma vez no fim.
- Fim de cada etapa: prints + vídeo curto para o professor aprovar antes de seguir.

## Etapa 0: alicerce (como as telas conversam) ✅ publicada em 28/11 (34 roteiros ok)
- Regras do Firebase não mudam. O aluno só grava os próprios documentos e não lê os dos colegas.
- **Aluno → painel:** o aluno grava os pedidos dele em `progresso/<aluno>_juntos` (`{ tipo: "juntos", turma, dia, fila: [{ id, ac, para, jogo, dados, em }] }`), com no máximo 20 itens; os antigos saem.
- **Painel → todos:** o painel do professor, aberto na aba Aula (que já ouve todo o `progresso` da turma), valida cada pedido (limites, quem está na sala, de quem é a vez) e publica em `config/juntos_<turma>` (`{ dia, eventos: [últimos 40], partidas: { id: estado }, meta, liga }`).
- **Ações:** `fig` (figurinha), `toca` (toca aqui), `comemora`, `convite` / `aceita` / `recusa`, `fila`, `jogada`, `sai`.
- **Anti-bagunça:** 1 figurinha a cada 5 s; 1 toca-aqui por par por aula; boas-vindas +1 uma vez por colega; nada de texto livre; `liga: false` (botão no painel) desliga tudo.
- **Atraso esperado:** 1 a 2 s, por isso os jogos são de vez, de somar ou de comparar (nada de reflexo cara a cara).
- **Teste:** `roteiro-juntos.js` (módulo `js/juntos.js`, `PORTAL.juntos`; nomes escolhidos para não colidir com a Sala ao vivo do vídeo, `js/sala.js`), com 4 alunos simulados e o painel (convite, aceite, jogada, limites e o desligar).

## Etapa 1: lobby vivo ✅ construída em 29/11 (no ar DESLIGADA, esperando o professor aprovar pelos prints; liga em 🎤 Aula › Sala de espera › 🎮 Lobby vivo)
- Feito: 7 figurinhas (1 a cada 5 s, bolha em cima do avatar de quem mandou e linha no "feed") + 🕺 Comemorar com **anti-bagunça (29/11/2026, aprovado pelo professor)**: botão no painel **🕺 Comemorar: só na vitória (padrão) / livre / desligado** (`config/geral.danca`, fica salvo até ele trocar; o painel repassa em `config/juntos_<turma>.danca` e os alunos mudam na hora). "Só na vitória" = o 🕺 fica 🔒 até o aluno vencer um ⚡ desafio, trocar um 🙌 toca aqui ou a turma bater uma medalha (cada conquista vale 1 comemoração, guarda até 3). Sempre: 1 comemoração por minuto por aluno (o painel também confere), no máximo 2 bonecos dançando ao mesmo tempo em cada tela e comemorações seguidas viram 1 linha só no mural ("🕺 Ana, João e +3 estão comemorando!"); sem som; ⚽ "Fulano entrou em campo!" quando um colega chega; tocar num colega abre 🙌 Toca aqui (+1 para os dois, 1 por dupla por aula) e ⚡ Desafio relâmpago (convite → aceite → os dois clicam no alvo por 20 s, cada um na sua tela → quem acertar mais ganha +5, empate +3 cada); 🎯 Meta da turma com 3 medalhas 🥉🥈🥇 (pontos por aluno × quem entrou, mínimo 120 no 1º degrau; +5 para todos a cada medalha; 30/45/60, 40/60/80 ou 60/90/120 no botão 🎯 do painel, padrão 40/60/80); 🏆 conquistas de verdade no pedestal ("2 pódios · 👑 1 vez no 1º lugar"), pelo histórico que o painel grava ao 🏁 Finalizar a aula (`config/historico_<turma>.porDia[dia] = { aluno: 1|2|3 }`, só o pódio que a turma já vê).
- Código: js/espera.js (VIVO, aluno; quadro do painel), js/juntos.js (carteiro + meta), js/painel.js (histórico no finalizarAula), css/portal.css. Teste: `roteiro-lobby-vivo.js`.
- Figurinhas, toca aqui, comemoração, entrada em campo, desafio 1×1 e meta da turma (40/60/80 pontos por aluno, mínimo de 120; +5 em cada degrau; ajustável no painel).
- O histórico (pódios e vezes rei) começa a ser gravado no fim de cada aula, para o lobby mostrar só números verdadeiros.

## Etapa 2: 🎲 Praça das Mesas e os 3 primeiros jogos ✅ construída em 29/11 e **publicada em 29/11 à noite, DESLIGADA** (junto com o 🎙️ Duelo do Microfone, decisão delegada pelo professor); liga em 🎤 Aula › Sala de espera › gaveta 🎲 depois que ele aprovar os prints
**Decisões do professor (29/11/2026):** mundo **🎲 Praça das Mesas** (praça de cidade com mesas de jogos; ele também gostou do que ela passa); vitórias no projetor de **todos, do 1º ao último** ("não tem isso com a gente"); **pontos 5 · 3 · 2**; **quem pode jogar** com 3 opções; passou o tempo, **perde a vez**; **instruções sempre na tela** ("Vez do fulano: está pensando na jogada…"); as regras de pontos **avisadas** ao aluno; controles em **gavetas** com nome que diz o que tem dentro; os nomes **Lig 4** e **Pedra, papel e tesoura** (os que eles conhecem) e o **melhor de 3** ficaram a critério do Claude; o "Pac-Man nosso" virou o **🛡️ Labirinto Antivírus** (sozinho).
- **Aluno:** cartão 🎲 na sala de espera (e, depois do Básico, na 🎮 Sala de jogos durante a aula). Tela cheia com "✕ Sair". Abas: 🌳 **Banquinho** (sozinho = a biblioteca de jogos de sempre), 🪑 **Mesinhas** (dupla), 🪑🪑 **Mesa grande** (2 a 4, Etapa 4) e 🎪 **Coreto** (turma toda, Etapa 4). Filtros ⚡ rápidos, ⏳ longos, ⚔️ contra, 🤝 juntos.
- **Sentar:** 📨 chamar um colega livre (o chamado some em 30 s) ou 🪑 sentar e esperar (o próximo que tocar em "Sentar" naquela mesa joga junto). 🔕 "Não quero convites agora".
- **Mesa:** avatares dos dois no pedestal, faixa "👉 SUA VEZ" / "⏳ Vez de fulano: está pensando na jogada…" com o relógio, figurinhas (1 a cada 5 s), ❓ Como joga e 🏳️ Desistir (2 toques, sem janela por cima). Fim: resultado, pontos, aviso da mesma dupla, 💡 Você sabia? (verificado), 🔁 Revanche (os dois tocam), 🎮 Outra mesa, 👥 Outro colega.
- **Jogos:** ⭕ Jogo da velha (3 em linha), 🔴 Lig 4 (a ficha cai na coluna; 4 em linha) e ✊ Pedra, papel e tesoura (escolha **secreta**: o servidor só mostra quando os dois escolheram; melhor de 3 ou de 5).
- **Servidor = painel** (`js/juntos.js`, carteiro): confere a vez, a jogada, o tempo (relógio de 1 s), os pontos e a mesma dupla; publica as mesas em `config/juntos_<turma>.partidas` e a praça em `.praca` (`cfg`, `quem`, `espera`, `vit`, `jog`, `vivoEm`). Presença do aluno: campo `praca` do `progresso/<aluno>_juntos`. As regras do Firebase **não mudaram**.
- **Anti-bagunça:** 1 convite esperando por vez; 3 por minuto; 2 "agora não" para o mesmo colega = ele não recebe mais convite daquele colega na aula (sem aviso); quem está fazendo a missão não aparece; o mural agrupa ("🪑 Ana, Davi e +2 sentaram") e **nunca mostra o nome de quem perdeu**; nada de texto livre; sem som.
- **Pontos:** venceu 5 · empate 3 para os dois · perdeu, mas jogou até o fim 2 (desistiu, saiu ou perdeu a vez 3 vezes = 0). Mesma dupla: cheios nas 3 primeiras partidas, depois metade (arredondada). Encerrada pelo professor ou pela 🏁 largada = 2 para cada. Na sala de espera, entram nos pontos da sala de espera; na Sala de jogos (depois do Básico), entram no placar da aula (`progresso/<aluno>_espera.pontos`).
- **Painel (🎤 Aula › 🚦 Sala de espera, em gavetas):** 🎉 Interações · 🎮 Lobby vivo · 🌳 Jogos de sozinho · 🎲 Praça das Mesas (ligada ⭐; quem pode jogar: sala de espera + quem terminou o Básico ⭐ / só a sala de espera / só quem terminou o Básico; mesas abertas; tempo 15 / 20 ⭐ / 30 / 45 s; pontos 5·3·2 ⭐ / 10·5·3 / só diversão; mesma dupla metade ⭐ / sem limite; melhor de 3 ⭐ / 5; vitórias no projetor todos ⭐ / 3 primeiros / esconder; tutorial sozinho na 1ª vez ⭐ / só no botão) · 📡 Mesas jogando agora (⏹ encerrar uma ou todas, tirar da fila, 📽️ abrir no projetor). Escolhas em `config/geral.praca` (valem para todas as turmas). Depois da largada (ou aula sem sala de espera), o quadro mostra só as gavetas da praça.
- **Projetor:** `#/painel/pracatela/<turma>` (mesas ao vivo em miniatura, 🏆 vitórias de hoje e mural).
- **🛡️ Labirinto Antivírus** (sozinho, no Banquinho e na Sala de jogos; `js/jogos-acao.js`, estreia 29/11/2026): o Byte come os bits e foge dos vírus; o 🛡️ antivírus deixa os vírus azuis e o Byte pode apagá-los; 3 vidas, fases, recorde.
- **Código:** `js/praca.js` (tela do aluno e projetor), `js/juntos.js` (regras e servidor), `js/espera.js` (cartão e gavetas), `js/portal.js` (Sala de jogos), `js/painel.js` (rota do projetor e ajuda), `css/portal.css`. **Teste:** `ferramentas/aula-simulada/roteiro-praca.js`.

## Etapa 3: o resto dos jogos de dupla
- Memória, damas e batalha naval.
- Os cooperativos: mensagem secreta, quiz da dupla, revezamento, monte o PC e pixel art.

## Etapa 4: grupo e turma toda
- Dominó e ludo.
- Stop, forca (com o robô que desmonta), quiz da turma, desenhe e adivinhe (só figurinhas), torneio, chefão, mural, turma × turma e parceiro surpresa.

## Etapa 5: acabamento
- O guia dos tutoriais: o Byte por enquanto, e o professor quando houver um desenho dele aprovado a partir da foto. Ele recusou o pixel neon e os 3 pixels novos.
- Revisão ortográfica, prints, regressão completa e publicação.

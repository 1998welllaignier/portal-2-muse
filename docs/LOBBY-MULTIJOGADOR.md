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

## Etapa 2: central de jogos e os 3 primeiros jogos
- Abas sozinho / dupla / grupo (2 a 4) / turma, com os filtros rápidos, longos, contra e juntos; convite, fila e aceite.
- Tutorial pulável (abre só na 1ª vez, depois "❓ Como joga") e tela cheia com "✕ Sair".
- Jogo da velha, Lig 4 e pedra-papel-tesoura.

## Etapa 3: o resto dos jogos de dupla
- Memória, damas e batalha naval.
- Os cooperativos: mensagem secreta, quiz da dupla, revezamento, monte o PC e pixel art.

## Etapa 4: grupo e turma toda
- Dominó e ludo.
- Stop, forca (com o robô que desmonta), quiz da turma, desenhe e adivinhe (só figurinhas), torneio, chefão, mural, turma × turma e parceiro surpresa.

## Etapa 5: acabamento
- O guia dos tutoriais: o Byte por enquanto, e o professor quando houver um desenho dele aprovado a partir da foto. Ele recusou o pixel neon e os 3 pixels novos.
- Revisão ortográfica, prints, regressão completa e publicação.

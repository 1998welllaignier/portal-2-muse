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

## Etapa 1: lobby vivo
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

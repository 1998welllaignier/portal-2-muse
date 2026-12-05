# 📋 Relatório do Chilito — Portal 2

Teste no repositório `1998welllaignier/portal-2-muse` (cópia de teste do Portal da Informática).
Publicado em: https://1998welllaignier.github.io/portal-2-muse/

---

## Parte 1 — Análise

Percorri o portal inteiro pelas regras do `BRIEFING-CHILITO.md` (código, missões, painel, provas) e pelos documentos `AGENTS.md`, `docs/LOBBY-MULTIJOGADOR.md` e `docs/PADRAO-DE-QUALIDADE.md`.

### O que está bom

- **A Praça das Mesas tem uma arquitetura certa para a sala de aula:** o painel do professor é o "servidor" (`js/juntos.js`, o `carteiro`), valida a vez, o tempo e a jogada, e publica o estado no Firebase; o aluno só desenha o que o servidor publicou. Com 1 a 2 segundos de atraso, só jogos de vez funcionam — e é isso que a Praça faz.
- **Anti-bagunça bem pensado:** sem texto livre, 1 convite por vez, 3 por minuto, 2 "agora não" bloqueiam o colega na aula, o mural nunca mostra o nome de quem perdeu e os pontos são avisados antes e no fim.
- **Os 3 jogos da Etapa 2 seguem o mesmo molde** (registro em `JOGOS` + `MESAS`, estado na mesa, `jogar()` no servidor, desenho em `pintarMesa()`), o que deixa um 4º jogo barato de encaixar sem tocar nos outros.
- **O padrão pedagógico está escrito e datado** (`docs/PADRAO-DE-QUALIDADE.md`): informação em camadas, termo explicado antes de ser usado, visual em toda explicação, cada série é uma ilha e tudo segue a BNCC.

### Problemas que encontrei (em ordem de importância)

1. **Não havia nenhum jogo cooperativo na Praça.** Os 3 jogos são todos "contra" (um vence, o outro perde). O filtro "🤝 Juntos" existia na tela, mas mostrava só a frase "os jogos de fazer juntos chegam na próxima atualização". A Etapa 3 do `docs/LOBBY-MULTIJOGADOR.md` só lista os nomes dos jogos de dupla (memória, damas, batalha naval, mensagem secreta, quiz da dupla, revezamento, monte o PC e pixel art), sem nenhuma regra ou mecânica escrita.
2. **Não existe um contrato genérico de jogo.** Um jogo novo exige mexer à mão em `js/juntos.js` (servidor) e `js/praca.js` (tela e projetor). Quem não souber disso cai no desenho do Pedra, papel e tesoura, que é o `else` final do `pintarMesa()`.
3. **O jogo "Monte o PC" já existia com outro sentido:** `js/jogos-info.js` tem um jogo de sozinho chamado "Peça no lugar certo" com `id: "monte-pc"`. Reutilizar esse `id` na Praça confundiria os dois sistemas, por isso o jogo novo usa o `id` próprio `"montepc"`.
4. **O estado do jogo vive na memória do painel.** Se o painel fechar ou recarregar, as escolhas secretas e os convites se perdem e o relógio para (as mesas são restauradas do Firebase, mas sem o relógio). Isso vale para todos os jogos, não só para o novo.

### O que eu mudaria e por quê

- **Primeiro: um jogo cooperativo de verdade** (feito nesta entrega — ver a Parte 2). A turma tem alunos que precisam de ajuda para participar (Trilha Passo a Passo e participação em dupla) e a Praça só tinha jogos de competição.
- **Depois:** escrever a especificação da Etapa 3 antes de construir os próximos jogos (memória, damas, batalha naval e os outros cooperativos), para não construir no escuro como foi preciso aqui.
- **Depois:** documentar o checklist de "como encaixar o 4º, 5º jogo" no `docs/LOBBY-MULTIJOGADOR.md`, porque hoje esse conhecimento só existe lendo o código.

---

## Parte 2 — Mãos à obra: 🖥️ MONTE O PC (cooperativo)

**Versão do portal:** `20261205a`.

### A ideia

Dois alunos montam juntos um computador numa bancada. Os dois jogam do mesmo lado: ou ganham juntos, ou perdem juntos. Cada partida começa com uma **encomenda de cliente sorteada**:

- 🏫 **PC para a escola** — para estudar, pesquisar e fazer os trabalhos da turma (peça em destaque: SSD).
- 🎮 **PC para jogos** — para jogar com os amigos depois da aula (peça em destaque: placa de vídeo).
- 🎬 **PC para editar vídeos** — para gravar e editar os vídeos da turma (peça em destaque: memória RAM).

### As regras

- **8 peças, numa ordem lógica:** gabinete → placa-mãe → processador (CPU) → cooler → memória RAM → SSD → fonte de alimentação → placa de vídeo. Cada peça traz, na mão do aluno, o que ela é em português simples (ex.: "CPU quer dizer Unidade Central de Processamento").
- **Cada um recebe metade das peças na mão** (4 e 4, alternadas pela ordem). Ninguém consegue montar sozinho.
- **Os dois se revezam.** Na sua vez, o aluno toca numa peça da mão dele e depois no lugar dela na bancada (também dá para arrastar). A faixa de vez da Praça continua: "👉 SUA VEZ" / "⏳ Vez de fulano: está pensando na jogada…".
- **Peça no lugar errado ou fora de hora não entra:** aparece uma explicação curta do porquê (ex.: "Ainda não é a vez do Processador (CPU). Antes vem o Gabinete, porque a caixa é a base de tudo.") e a vez passa.
- **Não tem a peça da vez na mão?** Tem o botão "⏭ Passar a vez".
- **Tempo:** igual aos outros jogos — 20 segundos por vez (o professor muda no painel). Quem não joga perde a vez; 3 vezes seguidas, a dupla sai da mesa.
- **Pontos:** montou o PC = **+5 para os dois** (com a regra da mesma dupla: a partir da 4ª partida juntos, metade). Não montou (tempo, desistência ou saída) = **0 para os dois**. Professor encerrou ou deu a largada = +2 para os dois. O projetor mostra o progresso ("5/8 peças") e o mural mostra "🎉 Ana e Bruno montaram o PC juntos!" — nunca o nome de quem perdeu.
- **Tutorial:** o Byte explica em 3 passos na primeira vez (como nos outros jogos) e fica no botão "❓ Como joga".

### Arquivos mudados

| Arquivo | O que mudou |
|---|---|
| `js/juntos.js` | O jogo entra em `JOGOS` e em `CFG_PADRAO.jogos`; `abrirMesa()` sorteia a encomenda e divide as peças; `jogarMontepc()` valida a jogada (vez, peça na mão, ordem, lugar) e grava a explicação do erro; `fecharMesa()` trata o fim cooperativo (ganhar e perder em dupla); a revanche troca quem começa e as mãos; os dados das peças, da ordem e das encomendas são exportados em `P.juntos.MONTEPC`. |
| `js/praca.js` | O jogo entra em `MESAS` (tipo `longo` + `juntos`); `pintarMesa()` desenha a bancada com os 8 lugares, a mão de cada um, a encomenda, o erro e o botão de passar a vez; a faixa de vez, o placar lateral ("Montado: 5 de 8 peças"), o fim de jogo, o mural e o projetor (miniatura "🖥️ 5/8 peças") tratam a vitória e a derrota em dupla; fato novo em "💡 Você sabia?". |
| `css/portal.css` | Visual do jogo: `.pr-montepc`, `.pr-enc`, `.pr-bancada`, `.pr-slot` (com `.prox` para a próxima peça e `.cheio`), `.pr-mao`, `.pr-peca` (com `.sel`), `.pr-erro`, `.pr-passar` e `.pr-mini-pc` do projetor. |
| `index.html` | Versão `20261204h` → `20261205a` e `?v=` novos em `css/portal.css`, `js/juntos.js` e `js/praca.js`. |
| `RELATORIO-CHILITO.md` | Este arquivo. |

### O que NÃO mudou

- Velha, Lig 4 e Pedra, papel e tesoura: nenhum comportamento alterado (só ganharam um vizinho na lista).
- `js/nuvem.js` (Firebase de teste `portal-2-muse`), `docs/firestore.rules`, `js/espera.js` (o painel gera os botões de liga/desliga a partir da lista de mesas, então o Monte o PC já aparece sozinho) e o repositório do portal real: intocados.
- Nenhum dado real de aluno: só os alunos fictícios do teste.

### Testes feitos (antes de commitar)

Rodei um teste automático do servidor (`js/juntos.js`) com um Firebase falso em memória — **todos os testes passaram**:

- Mesa de Monte o PC abre pela fila, com encomenda sorteada e 4 peças para cada um.
- Peça fora de hora não entra, fica a explicação e a vez passa; peça certa no lugar errado também não entra.
- Montagem completa na ordem: 8 de 8 peças, fim com `mot: "montou"`, **+5 para os dois** e sem vencedor individual.
- 3 tempos esgotados: a mesa fecha com `mot: "ausente"` e **0 ponto para os dois**.
- Regressão: velha (3 em linha vence), Lig 4 (4 em linha vence) e Pedra, papel e tesoura (melhor de 3) continuam funcionando.
- `node --check` em `js/juntos.js` e `js/praca.js`: sem erro de sintaxe. Chaves do `css/portal.css` conferidas (4109 abertas e 4109 fechadas).

**O que ainda NÃO foi testado ao vivo** (precisa do professor no painel — ver a Parte 3): entrar como aluno na página publicada, sentar na mesa do Monte o PC com dois alunos fictícios e jogar uma partida inteira na tela, além do projetor.

---

## Parte 3 — Prestação de contas e como testar

### Commits (em português, um arquivo por commit)

1. `Adiciona o jogo Monte o PC ao servidor da Praça (js/juntos.js)`
2. `Adiciona a tela do Monte o PC na Praça (js/praca.js)`
3. `Adiciona o visual do Monte o PC (css/portal.css)`
4. `Atualiza a versão do portal para 20261205a (index.html)`
5. `Cria o RELATORIO-CHILITO.md com a análise e a prestação de contas do Monte o PC`

### Como testar, passo a passo

**O professor precisa fazer antes (só ele consegue, com a conta Google dele):**

1. Abrir o painel do professor e **iniciar a aula** da turma que vai testar (ex.: 6º A).
2. Na aba 🎤 Aula, deixar a **Praça das Mesas ligada** (ela nasce ligada) e conferir que a mesa **Monte o PC** está ligada em "🎲 Mesas abertas".
3. Deixar o painel aberto na aba 🎤 Aula durante o teste — é ele que faz o papel de "servidor" das mesas.

**Teste com dois alunos fictícios (em dois computadores ou duas janelas):**

1. Abrir https://1998welllaignier.github.io/portal-2-muse/ e esperar carregar.
2. Aluno 1: escolher **6º ano → 6º A → código 2115** (Teste Ana Beatriz).
3. Aluno 2: escolher **6º ano → 6º A → código 4643** (Teste Bruno Costa).
4. Os dois tocam no cartão **🎲 Praça das Mesas** na sala de espera.
5. Na aba **🪑 Mesinhas**, tocar na mesa **🖥️ Monte o PC** e depois em **🪑 Sentar e esperar um parceiro** (um deles) — o outro toca em **🪑 Sentar com Ana/Bruno**. Se preferirem, um chama o outro com **📨 Chamar**.
6. Conferir: aparece a **encomenda sorteada** no topo, cada um vê **4 peças na mão** e a bancada com os 8 lugares (o próximo lugar está marcado com "👉 próxima").
7. Jogar: na sua vez, tocar numa peça da mão e depois no lugar dela. Testar de propósito uma peça fora de hora — tem de aparecer a explicação e a vez passar.
8. Montar as 8 peças na ordem. No fim tem de aparecer **"🎉 VOCÊS MONTARAM O PC!"** com **⭐ +5** para os dois.
9. Conferir no projetor: abrir `#/painel/pracatela/6A` (o botão "📽️ Abrir a praça no projetor" no painel) e ver a miniatura "🖥️ n/8 peças" e, no fim, a linha no mural.
10. Regressão rápida: jogar uma partida de velha, uma de Lig 4 e uma de Pedra, papel e tesoura, e conferir que nada mudou neles; conferir também o login do aluno, uma missão qualquer e o placar.

**Se algo falhar:** anotar o que aconteceu (em qual passo, com quais alunos, o que apareceu na tela) e me contar — eu corrijo no Portal 2.

### Pendências

- Teste ao vivo com os dois alunos fictícios (depende do professor no painel).
- Aprovação do professor sobre a ordem de montagem e os textos das peças e da encomenda.
- Especificação da Etapa 3 (memória, damas, batalha naval e os outros cooperativos) antes dos próximos jogos.

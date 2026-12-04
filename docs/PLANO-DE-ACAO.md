# Plano de ação — Portal da Informática (combinado em 07/11/2026)

## 📋 LISTA ÚNICA DE PENDÊNCIAS (reorganizada em 28/11/2026 pelo calendário) — LER PRIMEIRO em toda conversa nova do projeto
**Calendário que manda na ordem:** última semana de aulas antes das provas de 30/11 a 03/12; **provas de 07 a 11/12** (cada turma no seu dia); Conselho de Classe em 14/12; formatura do 9º em 15/12; aulas até 18/12 (a aula pós-prova de cada turma cai entre 14 e 17/12).
**📥 Ideias novas do professor chegam primeiro na caixa de ideias**, que desde 28/11 é o doc do Claude "📥 Caixa de ideias — Portal da Informática" (https://claude.ai/artifact/8rnfEq4s8TyrSrFecoFcHc; o `docs/CAIXA-DE-IDEIAS.md` fica parado até ele liberar o GitHub para a conversa de anotações): ler a caixa no começo de toda conversa; ao levar uma ideia para cá, trocar o status dela no doc para "✅ levada para o plano em [data]".

### 🏭 Da 🏭 Produção 2.0 (anotado em 30/11/2026, 23h)
- **Ter 01/12 à noite:** mandar ao professor 2 listas: **✅ funcionalidades no ar** (o que já funciona) e **🗓️ fila dos próximos dias e meses** (a partir desta lista única).
- **Vídeos de 2027 sem estourar o limite (preocupação do professor, 30/11):** (1) biblioteca de personagens e cenários **por apostila**, desenhada uma vez e reaproveitada em todas as missões; (2) produção em **lotes** (roteiros juntos → vozes juntas → montagem em fila); (3) roteiro aprovado já com a lista de conferência (🧭 regra do jogo no começo + 🔁 revisão no fim) para não refazer; (4) **medir** o tempo/gasto do próximo vídeo de missão e mostrar ao professor; se passar de ~1h30 de trabalho do Claude, ajustar o método; (5) vídeo grande em **conversa nova** (conversa pesada gasta mais limite).
- **Guardado para depois (03/12/2026, pedido do professor):** 3 repositórios do GitHub com animação feita pelo Claude em código, vistos num reel. Estudar e propor o que vale trazer para o padrão dos vídeos, sem mudar nada antes da aprovação dele. ✅ Feito em 03/12: os 8 repositórios baixados e 3 testes (adesivo, isométrico e Cronobô com emoções). Tudo em `ferramentas/estudo-animacao/LEIA-ME.md`.
  - `lemomo-ai/lemo-opuscar`: 99 estilos de filme
  - `Vincentwei1021/mg-styles-15`: 15 estilos de *motion graphics*, o mais parecido com o nosso `video2d`
  - `JohnHeibel/ClaudeAnimationBase`: 31 emoções atuadas e traço de pincel, para deixar o Cronobô mais expressivo. Aproveitar só a técnica, nunca o personagem do kit, que é mascote de marca.
- **Ideia para 2027 (04/12/2026):** uma **"cidade digital" em mundo aberto**, em pixel art e visão isométrica: os lugares da cidade guardam as missões. A inspiração foi o jogo dos alunos da Faculdade Serra Dourada sobre Canaã dos Carajás. Detalhes e o teste em `ferramentas/estudo-animacao/LEIA-ME.md`. Junto entra a ideia de um **simulador de montar a rede** (roteador, switch, cabos e Wi-Fi) para o 8º e o 9º.
- **Guardado para um dia:** a história “aventura” do 6º da aula de IA (vídeo: `ferramentas/video2d/especial-ia-6ano-guardado-aventura`, roteiro e voz prontos; apostila: `ferramentas/aula_especial/ia-6ano-guardado-aventura`).

### 🥇 1º DA FILA — 📸 Painel que lê menos + 📅 Minha semana com a aula remarcada (pedido do professor, 30/11/2026, 21h32: "no começo da fila")
**Por quê:** o 🗺️ Panorama e a 📅 Minha semana leem tudo de todas as turmas a cada abertura (uns 3 a 4 mil leituras cada vez, estimativa); limite grátis do Firebase = 50 mil/dia (pior dia medido: 30 mil). **Até ficar pronto, tudo funciona normalmente, só gasta mais leitura: o professor evita abrir essas duas telas sem precisar.**
**Quando:** dia sem aula, com regressão completa (sugestão: sex 04/12). Nada de publicação que mexa na aula durante as avaliações (07 a 11/12).
**Regra do professor:** sem gambiarra. Só diminui onde a solução é limpa; onde não der, a leitura fica como está.

**Onde diminui: 🗺️ Panorama e 📅 Minha semana** (uma "foto" dos dados no 1º acesso do dia; no topo, "📸 Dados das HH:MM" e o botão **🔄 Atualizar agora**)
| Situação | Risco | Solução |
|---|---|---|
| O professor muda algo neste computador (chamada, visto, registro, 📆 remarcar, 🏁) | Foto mostrar o antes | Refaz a foto **só daquela turma**, na hora |
| Aula terminou depois da foto (com ou sem 🏁) | Presença e vistos da aula de fora | Ao abrir, refaz **só as turmas que tiveram aula depois da foto** |
| Virou o dia | Foto velha | Foto nova sozinha no 1º acesso do dia |
| Navegador limpo ou memória cheia | Foto sumir | Lê de novo, sem perder nada |
| Aluno fez tarefa em casa, à noite | Aparece só na foto do dia seguinte | 🔄 Atualizar, se quiser na hora |
| Mudou algo em **outro computador** | A foto deste computador não saber | 🔄 Atualizar (a hora da foto mostra se ela é antiga) |

**Descartado por ser gambiarra:** "carimbo" de mudança para avisar os outros computadores (cada botão que grava teria de lembrar de marcar; um esquecido = tela errada sem ninguém perceber).
**Não diminui (fica ao vivo):** 🎤 Aula, 🔴 Ao vivo, placar e pódio · 📝 Prova e Revanche · 📒 Diário de uma turma (já lê pouco) · 🧮 Boletim e notas (decide aprovação) · tudo o que o aluno vê.
**Junto:** 📅 Minha semana mostra a aula remarcada (📆 "remarcada (era seg 30/11)" e horário novo no dia novo; "📆 foi para sex 04/12" apagadinho no dia antigo).

## 🚧 TRABALHOS EM ANDAMENTO EM PARALELO (para as conversas não se atrapalharem) — 29/11/2026, 22h
| Conversa | O quê | Mexe em | Regra |
|---|---|---|---|
| **02 Roleta dupla** | ✅ 🎙️ Duelo do Microfone **publicado em 29/11 à noite** (junto com a Etapa 2, praça desligada) | `js/palco.js`, `js/painel.js`, `js/portal.js`, `js/leitura.js`, `js/duelo.js` (novo), `css/portal.css` | **Terminou: os arquivos estão livres** (faça `git pull` antes de mexer) |
| **03 Aula especial: quem inventou a IA?** | ⭐ aula especial "Quem inventou a IA?" (6º ao 9º, mundo 🏛️ Museu da IA, robô Cronobô) + vídeos | **só arquivos novos**: `fontes/informatica-*-ia.md`, `dados/atividades/…-ia.js`, `dados/ilustracoes/…-ia.js`, `dados/roteiros/…-ia.js`, `ferramentas/video2d/especial-ia-*/`, `img/especial-ia/`, `ferramentas/aula_especial/ia*` | Trabalha no ramo **`aula-especial-ia`**; só toca em `dados/catalogo.js`, `index.html`, `js/palco.js` e `js/painel.js` **depois** que a roleta for publicada, com `git pull --rebase` e regressão completa |
| **Nova 3** (continua a 03) | ✅ 📝 **Aula avaliativa** construída e testada em 30/11 (motor geral `js/avaliativa.js`, 🧭 Como avaliar, Diário, boletim, projetor, pergunta da ⚔️ Revanche). Depois: apostilas em estações do 8º, 7º e 6º (🏛️ Museu da IA, leitura curta, 🏆 Grande final do museu) | `js/avaliativa.js` (novo), `js/painel.js`, `js/boletim.js`, `css/portal.css`; nas estações, só arquivos novos e o `js/expedicao.js` depois que a 🏛️ publicar | Vídeos: só a 🏭 Produção 2.0 |
| **🏛️ Visita ao museu** (aula de IA do 9º) | **Revisado em 30/11, 13h40: aula no FORMATO PADRÃO** (sala de espera/lobby → vídeo inteiro → leitura guiada curta → largada → apostila interativa sozinho → jogos). A apostila do 9º é em **estações** (🏛️ Museu da IA: 10 salas com plaquinha, interação com correção automática e figurinha; gancho antes × depois; "Quem é o Cronobô?"; 🏆 Grande final do museu) e o 💡 Para começar é o texto curto da leitura guiada. ✅ **PUBLICADA na main em 30/11/2026** (OK do professor às 14h57; 1ª turma: 9º C, ter 01/12, 9h), com o 🤖 simulador realista do assistente de IA (sim_pc), o ✅ Resposta de cada estação, a ilustração do Para começar e o `js/expedicao.js`. Única diferença de uma aula comum: o professor marca no seletor que é **aula avaliativa** (conta da nota pela 📝 Aula avaliativa da 03). Desenho e decisões: `ferramentas/aula_especial/ia-leitura-desenho/PLANO-TELAS.md` | ramo **`aula-especial-ia-leitura`**; arquivos novos `js/expedicao.js`, `fontes/informatica-9ano-ia.md`, `dados/atividades/informatica-9ano-ia.js`, `img/especial-ia/`; uma linha no `dados/catalogo.js` e no `index.html`. **Não mexe** em `js/palco.js` nem `js/painel.js`. **Combinado com a 03 (30/11, 14h07):** a 🏛️ publica primeiro a apostila do 9º com o `js/expedicao.js` (após regressão e OK do professor); a 03 só usa o `js/expedicao.js` no 6º, 7º e 8º depois que ele estiver na main, sem mexer nele (pedidos de mudança vêm para a 🏛️); a vez em `js/palco.js`/`js/painel.js` é da 03 (📝 Aula avaliativa) | Espera da 🏭 Produção 2.0 só o **id do YouTube** do vídeo final (os tempos de cada cena **não são mais necessários**: o vídeo passa inteiro) |
| **🏭 Produção 2.0** | 🎙️ voz + montagem + YouTube do vídeo do 9º | ramo `aula-especial-ia` (pasta `ferramentas/video2d/especial-ia-9ano/`) | Ninguém mais mexe nesse ramo até ela terminar |
| **Nova conversa: leitura guiada do museu** | 🏛️ desenho das telas da "Visita ao museu" (9º) para aprovação | ✅ concluído: publicado na main em 30/11/2026 | — |

## ⭐ AULA ESPECIAL "QUEM INVENTOU A IA?" — situação e decisões (29/11/2026, conversa 03)
**Feito (ramo `aula-especial-ia`):** roteiro do vídeo do 9º aprovado ("Uma noite no Museu da IA", Cronobô, 10 salas, 8 peças, `especial-ia-9ano/roteiro.md`); vídeo desenhado (24 cenas, ~8,5 min, verificador 0/0, estilo aprovado pelos prints); fatos conferidos com fontes em `ferramentas/aula_especial/ia-fontes.md`; verificador aceita "Aula especial", `cronobo` e `pioneiro`.
**Decisões do professor:**
- **✅ DECIDIDO (30/11, 00h02, pelo professor): opção 2, a aula avaliativa.** Neste 4º bimestre **não há prova**: a aula especial de IA é a avaliação de **todas as séries**, no dia da avaliação de cada turma (07 a 10/12), e ele avisa os alunos que a pontuação do fim da aula é a nota da prova. **E o modelo 🧭 Aula Expedição vale para o 6º, o 7º e o 8º também** (aprovado série por série, mesma data), cada série com a sua história própria e independente. **Revisado em 30/11, 13h40:** a aula segue o **formato padrão** (lobby → vídeo → leitura guiada curta → apostila sozinho); "Aula Expedição" é só o estilo da apostila (estações); a única diferença é marcar "aula avaliativa" no seletor (ver o padrão de qualidade, seção 🧭).
  - **Prazos por dia da avaliação:** seg 07/12 → 6º C, 7º C, 9º A, 9º B (tudo pronto até **dom 06/12**); ter 08/12 → 7º D, 9º C, 7º A, 7º B; qua 09/12 → 8º C, 8º D, 8º A, 8º B; qui 10/12 → 9º D, 6º A, 6º B.
  - **Rede de segurança:** a série cujo pacote não estiver aprovado pelo professor até **sex 04/12 à noite** faz a prova do portal (que está pronta) no lugar da aula avaliativa.
  - **Vídeos no YouTube (Não listado, 30/11):** 9º `XHfPyHCTfO4` (10:28) · 8º `AYEDPLsJXC0` (7:31). Faltam os do 7º e do 6º. **Os vídeos do 7º e do 6º são da 🏭 Produção 2.0** (decisão do professor, 30/11 14h38: todo vídeo, do roteiro ao YouTube, fica com ela).
  - **Ordem de trabalho da 03:** 📝 Aula avaliativa (vale para todas as séries, segunda já precisa) → 7º e 6º (roteiro, cenas, estações) → 8º (vídeo já desenhado, falta a voz e as estações) → catálogo, guia, roteiro do professor e quiz de cada série.
  - Linguagem e profundidade de cada idade: 6º aventura e exemplos; 7º linha do tempo e mito ou verdade; 8º invernos, Deep Blue, IA que inventa × fake news; 9º visão crítica, Transformer, debate.
- Formato: **⭐ aula especial** (como o papel de parede: `especial: true`, vale em qualquer bimestre/ano). **Novo:** o painel registra no Diário quando ela é dada e a **Revisão inclui** a aula especial dada (com chave para tirar); **não entra no banco da prova**; ela só vale nota se for usada como **aula avaliativa** (opção 2 acima).
- Vídeo: "mostrar, não contar" (a ficha da vitrine e os poderes das peças mostram que o Cronobô é a IA); a pergunta-revelação "Quem é o Cronobô?" vai no 🎣 gancho da volta.
- BNCC (sem habilidade específica de IA; a aula entra como atualidade): 6º EF06CO01, EF06CO09 · 7º EF07CO03 · 8º EF08CO11, EF08CO07 · 9º EF09CO07, EF09CO10, EF09CO08 · todas: Competência geral 5. Conferir no PDF oficial do Parecer CNE/CEB nº 2/2022.
**Esperando o professor:** como avaliar o 4º bim. de 2026 — (1) prova (pronta), (2) aula avaliativa, (3) só tarefas. Rede de segurança: série sem material aprovado até **sex 04/12 à noite** faz a prova.
**Na fila (desenho antes, código depois da roleta publicada):**
- 📝 **Aula avaliativa**: qualquer aula vira a avaliação do bimestre; avisos no início, durante (faixa fixa + lembrete aos 15 min) e no fim; conversão "nota de 0 a 10" com explicação (peso interno 5,0, vai para o Boletim no lugar da prova); chave "mostrar a nota no fim da aula" (desligada = só no Boletim à meia-noite); textos, horários e 2ª chamada ajustáveis no painel.
- **"Como avaliar este bimestre?"** por bimestre e por turma: Prova · Aula avaliativa · Só tarefas; padrão "Decidir depois" (vale a prova); lembrete automático 7 dias antes e na véspera; dá para mudar até a hora da aula; Boletim, Diário e Revanche se ajustam.
- ⚔️ **Revanche**: só na 1ª aula de cada turma depois da prova; o painel pergunta sozinho "Quer ativar a Revanche?" (Sim/Não), além do botão na gaveta 📝 Prova; Revanche rápida (15–20 min) + a aula do dia.
- 🎣 **Gancho em toda aula** (ideia do professor; texto pronto para a caixa de ideias, conversa 03): pergunta disparadora no início (sala de espera → gancho → vídeo → leitura → gancho de volta → largada), antes × depois no projetor, XP de participação, gaveta "🎣 Gancho" no painel.

## ⏭️ PRÓXIMO PASSO IMEDIATO
**✅ (29/11, noite) 🎙️ Duelo do Microfone construído, testado e publicado junto com a Etapa 2 (🎲 Praça das Mesas DESLIGADA).** **Atualização (29/11, 23h40): o professor aprovou os prints e mandou "liga tudo"** — o duelo, a 🎲 Praça das Mesas e o 🎮 lobby vivo (Etapa 1) passaram a nascer **ligados**; ele desliga cada um no painel (🎤 Aula › sala de espera: botão "🎡 Roleta…", gavetas 🎲 e 🎮). Detalhes em `docs/PADRAO-DE-QUALIDADE.md` (🎙️ Duelo do Microfone). Próximo da fila: 🧑‍🏫 lembrar o professor de revisar as questões das provas e as 216 explicações (até sex 04/12).

### (histórico) Como o duelo foi pedido — definido pelo professor em 29/11/2026, 20h36: "a ideia da caixa é o próximo passo; o resto entra na fila"
**🎡 Roleta dupla (ou tripla) com desempate** (caixa de ideias nº 1, 2 e 3, de 29/11, 20h26–20h32), para turmas grandes, sobretudo os 6º anos:
- No sorteio de quem lê (leitura guiada), **duas roletas giram ao mesmo tempo**, no projetor e na tela dos alunos, e sorteiam **duas pessoas diferentes** (*sorteio sem reposição*: a mesma pessoa nunca sai nas duas). Os dois sorteados fazem um **desempate na tela do próprio computador** e quem vence lê o trecho.
- **3 desempates:** ✊ pedra, papel e tesoura (2 sorteados) · ✌️ par ou ímpar (2 sorteados) · ☝️ zerinho ou um (**três roletas** girando ao mesmo tempo, 3 sorteados diferentes, porque essa regra só funciona com 3 ou mais). Escolhas **escondidas e reveladas ao mesmo tempo** (*jogada simultânea com revelação simultânea*).
- **Painel (chave de funcionalidade, *feature toggle*):** desligada = só a roleta tradicional (simples). Ligada, o professor escolhe: só par ou ímpar · só zerinho ou um (3 roletas) · só pedra, papel e tesoura · os três em **rodízio** (*round-robin*) na ordem fixa 1, 2, 3, 1, 2, 3… Com padrão ⭐ já escolhido e em gaveta.
- **Antes de construir:** confirmar com o professor (1) que a opção "só par ou ímpar" é isso mesmo (no ditado saiu "jogo da velha"); (2) o padrão da chave (sugestão: desligada até ele aprovar os prints); (3) o desenho das telas (projetor, tela dos sorteados, tela dos outros alunos), como sempre.
- **Engrenagem que se reaproveita (Regra 0):** a escolha secreta com revelação ao mesmo tempo já existe no ✊ pedra, papel e tesoura da 🎲 Praça das Mesas, que está no ramo `lobby-etapa2` (o servidor no painel guarda as escolhas e só mostra quando todos escolheram). A conversa decide com o professor se traz esse pedaço para o `main` junto com a roleta ou se publica a Etapa 2 antes. A roleta já roda com o painel aberto na aula, então o "servidor" está sempre lá.
- **Decisões do professor (29/11, 21h33–21h58):** desenho aprovado ("ficou ótimo"), mundo 🎙️ **Duelo do Microfone**; é **só par ou ímpar** mesmo (o "jogo da velha" foi engano do ditado); **zerinho ou um pela regra tradicional** (quem fica diferente sai; tudo igual, joga de novo; sobrando 2, eles decidem no par ou ímpar); se cair no 🌟 Modo Helena, continua maestra/maestro, sem duelo; **efeitos sonoros indispensáveis** (clec das roletas, tambor de suspense, "plim" de quem escolheu, bips do 3-2-1, "tchan!" na revelação, festa, "de novo!" no empate; gaveta 🔊 no painel); funciona em **1 tela (duplicado) e 2 telas (estendido)** — o Veyon não conta. Junto com a roleta: trocar o texto antigo "3 telas / 2 telas" da escolha de telas da leitura guiada (`js/leitura.js`) para "2 telas / 1 tela". Falta ele responder se a Etapa 2 sobe junto (desligada).
- **Prazo (levantamento de urgência abaixo):** pronta e publicada até **dom 13/12** (aulas pós-prova de 14 a 17/12, quando volta a leitura guiada); se ficar pronta e aprovada até a noite de ter 01/12, já dá para usar em 02 e 03/12. Publicar fora do horário de aula, com a regressão completa.

## 🚀 COMO PUBLICAR A ETAPA 2 (🎲 Praça das Mesas + 🛡️ Labirinto Antivírus), quando o professor decidir
- Está pronta e testada no ramo **`lobby-etapa2`** (regressão 43/43 em 29/11). **Não está no ar.** Quando publicar: o professor decide (sugestão no levantamento abaixo: 14 a 18/12, como "presente de fim de ano", ou nas férias junto com as Etapas 3 a 5). Se a 🎡 roleta precisar da escolha secreta antes disso, publicar a Etapa 2 junto com a roleta é o caminho mais simples (a praça pode ir desligada no painel).
- Passos: `git fetch origin lobby-etapa2` → trazer o ramo para o `main` (rebase ou merge, resolvendo conflitos com o que entrou no `main` depois de 29/11) → conferir que o `index.html` carrega `js/praca.js` e trocar a versão → **regressão completa** (`testar-tudo.sh`, inclui `roteiro-praca.js`) → publicar fora do horário de aula → mandar os prints. A praça nasce **ligada** (padrão escolhido pelo professor); se ele quiser estrear desligada, desligar na gaveta 🎲 do painel logo depois de publicar.
- Linguagem dos avisos para o aluno (pedido do professor, 29/11): **sem termos técnicos** (nada de "painel", "servidor") e **nem informal demais**: equilíbrio. Ex.: "🪑 As mesas estão fechadas agora. Elas abrem na hora da aula, quando o professor libera."

## 🗓️ LEVANTAMENTO DE URGÊNCIA (29/11/2026, pelo calendário acima)
| Quando | O quê | Por quê nessa data |
|---|---|---|
| **ter 01 a qui 03/12** (última semana de aula antes das provas; 30/11 é feriado) | ⏭️ **Roleta dupla com desempate**: desenho aprovado e construção. 🧑‍🏫 **Lembrar o professor de revisar as questões das provas e as 216 explicações** (item 2, pendente desde 08/11) | A revisão das questões é o que mais corre: a 1ª prova é seg 07/12. A roleta só entra numa aula se estiver pronta até ter 01/12 à noite |
| **até sex 04/12** | 🔴 Item 2 fechado (gabarito revisado e corrigido no portal) | Prazo do 🔴 1º; o boletim libera a nota no dia seguinte à prova |
| **seg 07 a sex 11/12** (provas) | Só suporte e correções urgentes. **Nada de publicação que mexa na aula durante as provas** | Cada turma faz a prova no seu dia; risco zero |
| **até dom 13/12** | ⏭️ Roleta dupla **publicada**, se ainda não estiver | As aulas pós-prova (14 a 17/12) usam a leitura guiada e a ⚔️ Revanche da Prova |
| **seg 14 a sex 18/12** (semana de festa; Conselho 14/12, formatura 15/12) | 🎛️ **Controles de tudo no painel: os itens 🔴 da `docs/VARREDURA-CONTROLES.md`** (pontos dos jogos e do avatar, pontos do placar e da leitura, vinhetas, visto com domínio, tolerância da trava, rodízio de jogos), publicados à noite, com a regressão. **Decidir com o professor:** ligar o 🎮 lobby vivo (Etapa 1, aprovação pelos prints) e, se ele quiser, soltar a 🎲 Praça das Mesas como "presente de fim de ano" | Semana mais leve e de festa: dá para testar a sala de espera com os alunos sem prejudicar conteúdo |
| **férias (jan/fev 2027)** | Itens 🟠 e 🟡 da varredura; Etapas 3 a 5 do lobby (e publicar a Etapa 2 junto, se não tiver saído antes); itens 6 a 10 da lista (login, editor de horários, vídeos de 2027, digitação, cartas, árbitro, Modo Helena, Agregados…) | O ano de 2027 começa com tudo pronto |

**Regra:** toda funcionalidade nova nasce com o seu controle no painel (ligar, desligar e ajustar). As publicações que mexem na aula são feitas fora do horário de aula, com a regressão completa.

**✅ 0º FEITO (28/11): 🚂 Trem da Revisão** (detalhes em ✅ Feito e em docs/PADRAO-DE-QUALIDADE.md). ✅ Os 3 vídeos que faltavam (6º M1, M2, M3) subiram e foram ligados em 29/11; as 13 estações têm vídeo.
- **✅ Resolvido com o professor (28/11):** 30/11 é feriado mesmo (Dia do Evangélico, comunicado da direção; 27/11 também). As turmas de segunda (6º C, 7º C, 9º A, 9º B) fazem em **07/12 a 🚂 revisão rápida + a prova no mesmo dia**. Vale para qualquer turma que chegue à prova sem a aula de Revisão: o painel avisa em 📝 Prova (com o botão 🚂 Revisão rápida antes da prova: ligada/desligada), sugere a 🔁 Revisão no Iniciar aula do dia da prova e mostra "🚂 Revisão rápida + 📝 Prova" no Panorama. Também em 28/11: 📆 **mudar o dia da prova** pelo painel (uma turma ou todas na mesma semana; ↩️ volta ao calendário da rede), quem está no portal vai sozinho para a prova quando ela é ligada, e 💻 **Manter conectado neste computador** no login do painel (antes, o login durava só até fechar a aba).
- Missões que cada turma viu (pelo Diário, 28/11): 6º C, 7º C e 9º A: M1, M2 · 9º B: M1 · 7º A, 7º B, 9º C: M1–M3 · 7º D: M1 · 8º A, 8º B: M1–M3 (o M3 de 04/11 sem registro; ficou incluído) · 8º C: M1 · 8º D: M1, M2 · 6º A, 6º B: M1–M4 · 9º D: M1, M2. O `missoes4` das turmas de segunda foi corrigido no catálogo em 28/11.

**🔴 1º: pronto até sex 04/12 (antes da semana de provas)**
1. ✅ (29/11, publicado e **aprovado pelo professor**: "ficou perfeita") 📝 **Modo prova**: projetor com barra de título, horário final, relógio, cronômetro regressivo, contador "X de Y entregaram" e música lo-fi automática (umas 10 faixas novas, de licença livre ou feitas por nós, com a troca de música liberada); modos de fim "vai para casa" / "pode ficar", trocáveis a qualquer hora; avisos de 10 e de 5 min; "+5 minutos" para a turma ou para um aluno; no modo "pode ficar", só atividades silenciosas e individuais. Detalhes em 💡 Ideias.
2. 🧑‍🏫 **O professor revisa as questões das provas** (arquivo "Gabarito-Provas-4bim.md"; pendente desde 08/11). Lembrar ele.

**🟠 2º: pronto até dom 06/12 (a 1ª prova é em 07/12 e a nota sai no dia seguinte)**
3. ✅ (29/11, pronto e publicado; regra nova do Firebase **publicada pelo professor em 29/11 às 5h44**; o botão no lobby entra com a Etapa 1; as 216 explicações das questões estão prontas para ele revisar junto com o gabarito) 📒 **Boletim no lobby**: ano e bimestre; nota da prova com a correção comentada, tarefas e nota final; libera sozinho à meia-noite do dia da prova; botões de segurar e de liberar antes.

**🟡 3º: pronto até dom 13/12 (aulas pós-prova de 14 a 17/12)**
4. ✅ (29/11, virou a ⚔️ **Revanche da Prova**, ver o padrão de qualidade) 🧾 **Correção comentada da prova em leitura guiada**, com o índice de acerto da turma em cada questão (sem nomes); curta. **Pedido do professor (29/11):** na tela de cada aluno que fez a prova, só para ele, aparece se ele acertou ou errou aquela questão ("✅ Você acertou esta!" / "❌ Você marcou X"); o projetor mostra só o combinado (pergunta, certa, porquê e % da turma, sem nomes).

**🟢 4º: depois das provas (14 a 18/12, a última semana, de festa)**
4b. 🎛️ **Controles de tudo no painel (pedido do professor, 29/11):** implementar os itens da `docs/VARREDURA-CONTROLES.md`, em gavetas, na ordem que ele escolher (sugestão 🔴 → 🟠 → 🟡).
5. ✅ (29/11, construída e no ar DESLIGADA até o professor aprovar pelos prints) 🎮 **Lobby multijogador, Etapa 1** (lobby vivo: figurinhas, toca aqui, comemoração, entrada em campo e meta da turma) e o histórico de pódios e de "vezes rei". A Etapa 0 já está no ar e não atrapalha nada parada; as Etapas 2 a 5 (os 21 jogos) ficam para janeiro e fevereiro. **✅ Etapa 2 (🎲 Praça das Mesas) construída em 29/11**, guardada no ramo `lobby-etapa2`.

**🔵 Férias (jan/fev 2027), para o ano novo começar com tudo**
6. 🔐 Login dos alunos (código OU data de nascimento) + segurança do site (tentativas de login, gabaritos fora dos arquivos públicos, regras do Firestore, cópia de segurança).
7. 🗓️ Editor de horários em ⚙️ Configurar (os horários de 2027 mudam).
8. 🎬 Vídeos: (✅ os 7 de 2027 subiram em 18/11; falta só o ⚔️ duelo das redes do 8º, esperando a sua revisão) a fila de voz e os vídeos de 2027; decidir se o Pixel Neon vira o padrão.
9. ⌨️ Treino de digitação · 🃏 Cartas colecionáveis · 🟨🟥 Árbitro (o professor em pixel refeito a partir da foto) · 🎮 Jogo do Byte com a cara da JK (esperar as fotos).
10. 🌟 Modo Helena (aprovar as telas) · 🎬 faixa "onde estou" na leitura guiada normal (✅ o slide de pergunta com cor e som e o mapa "onde estou" do Trem ficaram prontos em 28/11) · 🎒 Agregados (3 decisões) · 👣 Passo a Passo na hora · 🎨 cores novas do portal · 📋 aba "Plano" no painel.

## 💡 IDEIAS PARA O FUTURO (anotadas pelo professor; desenhar e aprovar antes de construir)
- **📝 Dia de prova no projetor (28/11/2026, explicado pelo professor):**
  - **Projetor:** a barra de título de sempre (nome do professor, turma e informações da aula); **bem grandes:** o horário final para entregar, um relógio com a hora atual e um cronômetro regressivo; e uma **música lo-fi** para a concentração, de licença livre ou feita por nós.
  - **Modo de fim de prova**, escolhido pelo professor no começo ou durante a aula, a qualquer momento:
    - 🏠 **"Terminou, vai para casa"** (turma agitada): "Você finalizou a avaliação. Não precisa mexer em nada, deixe o computador como está e pode ir para casa."
    - 🎮 **"Terminou, pode ficar"** (turma tranquila): "Você finalizou a prova. O professor permite que você fique mais um período, desde que não atrapalhe os colegas que ainda estão fazendo a avaliação."
  - **🎵 Música no modo prova (28/11):** ao ligar o modo prova, o portal **já seleciona sozinho a playlist lo-fi**, mas **as outras músicas continuam disponíveis**: o professor pode trocar para alegre, pagodinho ou o que quiser, a qualquer momento. Criar **mais lo-fi (umas 10 faixas, em estilos diferentes)**, trocando de faixa no tempo determinado, todas de licença livre ou feitas por nós.
  - **📊 Mostrar a nota ao terminar? ✅ Decidido pelo professor (28/11):** não mostrar no dia da prova; a nota e a correção comentada aparecem no 📒 Boletim do lobby a partir do dia seguinte (à meia-noite), com botões no painel para segurar ou liberar antes (item 3 da lista).
  - Sugestões do Claude, para ele aprovar: quantos já entregaram no projetor, só o número e sem nomes; avisos de 10 e de 5 minutos com um toque suave, com a música baixando; botão de volume e de liga/desliga da música; no modo "pode ficar", só atividades silenciosas e individuais, com as interações e os jogos em dupla desligados sozinhos durante a prova; botão "+5 minutos" para a turma toda ou para um aluno (tempo extra de quem precisa, AEE); ao trocar o modo, a mensagem de quem já terminou se atualiza na hora.
- **📒 Boletim do aluno no lobby (decisão do professor, 28/11/2026):** a nota da prova **não aparece na hora em que o aluno termina**; ela fica no **Boletim**, dentro do painel do aluno (no lobby), depois que o professor liberar. O aluno **escolhe o ano** (para quem estuda vários anos com ele) e **o bimestre** e vê a nota da prova com a explicação de cada questão, quanto tirou nas tarefas e nas outras partes e a **nota final do bimestre**. Começa com o 4º bimestre de 2026, quando eles terminarem a prova. **Quando aparece (decisão dele, 28/11):** no dia da prova, a avaliação **não aparece** no Boletim; ela fica disponível **a partir do dia seguinte**, para ver em casa ou na próxima aula. Liberar automaticamente à meia-noite do dia da prova, com a opção de o professor segurar ou liberar antes, se precisar.
- **🧾 Aula pós-prova = correção comentada em leitura guiada (ideia do professor, 28/11/2026):** na aula seguinte à prova (neste bimestre vai ter), passar a prova questão por questão no projetor, no formato da leitura guiada: o enunciado, a resposta certa com a explicação e o **relatório da turma em cada questão** (quantos acertaram e quantos erraram, em número e em %, **sem nomes**). Precisa ser curta, para não atrapalhar a aula. Conferir no cronograma o que já está planejado para a aula pós-prova de cada turma; se o bimestre ainda não fechou, ela pode ser só revisão.
- **📋 Aba "Plano" no painel do professor:** mostrar esta lista (pendências, feito e ideias) para ele acompanhar pelo celular sem precisar perguntar.

## ✅ FEITO (o que sai das pendências vem para cá, com data; resumir por mês quando crescer)
- **04/12/2026 (madrugada) — lote 4 da 🗺️ Organização do Painel** (itens 5 a 8 da fila): 🚦 botões fora da hora opacos com o porquê; uma porta só para o telão; passo a passo e aviso do convite na Praça; Modo Helena ao vivo no quadro; ficha do aluno em grupos; música compacta no painel; virada de ano numa gaveta vermelha; sinal "estou aqui" mais rápido depois de recarregar. Versão 20261204b. Faltam P16 (proposta) e P20.
- **04/12/2026 (madrugada) — 🎟️ Aluno visitante + 🔀 mudar de turma na hora + aviso dos agregados fora da aula** (🗺️ Organização do Painel, itens 3 e 4 da fila; feito à noite com autorização do professor, ele confere de manhã). Versão 20261204a.
- **03/12/2026 — 🚪 Tirar o aluno da aula** (🗺️ Organização do Painel, item 2 da fila, P27 pedido pelo professor): botão 🚪 na Aula ao vivo e na Sala de espera; o painel para de esperar a resposta dele na leitura e ele sai da contagem e da roleta; foi embora = tela parada, comportamento/outro = tarefas travadas; chamada escolhida na hora, com anotação; ↩️ Trazer de volta. Versão 20261203b. Próximo da fila: 🎟️ Aluno visitante + 🔀 Mudar de turma na hora (P1, P18, P22).
- **03/12/2026 — 📊 Quadro de status da aula no painel** (🗺️ Organização do Painel, item 1 da fila de `docs/PROBLEMAS-DO-PAINEL.md`, desenho aprovado às 07h55): em todas as abas, mostra aula iniciada, momento (sala de espera, vídeo, leitura), largada, valendo nota (avaliativa ou dia de prova, com as regras de hoje), tela cheia, quem está dentro, Praça, Modo Helena e 🧭 avaliação do bimestre; avisos quando algo não combina; ⚙️ para escolher sinais, linha só ou esconder. Versão 20261203a. Próximo da fila: 🚪 tirar o aluno da aula (P27).
- **01/12/2026 (noite) — ▶️ Playlist “🎄 Natal animado” no 🎵** (conversa 🎄 Música de Natal, pedido do professor às 22h40): modo novo “▶️ Playlists” (em ordem, cada música ≥ 1 min e troca só no fim da volta); a 1ª tem 5 animadas: Jingle Bells, Deck the Halls, Alegria para o Mundo, God Rest Ye e We Wish You.
- **01/12/2026 (manhã) — 🎄 10 músicas de Natal no 🎵** (conversa 🎄 Música de Natal; prévia de 3 aprovada pelo professor às 07h59): família 🎄 Natal com 10 clássicos instrumentais de domínio público, melodias conferidas em partitura (Mutopia + coleção Bloomfield), sem letra; sem ligação com data (o professor escolhe no 🎵: todos, só Natal, dupla ou uma música). Teste `ferramentas/musica-natal/conferir_natal.js`.
- **30/11/2026 (18h30) — 🎬 Trilhas de 2027 (7º, 8º e 9º, 1º bim) com as cenas de abertura** (🎨 Ilustrações, achado na varredura): só a Trilha do 6º tinha as 8 cenas; as do 7º, 8º e 9º ficaram sem, porque não foram regeradas depois das cenas. As 8 cenas de cada série foram **acrescentadas no topo** dos arquivos da Trilha, sem regerar o resto (rodar o `trilha.py` de novo trocaria outras figuras que mudaram na apostila regular). Conferido: a cena aparece no 💡 Para começar da Trilha, como no 6º.
- **30/11/2026 (18h) — 🎬 Cenas de abertura da aula de IA do 8º e do 6º** (🎨 Ilustrações, aprovadas pelo professor): 8º = o celular esquecido viralizando (fato ou fake); 6º = o tombo do Cronobô com as peças voando para as portas do tempo. Imagens em `img/cenas/informatica-8ano-ia/` e `informatica-6ano-ia/`; encaixe com `ferramentas/aula_especial/cenas_abertura_ia.py` quando as apostilas (ramo `aula-especial-ia-8e6`) forem para a main.
- **30/11/2026 (17h) — 🎬 Cena de abertura da aula de IA do 7º** (conversa 🎨 Ilustrações, aprovada pelo professor): imagem do ChatGPT com a ficha da turma e o Cronobô (manhã no Museu da IA, varal da linha do tempo caído, placas com X), etiquetas por código ("Quem inventou a IA?", balão "Socorro! O museu abre às 8h!", "Verdade ou mito? Três placas são falsas!"); `img/cenas/informatica-7ano-ia/ae.webp`, gerador `ferramentas/aula_especial/cenas_abertura_ia.py` (vale para 6º e 8º também). A cena fica sempre no topo do 💡 Para começar (o script da linha do tempo agora insere depois dela).
- **30/11/2026 (noite) — 📆 Remarcar aula no ar** (regra do professor “ter o controle de tudo”; desenho aprovado às 19h47; conversa 📝 IA 8º e 6º): botão 📆 Remarcar na barra do topo, lista com ✏️ Mudar e ↩️ Desfazer, outras turmas de uma vez, avaliação, aviso aos alunos, sala de espera e ▶️ Iniciar a aula no horário novo, Diário. **Caso desta semana (6º C, 7º C, 9º A e 9º B, que perderam a segunda 30/11):** o professor decide sex 04/12 ou seg 07/12 e remarca ele mesmo pelo botão. **Fica para depois:** o quadro 🕘 Horários e a 📅 Minha semana ainda mostram o horário fixo (não mostram a remarcação).
- **30/11/2026 (19h55) — ⭐ Aula especial "Quem inventou a IA?" do 8º e do 6º no ar** (conversa 📝 IA 8º e 6º, OK do professor às 18h02): 8º = 🕵️ fato ou fake (9 salas, simulador da postagem viral com o caderno do detetive, cenas “O mural do detetive” e “A regra do detetive”, vídeo `AYEDPLsJXC0`); 6º = 🚪 as peças perdidas (9 portas, sequência do programa, simulador, cenas “O corredor das portas do tempo”, “Receita e programa” e “A IA também erra”; vídeo ainda com a 🏭). Cenas de abertura da 🎨. Roteiros em `dados/roteiros/` e guias (8º https://claude.ai/artifact/8Q5qKD1M3FAUZobDvpyeyW · 6º https://claude.ai/artifact/JExDaHQcxjzsS8TwXk4LEs). BNCC do 6º corrigida: EF06CO02, EF06CO01, EF06CO10.
- **30/11/2026 (noite) — ⭐ Aula especial "Quem inventou a IA?" do 7º no ar** (conversa Nova 3): 9 salas em estações (linha do tempo e 🚦 mito ou verdade), cena nova "A linha do tempo do museu" + as 3 grandes ideias no 💡 Para começar, simulador, 🏆 Grande final do museu, vídeo `DUOZJmZGvpg`, roteiro do professor (`dados/roteiros/informatica-7ano-ia.js`) e guia (doc “Guia do professor — 7º ano”, https://claude.ai/artifact/S38AkmZfkuVi4TaCSVB135). Aula avaliativa a partir de ter 01/12 (7º D, A, B); 7º C em 07/12. **Falta:** 8º e 6º (apostila, cena, guia e roteiro).
- **30/11/2026 (tarde) — 📝 Aula avaliativa** (conversa Nova 3, desenho aprovado pelo professor às 14h47): qualquer aula vira a avaliação do bimestre (caixinha no ▶️ Iniciar aula); 🧭 Como avaliar este bimestre? por turma (Prova · Aula avaliativa · Só tarefas · ⭐ Decidir depois) com lembrete a 7 dias; nota 0–10 pelas atividades com correção automática do Básico (erro tira um pouco; 🏆 Grande final com peso ⭐ 50%), até 5,0 no lugar da prova; aviso no início, faixa roxa, lembrete 15 min, “Avaliação entregue”, aviso no fim; tela do projetor; Diário (nota congelada depois do dia) e 📒 Meu boletim; gaveta de regras (⭐ nota só no boletim, ⭐ quem faltou faz a prova do portal); ⚔️ pergunta automática da Revanche na 1ª aula depois da prova. Teste `roteiro-aula-avaliativa.js`. **Ficou de fora (para decidir com o professor):** Revanche com as atividades de uma aula avaliativa (hoje a Revanche usa as questões da prova). **Regressão 30/11:** 46 de 47 passaram; o `roteiro-pontos-sync.js` (placar × barra) já falhava antes desta mudança (conferido na versão anterior): investigar à parte.
- **29/11/2026 (noite) — 🎙️ Duelo do Microfone** (caixa de ideias nº 1, 2 e 3): 2 ou 3 roletas sem repetir nome; ✊ pedra, papel e tesoura, ✌️ par ou ímpar e ☝️ zerinho ou um (regra tradicional, 3 roletas ⭐ ou a turma toda) em rodízio; número mínimo de jogadores; avatares redondos; sons; controles em gavetas (⭐ desligado até a aprovação). Junto: **Etapa 2 do lobby publicada com a 🎲 Praça DESLIGADA** (o professor delegou a decisão; padrão trocado de "ligada" para "desligada" porque o Claude não consegue apertar o botão do painel) e o texto antigo "3 telas / 2 telas" da leitura guiada trocado por "2 telas (estendido) / 1 tela (duplicado)". Teste `roteiro-duelo.js`.
- **29/11/2026 — 🎲 Etapa 2 do lobby multijogador: Praça das Mesas** (desenho aprovado pelo professor; guardada no ramo `lobby-etapa2`, sobe junto com as Etapas 3 a 5): abas 🌳 Banquinho / 🪑 Mesinhas / 🪑🪑 Mesa grande / 🎪 Coreto, filtros, chamar e sentar-esperar, tutorial pulável com o Byte, tela cheia com Sair; ⭕ Jogo da velha, 🔴 Lig 4 e ✊ Pedra, papel e tesoura (escolha secreta); servidor no painel (vez, tempo, perde a vez, pontos 5·3·2, mesma dupla, revanche); 📽️ praça no projetor; controles do quadro da sala de espera em **gavetas**; 🛡️ **Labirinto Antivírus** (o "Pac-Man nosso", sozinho); a praça também na 🎮 Sala de jogos para quem terminou o Básico; **varredura do que não tem controle no painel** em `docs/VARREDURA-CONTROLES.md` (13 itens, esperando o professor escolher a ordem). Teste `roteiro-praca.js`.
- **28/11/2026 — 🚂 Trem da Revisão (ideia do professor):**
  - na Aula ao vivo da Revisão, cada missão vista é uma estação: vídeo "Rev Mx" → perguntas da missão (a partir dos termos, nunca do banco da prova) → próxima estação → 🏁 largada;
  - 🤖 automático (padrão) ou ✋ manual; liga/desliga e ➖/➕ perguntas por estação (padrão 3), na Aula ao vivo; mapa da viagem numa linha (`🚂 M1 ━ M2 ━ 🏁`) e ⭐ pontos do aluno na barra;
  - slide de pergunta com cara própria (amarelo, faixa "🤔 PERGUNTA!", som "pling-plong"), também na leitura guiada normal;
  - 13 vídeos de estação no padrão 2D com o mundo do trem (`ferramentas/video2d/rev-2026-*`, peças em `revisao-2026/`), voz Gemini com crivo (US$ 0,98 no total), sons de trem 8 bits ("tchuc-tchuc" e "piuí"); 10 no YouTube (Não listado, playlist da série) e ligados em `P.videosRevisao`;
  - verificador com regra própria das partes `rev-*`; conserto no narrar.py (troca aceita pelo crivo parava a montagem); teste `roteiro-trem.js`; regressão completa 35/35.
- 28/11/2026: lobby "Arena Céu" na sala de espera; ⛪ Padre nas profissões; aba 🏫 Personagens da Escola JK (com a Célia pela foto nova); Etapa 0 do lobby multijogador (js/juntos.js + botão 🎉/🔕); memória do Claude enxugada (regras de vídeo em docs/PADRAO-VIDEOS-2D.md).

## 🔄 DEPOIS DA RENOVAÇÃO DO LIMITE (anotado em 26/11/2026, 17h, a pedido do professor) — LER PRIMEIRO
Tudo o que ficou combinado para depois da renovação. Fazer nesta ordem, um assunto de cada vez, com teste de regressão antes de publicar.

1. 🎬 **Vídeos das missões** (detalhes em `ferramentas/video2d/PRODUCAO-2027.md`, seção "SITUAÇÃO EM 26/11/2026"):
   - subir para o YouTube e ligar no portal os 7 vídeos com voz que já estão no computador do professor (6º b2 M2, M4–M8 · 7º M3);
   - fila de voz Gemini (6º b2 M1 remontar, 6º b2 M3 refazer, e o resto da lista);
   - fazer os que faltam: 7º, 8º e 9º do 3º bim M4 e todo o 4º bimestre de 2027;
   - fiscalizar o gasto do Gemini a cada lote (até 26/11: US$ 1,12).
2. 🗓️ **Editor de horários em ⚙️ Configurar** (aprovado em 26/11): incluir, excluir e mudar dia, hora de início e turma de cada horário, salvo na nuvem
   (ex.: `config/horarios`), com os horários do catálogo como padrão. Todos passam a ler dali: trava, sala de espera, painel (🕘 Horários, Missão de hoje,
   ▶️ Iniciar), aviso de horário dos alunos e a 🖨️ folha impressa. Mexe na trava da aula: fazer fora do horário de aula, com regressão completa.
3. 🔐 **Segurança do site** (pedido de 26/11; ver também a seção 6 lá embaixo):
   - ✅ feito em 26/11: `#/professor`, `#/trilhas`, `#/imprimir`, `#/ver` e `#/testar` só com a conta do professor (roteiro-area-professor.js).
   - Limite de tentativas no login por código (4 números) — seção 6, item 2.
   - As apostilas (textos, gabaritos da correção automática) ficam em arquivos `.js` públicos do site: quem souber abrir o código-fonte vê tudo, inclusive
     os materiais de 2027. Estudar: tirar os gabaritos do arquivo do aluno (correção conferida por regra na nuvem) e só publicar o bimestre em uso.
   - A "visualização do professor" é marcada só no navegador (sessão com `prof: true`): conferir que o que ela mostra (respostas, "Como explicar")
     exige a conta do professor também.
   - Revisar as regras do Firestore (`docs/firestore.rules`) uma por uma.
4. ✅ (FEITO e publicado em 26/11, 18h) 🧪 **Laboratório sem fim** — APROVADO pelo professor em 26/11 (17h45); pausa de 5 s pedida por ele:
   - sem teto de XP; +10 por acerto; combo da sequência (5 seguidos = 15, 10 = 20, 20 = 30); errou → o combo volta a 10, mas **nada do que ganhou se perde**;
   - 🏁 volta completa (10 acertos) = +50;
   - abre **só depois das 3 etapas** (🟢 Básico, 🟡 Desafio e 🔴 Turbo); não vale nota no bimestre, só placar e pódio;
   - mais variedade (perguntas das missões anteriores do bimestre);
   - VÁRIAS travas contra o chute (as que já existem + novas), e **tudo avisado ao aluno** em mensagens curtas ("ganhou isso", "não está pontuando porque…", "falta aquilo"),
     com pausa para respirar e explicação de que chutar não compensa. Detalhes na resposta de 26/11 (tempo de leitura, precisão de 60% nas últimas 10, erro volta depois etc.).
5. 🎒 **Encontro dos Agregados** (aba Aula só para a turma AG): 3 decisões pendentes com o professor.
6. Seção 6 (proteção, leituras do Firebase, cópia de segurança): itens 2 a 10.
7. 🎮 **Jogo do Byte (inspirado no Super Mario) com a nossa cara** (pedido de 26/11, 20h36): o professor vai mandar **fotos reais da EMEF JK** para inspirar
   as cores e os cenários; os **funcionários da escola podem virar personagens** (o professor disse que já tem a autorização de todos); o
   **Professor Welington vira o protagonista, no lugar do Byte**. Combinar com ele o estilo antes de desenhar.
8. 🔑 **Mudar a forma de entrar (logar) no portal** (pedido de 26/11, 20h36): conversar com o professor sobre como ele quer; junto com o item de
   segurança do login (limite de tentativas no código de 4 números).
9. 👣 Trocar o aluno para o Passo a Passo na hora, pelo painel (inclusive agregados de qualquer série) — pedido de 26/11, na fila de hoje; se não der hoje, fica aqui.

## 📌 SITUAÇÃO REAL — varredura completa de 20/11/2026 (vale esta seção; o resto do arquivo é histórico)
Varredura pedida pelo professor em 20/11/2026: cada item abaixo foi conferido no código do portal, nos commits e na lista de vídeos.

### ✅ Pronto e no ar (conferido)
- 🎒 **26/11/2026 — Turma Agregados** (turma livre, cada um na sua série, uma missão por vez, jogos sempre abertos). O professor tocou em **🎒 Trazer os alunos do 5º ano** (26/11); se a faixa ainda aparecer em 👥 Turmas › Agregados, é porque faltou alguém: tocar de novo.
- **4º bimestre de 2026:** M1–M4 das 4 séries, 🔁 Revisão, 📝 recuperação (`rc`), 👣 Trilhas, prova no portal, ⭐ aula especial "Meu papel de parede"; **todos os vídeos no ar** (M1–M4, aula especial, estudo em casa v4, apresentações); 🎬 cenas de abertura de IA nas missões que ainda vão acontecer (20/11).
- **Painel:** Diário (chamada, vistos, frequência), 🖨️ Boletim em PDF (turma + individuais), 🗺️ Panorama, Missão de hoje sugerida, ▶️ Iniciar a aula, 📝 trabalho avaliativo automático para turma sem missão dada até a prova, 🔴 Ao vivo com ⚠️ atenção e 🎲 chutômetro, 📡 Sala ao vivo (vídeo em sincronia, espelhar tela, quadro branco), ✏️ pincel, 📄 relatório do aluno para a família, avisos de fim de aula, redundâncias do painel resolvidas (14/11).
- **Aluno:** 🏠 estudo em casa (2 h por dia, liberação semanal, opção "todas abertas, uma por dia"), 🧍 avatar, 🏆 placar e pódio, 👑 rei da sala, 🤖 Bit nas tarefas práticas, 🎨 temas por data (inclusive 🎄 Natal, de 01/12 a 06/01) sem a plaquinha, 🚦 Sala de espera + 🏁 largada, 🎮 23 jogos com calendário de estreias, 💡 curiosidades com 📷 fotos reais, 🎲 contra o chute (tempo de leitura, ponto inteiro só de primeira, pausa, alternativas embaralhadas).
- **2027:** as 4 séries × 4 bimestres prontas (128 missões, com Trilha, recuperação, prova, roteiro, explicações e desenhos); editor de blocos; 📷 9 fotos reais; cenas de IA só no 6º ano 1º bimestre; virada de ano com 👣/🧩 (20/11).

### 📅 Próximas datas
- seg 23/11: 🔁 Revisão das turmas de segunda (6º C, 7º C, 9º A, 9º B) = **1º uso real** da Sala de espera, dos jogos e do contra o chute.
- 24–26/11: M4 (7º B 24; 8º 25; 6º e 9º D 26). Feriados: 27/11 e 30/11.
- 07–10/12: provas. 14/12: Conselho de Classe. 15/12: formatura do 9º. Aulas até 18/12.
- Antes de 08/12: voltar do Claude Max para o Pro (lembretes no celular em 01/12 e 05/12).

### ✋ Com o professor (esperando ele)
1. Revisar as questões das provas (se quer trocar alguma) e, no dia de cada prova, conferir as missões marcadas e o "3 alternativas".
2. Concurso: mandar o edital e dizer se o Vinícius estuda junto.
3. Qual editor de vídeo os PCs da sala têm (7º 2027, 4º bim, M4).
4. Revisar os temas de 2027 (2º, 3º e 4º bimestres).
5. Revisar o vídeo ⚔️ duelo das redes (8º 2027) para subir no YouTube.
6. SIGE: registrar o 4º bimestre (6º A, B, C) e, quando reabrir no fim do ano, 2026 inteiro (ele lança a frequência).

### 🗣️ Para decidir com o professor
1. Competição: 🏆 recorde da turma e da série, 🏅 conquistas, ⚔️ turma × turma, 📈 "Quem mais evoluiu".
2. Se a nota do bimestre também segue a regra contra o chute (hoje só XP, placar e pódio).
3. Barra da esquerda da missão (4 modelos mostrados em 11/11).
4. 🎚️ Ritmo do aluno × ritmo do professor (proposta de 19/11, 3 perguntas).
5. "Meu boletim" para alunos e pais: quais dados usar no login.
6. 14/12 (Conselho de Classe): tem aluno no contraturno?
7. Certificado de curso livre (pacote de 15/11): ajustar até dez/2026 e levar à direção no planejamento de 2027.
8. Documento das senhas de Wi-Fi da escola (página com QR Code): onde fica e quem acessa.

### 🔜 Fila do Claude
1. 🎬 Cenas de abertura de IA nas apostilas de 2027 (começando pelo 1º bimestre do 7º, 8º e 9º; o 6º já tem) — em andamento desde 20/11.
2. Registro do software no INPI (preparar hash e dados; login e pagamento são dele).
3. Versão "Em casa" das missões (pedido de 14/11) e teste geral no celular.
4. Início de 2027 (fev): turmas novas, códigos, quadro de horários, kit de diagnóstico do 6º.

## 📜 HISTÓRICO (anotações de 07 a 19/11/2026; pode estar desatualizado — vale a seção de cima)

### Situação em 14/11/2026, 13h
Claude Max (5x) assinado por um mês em 08/11 para adiantar tudo. **Voltar ao Pro antes de 08/12** (lembretes no celular em 01/12 e 05/12).

### 🗓️ Plano para usar bem o limite (combinado em 10/11/2026)
Ordem: primeiro o que tem data marcada; depois o que adianta o 1º bimestre de 2027.
**A. Vídeos v4 das próximas missões** (narrações em `Narracoes-videos-v4.md`, enviado no chat em 10/11; montagem: `python3 ferramentas/video2d/finalizar.py <pasta> <mp3> <saida.mp4>`) (o Claude escreve a narração → o professor gera o MP3 no ChatGPT → o Claude monta, verifica a legenda e entrega; o professor sobe no YouTube e o Claude preenche e liga no portal):
| Vídeo | Primeira turma que usa | Situação |
|---|---|---|
| 6º · M2 Algoritmos | qui 12/11 (6º A, 6º B) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 9º · M2 Criptografia e ataques | qui 12/11 (9º D) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 7º · M2 Algoritmos (decomposição, listas, reúso, erros) | ter 10/11 (7º A, 7º B) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 7º · M3 Segurança e convivência digital | ter 17/11 (7º A, 7º B) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 8º · M1 Listas: buscar e ordenar | qua 18/11 (8º A, 8º B) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 8º · M3 Dados pessoais e informação confiável | qua 18/11 (8º C, 8º D) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 6º · M3 Cidadão digital | qui 19/11 (6º A, 6º B) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 9º · M3 Autoria, imagem e deepfakes | qui 19/11 (9º D) | ✅ pronto em 10/11 (falta subir no YouTube) |
| 5º · M1 a M4 (atendimento individual) | — | só se o professor quiser |
**B. Fim do 4º bimestre:** revisão do 8º M2 (antes de 11/11) e do 8º M1 (antes de 18/11); revisar as questões das provas; datas das provas; atividade de recuperação; boletins em PDF (antes de 23/11); SIGE dentro do bimestre.
**C. 1º bimestre de 2027:** proposta de assuntos por série alinhada à BNCC (Computação, 6º–9º), cronograma, e um "pacote de prompts" por série no padrão (portal com Mão na massa/Básico/Desafio/Turbo, apostila ilustrada, guia, roteiro, prova, recuperação, roteiros dos vídeos). Fazer só depois de A, e com o "sim" do professor nos assuntos.
**D. Sem pressa:** foto do canal com a marca dele; registro do software no INPI.

### ✋ O que o professor precisa fazer
- [x] **Feito em 08/11, 18h40:** regras do Firebase publicadas (coleção `provas` + horário-limite).
- [x] **Feito em 08/11:** caminhos dos PEIs aprovados pelo professor e aplicados: 👣 Trilha em 11 alunos (Helena já tinha), “3 alternativas” em 33, Renato (7º C) no 🚀 aprofundar. Reavaliar quando os alunos começarem a vir.
- [x] **Feito em 08/11:** 📝 Apoios gravados em 35 alunos com 🧩 (📍 sentar em 17, caminho sugerido, AEE, prova 3 alternativas, perfil, na aula). 👣 e “3 alternativas” marcados em 08/11, após aprovação.
- [x] **Feito em 08/11:** Pedro Emanuel de Jesus Lima passou do 8º B para o 8º A no portal (como no SIGE desde 04/08), com 🧩 e apoio; código novo entregue ao professor no chat. 🧩 retirado do Pedro Henrique da Silva Sousa (8º A, sem AEE nem PEI).
- [x] **Feito pelo professor (informado em 10/11):** Santiago Pinheiro Moraes Amaral (5º C, terça 9h) colocado no diário do painel, à mão.
- [x] **Feito (13/11):** responder a janela 🗓️ "Aulas sem nenhum registro": 11/11 (qua) = 🙋 eu não fui (imprevisto, manhã e tarde); turmas de 10/11 e do resto da semana sem presença = 🚫 ninguém veio.
- [x] Painel (11/11): botões 🚦 na Chamada (🚫 nenhum aluno veio = falta para todos; 🙋 professor não foi, 🎉 feriado, 🏫 sem aula na escola, 📌 outro = não contam na frequência) + anotação; o painel pergunta sozinho, ao abrir, sobre aulas passadas sem nenhum registro.
- [x] **Feito (informado em 11/11):** código novo entregue ao Pedro Emanuel de Jesus Lima (8º A) e cartão antigo recolhido.
- [x] **Feito em 08/11:** diário antigo transferido para a aba 📒 Diário (17 turmas, 9 aulas, registros e lembretes; todos os alunos conferidos). A chamada passa a ser feita no painel.
- [x] **Feito em 08/11:** cadastro “Prof Welington Laignier” (6º A) marcado como 🧪 aluno de teste (era o único).
- [x] **Feito em 08/11:** prova testada de verdade no 6º A com o aluno de teste (painel liga, aluno cai direto na prova, só Missão 1 = 7 questões, envio aceito pelas regras, nota no painel, saída automática, não refaz). Teste apagado e prova encerrada.
- [x] **Configurar o computador de mesa para o Claude usar sozinho** (✅ concluído em 15/11/2026: teste de tirar da tomada aprovado; o Claude abre minimizado perto do relógio e já funciona assim) (combinado em 15/11/2026; lembrar o professor e fazer junto, uns 20–30 min, no computador de mesa, não no notebook): (1) BIOS religando sozinha quando a energia volta; (2) login automático no Windows (sem pedir senha nem PIN, mas mantendo a senha por trás); (3) tela nunca bloqueia; (4) nunca suspender nem hibernar; (5) só o aplicativo do Claude abrindo sozinho na inicialização (decidido em 15/11: usar o **navegador próprio do aplicativo do Claude**, que guarda os logins; o Chrome fica só de reserva), com o professor fazendo uma vez o login do YouTube, do portal e do GitHub dentro dele, e aprovando os sites de forma permanente; (6) teste final: tirar da tomada, religar e ver se o Claude acessa sem ninguém clicar, e **testar o envio de um vídeo pelo navegador do aplicativo** (se não der para enviar arquivo por ele, o envio dos vídeos usa o Chrome com a extensão; o Chrome não precisa abrir sozinho: o Claude abre pelo "uso do computador", com a autorização do professor; no dia, ver se dá para deixar essa autorização permanente). Depois disso, o professor pode sair de casa com o computador ligado (monitor desligado) e aprovar tudo pelo celular. Primeiro uso: subir os 6 vídeos prontos no YouTube. **Andamento em 15/11/2026:** feitos BIOS, login automático, Claude abrindo na inicialização e "manter computador ativo" (pelas configurações do próprio aplicativo), uso do computador ligado, pasta Downloads liberada, YouTube Studio e ChatGPT logados no navegador do Claude, extensão Claude in Chrome conectada. **Narrações automáticas:** o Claude usa a conversa fixada "Gerar narração MP3" do ChatGPT (plugin Create Speech/HeyGen, nunca conversa nova); gera no navegador do Claude e baixa o link do MP3 pelo Chrome, que salva direto em Downloads sem janela (o navegador do Claude abre a janela "Salvar", que o Claude não consegue clicar). Horário ativo do Windows Update: 6h–23h. Teste de tirar da tomada aprovado (o Claude acessou o computador e o ChatGPT sem ninguém clicar).
- [ ] Revisar as questões das provas (arquivo “Gabarito-Provas-4bim.md”, reenviado no chat em 08/11 com as questões separadas por missão) e dizer se quer trocar alguma.
- [ ] No dia de cada prova: na aba 📝 Prova, conferir as missões já marcadas (o painel marca pelas aulas que a turma teve) e, para o aluno 🧩 cujo PEI pede, tocar em “3 alternativas”.
- [ ] Quando quiser, ligar a 🔒 trava de horário das tarefas (painel → 📅 Ano letivo) e testar com um aluno de teste.
- [x] **Resolvido em 14/11:** a prova cai no dia da turma na semana de Avaliação Bimestral da rede (07–11/12), automático no painel.
- [x] **Resolvido em 14/11 (o Panorama ajusta sozinho as próximas missões):** 9º D: ajustar o calendário (anotado em 12/11, 09h53):** na quinta 12/11 a turma refez a **Missão 1** em vez da M2 (veio mais aluno que o comum e, na aula de 05/11, as respostas de vários não foram contadas). Combinar com o professor: M2 em 19/11, M3 em 26/11 (?) e a data da prova; depois atualizar `missoes4` do 9D em dados/catalogo.js.

### ✅ Feito
- 07/11: Mão na massa, faixas do Básico, autonomia (sem carimbo), botão Página inicial, aviso da dupla, cartazes da porta, marcação 🧩 (36 alunos) e 👣 (8º B), Trilha do 8º adaptada ao PEI, botão Ouvir retirado.
- 08/11: botão “👀 Abrir a apostila do aluno” na aba Aula; Diário de Classe dentro do painel (aba 📒 Diário); prova só com as missões que a turma estudou (marcadas sozinhas pelo cronograma do diário) e prova com 3 alternativas para quem o PEI pede; Trilhas Passo a Passo do 6º, 7º e 9º ano; prova no portal (Dia de prova no painel, cronômetro até o fim da aula, envio automático quando o tempo acaba, recuperação e gabarito no painel); site professorwell (horários Manhã/Tarde, aviso da prova no portal, animações, barra azul); capa do perfil; Caderno Digital com histórico de pagamentos em grupo.

- 09/11 (tarde): canal do YouTube **Prof. Welington Laignier** (@professorwelllaignier) criado; os 4 vídeos prontos (6º M1, 7º M1, 8º M2, 9º M1) estão lá como **não listados**, "conteúdo para crianças", em playlists "Xº ano · 4º bimestre 2026" (não listadas); player na aba 🎤 Aula do painel (`P.videosMissao` em `js/historia.js`: apostila → missão → id do YouTube). **Paint retirado** de todas as apostilas: cartazes e desenhos agora no próprio portal (tipo novo `cartaz`, correção automática); questão "3. Obra e lama" do 9º M1 agora diz qual é o caminho 3.

### 🔜 Fila do Claude (nesta ordem)
0. **Revisão com o professor antes de cada aula** (pedido em 08/11): na véspera, uma conversa curta com o que a turma vai fazer, o assunto explicado de forma simples, as respostas de cada atividade e as perguntas que os alunos costumam fazer, para o professor nunca chegar à aula sem saber o que fazer. Pendências já conhecidas:
   - **8º ano, Missão 2 (Internet por dentro):** quarta, 11/11 (8º C 7h30, 8º D 9h, 8º A 13h30, 8º B 15h). Revisar na terça, 10/11.
   - **8º ano, Missão 1 (Listas: busca sequencial, busca binária e método da bolha):** quarta, 18/11. Foi adiada em 04/11 porque o professor ainda não dominava o assunto. Revisar com calma antes de 18/11.
1. ~~Análise dos PEIs e relatório “🧩 atípicos que frequentam”~~ **feito em 08/11** (relatório no painel, aba Presença). Pela chamada da 1ª semana, só 4 alunos com 🧩 vieram (todos do 8º ano): 1 na Trilha (👣) e 3 no caminho A (apostila da turma com apoios). Os outros ainda não vieram ou a turma não teve chamada registrada. **Reavaliar toda semana**, a cada chamada nova.
2. ~~Diário de Classe dentro do painel~~ **programado em 08/11** (aba 📒 Diário: chamada, vistos ⚡ automáticos e corrigíveis, frequência, boletim com a nota da prova do portal, registro e lembretes). Falta: transferir o diário antigo (hoje à noite) e boletim em PDF.
3. ~~Tarefas presas ao dia e à hora da aula + liberação manual + aluno de outra turma~~ **feito em 08/11, trava DESLIGADA** (o professor liga em Ano letivo quando quiser, depois de testar). “Missão de hoje” feita em 08/11 (aba Aula: o aluno cai direto nela; opção 🔒 travar só nela). Quadro ❓ “Para que serve esta aba e como usar” em todas as abas do painel.
4. ~~“Ver como aluno” no painel~~ **feito em 08/11**: botão “👀 Abrir a apostila do aluno” na aba 🎤 Aula, que abre numa aba nova a apostila exatamente como o aluno vê (sem código, nada vai para o painel, sempre zerada).
4.1 **Vídeos no estilo “problema → solução”** (inspirado no @ludificando.eng, aprovado em 08/11 para piloto): 2D animado com o mascote, nome grande em amarelo quando o conceito aparece, etiquetas com setas, legenda que acende palavra por palavra, sem som (o professor dubla), vinheta. **Piloto: 8º ano, Missão 2 (Internet por dentro)** — feito em 08/11 à noite: 🎞️ Modo história no portal (16 cenas, botão na aba Aula) + vídeo MP4 sem som (2min30) + texto da narração com tempos, enviados no chat. **Aguardando a avaliação do professor.** Se aprovado: um vídeo para cada missão de todas as séries (e o mesmo roteiro como “🎬 Modo história” no Apresentar); depois vira item da checklist do bimestre.
5. Atividade de recuperação de cada série; boletins em PDF e planilha (Excel) do diário, antes das provas (23/11).
6. **SIGE — análise do que já foi feito** (pedido em 08/11): o professor abre o SIGE dele no computador; o Claude **só olha** (não altera nada) os anos e bimestres anteriores e faz um relatório: o que foi lançado, o que está certo, o que faltou ou ficou pendente (notas, frequência, conteúdos/registros). O professor nunca lançou nota no SIGE. Oficialmente, só as turmas do 6º ano estão no SIGE dele.
7. **SIGE — lançamento do 4º bimestre** (só 6º A, B e C): com base no Diário; o Claude prepara a lista na ordem do SIGE ou digita, sempre mostrando antes de salvar cada turma.

### ⏳ Pendente para o Claude fazer no painel (quando o professor abrir no computador)
- ✅ FEITO (09/11, 10h) **Diário 09/11/2026 (seg) · 6º C e 7º C:** Encontro = "Sem aula – falta de energia"; Registro = "Não houve aula: a escola está sem energia elétrica desde a madrugada. Todos os alunos foram liberados, tanto da aula regular quanto do contraturno." Sem marcar presença/falta (o dia não entra na frequência). Se a energia não voltar à tarde, fazer o mesmo no 9º A e no 9º B (perguntar a ele).
- Depois: decidir com ele se a Missão 1 do 6º C e do 7º C passa para 16/11 (empurrar o cronograma) ou se junta com a Missão 2.

### 🏛️ SIGE: não perder prazos (combinado em 09/11/2026)
- Oficialmente ele tem a disciplina **"Educação Aberta e Digital"** (2026: turmas A-MAT 58 alunos e B-VESP 65 alunos; 2025: "Geração Digital" A e B). **Essas turmas não aceitam nota** ("tipo de aprovação não é por notas"): o que o SIGE cobra é **registro de aulas/conteúdos** e frequência (e talvez conceito/parecer: a confirmar).
- 2025: 120/120 aulas registradas em cada turma (confirmar com ele quem registrou). 2026: 0/120 → o SIGE mostra aviso "Falta registrar aulas"; só o 4º bimestre está aberto (1º–3º fechados).
- **No fim do ano o SIGE reabre para correções** → ficar atento à liberação e, quando abrir, registrar **o ano inteiro de 2026** (aulas, conteúdos, frequência e o que mais for exigido). O Claude prepara tudo a partir do diário do portal e só salva turma por turma com o "sim" dele.
- **🌍 Mundo do SIGE × 🏫 realidade (NÃO CONFUNDIR):**
  | | 🌍 No SIGE | 🏫 Na realidade (portal e diário) |
  |---|---|---|
  | Turmas | 2: **Educação Aberta e Digital A-MAT** (60 alunos) e **B-VESP** (65) | 3: **6º A, 6º B e 6º C**, cada uma 1 aula por semana no contraturno |
  | Quem está em cada uma | A-MAT = **todo o 6º C** (33) + 27 alunos que não estão em nenhuma turma do 6º no portal (confirmar com a secretaria) · B-VESP = **6º A + 6º B** (61 de 66; 5 do portal não aparecem no SIGE) | 6º A (33), 6º B (33), 6º C (33) |
  | Aulas | 120 previstas por turma no ano (≈ 3 por semana); **sem horário cadastrado** (qualquer dia letivo aceita registro) | 1 aula por semana por turma |
  | Avaliação | **Sem nota e sem conceito** (só aulas/conteúdos e frequência) | Nota 0–10 no boletim do portal (Básico + Desafio/Turbo + prova) |
  | Frequência | Só abre depois que a aula é registrada; **quem lança é o professor** | A frequência real fica no diário do portal e nunca é alterada pelo que for lançado no SIGE |
  - Regra: o **portal/diário é a verdade da sala**; o SIGE é preenchido à parte, no formato dele. Nada lançado no SIGE muda o diário do portal.
- **Combinado (09/11):** o Claude ajuda em todas as etapas do SIGE (registro das aulas realmente dadas, conteúdos reais das missões, conferência), **menos a frequência: essa é o professor quem lança**.
- Daqui para frente: registrar no SIGE **dentro de cada bimestre** (de preferência toda sexta), para não acumular.
- Análise de 09/11 (só leitura): 2019–2024 sem turmas no nome dele. Conceitos/parecer: a turma não tem componente configurado (nada a lançar). Frequência só existe depois que a aula é registrada (2026: "não existem registros de aulas"). 2025: aulas registradas 2 vezes por semana com conteúdos genéricos por bimestre (ex.: "Uso de ferramentas de criação e colaboração", "Análise de informações e fontes confiáveis", "Direitos autorais e produção de conteúdo", "Início e desenvolvimento dos projetos") e todos os alunos presentes (nenhuma falta lançada).
- Pendente no SIGE: "Avaliação de servidores" liberada (ele avalia a si mesmo e um colega sorteado).

### 🎞️ Vídeos da semana 09–12/11 (anotado em 09/11, 12h40) — FAZER HOJE MAIS TARDE
Prontos (v3, voz HeyGen/Murilo): 6º M1, 7º M1, 8º M2, 9º M1 — já no YouTube e no painel. Cada vídeo novo: o professor envia no YouTube Studio, o Claude preenche (título "Xº ano · 4º bim. 2026 · Missão N: … | Prof. Welington Laignier", descrição, crianças, não listado, playlist da série) e acrescenta o id em `P.videosMissao`.
Faltam (história + prompt para o ChatGPT/HeyGen + montagem), nesta ordem:
1. **7º · Missão 2 – Algoritmos: decomposição, listas, reúso e correção de erros** → 7º A e 7º B na **terça 10/11, 13h30**.
2. **6º · Missão 2 – Algoritmos: sequência, repetição e seleção** → 6º A e 6º B na **quinta 12/11**.
3. **9º · Missão 2 – Criptografia e ataques** → 9º D na **quinta 12/11, 9h**.
Atenção: cada série tem turmas em missões diferentes (ver missoes4 no catálogo); conferir sempre o cronograma por turma antes de dizer qual vídeo falta.

### 🧭 Pauta da conversa no salão, por urgência (combinada em 14/11/2026)
0. **Primeiro de tudo, quando ele disser "cheguei ao salão":** lembrar de anotar no 📒 Caderno Digital os pagamentos recebidos que ainda não foram anotados.
0a. **Caderno Digital › Francinaldo:** lançar os pagamentos em dinheiro (R$ 500 em 14/11 e R$ 150 em outro dia, data a confirmar), os produtos que ele vai passar, e fazer as contas de quanto ainda deve.
0b. ✅ **Feito em 14/11 (avisada):** avisar a professora do AEE, Rosineide, que o roteador da sala dela foi trocado (mesma senha de antes, deve conectar sozinho); ela testa na segunda 16/11 e avisa se não funcionar. Atenção: a rede nova se chama "PROF / AEE - JK" (nome e senha antigos), não "SALA DO AEE". O ACtion RG 1200 (.80) ficou no rackzinho do pavimento superior, perto da portinha aberta. Durante a semana: testar o WiFiber (.240) com calma na sala de informática (desligava sozinho quando alguém conectava).
🔴 **Esta semana (antes de 16–18/11)**
1. ✅ **Feito em 14/11:** aba 🎤 Aula sugere a Missão de hoje pela regra do Panorama.
2. Revisão da Missão 1 do 8º ano (Listas: busca sequencial, binária e bolha) — aula em 18/11.
🟠 **Até o fim de novembro (antes das revisões e da prova de 07–10/12)**
3. **EAD / reposição a distância**: o aluno faz em casa quando falta ou precisa repor (trilha estilo AVA, com vídeo). Decidir: prazo; se a reposição conta como presença; vídeo obrigatório ou "Já assisti".
3b. ✅ **Feito em 14/11:** ▶️ Iniciar a aula (tarefas só depois que o professor inicia; 🏠 em casa sem trava).
3c. ✅ **Feito em 14/11 (falta só o vídeo de instruções e a versão "Em casa" das apostilas):** **🏠 Estudo em casa:** ao entrar, o aluno marcado 🏠 vê: aviso do professor (só se houver), instruções de como usar a apostila digital em casa, vídeo de instruções do portal (roteiro do Claude no estilo lúdico, voz gerada pelo professor no ChatGPT; inclui "pegue seu código de 4 números com o professor na sala de informática no dia da aula regular"), cronograma sugerido (missão X na semana de dd/mm a dd/mm; sem bloqueio, ritmo livre, tudo concluído até o fim do bimestre), cronômetro de 2 h por sessão que fecha quando acaba, aviso de ver o vídeo da missão antes das tarefas e de que precisa terminar o Básico para ganhar o visto. Decidido: 1 sessão de 2 h por dia; vídeo da missão obrigatório até o fim; avisos para todos/presenciais/casa/um aluno; cronograma = o dos presenciais.
3d. **Versão "Em casa" das missões** (pedido em 14/11): revisar cada apostila usada pelos alunos de casa e montar uma versão extra (como a Trilha Passo a Passo) 100% conferida, para o aluno achar todas as respostas sozinho, sem depender do professor.
3e. **Vídeo de instruções do estudo em casa**: roteiro entregue em 14/11; finalizar com o professor em casa, com tudo aberto: ele gera a voz no ChatGPT, o Claude monta no padrão 2D, ele posta no YouTube (não listado) e o Claude põe só o id em `catalogo.videoCasa` (player do YouTube, para não pesar no site).
3f. ✅ **Feito em 14/11:** reposição conta como falta justificada (J 🔁), igual a quem estuda em casa.
4. **Pensar sempre no celular (mobile)**: quem faz em casa muitas vezes não tem computador, mas tem celular (nem que seja do pai ou da mãe). Testar as missões, tarefas e a prova no celular e ajustar o que não funcionar; virar regra do padrão de qualidade.
5. Aula de "Revisão para a prova" (ideias abaixo).
6. Trabalho avaliativo em aula (turma sem nenhuma missão dada até a prova).
7. Atividade de recuperação e boletins em PDF.
7b. **Documento interativo das senhas de Wi-Fi da escola** (no lugar de PDF): página que abre em qualquer celular; toca no roteador → nome da rede, senha, botão Copiar e QR Code. Decidir: link no portal (recomendado) ou arquivo .html; proteção (código numérico ou login do painel) e quem acessa (secretária? outros?); nomes e senhas das redes da Sala de Informática, Auditório/Biblioteca e Diretoria/Secretaria.
🟡 **Sem pressa**
8. Levantamento de redundâncias do painel (13 itens abaixo) — idealmente antes do 1º bimestre de 2027.
9. 14/12 (Conselho de Classe): tem aluno no contraturno?
10. Portal decorado de Natal (partir do 🎨 Tema que já existe).

### 🗣️ Para decidir com o professor (anotado em 14/11/2026, conversa marcada para "quando estiver no salão")
1. **Trabalho avaliativo em aula** (turma que chegar ao dia da prova sem nenhuma missão dada): quanto vale (até 5,0 como a prova?); conteúdo (sugestão: mini-missão curta da M1 da série, 45–50 min, correção automática); como liga (sugestão: igual à prova, pelo painel, código, horário-limite, nota no Boletim).
2. **14/12 (segunda, Conselho de Classe)**: tem aluno no contraturno? Por ora ficou como 2ª chamada.
3. **Aba 🎤 Aula** sugerir a Missão de hoje pela mesma regra do Panorama (próxima missão que falta)?
4. **Aula de "Revisão para a prova"** — ideias do Claude para apresentar:
   - **Quiz-pódio da revisão** no portal: perguntas no estilo da prova, só das missões dadas, pontos na hora e pódio 1º/2º/3º no placar (a turma é competitiva).
   - **"Caça ao erro"**: telas/frases com um erro de propósito para o aluno achar e corrigir (revisa sem parecer prova).
   - **Mapa da missão**: cartões de "o que significa?" + "onde eu uso isso?" de cada missão dada, para relembrar em 10 min antes do quiz.
   - **Simulado curtinho** (5 questões) com a correção explicada logo depois de cada resposta; quem acertar tudo libera a recreação mais cedo.
   - Painel mostra para cada aluno **o que falta** (Básico de alguma missão), para a revisão também servir de reposição.

### 🔍 Levantamento de redundâncias do painel (14/11/2026) — ✅ APROVADO E FEITO em 14/11 (itens 1 a 10; o 11 fica como está)
Para decidir com o professor no salão. Cada item: manter, juntar ou desligar.
**Mesma coisa com nomes diferentes**
1. 🟧 **Recados** (aba Aula) = 🔔 **Lembretes** (Diário): são os mesmos dados. Sugestão: um nome só ("Recados").
2. **"Avisos"** com dois sentidos: 📣 Avisos para falar à turma (aba Aula) × 📣 Avisos de hoje / 🔔 sininho (datas). E o 🔔 também é o ícone dos Lembretes. Sugestão: sininho = só datas; Lembretes viram Recados.
3. Ícone 🗓️ em 4 coisas diferentes: botão Horários, aba Presença, Frequência e "Aulas sem registro".
**Funções que se sobrepõem**
4. Aba 🗓️ **Presença** × Diário (Chamada/Frequência) × 🗺️ Panorama × 🔴 Ao vivo. O "📋 Relatório da aula" da Presença era para o diário antigo (a própria ajuda diz que não precisa mais). Sugestão: aposentar a aba e levar o "🧩 atípicos que frequentam" para o Diário ou o Panorama.
5. **Duas listas de missão na aba Aula**: a escolha do roteiro (M1, M2…) e o 📌 Missão de hoje. Sugestão: escolher a Missão de hoje já abre o roteiro dela.
6. **Quatro travas**: 🔒 trava de horário (Ano letivo), 🔒 travar na Missão de hoje, "Tarefas desta turma" (liberar/fechar) e liberar um aluno. Sugestão: juntar num quadro só "🔒 O que está aberto hoje" na aba Aula.
7. **Três fontes de cronograma**: `missoes4` no catálogo + cronograma do Diário (Firebase) + calendário da rede/Panorama. A aba Aula ainda sugere a missão pelo `missoes4`. Sugestão: uma fonte só (o histórico do Panorama).
8. **Três formatos de apresentação**: 🎬 Apresentar (slides), 🎞️ Modo história e 📺 Vídeo. O combinado é que os vídeos substituíram os slides. Sugestão: ver se ainda usa o Apresentar e o Modo história.
9. 👀 Abrir a apostila do aluno × 🧪 aluno de teste: os dois servem para "ver como aluno". Manter os dois (o de teste testa a entrada com código), mas explicar a diferença.
**Coisas do começo que talvez não façam mais sentido**
10. "Importar arquivo de várias turmas (.json preparado pelo Claude)": foi para a migração inicial.
11. 🧩 Marcar atípicos e 🧪 Alunos de teste na aba Importar: já existem no cadastro de cada aluno (aba Turmas).
12. Abas pequenas: 📥 Importar + 📅 Ano letivo + botão 🎨 Tema poderiam virar uma aba só ⚙️ Configurações (e a barra de cima fica com menos botões).
13. Comentário do catálogo diz que `missoes4` "vem do Diário" e marca a prova — não é mais assim (a prova usa o histórico real).
**Observação:** o 🎨 Tema por época do ano já existe; a ideia do portal decorado no Natal pode partir dele.

### 💡 Ideias para amadurecer
- **📊 Notas para alunos e pais no portal (15/11/2026):** página "Meu boletim" em que o aluno (e, se aprovado, os pais em casa) vê as notas de todos os bimestres e anos, a frequência e o andamento para o certificado. Sugestão do Claude: identidade permanente do aluno (matrícula do SIGE ou ID INEP, a conferir no SIGE se não muda de um ano para o outro), código de 4 dígitos mantido na virada de ano (só troca se repetir na turma nova), notas num documento só do aluno protegido pelas regras do Firebase; para os pais, matrícula + código da família de 6 caracteres. **Falta decidir com o professor quais dados usar no login.** Nunca copiar senhas do SIGE. Encaixar na virada do portal (01/02/2027).
- 🔥 **FORTE INDICAÇÃO PARA SAIR DO PAPEL: certificado de curso livre (15/11/2026).** "Curso Livre de Informática Básica e Cidadania Digital", 40 h por ano letivo, emitido **em nome da EMEF JK** (direção + Prof. Welington como professor regente), com registro em livro da secretaria. Critérios: frequência ≥ 75% (decidido em 15/11: **sem inscrição nem reserva de vagas**; aulas abertas a todos; confirmar se o critério de ≥ 70% das missões fica ou sai). Vale como curso livre e horas complementares (não como curso técnico). Pacote pronto para análise (enviado no chat em 15/11): projeto, regulamento, minuta de ata, livro de registro, passo a passo e modelo de certificado frente e verso. Próximos passos: ajustar até dez/2026 → apresentar à direção e coordenação no planejamento de 2027 → aprovar em ata (de preferência no PPP) → avisar os alunos na 1ª semana → portal gera lista de aptos e certificados em PDF em dez/2027. Dar ciência à SEMED por ofício.
- **Barra da esquerda da missão (11/11/2026):** 4 modelos mostrados (mapa de fases, fliperama 8 bits, cores por parte, moderna com XP); esperando a escolha do professor.
- **🎄 Portal decorado por época do ano (11/11/2026):** cronograma anual de festas com o portal inteiro no clima de cada data (luzes, enfeites, cores, avatar com acessório da época), troca automática pela data, leve (só CSS/SVG, sem imagens pesadas), botão para desligar, nunca atrapalhando a leitura. Começar pelo **Natal 2026** (dezembro). Sugestões de calendário: Carnaval, Páscoa, Povos Indígenas (19/04), Festa Junina, Folclore (22/08), Semana da Pátria (07/09), Dia das Crianças (12/10), Dia do Professor (15/10), Dia do Saci (31/10), Consciência Negra (20/11), Natal; datas religiosas sempre no tom cultural (escola pública).

## 🔁 Reta final até a prova (combinado em 14/11/2026, 17h)
- **Toda turma do 6º ao 9º tem uma 🔁 Revisão** na última aula antes da prova. Revisão = **aula inteira de atividade**, igual a uma missão (Básico/Desafio/Turbo, correção automática, pontos no placar), e **só com os blocos das missões que aquela turma estudou**.
- **M4 só onde, mesmo com a Revisão, ainda sobra aula** (cada caso visto individualmente): 6º A e B, 7º B, 8º A–D e 9º D. Turmas: aula 1 = missão que falta, aula 2 = **M4**, aula 3 = 🔁 Revisão.
- 7º A, 7º D e 9º C: M2 · M3 · 🔁 Revisão (sem M4).
- **Prova só com o que a turma viu** (nada de prova sem ter passado o assunto).
- **Turmas de segunda (6º C, 7º C, 9º A, 9º B) — decidido em 14/11: caminho A.** 16/11 M2 · 23/11 🔁 Revisão (M1+M2) · 07/12 prova **só M1 e M2**. A M3 fica para depois da prova, como conteúdo.
- **Regra da M4 (14/11):** só aprofunda o assunto **da própria série**; nunca adianta o que a turma vai ver na série seguinte em 2027 (nem programação em blocos, que está reservada para o editor do portal em 2027). Ao planejar 2027, conferir esta lista para não repetir com os mesmos alunos.
- **Temas da M4 (decididos em 14/11; **só desta vez** o Claude escolheu sozinho e informou — nas próximas, confirmar com o professor antes).** Conferidos com o documento "Informática 2027: proposta de assuntos por série": cada M4 usa uma habilidade da BNCC **da própria série** que a turma ainda não viu e que **não** está na série seguinte de 2027 — assim não repete para os mesmos alunos e o material já serve para a série em 2027.
  - 6º 💾 **Guardar, compactar e achar arquivos: bits, bytes e o tamanho dos arquivos** (EF06CO08) — reaproveita no 6º 2027, 4º bim · F3.
  - 7º 🗺️ **Grafos: mapas, caminhos e conexões** (EF07CO04) — reaproveita no 7º 2027, 2º bim · F1.
  - 8º 📜 **Termos de uso: o que eu aceitei?** (EF08CO09) — reaproveita no 8º 2027, 3º bim · F4.
  - 9º 🤖 **Inteligência artificial: impactos na vida, no trabalho e na cidade** (EF09CO07) — reaproveita no 9º 2027, 3º bim · F5.
- ✅ **Feito em 14/11/2026 (noite):** M4 do 6º, 7º, 8º e 9º (apostila, apostila ilustrada, atividades, Trilha 👣, prova, roteiro, explicações para o professor e narração do vídeo em `docs/roteiros/narracao-m4.md`); 🔁 Revisão de todas as séries e trilhas, filtrando só as missões da turma; Panorama/cronogramas com a Revisão na última aula e a M4 onde sobra aula.
- ✅ Vídeos das M4 prontos e no ar desde 15/11/2026 (ver docs/VIDEOS-A-POSTAR.md). **Falta:** conferir com o login de verdade, na segunda 16/11, a Missão de hoje sugerida e o Panorama de cada turma; a nota da apostila no Quadro de notas passa a ter a linha da Missão 4 (a decidir: se a M4 e a Revisão entram na nota da apostila).
- **5º ano (atendimento individual, por vontade do professor): fora deste planejamento.** Sem prova; no dia da prova faz outra tarefa. Não gastar esforço com ele agora.

## 1. Quinta-feira (renovação do limite do Claude)
- [ ] Levar o Diário de Classe para dentro do Painel do professor (presença e visto de Básico/Desafio/Turbo automáticos, corrigíveis à mão, automático desligável por turma).
- [ ] Transferir tudo do diário atual, conferindo os nomes dos alunos.
- [ ] Lançar os relatórios da semana guardados no painel.
- [ ] Testar com uma turma antes de liberar para todas.
- [ ] Botão "Missão de hoje": o professor escolhe no painel e ela aparece grande para os alunos logo depois do código.
- [ ] Atividades só no dia e na hora da aula da turma (conferido pela hora do servidor, nas regras do Firebase), com tolerância antes e depois; o professor pode liberar fora do horário pelo painel: a turma toda por um tempo escolhido, só um aluno (reposição, recuperação, aluno que estuda em casa), e fechar antes da hora. **Decidido:** os textos de estudo (Para começar, O que significa?, Onde eu uso isso?, Resumo) ficam sempre abertos, inclusive em casa; só as tarefas ficam presas ao horário.
- [ ] **"Ver como aluno" no painel** (pedido em 08/11): o professor abre, dentro do painel, a mesma apostila que os alunos veem, sem aluno fictício, para projetar e ler junto com a turma. As respostas ficam escondidas atrás de um botão "Mostrar resposta" (nunca aparecem de primeira). Não é o roteiro de falas: é a tela do aluno. A apostila continua autossuficiente: tudo o que o aluno precisa para responder está no texto dela.
- [ ] Aluno que frequenta a aula de **outra turma** (curso, karatê, natação…): no painel, marcar "frequenta a aula da turma X". O horário dessa turma libera as tarefas dele; a presença e as notas continuam na turma dele; ele segue a própria apostila.

### Alunos atípicos (🧩) — também na quinta
- [x] Descobrir **quem frequenta**: relatório "🧩 atípicos que frequentam" no painel, aba Presença (feito em 08/11). Material só para os frequentes.
- [ ] Para cada aluno frequente: ler o PEI e escolher um de 3 caminhos — **A)** apostila da turma com apoios (🔊 ouvir, roteiro da aula antecipado, menos itens); **B)** Trilha Passo a Passo da série (👣); **C)** material individual, só quando A e B não servem.
- [x] Rever a Trilha do 8º ano com o PEI da aluna para quem ela foi feita (feito em 07/11: jogo com botões de 1 a 10, conferência por clique, Paint só com quadrados coloridos, sem o botão Ouvir, porque a sala não tem som).
- [x] **(Feito em 07/11, à noite)** **Marcações no painel, feitas pelo Claude** (o professor deixa o painel aberto e logado no computador de casa; o Claude entra e faz): marcar 🧩 em todos os alunos com PEI (lista conferida em 07/11, guardada fora do repositório) e 👣 Trilha Passo a Passo na aluna do 8º B; depois conferir na tabela de cada turma se ficou tudo certo.
- [x] **(Feito em 08/11)** **Trilha Passo a Passo para cada série** (6º, 7º e 9º; a do 8º já existe): uma apostila **genérica**, não feita para um aluno só, para qualquer aluno atípico que não consegue acompanhar a apostila regular. Mesmas missões e mesmos assuntos da turma, porém mais simples: um passo por vez, frases curtas, quase tudo por clique, poucas opções, pouca digitação e Básico curto. A 👣 no painel leva o aluno à Trilha da série dele. Ajustes individuais só quando o PEI pedir.
- [ ] Acompanhar a frequência deles toda semana; quem começar a vir entra na análise.

## 2. Fim do 4º bimestre de 2026
- [x] Prova no próprio portal (feita em 08/11; falta publicar as regras do Firebase): 10 questões de 0,5, sem dicas, uma tentativa, questões embaralhadas, Dia de prova ligado e encerrado pelo painel, cronômetro até o horário-limite da turma (padrão: fim da aula) com envio automático, nota no painel. Falta: nota ir direto para o boletim (vem com o diário no painel).
- [x] Recuperação: liberar a prova de novo só para quem precisa (botão no painel, aba Prova).
- [ ] Boletins em PDF pelo diário.
- [ ] SIGE (sistema da prefeitura), junto com o Claude.

## 3. Cada bimestre seguinte (cerca de 2 semanas antes)
- [ ] Professor passa os assuntos (ou o Claude propõe pela BNCC) e as datas.
- [ ] Um texto-base por série gera:
  - portal (missões com Mão na massa, Básico, Desafio, Turbo, correção automática; rodar `ferramentas/verificar_autonomia.js`);
  - apostila **impressa** ilustrada em PDF, só para alunos que estudam em casa (carimbo só existe no papel);
  - guia do professor, roteiro da aula, prova no portal e atividade de recuperação.
- [ ] Abrir o bimestre no diário com o cronograma de cada turma.
- Durante o bimestre: presença, vistos e boletim automáticos; o professor confere o painel, faz o registro da aula e pede o vídeo da missão na semana da aula.

## 🚀 Modernização contínua (diretriz de 17/11/2026)
- ✅ **18/11:** 📐 Telas sempre visíveis (rolagem única, botões no rodapé fixo, trilha que cabe na tela, plaquinha do tema sem cobrir conteúdo); varredura `ferramentas/telas/auditar_telas.js` com 0 problemas. **Falta:** conferir no painel (quadro 📡) a resolução real dos PCs da sala, depois da próxima aula.
- 🔜 **Fila:** ✏️ pincel sobre a apostila + ⬜ quadro branco (todas as sugestões aceitas; barra embaixo, movível) → depois conversar sobre ritmo do aluno × ritmo do professor (inspirado no Wayground).
- ✅ **18/11:** 📡 Sala ao vivo (vídeo em sincronia + espelhar a tela, `js/sala.js`). **Falta:** teste real na sala de informática (rede das baias, tela cheia nos Windows 10/11, espelho com 19 alunos).
- Em cada missão (2026 e 2027), trocar o que for menos moderno por simuladores e recursos interativos, que passam a ser obrigatórios. Primeiro caso: 7º M1 (🔌 simulador do cabo de rede).
- Ao revisar cada bimestre, fazer a análise "o que é menos moderno aqui?" e propor as trocas ao professor.

## 🗓️ Material de 2027 (conversa de 14/11/2026, noite)
- [x] Chave seletora de bimestre no painel (⚙️ Configurações › Ano letivo e aulas): feita em 14/11.
- [x] Separar Diário, Boletim e Prova por bimestre (feito em 15/11/2026): cada bimestre usa só as aulas com data dentro dele (`catalogo.periodos[].inicio/fim`), o seu cronograma (`cronogramaPor`), as suas notas (`notasPor`), o progresso e as provas das apostilas dele e a sua configuração de prova (`config/prova_<turma>_<bimestre>`; o 4º de 2026 continua em `prova_<turma>`). ⚠️ Acertar as datas de 2027 quando sair o Calendário Escolar da SEMED.
- [x] **Decidido (14/11/2026):** por bimestre e por série, **6 missões fixas + 2 extras (reserva) + 🔁 Revisão**, depois prova e 2ª chamada/recuperação. Extras não usadas passam para o bimestre seguinte (são independentes), servem para reposição/🏠 em casa e para quem termina rápido. Ano: 24 fixas + 8 extras + 4 revisões por série.
- [x] **Decidido (14/11/2026):** adiantar agora o conteúdo (enquanto o plano Max está ativo, até 08/12). O calendário da SEMED de 2027 **não** é necessário para produzir: só entra depois, em `calendarioRede`, para as datas, o dia da prova e a ordem automática no Panorama.
- [x] Proposta v2 enviada (14/11/2026): Claude Doc "Informática 2027: assuntos por bimestre (v2)" (https://claude.ai/artifact/D12v1z76r3XbEide8BFbyp), com 6 fixas (F1–F6) + 2 extras (E1–E2) + 🔁 Revisão por bimestre, 128 missões com código BNCC.
- [x] **Assuntos da v2 aprovados (14/11/2026, 21h).** Produção começa pelo 1º bimestre das quatro séries.
- [x] **Vídeos de 2027 em 2 levas por bimestre (aprovado em 14/11/2026)**, com lembrete por notificação do Claude (tarefas agendadas, 19h10). Datas estimadas; quando o calendário da SEMED sair, ajustar as tarefas:
  | Data | Lembrete |
  |---|---|
  | 11/01/2027 | Preparar o ano: calendário SEMED, horários e alunos de 2027, PEIs novos, editor de blocos, Diário por bimestre |
  | 18/01/2027 | 🎬 1º bim · leva 1 (F1–F3, 12 vídeos) |
  | 01/02/2027 | Virar o portal: Começar novo ano, bimestre em uso 2027-1, importar alunos, cronograma |
  | 01/03/2027 | 🎬 1º bim · leva 2 (F4–F6 + E1–E2, 20 vídeos) |
  | 05/04/2027 | 🎬 2º bim · leva 1 + fim do 1º bim (prova, recuperação, boletim, SIGE do 6º) |
  | 24/05/2027 | 🎬 2º bim · leva 2 + conferir editor de blocos |
  | 05/07/2027 | 🎬 3º bim · leva 1 + fim do 2º bim |
  | 23/08/2027 | 🎬 3º bim · leva 2 |
  | 13/09/2027 | 🎬 4º bim · leva 1 + fim do 3º bim (formatura do 9º) |
  | 01/11/2027 | 🎬 4º bim · leva 2 + prazos do fim do ano |
- [ ] **Produção do 1º bimestre de 2027:**
  - [x] 6º ano (14/11): apostila (`informatica-6ano-2027-1bim`, período 2027-1), atividades M1–M8 + 🔁 Revisão (autonomia 0/0, fracos 0), explicações do professor, roteiro e banco da prova. Falta: ilustrações (desenhos do Para começar), 👣 Trilha e atividade de recuperação.
  - [x] 7º ano (14/11): apostila (`informatica-7ano-2027-1bim`), 8 missões de programação em blocos + 🔁 Revisão (37 atividades de blocos testadas: o programa inicial falha e a solução passa), explicações, roteiro e prova. Faltam: desenhos, 👣 Trilha e recuperação.
  - [x] 8º ano (14/11): apostila (`informatica-8ano-2027-1bim`): listas, inserir/remover/contar, busca sequencial, busca binária, bolha, recursão + extras seleção e fractais; atividades (blocos testados), explicações, roteiro e prova.
  - [x] 9º ano (14/11): apostila (`informatica-9ano-2027-1bim`): grafos, árvores, árvores de decisão, programar com grafos e árvores, autômatos, eventos + extras semáforo e mapa da escola; atividades (blocos com eventos testados), explicações, roteiro e prova.
  - **Material principal do 1º bimestre de 2027 pronto nas 4 séries (14/11/2026).**
  - [x] Depois das 4 séries: desenhos coloridos e pedagógicos, 👣 Trilhas e recuperações (rodada única).
    - [x] Desenhos do 6º ano (20 figuras, 14/11) · [x] 7º (15 figuras) · [x] 8º (15 figuras) · [x] 9º (13 figuras) · [x] Trilhas · [x] Recuperações
    - [x] 👣 Trilhas Passo a Passo das 4 séries (14 e 15/11): `informatica-{6,7,8,9}ano-2027-1bim-trilha` (M1–M8 + Revisão, 4 passos por missão, 3 V/F, roteiro, prova com 3 alternativas, explicações e os desenhos da turma reaproveitados por `ferramentas/ilustracoes_2027/trilha.py`). Autonomia 0/0/0 e fracos 0 nas quatro.
    - [x] 📝 Atividade de recuperação (15/11, escolha do professor: missão no portal + nota automática): missão `rc` em cada apostila e trilha, liberada por aluno no painel (📝 Prova › coluna Atividade de recuperação), só com as missões marcadas, sem dica nem resolução, nota 0 a 10 que entra sozinha (⚡) no 🧮 Boletim; nota digitada pelo professor vale no lugar. Perguntas em `ferramentas/recuperacao_2027/`.
  - [x] 🆕 .jxl (JPEG XL) na M4 do 6º ano, mantendo o .jpg (15/11).
  - [x] ⭐ Aula especial “Meu papel de parede” para o 6º ao 9º ano com o simulador do Windows 10/11 (15/11). Vídeo no ar (`Owm5cWrejQU`).
  - [ ] Próximo: revisão geral do 1º bimestre de 2027 com o professor; depois o 2º bimestre de 2027.
- [x] **Produção do 2º bimestre de 2027** (19/11/2026, noite, com autorização para publicar direto): 6º (Algoritmos) e 7º (Grafos e estruturas) antes; 8º (Internet por dentro) e 9º (Segurança) nesta noite. Cada um com apostila, 👣 Trilha, atividades M1–M8 + 🔁 Revisão + 📝 recuperação, explicações do professor, roteiro, prova e desenhos. Autonomia 0, auditoria 0, smoke test sem erros.
- [x] **Produção do 3º bimestre de 2027** (19/11/2026, noite): 6º (Programação em blocos: 45 atividades de blocos testadas com `ferramentas/testar_blocos.js`), 7º (Rede segura), 8º (Redes sociais; ♻️ M4 = M4 do 8º de 2026) e 9º (Tecnologia e sociedade; ♻️ M5 = M4 do 9º de 2026). Mesmo pacote completo. Fatos novos conferidos na web: Lei 14.811/2024 (cyberbullying é crime), ECA Digital (Lei 15.211/2025, em vigor desde 17/03/2026), resolução do TSE sobre deepfake.
  - [ ] Revisar com o professor (assuntos do plano v2; nenhum dado real de alunos; exemplos de Curionópolis só gerais, sem números da cidade).
  - [ ] Cenas com gente (IA) e fotos reais (Wikimedia/CC) onde couber, como o cabo submarino do 8º 2º bim M3.
- [x] **Produção do 4º bimestre de 2027** (19/11/2026, noite): 9º (Autoria e verdade; bimestre curto por causa da formatura), 8º (Privacidade: dados pessoais, dados sensíveis e LGPD, contas, configurações, projeto guia de privacidade, localização, golpes com dados vazados), 7º (Criar e cuidar: descarte e logística reversa, metais do celular, produto digital roteiro → gravar → documentar → mostra, pixels e amostras, HTML) e 6º (Rede, arquivos e planeta: pacotes, caminho dos pacotes, ♻️ M3 = M4 do 6º de 2026 com o simulador, metadados, obsolescência, lixo eletrônico, ética no grupo, backup). Mesmo pacote completo nas 4 séries; autonomia 0, auditoria 0, smoke test sem erros. Fatos novos conferidos: Global E-waste Monitor 2024 (62 milhões de toneladas em 2022, menos de um quarto reciclado), Lei 12.305/2010 e Decreto 10.240/2020 (logística reversa), cabo EllaLink (Fortaleza–Portugal, 2021).
  - **Com isso, o material dos 4 bimestres de 2027 está pronto nas 4 séries (128 missões).**
  - [ ] Revisar com o professor (mesmos cuidados do 3º bimestre). Atenção: o 7º 4º bim pede um editor de vídeo instalado nos computadores (M4) — conferir qual temos.
  - [x] 📷 1ª foto real (20/11/2026): cabo submarino chegando à praia (Ilhas Crozet; CTBTO · Wikimedia Commons · CC BY 2.0), com etiquetas por código, no 8º 2º bim M3 e no 6º 4º bim M2 (`img/fotos/`, `cenas.foto_cabo_submarino`). Mais 8 fotos aprovadas e colocadas no mesmo dia (`ferramentas/ilustracoes_2027/fotos_reais.py`): data center e fibra óptica (8º 2º bim M3; fibra também no 6º 4º bim M2), HD aberto (6º 4º bim M3), lixo eletrônico (6º 4º bim M6 e 7º 4º bim M1), celular desmontado (7º 4º bim M2), gabinete aberto (6º 1º bim M3), Amazônia vista do satélite da NASA (9º 3º bim M6) e linha braille (9º 3º bim M7, que ganhou a linha braille na tabela de recursos). Logotipos borrados; crédito e licença em cada foto.
- [x] **Editor de programação em blocos** pronto (14/11/2026): atividade `blocos` (js/blocos.js + lib/blockly). Conferir no computador da sala (Chrome/Edge) no 1º teste real. (o 7º ano usa no 1º bimestre; o 6º no 3º).
- [ ] Depois de aprovado: material completo por bimestre, na ordem (1º bimestre primeiro). A 🔁 Revisão já nasce junto com cada bimestre (blocos por missão; o portal mostra só as missões dadas). Vídeos: perto da época, ou adiantados aos poucos para não estourar o limite semanal.

## 4. Início de 2027
- [ ] Turmas novas, listas de alunos e códigos de acesso.
- [ ] Novo quadro de horários.
- [ ] Avaliar código de acesso único na escola (5 ou 6 números), para o aluno entrar só com o código, sem escolher série e turma. Em 08/11 o professor preferiu manter como está (série → turma → código), porque hoje o código só vale dentro da turma.
- [ ] Kit de diagnóstico do 6º ano.
- [ ] O 4º bimestre de 2026 fica guardado como arquivo.

## 5. 💡 Ideia para amadurecer com calma: o portal na rede municipal (09/11/2026)
Sem pressa: primeiro testar até tudo funcionar bem na EMEF JK. Esta seção é só para a ideia não se perder.
- **Sonho:** apresentar o portal à SEMED; cada professor de Informática de cada escola teria o seu painel, usando os materiais criados pelo Prof. Welington.
- **Técnica (viável):** multiescola/multiprofessor, painel de gestão para a SEMED, LGPD (termo de uso, política de privacidade, responsável pelos dados), custo baixo de servidor.
- **Atenção:** servidor do próprio município não pode vender para ele (Lei 14.133/2021, art. 9º, § 1º). Software feito "em razão do cargo" pode ser do empregador (Lei 9.609/98) → proteger a autoria.
- **Caminhos:** (1) na rede de Curionópolis, como projeto/programa (reconhecimento: função ou coordenação), não como venda; (2) venda/licença para outros municípios, por empresa (conferir o estatuto dos servidores); (3) registrar o software no INPI em nome dele e guardar provas de que foi feito com equipamento e tempo próprios.
- **✅ DECIDIDO (09/11): registrar o software no INPI o quanto antes, com a ajuda do Claude.** Passos: (a) separar a prova de autoria: histórico do GitHub (commits com datas), e-mails, equipamento próprio; (b) gerar o resumo hash (SHA-512) do código-fonte, porque o INPI recebe só o hash, não o código; (c) ele mesmo cria o login no e-INPI e paga a GRU (código 730, registro de programa de computador; desconto para pessoa física); (d) preencher o pedido (título, data de criação, linguagem, campo de aplicação, autor e titular = Welington); (e) guardar o certificado. O Claude prepara os dados e o arquivo; o login, o pagamento e o envio são dele.
- **Antes de proposta formal:** consulta com advogado de direito administrativo.
- **Enquanto isso:** juntar resultados reais (frequência, notas, alunos fazendo sozinhos), que são o argumento da apresentação.

### 🎚️ Proposta (19/11/2026, para conversar): ritmo do aluno × ritmo do professor
**Como é no Wayground (antigo Quizizz):** no modo **conduzido pelo professor** (*teacher-led*), toda a turma vê a mesma questão ao mesmo tempo e só avança quando o professor manda. Nos modos **no ritmo do aluno** (*student-paced*: clássico, por equipes, prova, “Mastery Peak”), cada um avança sozinho, e o professor acompanha o progresso ao vivo.
**Como ficaria no portal** (aproveitando a 📡 Sala ao vivo, que já sincroniza a turma pelo `config/sala_<turma>`):
1. No painel, aba 🎤 Aula, um seletor por turma: **🏃 Ritmo do aluno** (como hoje) ou **👨‍🏫 Ritmo do professor**. A escolha fica guardada por turma, porque algumas turmas trabalham melhor num, outras no outro.
2. No ritmo do professor, o aluno vê **só a atividade atual** da missão; quem termina vê “✅ Pronto! Aguarde o professor” (com a próxima bloqueada).
3. O professor vê “**18 de 25 já responderam · 15 acertaram**” e o botão **▶ Próxima atividade**. Opcional: mostrar no projetor o gráfico de acertos antes de avançar (bom para corrigir junto).
4. Quem faltou ou entrou atrasado cai direto na atividade atual; o que ficou para trás abre no fim da aula (ou em casa), para ninguém perder o Básico.
5. Desafio e Turbo continuam no ritmo do aluno (são para quem terminou).
**Decidir com o professor:** (a) vale para a missão inteira ou só para o Básico? (b) mostrar o gráfico de acertos para a turma ou só para ele? (c) o placar/pódio conta pontos por rapidez nesse modo ou não?

## 6. 🔐 Proteção, leituras do Firebase e cópia de segurança (anotado em 22/11/2026, à noite, a pedido do professor)
Situação medida no console (15 a 22/11/2026): **105 mil leituras na semana**; nos dias de aula, entre **21 mil e 30 mil por dia** (pico na segunda, 17/11), para um limite gratuito de **50 mil por dia** (uns 60% no pior dia). Gravações: 3,8 mil na semana (limite de 20 mil por dia). Nada urgente, mas a folga é menor do que parecia.

Fazer (em ordem):
1. ✅ (26/11/2026) **Fechar `#/ver` e `#/testar`** sem login do painel (hoje abrem qualquer apostila inteira). Fazer fora do horário de aula; o botão "👀 Abrir a apostila do aluno" do painel tem que continuar funcionando.
2. **Proteger o login por código** (4 números = 10 mil combinações): limitar tentativas (ex.: esperar 1 min depois de 5 erros) e talvez pedir a turma junto.
3. **Cópia de segurança semanal** do diário, das notas e das provas (planilha ou arquivo no Google Drive do professor).
4. ➡️ **Subiu para o 1º da fila (30/11/2026), com o levantamento completo: ver “🥇 1º DA FILA” no topo deste arquivo.** **Painel que lê menos (pedido do professor):** 🗺️ Panorama, 📅 Minha semana e 🧮 Boletim leem os dados **uma vez por dia** e guardam no computador; mostram "Dados de hoje às HH:MM" e um botão **🔄 Atualizar agora** para buscar de novo quando ele quiser. Atualiza sozinho quando o próprio professor muda algo (chamada, visto, finalizar aula). A aba 🎤 Aula e o 🔴 Ao vivo continuam em tempo real.
5. **Alerta de uso** do Firebase (ex.: aviso se passar de 40 mil leituras num dia). Precisa de configuração na conta Google dele: fazer junto com ele.
6. Carregar mais rápido na sala (guardar os arquivos do portal no computador depois da primeira vez).
7. Registrar os códigos da BNCC nos roteiros de 2026 (como em 2027).
8. Mais cenas em rolagem só onde o movimento ensina (M2 do 6º 4º bim 2027 — caminho dos pacotes/DNS; busca e ordenação do 8º; lixo eletrônico).
9. Script para subir as versões (`?v=`) automaticamente a cada publicação.
10. Daqui a uma semana: conversar sobre o painel novo (o que ele usou e o que ficou esquecido).
- Pendência dele: ativar a verificação em duas etapas da conta Google do portal no computador de casa (pede o Firebase; dá para fazer por código SMS, sem Bluetooth).

## 🌟 Modo Helena na leitura guiada (conversa de 27/11/2026 — decidido em parte, falta aprovar as telas)
- **Tela em dupla com colega da apostila tradicional (proposta, aguardando ele):** o texto tradicional fica igual e entra o 🌟 Cartão da Helena (foto + palavra grande) abaixo de cada trecho.
- **Perguntas:** a pergunta equivalente dela é de figuras (2–3 opções, no nível dela). Em dupla, **primeiro a vez da Helena, depois a da dupla**, com a instrução: "<colega>, leia a pergunta para a <nome> e deixe que ela escolha a resposta." Desenho em 3 telas mandado a ele.
- **APROVADO — "Maestra da leitura":** quando a roleta cai num aluno do Modo Helena, aparecem os nomes de todos os que estão online na sala; ela toca em quem vai ler; a escolha aparece na tela de todos; ela ganha os mesmos pontos de quem lê; quem aceita e lê pela escolha dela também ganha pontos. Ela responde as perguntas normalmente, como todo mundo, em todos os trechos (não há pergunta extra só depois da vez dela). Vale automaticamente para todo aluno marcado no Modo Helena, com o nome de quem está logado.
- Oferecido: ler o PEI dela (só leitura) para ajustar a proposta.

## 🎬 Leitura guiada e sala de espera mais explícitas (ideia de 27/11/2026, para fazer depois, com aprovação)
- **"Onde estou e o que vem depois":** faixa clara e curta em cada momento. Ex.: Sala de espera — "Você está na sala de espera. Enquanto a turma entra, você pode: (opções). A qualquer momento o professor pode começar pelo vídeo da missão ou pela leitura guiada." Sem ficar cafona nem repetitivo. Ampliar a sala de espera aos poucos (sugestões bem-vindas).
- **Vinheta curta antes de cada etapa** (estilo "o filme já vai começar" da Turma da Mônica no cinema, no nosso estilo): ao clicar em "começar pelo vídeo" ou "leitura guiada", aparece em sincronia em todas as telas uma mini vinheta fixa com a instrução (vídeo: "Agora vamos ver o vídeo da missão de hoje. Atenção e silêncio, que já vai começar."; leitura: o que é, que o professor sorteia quem lê e que é preciso prestar atenção para responder). Lembrete: os PCs dos alunos não têm som → a voz/áudio da vinheta sai pelo projetor; nas telas dos alunos, texto e animação.
- **Slide de pergunta com cara própria:** cor/estilo diferente do slide de conteúdo (pensando nos alunos dispersos e com TDAH) e **som exclusivo de pergunta** (pausa a música e toca na mesma altura do som da roleta). O som de comemoração no fim continua como está.

## 🔐 Login dos alunos: evitar que um entre no perfil do outro (anotado em 27/11/2026, para fazer depois, com aprovação)
- **O problema (contado pelo professor):** nesta semana um aluno muito desatento, sem má intenção, escolheu o código da colega que estava logo acima do nome dele e já ia clicando em "Sim" na pergunta "Fulaninho, é você?" sem ler. O professor viu na hora. Conclusão dele: só a pergunta "é você?" não basta para alguns alunos; é questão de tempo até alguém entrar no perfil do outro, às vezes por desatenção, às vezes de propósito.
- **Prioridade agora:** impedir a troca de perfil entre alunos na sala (desatenção e brincadeira). Segurança "de verdade" (ataque de fora, LGPD mais forte) fica para o futuro, se o portal crescer ou virar produto; hoje é ferramenta de trabalho dele, e as apostilas ainda estão em construção.
- **Próximo passo:** o Claude traz opções para ele escolher (ex.: confirmar com algo que só o aluno sabe ou reconhece, como o próprio avatar ou uma figura secreta; código maior ou pessoal; aviso ao professor quando um perfil entra em dois PCs), pensando nos alunos desatentos e no Modo Helena.
- **Ideias do professor (27/11/2026):** o código precisa ser pessoal e o aluno ter acesso sozinho, sem procurá-lo. Descartados: CPF (há alunos sem CPF e não decoram), nome de usuário escolhido pelo aluno (esquecem no dia seguinte → professor redefinindo senha o dia todo). Dúvida dele: data de nascimento, e se dois nascem no mesmo dia?
- **Sugestão do Claude (aguardando decisão):** A) nome + data de nascimento (dia/mês/ano em botões grandes; a data só confirma o nome escolhido, então coincidência de aniversário quase não importa; guardada embaralhada, nunca em arquivo público; tirada do SIGE uma vez) para todos; B) senha de figuras (3 figuras em ordem, "senha gráfica") só para quem o professor ligar, com botão "🔄 refazer figuras" no painel; extra: aviso no painel quando o mesmo aluno está aberto em dois PCs. O código de 4 dígitos sairia ou viraria reserva.
- **Ideia do professor (27/11/2026, noite):** juntar as duas formas — na entrada o aluno escolhe "código de 4 dígitos OU data de nascimento" (acaba a espera de quem não lembra o código); no cadastro do aluno ficam os dois, editáveis pelo professor. E um "captcha matemático" (continha simples digitada a cada login; a Helena tocaria numa figura, com alguém lendo). **Parecer do Claude:** as duas formas juntas = ótimo, não pesa nada; o captcha não resolve o problema (qualquer aluno resolve a continha, e ela não obriga a ler o nome) e atrasa a entrada da turma; no lugar dele, sugerido "toque no SEU avatar" (3 opções) como confirmação, que obriga a olhar e serve para a Helena. Aguardando decisão.

## 🎮 Sala de espera "mais trabalhada" = lobby de jogo (ideia do professor, 28/11/2026, para desenhar e aprovar)
- A skin (avatar) do aluno num **palquinho** (vitrine do personagem), com os pontos, recordes e conquistas, e as missões de que ele já participou (jornada).
- Dali ele vai para os 🎮 jogos de aquecimento, 👀 espia a missão do dia, 💡 "Você sabia?" etc. (hub).
- Próximo passo: o Claude desenha a tela (com o que já existe no portal: avatar, pontos de aquecimento, pódio, missões, vistos) e manda para ele aprovar antes de construir. **28/11 01h30: o primeiro desenho (Pixel Neon escuro) NÃO agradou ("não gostei do estilo"); o conteúdo continua. Trazer 2–3 estilos diferentes (desenho, estilo e cores) para ele escolher.**
- **Mais do professor (28/11, madrugada):** no lobby, um leve histórico: quantas vezes subiu no pódio, conquistas, missões feitas, presença ("não sei se é pertinente"). Ver o dele e também o da turma. E as **cartas colecionáveis** (com lendárias): definir o que dá cada carta.
- **Proposta do Claude (aguardando escolha):** presença como "sequência de aulas seguidas" + "aulas que veio", sem porcentagem (contraturno oscila; porcentagem baixa expõe e desanima); da turma só o positivo (recordes, pódio, conquistas coletivas), nunca quem está atrás. Cartas = álbum por conquista, nunca por sorteio; raridades comum/rara/épica/lendária ligadas a esforço e aprendizagem; cada carta ensina um fato verificado (peças do PC, pioneiros da computação etc.); "carta do professor" dada à mão (ajudou um colega, superação). Recursos extras: colegas chegando no lobby, desafio do dia (1 pergunta da missão passada), treino de digitação, álbum de cartas, acenos prontos (sem chat).

## 🟨🟥 "Árbitro" na Aula ao vivo (ideia do professor, 28/11/2026, para desenhar e aprovar)
- Cartão amarelo para o aluno que está dando trabalho (sai muito do lugar etc.); amarelos acumulados na mesma aula viram retirada automática (só volta na próxima aula); vermelho direto retira na hora (falta sem perdão). Quer que sirva de exemplo para a turma.
- Pontos levantados pelo Claude (a decidir): no futebol, 2 amarelos = vermelho; o aluno retirado vai para a coordenação (nunca sozinho/sem destino: é menor e está sob responsabilidade da escola); evitar exposição vexatória (ECA); registrar no diário e no relatório; sugerido também um 🟩 cartão verde (*fair play*) para o comportamento bom.
- **Decisões do professor (28/11, madrugada):** cartas colecionáveis entregues no painel do aluno com animação de jogo (a carta vem girando, com o brilho pixel atrás). Árbitro APROVADO para implementar: 🟩 verde (dá algo extra, ex.: pontos), **3 amarelos = vermelho** (o aluno é avisado no 1º: "1º de 3"; o aviso aparece na tela dele, na tela de TODOS os colegas e no projetor, com o nome — decisão do professor), 🟥 vermelho direto = vai para a coordenação; **o nome pode aparecer no projetor** ("Fulano pegou o 1º cartão amarelo de 3", "…pegou o cartão verde", "…o vermelho").
- **✅ 28/11 (manhã): escolheu a A1 "Arena Céu" (selos coloridos nos cartões) e CONSTRUÍDO** (js/espera.js + css/portal.css, teste ferramentas/aula-simulada/roteiro-lobby.js): avatar no pedestal com raios girando, respirando e piscando; nuvens andando; nome; botão laranja "🎨 Trocar meu visual" (+10, abre o editor completo de sempre); pontos da sala de espera em destaque, subindo do 0, com o aviso "quanto mais pontos aqui, mais chances de subir no pódio no fim da aula"; botões dizendo quanto valem (+5 por acerto, sem limite); jornada das missões (✔ com tarefa feita, "hoje" em amarelo); faixa da turma com quem já entrou (o painel publica 1º nome + avatar em config/espera_<turma>, porque o aluno não lê o progresso dos colegas), cada colega chegando com pulinho; na largada, o lobby "sai de campo" animado. Respeita "reduzir movimento".
  - **Ainda não aparecem (sem dados verdadeiros ainda):** pódios, vezes rei e conquistas (o portal não guarda esse histórico; precisa começar a gravar no fim de cada aula), Digitação, Desafio do dia e Álbum (só entram quando ficarem prontos, decisão do professor).
  - **Pedido do professor (28/11):** mais interações divertidas entre quem vai entrando, não só acenar. Ideias do Claude para escolher: figurinhas de reação prontas (sem texto livre), "toca aqui" (+1 para os dois), desafio relâmpago 1×1, dancinha/comemoração do avatar, meta coletiva da turma (barra + confete), animação de entrada em campo; com botão no painel para desligar as interações.
- **⛪ Padre nas profissões (28/11, pedido do professor; um aluno do 6º ano sonha ser padre):** 1º da lista, com batina preta até os pés, colarinho clerical, crucifixo dourado e Bíblia; batina e Bíblia também soltas no editor. Aprovado ("está perfeito") e publicado.
- **🏫 Aba nova na skin: "Personagens da Escola JK" (pedido em 28/11):** Prof. Welington (sai das profissões), diretora Geane, coordenadoras Marcileia e Célia, secretária Railena e Marckeily; mais personagens depois. Aguardando as fotos da equipe para desenhar parecido.
- **Pacote do lobby (aguardando o ok final):** 6 interações, 9 jogos de fazer juntos, 12 jogos de mesa/turma, categorias por número de jogadores (sozinho / dupla / grupo 2 a 4 / turma) com filtros rápidos-longos-contra-juntos, convite + fila de parceiro, tutorial pulável e tela cheia com Sair; meta da turma sugerida: 40/60/80 pontos por aluno (mínimo 120), ajustável no painel. Guia dos tutoriais: o professor não gostou dos desenhos em pixel dele (neon nem os 3 novos); proposta: Byte agora e ele depois, a partir da foto.
- **Treino de digitação no lobby (pedido do professor, 28/11):** valendo pontos, com recordes gravados, velocidade, sequência sem errar, níveis e joguinhos de letras. Proposta do Claude (aguardando escolha): medir PPM (palavras por minuto, 1 palavra = 5 toques, padrão internacional) e precisão (%); "combo" de toques seguidos sem erro; recordes pessoal e da turma gravados no portal; 5 níveis por fileiras do teclado (meio → cima → baixo → acentos/maiúsculas → frases da missão do dia); joguinhos: Chuva de Letras e Digite a palavra (já existem nos aquecimentos), corrida contra o "fantasma" do próprio recorde, nave das letras; SEM teto de pontos (decisão do professor em 28/11: com motivo para ganhar pontos o aluno fica no lugar; a largada fecha a sala de espera e os jogos só voltam depois da tarefa).
- **28/11 manhã:** dos 3 estilos novos (A Arena, B Quarto do jogador, C Perfil claro), o professor escolheu a **A) Arena** (colorido de jogo, contorno grosso, sombra dura) e pediu variações a partir dela. Observação dele: o portal hoje parece o estilo C, mas essa cor "só aconteceu", não foi intenção — **quer mudar as cores do portal quando possível** (anotar como projeto futuro: identidade visual do portal).

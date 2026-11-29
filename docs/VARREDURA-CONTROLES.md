# 🎛️ Varredura: o que ainda não tem controle no painel (29/11/2026)

Pedido do professor Welington Laignier em 29/11/2026: "tudo tem que ter meu controle, para eu não precisar ficar te chamando
toda vez para mudar uma configuração". A regra de 28/11 ("🎛️ Toda funcionalidade tem controle no painel") vale para o que é
novo; esta lista é a **varredura do que já existia antes da regra** e ainda está "preso no código" (valores fixos) ou só
existe num computador (guardado no navegador, sem botão no painel).

Como foi feita: leitura do código (`js/*.js`) procurando valores fixos (pontos, tempos, limites), escolhas guardadas só no
navegador (`localStorage`) e as funções do padrão de qualidade sem botão no painel. Cada item já traz **onde o controle entraria**
(em gaveta, como combinado) e o **padrão** (o valor de hoje, que continua igual até ele mudar).

## 🔴 Mexem no dia a dia da aula (sugestão: fazer primeiro)
| # | O que é | Como está hoje | Controle sugerido (gaveta) | Padrão |
|---|---|---|---|---|
| 1 | Pontos dos jogos de aquecimento e do avatar | +5 por acerto e +10 ao salvar o avatar, fixos no código | 🌳 Jogos de sozinho: pontos por acerto (3 / 5 / 10) e bônus do avatar (0 / 10 / 20) | 5 e 10 |
| 2 | Pontos do placar de cada atividade | Mão na massa 60 · Básico 100 · Desafio 150 · Turbo 200, fixos | ⚙️ Configurar › 🏆 Pontos do placar | os de hoje |
| 3 | Pontos da leitura guiada | Quem lê +10, cada pergunta +5, fixos | 🎤 Aula ao vivo › 📖 Leitura guiada: pontos do leitor e da pergunta | 10 e 5 |
| 4 | Vinhetas de abertura (vídeo e leitura) | Liga/desliga só **neste computador** (navegador); no painel só existe "⏭ Pular" | 🎤 Aula ao vivo › 🎬 Vinhetas: ligadas / desligadas (todas as turmas) | ligadas |
| 5 | Visto com domínio | mínimo de 70% de acertos (Trilha: 50%), fixo | ⚙️ Configurar › 🎯 Visto com domínio: 50 / 60 / 70 / 80% | 70% (Trilha 50%) |
| 6 | Tolerância da trava de horário e duração da aula | 15 min antes e depois; aula de 75 min; só no catálogo (código) | ⚙️ Configurar › 🔒 Trava de horário: tolerância (0 / 10 / 15 / 30 min) | 15 min · 75 min |
| 7 | Rodízio dos jogos da sala de espera | até 6 jogos por dia; não dá para **esconder** um jogo (só soltar antes da estreia) | 🌳 Jogos de sozinho: quantos jogos por dia (4 / 6 / todos) e 🙈 esconder um jogo | 6 |

## 🟠 Lobby vivo e Praça das Mesas (valores que hoje são fixos)
| # | O que é | Como está hoje | Controle sugerido | Padrão |
|---|---|---|---|---|
| 8 | Valores do lobby vivo | 🙌 toca aqui +1; ⚡ desafio relâmpago 20 s, vitória +5, empate +3; medalha da meta +5 | 🎮 Lobby vivo: pontos e tempo do desafio | os de hoje |
| 9 | Limites anti-bagunça do lobby | figurinha 1 a cada 5 s; comemorar 1 por minuto; 2 bonecos dançando | 🎮 Lobby vivo › 🛡️ Anti-bagunça (mais calmo / normal / mais solto) | normal |
| 10 | Limites da praça | chamado some em 30 s; 3 chamados por minuto; 2 "agora não" bloqueiam; 3 perdas de vez = sai; 3 partidas cheias com o mesmo colega | 🎲 Praça das Mesas › 🛡️ Anti-bagunça (mais calmo / normal / mais solto) | normal |

## 🟡 Prova, laboratório e salas
| # | O que é | Como está hoje | Controle sugerido | Padrão |
|---|---|---|---|---|
| 11 | Quantidade de questões da prova | 10 (Trilha: 6), fixo | 📝 Prova: número de questões (6 / 8 / 10 / 12) | 10 (Trilha 6) |
| 12 | ♾️ Laboratório sem fim | regras de pontos, pausa de 5 s com 3 erros rápidos, mínimo de 6 em 10 para pontuar, fixos | 🎤 Aula › ♾️ Laboratório: ligado / desligado, pontos e a pausa | os de hoje |
| 13 | 🎮 Sala de jogos fora da aula | sempre aberta (em casa e fora do horário) | ⚙️ Configurar › 🎮 Sala de jogos fora da aula: aberta / fechada | aberta |

## ⚪ Técnicos (sugestão: deixar fixos, para não quebrar nada)
- Sala ao vivo: libera os alunos se o professor ficar 3 min sem sinal (proteção contra transmissão esquecida aberta).
- Tamanhos internos do "carteiro" (fila de 20 pedidos, mural de 40 eventos, até 12 mesas guardadas).
- Já têm controle e ficam como estão: música, tema do portal, tela cheia obrigatória, trava de horário (liga/desliga), missão de hoje e travar, liberações, prova (dia, modo prova, boletim), Revanche da Prova, Trem da Revisão, Trilha 👣, Modo Helena 🌟, 🧩 apoios, lobby vivo, comemorar, meta, Praça das Mesas.

## Próximo passo
O professor escolhe a ordem (sugestão: 🔴 → 🟠 → 🟡). Cada controle nasce numa gaveta, com o valor de hoje como padrão ⭐,
e com teste de regressão antes de publicar.

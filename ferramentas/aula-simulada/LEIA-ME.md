# 🧪 Turma simulada (teste da 🎤 Aula ao vivo)

Simula uma aula de verdade sem internet e sem nenhum dado real: **o professor (painel), a janela do projetor e alunos fictícios**, cada um num navegador separado, ligados a um **"Firebase de mentira" compartilhado e ao vivo**, com um **YouTube de mentira** (mostra o tempo do vídeo, se está tocando e se está com som).

## Como rodar
```bash
node ferramentas/aula-simulada/servidor.js &                    # sobe em http://localhost:8790
NODE_PATH=/opt/npm-tools/node_modules node ferramentas/aula-simulada/roteiro-1-tela.js
NODE_PATH=/opt/npm-tools/node_modules node ferramentas/aula-simulada/roteiro-2-telas.js
```
Os prints vão para a pasta temporária (`aula-*.png`). O roteiro termina com `erros [] ...` quando nenhuma página deu erro.

## Peças
- `servidor.js`: serve o portal e o Firebase compartilhado (`/fb/tudo`, `/fb/gravar`, `/fb/eventos`, `/fb/semente`).
- `fb-compartilhado.js`: entra no lugar do `firebase-app-compat.js` (documentos, consultas, onSnapshot ao vivo, FieldValue). `window.__fbPapel = "prof" | "aluno"`.
- `yt-simulado.js`: entra no lugar de `iframe_api` do YouTube.
- `turma.js`: `semear()` (turma 9A fictícia com 5 alunos e a aula iniciada com sala de espera), `professor()`, `aluno(i)`, `loja()`.

## O que os roteiros conferem
Sala de espera → leitura (slide igual em todas as telas, risco do pincel chegando ao aluno e ao projetor, palavra difícil, roleta, pergunta que se revela sozinha com quem acertou/errou) → vídeo (alunos tocando juntos e sem som, mudo/som, voltar ao início pausado) → fechar (todos voltam à sala de espera) → largada (aluno vai para a missão).
- `roteiro-pontos.js`: confere que o 🏆 placar e o 🔴 Ao vivo (abertos em outras abas, sem a Aula ao vivo) mostram os MESMOS pontos, com a leitura guiada somada (24/11/2026).
- `roteiro-byte.js`: o jogo 🤖 Byte: a Aventura na Sala de espera (história, mapa, fase completa, jogo salvo no aluno, game over, Rei Vírus) e o tema 🎮 Byte 8 bits (25/11/2026).
- `roteiro-helena.js, roteiro-reposicao.js`: 🌟 Modo Helena: carta da vez em dupla (nome do colega, erro, acerto, XP, não repete, sobe para a nuvem), Trilha sozinho (achar, ordem, pausa, descanso, contei) e aluno comum sem mudança (25/11/2026).
- `roteiro-outra-turma.js`: aluno que frequenta a aula de outra turma entra na Sala de espera dessa turma (25/11/2026).
- `roteiro-jogos-5ano.js`: a 🎮 Sala de jogos do 5º ano (botão na apostila, todos os jogos liberados, recorde salvo; desde 25/11/2026 as outras séries também entram) (25/11/2026).
- `roteiro-5ano-aula.js`: aluno do 5º ano entra na aula da turma que está acontecendo (sala de espera → missão da apostila dela) e aparece no painel ao vivo (25/11/2026).
- `roteiro-outra-turma-2.js`: a turma do aluno teve aula mais cedo; vale a aula iniciada mais recentemente (25/11/2026).
- `roteiro-fim-missao.js`: 🏁 fim da missão no Resumo do que fiz (básico concluído: 🎮 Sala de jogos para qualquer série e ⛶ Sair da tela cheia sem contar saída; incompleto: aviso; botão da Sala de jogos na lista de missões de todas as séries) (25/11/2026).
- `roteiro-jogos-aula.js`: 🎮🔒 Sala de jogos na lista de missões de todas as séries: fechada na hora da aula da turma (só abre pelo 🏁 fim da missão) e aberta fora da aula (25/11/2026).
- `roteiro-agregados.js`: 🎒 turma Agregados — juntar o 5º ano (mesmo código, ninguém apagado, desativado continua desativado), aluno novo com série, entrada pelo código na série dele, tarefas abertas sem aula, uma missão por vez, Sala de jogos aberta e Agregados fora das telas de aula (26/11/2026).
- `roteiro-agregados-aula.js`: 🎒 agregado incluído na aula de uma turma (pergunta do painel, sala de espera, largada, missão da turma, leitura guiada ouvindo a turma, fim da aula volta para a série dele; agregado não incluído continua livre) (26/11/2026).
- `roteiro-espera-jogo-video.js`: aluno jogando na Sala de espera + professor começa pelo vídeo: o jogo não fica em tela cheia e o vídeo aparece e toca na tela do aluno (26/11/2026, depois da regressão da tela cheia).
- `roteiro-jogos-cheia-aovivo.js`: 🎮 Sala de jogos em tela cheia (jogar entra, Sair do jogo sai) e, com aluno jogando em tela cheia, o vídeo da Aula ao vivo e a roleta aparecem por cima (o jogo sai da tela cheia sozinho) (26/11/2026).
- `roteiro-agregados-entrada.js`: endereço antigo #/serie/5 vai para os 🎒 Agregados com a turma já marcada; aluno do 5º ainda na turma antiga entra com o código de sempre; agregado entra na série dele (26/11/2026).
- `roteiro-agregados-roleta.js`: Aula ao vivo já aberta + agregado incluído pelo 🎒 → entra na roleta sem reabrir (26/11/2026).
- `roteiro-respostas.js`: aba Aula em todas as missões de todas as apostilas (sem erro, nenhuma atividade sem resposta, faixa do tempo padrão) (26/11/2026).
- `roteiro-horarios-imprimir.js`: 🕘 Horários › 🖨️ Imprimir horários (preto e branco e colorida) abre a folha A4 com as turmas atuais (26/11/2026).
- `roteiro-area-professor.js`: 🔒 Área do professor, Trilhas e Imprimir só com a conta do professor; aluno imprime só a apostila da série dele (26/11/2026).
- `roteiro-youtube-link.js`: 🧰 Ferramentas › 🔗 Vídeo do YouTube › colar o link › ▶️ Passar → aparece no aluno (26/11/2026).
- `roteiro-lab.js`: ♾️ Laboratório sem fim (26/11/2026) — abre só depois de Básico + Desafio + Turbo; tempo de leitura; combo; pausa de 5 s com 3 erros rápidos; aviso de precisão (< 6 em 10 não pontua); pergunta errada volta; XP entra no pódio.
- `roteiro-padroes-ligados.js`: sem nada salvo no painel, o 🎙️ duelo, o 🎮 lobby vivo e a 🎲 praça nascem ligados (29/11/2026, "liga tudo").
- `roteiro-duelo.js` e `roteiro-duelo-2.js` (cenas 4 a 6, porque cada roteiro tem 240 s): 🎙️ Duelo do Microfone (29/11/2026) — 2 roletas sem repetir nome; pedra, papel e tesoura com escolha escondida (o projetor só revela quando os dois escolhem); par ou ímpar; zerinho ou um com 3 roletas (quem sai, vira par ou ímpar); número mínimo de jogadores; turma toda; empate; avatares no lugar das letras; +10 para quem lê e +2 para quem perde.
- `roteiro-pontos-sync.js`: 🏆 o MESMO número em todo lugar (26/11/2026) — barra do aluno = nuvem (`xp`) = parte da missão no placar; placar = Ao vivo = linha "No placar da aula" do aluno; inclui ♾️ laboratório, 🚦 espera e 📖 leitura.
- `testar-tudo.sh`: roda todos os roteiros e diz quem passou e quem falhou. **Rodar antes de toda publicação.**
- `roteiro-caixa.js`: 🧰 caixa de ferramentas do aluno (26/11/2026) — botão fixo, painel arrastável que não trava a tarefa, calculadora (botões e teclado), conversor (1 GB ≈ 1000 MB), dicionário, rascunho; some na espera e nos jogos; na prova só com o professor ligando, sem o dicionário.
- `roteiro-helena-combos.js`: 🌟 Modo Helena nas 4 combinações (26/11/2026) — com a apostila da turma, com o 👣 Passo a Passo (a dupla faz o Passo a Passo), duas do modo juntas (Trilha revezando as cartas) e sozinha; o nome na carta é o da própria aluna; na Trilha as cartas valem a missão inteira (1000 XP).
- `roteiro-trilha-na-hora.js`: 👣 professor marca/tira a Trilha Passo a Passo e o aluno (e o agregado) é levado na hora para a mesma missão na Trilha (26/11/2026).
- `roteiro-maestra.js`: 🌟 Maestra da leitura — a roleta cai no aluno do Modo Helena, ele toca em quem vai ler, todos veem a escolha e os dois ganham os pontos de leitor (27/11/2026).
- `roteiro-helena-leitura.js`: 🌟 Modo Helena na leitura guiada — cartão com figura só na tela dele(a); na pergunta relâmpago, primeiro a vez dele(a) com figuras (errou: a certa brilha, vale metade), depois a do colega; respostas separadas (27/11/2026).
- `roteiro-sexo.js`: 👦👧 pergunta obrigatória menino/menina (uma vez só), a escolha some do avatar, aviso na turma, ficha do aluno e correção do professor aplicada sozinha no portal do aluno (27/11/2026). Obs.: `turma.js` agora dá a resposta a todo aluno simulado; para testar a pergunta, semeie `progresso/<id>_avatar: null`.
- `roteiro-juntos.js`: 🎮 Etapa 0 do lobby multijogador (28/11/2026): aluno manda figurinha → painel confere e repassa → colegas recebem; limites (1 figurinha a cada 5 s, figurinha fora da lista barrada, 1 toca-aqui por dupla) e o botão 🎉/🔕 do painel que desliga as interações.
- `roteiro-lobby.js`: 🏟️ lobby Arena Céu da Sala de espera (28/11/2026): avatar no pedestal, pontos em destaque com o aviso do pódio, botões com o valor em pontos, jornada, colegas publicados pelo painel, trocar visual (um editor só), largada leva à missão.
- `roteiro-vinheta.js`: 🎬📖 vinhetinhas de etapa (27/11/2026): 2 telas, clicar em 🎬 não trava os alunos; o clique na janela do projetor trava e começa a vinheta em todas as telas; play automático no "VAI!"; leitura com ⏭ Pular; 1 tela. Roda com `VINHETA=1` (o testar-tudo.sh já faz); os outros roteiros rodam com a vinheta desligada.
- `roteiro-praca.js`: 🎲 Praça das Mesas (Etapa 2 do lobby multijogador): cartão na sala de espera, gavetas do painel (padrões ⭐ e escolha salva), chamar e sentar, Jogo da velha até o fim com pontos 5·2, revanche, perde a vez pelo tempo, desistir, fila do Lig 4, pedra-papel-tesoura com escolha secreta, projetor, encerrar mesa e desligar a praça (29/11/2026).
- `roteiro-aula-avaliativa.js`: 📝 Aula avaliativa (30/11/2026) — 🧭 Como avaliar (padrão Decidir depois, gravar Aula avaliativa, regras na gaveta), caixinha já marcada no ▶️ Iniciar aula, aviso no início e faixa no aluno, conta da nota (tudo certo = 10, um erro < 10, metade, nada = 0, Grande final 50%), Avaliação entregue com nota, projetor, Diário (nota no lugar da prova) e 📒 Meu boletim.
- `roteiro-aviso.js`: 📢 aviso da semana: faixa no lobby (texto do 9º), gaveta no painel, 🎬 Começar pelo vídeo toca primeiro o aviso, a faixa some e, quando o aviso acaba, o vídeo da aula começa sozinho (30/11/2026). Nos roteiros antigos, o aviso fica desligado (`turma.js`).

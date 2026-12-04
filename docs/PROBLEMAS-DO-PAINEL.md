# 🧾 Problemas do Painel e a fila para resolver

> Pedido do professor em 02/12/2026: **primeiro listar todos os problemas**, sem tentar resolver tudo de uma vez. Depois, organizar uma **fila** e resolver **um de cada vez**, com teste de regressão em cada um.
> Até quinta, 03/12, às 23h, o limite do Claude vai só para a organização. Não entra conteúdo novo.
> Nomes técnicos:
> - Esta lista é um **registro de problemas** (*backlog*), com **triagem** e **priorização**.
> - "Liguei num lugar e no outro diz que está desligado" é falta de **visibilidade do status do sistema**, a 1ª heurística de Nielsen.
> - Funções que se anulam pedem **estado desabilitado contextual**, dentro da 5ª heurística de Nielsen, a prevenção de erros.
>
> O mapa de onde fica cada coisa está em `docs/MAPA-DO-PAINEL.md`.
> **Como se usa:** cada problema ganha um número (P1, P2…) e não sai da lista. Quando for resolvido, ganha ✅, a data e a versão.

**Situação:** 🔴 atrapalha a aula · 🟠 confunde · 🟡 melhoria · 🔍 ainda conferindo · ✅ resolvido

---

## 1. O que o professor viveu na aula (02/12/2026, 8º A e 8º B)

| Nº | Problema | Onde | Situação |
|---|---|---|---|
| **P1** | **Não conseguiu pôr na aula um aluno de outra turma.** Teve que fazer um cadastro novo, como uma matrícula, para o aluno entrar e assistir. Hoje só dá para trocar de turma dentro da mesma série. O 🎟️ Só hoje também só aceita a mesma série e fica escondido na ficha. | Ficha do aluno, 🎒 Agregados | 🔴 Proposta pronta: 🎟️ **Aluno visitante** (MAPA, parte 4), esperando aprovação · ✅ 04/12/2026 · versão 20261204a: botão 🎟️ Chegou aluno de outra turma na 🚦 Sala de espera (qualquer turma e série, só hoje; visita anotada na chamada). Presença no diário da turma dele: não marca sozinho (num dia sem aula daquela turma o diário daria falta aos outros) — decisão pendente do professor |
| **P2** | **A tela cheia não foi exigida.** Aconteceu com o aluno trocado de turma e com os agregados. Já tinha sido corrigido em 01/12 e voltou a acontecer. | Tela do aluno | 🔴 Conferido no simulador em 02/12: o aluno de outra turma (🏫) e o 🎒 agregado incluído **recebem** a tela cheia (correções 20261201d e 20261202b). **Caso novo achado:** o aluno trocado de turma com o portal aberto (P22). 🔍 Falta o professor dizer como os agregados entraram na aula de hoje (pelo 🎒 do painel ou sozinhos). · 🔎 04/12/2026 · versão 20261204a: no simulador, outra turma (🏫/🎟️) e agregado incluído pelo 🎒 recebem a tela cheia; agregado que entra sozinho e não é incluído fica fora da aula e por isso sem tela cheia → o 📊 quadro de status agora avisa \"🎒 N agregados com o portal aberto fora desta aula\" com atalho para o 🎒 |
| **P3** | **Na hora da leitura, mostrava 0 alunos presentes**, e a roleta dizia "ninguém online". | 🎤 Aula ao vivo, 🎡 Roleta | ✅ 02/12 (versões d, e, f): agora conta quem entrou hoje. 🔍 Falta descobrir por que o sinal dos computadores chega atrasado (P15). |
| **P4** | **Não deu para entender como os alunos chamam uns aos outros para jogar online juntos.** Pelo código, o caminho do aluno é: 🎲 Praça das Mesas → 🪑 Mesinhas → escolhe o jogo → escolhe o colega → o colega recebe o convite e aceita. Só funciona com 🎉 Interações ligadas e com o painel aberto na aba Aula (P21). | Sala de espera do aluno | 🟠 Conferido em 02/12: na sala de espera o aluno vê 4 cartões (🎮 Jogos de aquecimento · 👀 Espiar a missão · 💡 Você sabia? · 🎲 Praça das Mesas). Na Praça: abas 🌳 Banquinho, 🪑 Mesinhas, 🪑🪑 Mesa grande, 🎪 Coreto; a mesa vem escolhida sozinha (Lig 4); o botão 📨 Chamar fica apagado até tocar num colega da lista à direita, e a dica disso é uma linha pequena. O convite aparece no canto de cima, por cima das abas. |
| **P5** | **🌟 Modo Helena ligado, mas não funcionou na aula.** A marcação só era lida quando a aluna entrava, e ela já estava dentro. | Tela do aluno | ✅ 02/12 (versão g): relida a cada minuto. Falta o P11. |
| **P6** | **Marcou "mostrar a nota no fim" e a nota não apareceu.** As regras da avaliativa congelam no ▶️ Iniciar, e a mudança feita depois só vale na próxima aula. O painel não avisa isso. | 📝 Prova → Regras da aula avaliativa | 🔴 · ✅ 03/12/2026 · versão 20261203a: o quadro mostra as regras congeladas de hoje e avisa que mudar a gaveta não muda a aula em andamento |
| **P7** | **A aula avaliativa parecia não ter contado** (8º A). Estava gravada, mas o painel não mostra em lugar nenhum "esta aula está valendo nota, com estas regras". | ▶️ Iniciar, 📒 Boletim | 🔴 · ✅ 03/12/2026 · versão 20261203a: o quadro mostra "📝 Valendo nota: aula avaliativa até…" e as regras desta aula |
## 2. Problemas gerais de organização (o professor e o levantamento)

| Nº | Problema | Situação |
|---|---|---|
| **P8** | **Muitos botões, e uns anulam os outros.** O que não combina com o que está ligado continua clicável. | 🔴 |
| **P9** | **Liga num lugar e, em outro, aparece como desligado.** O professor não sabe se está contando, se vai valer nota, se está rodando ou se deu problema. | 🔴 · ✅ em parte, 03/12/2026 · versão 20261203a: o quadro lê os mesmos registros que os botões (fonte única); falta conferir botão por botão (item 5 da fila) |
| **P10** | **Falta um "painel de status" único da aula**, sempre à vista, com: aula iniciada? avaliativa (com quais regras)? tela cheia? largada? quem está dentro? modos ligados? | 🔴 (é o remédio do P7 e do P9) · ✅ 03/12/2026 · versão 20261203a: 📊 quadro de status da aula, em todas as abas |
| **P11** | **O 🌟 Modo Helena não mostra no painel, ao vivo, se está funcionando** nem em que carta a aluna está. | 🟠 |
| **P12** | **Vídeo e leitura têm 3 portas** nas Ferramentas (🎤 Aula ao vivo, 🎬 Vídeo, 📖 Leitura) e mais 3 caminhos para o vídeo dentro da Aula ao vivo. | 🟠 |
| **P13** | **Duas roletas** (a das Ferramentas e a de dentro da Aula ao vivo). | 🟠 |
| **P14** | **Seis jeitos de abrir ou fechar as tarefas:** Iniciar · largada · Liberar a turma agora · Fechar agora · liberar só um aluno · "tarefas só depois de Iniciar". Não fica claro qual manda. | 🔴 |
| **P15** | **O sinal "estou online" dos computadores chega atrasado ou falha.** A causa ainda é desconhecida, e a correção de hoje só contorna. | 🟠 🔍 |
| **P16** | **Cinco tipos de aviso:** 📣 Avisos para alunos · 📢 Aviso da semana · 🟧 Meus recados · 🗣️ Para falar à turma · 🔔 Datas de hoje. | 🟡 |
| **P17** | **A ficha do aluno tem 18 botões do mesmo tamanho**, misturando o dia a dia com o raro (desativar, novo código). | 🟠 |
| **P18** | **Quatro jeitos de pôr aluno de fora na aula** (🎟️ Só hoje, 🏫 Outra turma sempre, 🎒 Agregados, 👥 Aula dupla). Junta com o P1. | 🟠 · ✅ em parte, 04/12/2026 · versão 20261204a: o caminho do dia a dia agora é um só (🎟️ na Sala de espera); o 🎟️ Só hoje da ficha aceita qualquer série; 🏫 Outra turma sempre e 👥 Aula dupla continuam para os casos fixos |
| **P19** | **Botões ativos fora da hora** (lista no MAPA, parte 2B). **Conferido clicando em 02/12:** (a) **antes do ▶️ Iniciar**, 🎤 Aula ao vivo abre dizendo "🚦 Sala de espera · 2 de 5 entraram" (conta quem só abriu o portal), e deixa 🎬 vídeo, 📖 leitura e 🏁 largada: o professor começa a leitura e **os alunos não veem nada**, sem aviso. 🎡 Roleta e 🔓 Liberar também respondem. O 🏁 Finalizar do alto abre a janela, mas o "Sim" fica apagado (esse já está certo). (b) **Com a Aula ao vivo aberta**, os botões 🎬 e 📖 das Ferramentas ficam por baixo da janela (não atrapalham). (c) **Depois da largada**, 🎤 Aula ao vivo reabre como "Sala de espera", com 🏁 Dar a largada de novo, e 📖 Começar pela leitura puxa os alunos de dentro da tarefa, sem perguntar (ao fechar, eles voltam à tarefa). (d) **Dia de prova ligado:** ver P23. | 🔴 ✔ conferido |
| **P21** | **Os jogos online entre os alunos só funcionam com o painel do professor aberto na aba 🎤 Aula.** O painel faz o papel de "servidor": ele confere cada convite e cada jogada. Se o professor vai para outra aba, fecha o painel ou o computador dele dorme, os convites e as jogadas param, e nenhuma tela avisa. Isso explica parte do P4. | 🔴 **Conferido em 02/12:** com o professor na aba 🏫 Turmas, o convite não chega ao colega, e quem chamou fica "📨 Esperando Fulano responder…" para sempre (o chamado de 30 s não vence, porque quem conta o tempo é o painel). (status: mostrar "🎮 jogos online: ligados e funcionando" no painel e um aviso na tela do aluno quando cair) |
| **P22** | **Aluno trocado de turma (🔀 Mudar de turma) com o portal aberto continua na turma antiga** até sair e entrar com o código novo: não recebe a tela cheia, a sala de espera nem a aula da turma nova. O aviso do painel não pede para ele sair e entrar (só o da série pede). Explica parte do P2. | 🔴 (achado em 02/12, simulador) · ✅ 04/12/2026 · versão 20261204a: o portal do aluno percebe a troca (config/liberar_<turma antiga>.mudou) e vai para a turma nova sozinho, em até 1 minuto, quando o código é o mesmo (o 🔀 agora tenta manter o código); com código novo, aparece o aviso de sair e entrar |
| **P23** | **Dia de prova ligado não aparece na aba 🎤 Aula.** Quem está fazendo a prova aparece na sala de espera como "ainda não entrou", e 🎤 Aula ao vivo, 🎬 vídeo, 🏁 largada, 🎡 roleta, 🎉 interações e 🎲 Praça continuam ligados: o vídeo começa e toca para ninguém, sem aviso. | 🔴 (achado em 02/12, simulador) · ✅ em parte, 03/12/2026 · versão 20261203a: o quadro mostra o Dia de prova, quem está na prova e quantos entregaram; os botões que não combinam ficarem opacos é o item 5 da fila |
| **P24** | **Dois "mostrar a nota" na aba 📝 Prova, com nomes parecidos e regras diferentes:** "📊 Mostrar a nota ao terminar" (Dia de prova, vale na hora) e "Mostrar a nota no fim da aula" (aula avaliativa, congela no ▶️ Iniciar). O aviso "valem para a próxima aula avaliativa" existe, mas só no pé da gaveta, e nenhuma aba mostra **quais regras valem na aula de hoje** (nem a 🎤 Aula nem a 📝 Prova dizem que a aula avaliativa está rodando). Junta com P6 e P7. | 🔴 (achado em 02/12) · ✅ em parte, 03/12/2026 · versão 20261203a: as regras de hoje e o dia de prova aparecem no quadro; os dois nomes parecidos de "mostrar a nota" continuam (entra na revisão dos nomes) |
| **P25** | **A pílula "🎵 toque para ligar a música" fica por cima dos nomes** da lista "✅ Já entraram" da sala de espera, no painel. | 🟡 (achado em 02/12) |
| **P26** | **⚙️ Configurar › 📅 Ano letivo:** o "📅 Começar o ano 2027" (desativa todos os alunos) fica junto das funções do dia a dia, protegido só por uma confirmação. | 🟡 (achado em 02/12) |
| **P27** | **Não há como tirar um aluno da aula** (pedido do professor, 02/12). Caso típico: o aluno precisa ir embora (ou se comporta mal) durante a 📖 leitura guiada, que é a hora de responder as perguntas. O painel conta como "online" quem teve entrada hoje, então **continua esperando a resposta dele** (a certa só aparece sozinha quando todos respondem; hoje o jeito é tocar em "✅ Mostrar a resposta agora" a cada pergunta), e ele **continua contando** na aula (quem entrou, ⏰ não respondeu, placar). Precisa de um botão 🚪 **Tirar da aula**: para de esperar e de contar, com motivo (foi embora / comportamento / outro), e dá para trazer de volta. | 🔴 (pedido em 02/12) · ✅ 03/12/2026 · versão 20261203b: botão 🚪 na 🎤 Aula ao vivo (👥 A turma agora) e na 🚦 Sala de espera; decisões do professor (03/12): tela parada para 🚶 foi embora, tarefas travadas para ⚠️ comportamento e 📌 outro; chamada escolhida na hora (presente ou falta), com a anotação "🚪 saiu às…" |
| **P20** | **Restos de código antigo sem uso** (as telas antigas da leitura guiada). Não atrapalham o professor, mas confundem quem mexe no código. | 🟡 |

## 3. Ainda falta levantar (antes de fechar a fila)
- [x] Abrir cada gaveta no simulador, em cada momento da aula, e conferir o P19 clicando (02/12: antes de iniciar, sala de espera, vídeo, leitura, depois da largada, aula avaliativa, dia de prova) → P19 conferido, P23 e P24 novos.
- [x] **Lado do aluno** (02/12): sala de espera (4 cartões), Praça e convites (P4, P21), vídeo e leitura por cima (ok), faixa da aula avaliativa ("📝 Aula avaliativa vale a nota do bimestre · ⏰ termina às…", ok), prova (vai sozinho para a prova, ok). Modo Helena: os roteiros dela passam; falta só o P11.
- [x] Abas 📒 Diário, 📝 Prova e ⚙️ Configurar, gaveta por gaveta (02/12) → P24 e P26. Obs.: as "⚙️ Regras do 📆 Remarcar" ficam dentro da janela 📆 Remarcar (o MAPA foi corrigido).
- [x] Casos especiais (02/12): 1 tela e 2 telas ✅, aula dupla (revisão junto) ✅, agregado na aula ✅, aluno de outra turma ✅, 🎟️ só hoje ✅, aluno que sai e volta ✅ (volta na leitura; depois da largada volta à missão), tela cheia de outra turma e de agregado ✅ → caso novo P22.
- [ ] O professor acrescenta o que lembrar e responde: os agregados de hoje entraram pelo 🎒 do painel ou sozinhos? (P2)

## 4. Fila
### 4.1 Fila final (✅ aprovada pelo professor em 02/12/2026, 22h10, com o P27 incluído por ele)
1. **P10 + P9 + P7 + P6 + P24 + P23:** o 📊 **painel de status da aula**, sempre à vista: aula iniciada? · 📝 avaliativa e com quais regras **de hoje** · 📝 dia de prova · 🖥️ tela cheia · 🏁 largada · quem está dentro (e quem está na prova) · modos ligados. ✅ feito em 03/12/2026 · versão 20261203a (desenho aprovado em 03/12, 07h55, com o sinal 🧭 Avaliação do bimestre pedido pelo professor).
2. ✅ (03/12/2026 · versão 20261203b) **P27:** 🚪 **Tirar o aluno da aula** (para de esperar a resposta dele na leitura e de contar na aula; dá para trazer de volta). Entra aqui porque trava toda leitura guiada em que alguém sai, e o painel de status já mostra "quem está dentro".
3. ✅ (04/12/2026 · versão 20261204a) **P1 + P18 + P22:** o 🎟️ **Aluno visitante**, e o 🔀 Mudar de turma passa a levar o aluno na hora (ou avisa "peça para sair e entrar").
4. ✅ em parte (04/12/2026 · versão 20261204a) **P2:** a tela cheia (com a resposta do professor sobre os agregados).
5. **P8 + P14 + P19:** os botões que não combinam com o momento ficam **opacos, dizendo o porquê**.
6. **P12 + P13:** uma porta só para vídeo e leitura, e uma roleta só.
7. **P4 + P21:** o passo a passo do jogo online e o aviso quando o painel não está "servindo" os jogos.
8. **P11, P15, P17, P16, P25, P26, P20:** o restante, nessa ordem.

### 4.2 Fila anterior (✅ aprovada pelo professor em 02/12/2026, 19h42)
> **Princípio aprovado:** pode haver botões repetidos em lugares diferentes, **desde que cada um mostre claramente se a função está ligada ou desligada**. Esse é o problema central de agora. O princípio virou regra no `PADRAO-DE-QUALIDADE.md`.

1. **P10 + P9 + P7 + P6:** o **painel de status da aula**, que mostra o que está valendo agora. Resolve o "não sei se está contando".
2. **P1 + P18:** o 🎟️ **Aluno visitante**, de qualquer turma e série, com presença registrada.
3. **P2:** a tela cheia para quem vem de outra turma e para os agregados.
4. **P8 + P14 + P19:** os botões que não combinam com o momento ficam **opacos, dizendo o porquê**, começando pelo abrir e fechar das tarefas.
5. **P12 + P13:** uma porta só para vídeo e leitura, e uma roleta só.
6. **P4:** o passo a passo do jogo online entre os alunos, claro na tela do aluno.
7. **P11, P15, P17, P16, P20:** o restante, nessa ordem.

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
| **P1** | **Não conseguiu pôr na aula um aluno de outra turma.** Teve que fazer um cadastro novo, como uma matrícula, para o aluno entrar e assistir. Hoje só dá para trocar de turma dentro da mesma série. O 🎟️ Só hoje também só aceita a mesma série e fica escondido na ficha. | Ficha do aluno, 🎒 Agregados | 🔴 Proposta pronta: 🎟️ **Aluno visitante** (MAPA, parte 4), esperando aprovação |
| **P2** | **A tela cheia não foi exigida.** Aconteceu com o aluno trocado de turma e com os agregados. Já tinha sido corrigido em 01/12 e voltou a acontecer. | Tela do aluno | 🔴 🔍 conferir se é o mesmo caso ou um caso novo |
| **P3** | **Na hora da leitura, mostrava 0 alunos presentes**, e a roleta dizia "ninguém online". | 🎤 Aula ao vivo, 🎡 Roleta | ✅ 02/12 (versões d, e, f): agora conta quem entrou hoje. 🔍 Falta descobrir por que o sinal dos computadores chega atrasado (P15). |
| **P4** | **Não deu para entender como os alunos chamam uns aos outros para jogar online juntos.** Pelo código, o caminho do aluno é: 🎲 Praça das Mesas → 🪑 Mesinhas → escolhe o jogo → escolhe o colega → o colega recebe o convite e aceita. Só funciona com 🎉 Interações ligadas e com o painel aberto na aba Aula (P21). | Sala de espera do aluno | 🟠 🔍 conferir no simulador como a tela mostra isso |
| **P5** | **🌟 Modo Helena ligado, mas não funcionou na aula.** A marcação só era lida quando a aluna entrava, e ela já estava dentro. | Tela do aluno | ✅ 02/12 (versão g): relida a cada minuto. Falta o P11. |
| **P6** | **Marcou "mostrar a nota no fim" e a nota não apareceu.** As regras da avaliativa congelam no ▶️ Iniciar, e a mudança feita depois só vale na próxima aula. O painel não avisa isso. | 📝 Prova → Regras da aula avaliativa | 🔴 |
| **P7** | **A aula avaliativa parecia não ter contado** (8º A). Estava gravada, mas o painel não mostra em lugar nenhum "esta aula está valendo nota, com estas regras". | ▶️ Iniciar, 📒 Boletim | 🔴 |

## 2. Problemas gerais de organização (o professor e o levantamento)

| Nº | Problema | Situação |
|---|---|---|
| **P8** | **Muitos botões, e uns anulam os outros.** O que não combina com o que está ligado continua clicável. | 🔴 |
| **P9** | **Liga num lugar e, em outro, aparece como desligado.** O professor não sabe se está contando, se vai valer nota, se está rodando ou se deu problema. | 🔴 |
| **P10** | **Falta um "painel de status" único da aula**, sempre à vista, com: aula iniciada? avaliativa (com quais regras)? tela cheia? largada? quem está dentro? modos ligados? | 🔴 (é o remédio do P7 e do P9) |
| **P11** | **O 🌟 Modo Helena não mostra no painel, ao vivo, se está funcionando** nem em que carta a aluna está. | 🟠 |
| **P12** | **Vídeo e leitura têm 3 portas** nas Ferramentas (🎤 Aula ao vivo, 🎬 Vídeo, 📖 Leitura) e mais 3 caminhos para o vídeo dentro da Aula ao vivo. | 🟠 |
| **P13** | **Duas roletas** (a das Ferramentas e a de dentro da Aula ao vivo). | 🟠 |
| **P14** | **Seis jeitos de abrir ou fechar as tarefas:** Iniciar · largada · Liberar a turma agora · Fechar agora · liberar só um aluno · "tarefas só depois de Iniciar". Não fica claro qual manda. | 🔴 |
| **P15** | **O sinal "estou online" dos computadores chega atrasado ou falha.** A causa ainda é desconhecida, e a correção de hoje só contorna. | 🟠 🔍 |
| **P16** | **Cinco tipos de aviso:** 📣 Avisos para alunos · 📢 Aviso da semana · 🟧 Meus recados · 🗣️ Para falar à turma · 🔔 Datas de hoje. | 🟡 |
| **P17** | **A ficha do aluno tem 18 botões do mesmo tamanho**, misturando o dia a dia com o raro (desativar, novo código). | 🟠 |
| **P18** | **Quatro jeitos de pôr aluno de fora na aula** (🎟️ Só hoje, 🏫 Outra turma sempre, 🎒 Agregados, 👥 Aula dupla). Junta com o P1. | 🟠 |
| **P19** | **Botões ativos fora da hora** (lista no MAPA, parte 2B), como Finalizar e largada antes de iniciar, e a largada dada duas vezes. | 🔴 🔍 conferir clicando |
| **P21** | **Os jogos online entre os alunos só funcionam com o painel do professor aberto na aba 🎤 Aula.** O painel faz o papel de "servidor": ele confere cada convite e cada jogada. Se o professor vai para outra aba, fecha o painel ou o computador dele dorme, os convites e as jogadas param, e nenhuma tela avisa. Isso explica parte do P4. | 🔴 (status: mostrar "🎮 jogos online: ligados e funcionando" no painel e um aviso na tela do aluno quando cair) |
| **P20** | **Restos de código antigo sem uso** (as telas antigas da leitura guiada). Não atrapalham o professor, mas confundem quem mexe no código. | 🟡 |

## 3. Ainda falta levantar (antes de fechar a fila)
- [ ] Abrir cada gaveta no simulador, em cada momento da aula, e conferir o P19 clicando.
- [ ] **Lado do aluno:** o que ele vê em cada momento (sala de espera, jogos, convites, cartas, avisos por cima, nota). Isso inclui o P4.
- [ ] Abas 📒 Diário, 📝 Prova e ⚙️ Configurar, gaveta por gaveta.
- [ ] Casos especiais: aula dupla, agregados, aluno de outra turma, 1 tela × 2 telas, aluno que sai e volta (inclui o P2).
- [ ] O professor acrescenta o que lembrar.

## 4. Fila (✅ aprovada pelo professor em 02/12/2026, 19h42)
> **Princípio aprovado:** pode haver botões repetidos em lugares diferentes, **desde que cada um mostre claramente se a função está ligada ou desligada**. Esse é o problema central de agora. O princípio virou regra no `PADRAO-DE-QUALIDADE.md`.

1. **P10 + P9 + P7 + P6:** o **painel de status da aula**, que mostra o que está valendo agora. Resolve o "não sei se está contando".
2. **P1 + P18:** o 🎟️ **Aluno visitante**, de qualquer turma e série, com presença registrada.
3. **P2:** a tela cheia para quem vem de outra turma e para os agregados.
4. **P8 + P14 + P19:** os botões que não combinam com o momento ficam **opacos, dizendo o porquê**, começando pelo abrir e fechar das tarefas.
5. **P12 + P13:** uma porta só para vídeo e leitura, e uma roleta só.
6. **P4:** o passo a passo do jogo online entre os alunos, claro na tela do aluno.
7. **P11, P15, P17, P16, P20:** o restante, nessa ordem.

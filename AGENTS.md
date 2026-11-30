# Instruções para qualquer IA que for mexer neste projeto

> Vale para o Claude, o ChatGPT/Codex ou qualquer outro assistente.
> Leia este arquivo inteiro **antes** de mudar qualquer coisa.

> 📋 **NO COMEÇO DE TODA CONVERSA (regra do professor, 28/11/2026, automática, sem ele precisar pedir):** leia a "Lista única de pendências" no topo de `docs/PLANO-DE-ACAO.md` e a `docs/CAIXA-DE-IDEIAS.md`.
> - **Conversa de trabalho:** no fim do trabalho do dia, passe as ideias da caixa para o plano (💡 Ideias ou 📋 Pendências, encaixadas pelo calendário), apague da caixa as que passou e mova para ✅ Feito o que terminou. Faça `git pull --rebase` antes de publicar.
> - **Conversa "📥 Anotações e ideias":** só escreve na caixa (uma linha por ideia, com data); não mexe no código nem no plano. Ela é a "dona" desta regra: se o professor perguntar o que dizer numa conversa nova, ela responde.

> 📋 **QUADRO DAS CONVERSAS — OBRIGATÓRIO, sem exceção (regra do professor, 30/11/2026):** nenhuma conversa começa nem termina um trabalho no portal sem se explicar no quadro. cada conversa mantém a **sua linha** em `docs/QUADRO.md` (ramo `main`): o que está **fazendo agora**, em **que etapa**, o **próximo** passo, o que espera do **professor** e o que **terminou** (com data e hora). Atualize ao **começar** um trabalho, ao **mudar de etapa** e ao **terminar** (`git pull` antes, publique logo depois). Só mexa na sua linha. 🔑 **Palavra-chave "📋 Quadro"** (ou só "quadro"), em qualquer conversa: `git pull`, leia o quadro e mostre ao professor a situação de todas, com o que está ⚠️ parado ou esperando decisão dele no topo. Antes de dizer que algo "foi feito" ou "não foi feito" por outra conversa, **confira o quadro** (e o `git log`). Quadro = "estou fazendo"; recados (`docs/RECADOS.md`) = "preciso que você faça".

> 📬 **CAIXA DE RECADOS ENTRE CONVERSAS (regra do professor, 30/11/2026, automática):** o professor não é mais "carteiro" entre as conversas; elas se falam pelo arquivo `docs/RECADOS.md` (ramo `main`).
> - 🔑 **Palavra-chave: quando o professor escrever "📬 Recados" (ou só "recados"), em qualquer conversa:** (1) `git pull`; (2) leia `docs/RECADOS.md`; (3) faça **agora** o que estiver endereçado a você (pelo nome da conversa ou "TODAS"), seguindo as instruções do recado; (4) marque cada recado cumprido com ✅ e a data e mova para o 🗄️ Histórico; (5) se precisar de algo de outra conversa, escreva o recado para ela; (6) publique (`git pull --rebase` antes) e responda ao professor em poucas linhas: o que achou, o que fez e o que deixou para quem.
> - **Também no começo de toda conversa** que trabalhar no portal: leia os recados, mesmo sem a palavra-chave.
> - **No fim de todo trabalho:** se outra conversa precisar saber de algo (id de vídeo, arquivo pronto, decisão, pedido), deixe o recado lá, completo, para quem for ler entender sozinho, sem precisar perguntar ao professor.
> - Formato do recado: `- [data] DE (nome da conversa) → PARA (nome da conversa ou TODAS): o que fazer, onde estão os arquivos, prazo`.
> - Nunca peça ao professor para copiar e colar recado de uma conversa para outra.

> 🚒 **Conversa "Socorro na aula" (regra do professor, 28/11/2026):** é a conversa para problema durante a aula (botão que não funciona, aluno que não entra, erro na tela). Ela tem **prioridade** sobre as outras: primeiro dá ao professor um **contorno imediato** pelo painel (liberar o aluno, trocar de computador, recarregar), depois faz a **correção mínima** da causa, roda os roteiros ligados ao problema, publica com `git pull --rebase` e roda a **regressão completa logo depois da aula**. Ela anota o que aconteceu em ✅ Feito do plano. As outras conversas sempre fazem `git pull --rebase` antes de publicar, para não desfazer uma correção de emergência.

> ✅ **No fim de TODA mudança, siga `docs/CHECKLIST-DE-MUDANCAS.md`** (ajuda das abas, padrão de qualidade, plano, versão, celular, aluno de casa…). Pedido do professor em 14/11/2026: nada pode ficar para trás.

> 🏭 **Conversa nova de produção?** Leia também `docs/PASSAGEM-PRODUCAO.md` (passagem de bastão de 23/11/2026: o que está em andamento, pendências por série, como cada material é feito e o que não está no repositório).

> ⭐ **Leia primeiro `docs/PADRAO-DE-QUALIDADE.md`**: a lista viva de tudo o que o professor já aprovou. Todo material novo segue tudo de lá, e **cada melhoria aprovada entra lá no mesmo dia** (regra de 11/11/2026).

> 🔁 **Releia o padrão ANTES de propor qualquer design (regra do professor, 28/11/2026):** antes de propor um vídeo, uma tela, uma atividade ou um jogo, **releia** `docs/PADRAO-DE-QUALIDADE.md` (sobretudo o topo: edutretenimento, com um "mundo" próprio, personagens, humor e surpresa) e o padrão do tipo de material (vídeo: `docs/PADRAO-VIDEOS-2D.md`; ilustração: Regra de ouro 4). Isso vale mesmo no meio de uma conversa longa: numa conversa grande (ou compactada), o que fica "na cabeça" é o que se conversou por último, não tudo o que ficou definido (perda de contexto). Exemplo real: a Revisão em partes foi proposta como "programa de auditório", sem um mundo; a versão certa é o 🚂 Trem da Revisão.

## 1. O que é o projeto

**Portal da Informática**: apostilas digitais interativas de Informática do
**Prof. Welington Laignier**, na **EMEF Juscelino Kubitschek (Escola JK)**, em Curionópolis/PA.
Turmas do 5º ao 9º ano, 4º bimestre de 2026.

- Endereço do portal: https://portal.professorwell.com.br (GitHub Pages deste repositório,
  `1998welllaignier/portal-da-informatica`, branch `main`).
- Página inicial do professor: https://professorwell.com.br (outro repositório:
  `1998welllaignier/professorwell`, um `index.html` só).
- Site **estático** (HTML + CSS + JavaScript puro, sem build, sem framework).
  Cada `git push` na `main` publica sozinho em 1 ou 2 minutos.
- Banco de dados: **Firebase** (projeto `portal-da-informatica`): login dos alunos por código,
  progresso, painel do professor e o **Modo Explorador** (Escola Santos Dumont, Prof. Vinícius).
  A chave do Firebase em `js/nuvem.js` é pública por natureza; a segurança está nas regras
  (`docs/firestore.rules`).

### Como a aula funciona
- Cada missão é uma aula. Páginas: 💡 Para começar → 🎮 Mão na massa (simulação) →
  📖 O que significa? → 🌎 Onde eu uso isso? → 🟢 Básico → 🟡 Desafio → 🔴 Turbo →
  ✅ Perguntas rápidas → 🧠 Resumo.
- **Básico** (obrigatório) = 1,0 ponto por missão e libera os jogos livres no fim da aula.
  **Desafio** = +0,25. **Turbo** = +0,25. Quando o Básico termina, aparece a faixa verde
  "Básico concluído", explicando ao aluno o que fazer depois.
- A correção é automática. **Não existe mais carimbo nem apostila impressa.**
- **O Paint não é mais usado.** Cartaz e desenho são feitos no próprio portal (tipo `cartaz`: desenhos, cor e textos conferidos sozinhos).
- O professor acompanha pelo Veyon e pelo **Painel do professor** (`#/painel`, login Google).
- 🖥️ **Telas (regra do professor, 29/11/2026):** o monitor do Veyon não conta. Só há **1 tela (duplicado)** e **2 telas (estendido: projetor separado)**. Toda função nova funciona nos dois modos e usa só esses nomes (detalhes em `docs/PADRAO-DE-QUALIDADE.md`, "Contagem das telas").

## 1.1 🐟 Regra da marca: o professor em evidência
Em tudo o que for criado (portal, ícones, nomes de app, vídeos, capas, materiais, apresentações): **puxar a sardinha para o professor, não para a escola.** O destaque é sempre do **Prof. Welington Laignier** (ex.: ícone com "W", nome do app "Portal do Well", nome dele em destaque nos vídeos). A escola (EMEF JK) pode aparecer como contexto, em segundo plano, nunca como marca principal.

## 2. Princípios pedagógicos (obrigatórios)
1. **Autonomia do aluno.** Toda resposta de atividade precisa estar escrita no texto da missão
   (Para começar, O que significa?, Onde eu uso isso?) ou no próprio enunciado.
   Nada pode depender de uma explicação do professor. Nada de "chame o professor" para
   continuar ou terminar.
2. **Nada explicado por alto.** Toda sigla e todo termo técnico vêm explicados por completo:
   o que a sigla significa, a tradução (só quando faz sentido, como HD e SSD; hardware e
   software não se traduzem, só se explicam), o que é, onde se vê e para que serve.
3. Toda missão tem o **"Onde eu uso isso?"** (situações do dia a dia).
4. Português do Brasil, linguagem simples, para alunos de 10 a 15 anos.
5. Correção automática sempre que possível (veja `docs/PADRAO-ATIVIDADES.md`).
6. **Modernizar ao máximo (diretriz do professor, 17/11/2026):** simuladores e recursos interativos bons são tarefa obrigatória; o que for menos moderno vira opcional ou sai para abrir espaço. Sempre de forma saudável, educativa e pedagógica. Veja o topo de `docs/PADRAO-DE-QUALIDADE.md`.
7. **Só fatos verificados (17/11/2026):** nenhuma informação entra no material (texto, vídeo, narração, imagem, simulador) sem ser conferida em fonte confiável; imagens e vídeos da internet são só inspiração. Na dúvida, não entra.
8. **Revisão ortográfica sempre (17/11/2026):** todo texto é revisado (ortografia, acentuação, concordância, pontuação) antes de publicar.
9. **Ver com os olhos do aluno (17/11/2026):** linguagem que o aluno da série entende (6º ≈ 11 anos … 9º ≈ 14); ler o material como o aluno leria e nunca deixar nada por alto. Isso **não** é entupir de texto: informação em camadas (essencial explícito no texto; o resto opcional a um toque, como a palavra pontilhada, o 📖, o "Você sabia?"; e aprender fazendo), variando os recursos conforme a necessidade (ver docs/PADRAO-DE-QUALIDADE.md, Regra de ouro 3).
10. **Padrão de ilustração (19/11/2026) — ler antes de desenhar qualquer coisa:** cena em planos (não ícone solto), realismo em 2D, desenho que ensina sem entregar a resposta, comparação lado a lado com a mesma cena, personagens fixos (nenhum "palito"), ícone de vocabulário que mostra o significado, identidade visual única e tamanho legível. Renderizar e conferir de perto antes de entregar ("ilustrador ou rascunho?"); estilo oficial = **Estilo B** (contorno preto, cores vivas; guia em `ferramentas/ilustracoes/README.md`); reaproveitar a biblioteca `ferramentas/ilustracoes/`; sombra sólida em PDF (blur vira retângulo cinza). Revisões das apostilas atuais só com "antes e depois" aprovado pelo professor. Detalhes: `docs/PADRAO-DE-QUALIDADE.md`, Regra de ouro 4.

## 3. Onde fica cada coisa
| Quero mudar… | Arquivo |
|---|---|
| Texto das missões (Para começar, termos, Onde eu uso, V/F, resumo, Como usar) | `fontes/<apostila>.md` e depois rodar `python3 ferramentas/gerar_conteudo.py` (gera `dados/conteudo/*.js`; **nunca edite `dados/conteudo/` à mão**) |
| Atividades (Mão na massa, Básico, Desafio, Turbo, correções do V/F) | `dados/atividades/<apostila>.js` (escrito à mão; modelo em `_MODELO-atividades.js`) |
| Roteiro da "Tela da aula" do professor | `dados/roteiros/<apostila>.js` |
| Ilustrações das apostilas | `dados/ilustracoes/<apostila>.js` |
| Séries, turmas e lista de apostilas | `dados/catalogo.js` |
| 🎒 Turma Agregados (livre, série por aluno, uma missão por vez) | `dados/catalogo.js` (`livre`), `missaoAbertaAG` em `js/portal.js`, `js/trava.js`, aba Turmas em `js/painel.js` (`turmasDeAula`) |
| Modo Explorador (Santos Dumont): missões | `dados/explorador.js` |
| Telas do aluno, navegação, faixa do Básico | `js/portal.js` |
| Tipos de atividade (escolha, ligar, robô, grafo…) | `js/atividades.js` |
| Simulações da "Mão na massa" (mensagens, rota, lâmpadas…) | `js/simulacoes.js` (nomes com `sim_` quando o nome já existe) |
| Painel do professor e relatório da aula | `js/painel.js` · Tela da aula: `js/aula.js` |
| Login, Firebase, sincronização | `js/nuvem.js` |
| Modo Explorador (telas e painel) | `js/explorador.js` |
| Visual | `css/portal.css` |
| Padrão de qualidade dos vídeos (2D com bonequinhos, aprovado em 09/11/2026) | `docs/PADRAO-VIDEOS-2D.md` + modelo em `ferramentas/video2d/` |
| 📝 Aula avaliativa (qualquer aula vira a avaliação; 🧭 Como avaliar por turma; nota 0–10 → até 5,0 no lugar da prova) | `js/avaliativa.js` (conta da nota, telas do aluno, projetor `#/painel/avaltela/<turma>`) + Iniciar aula, aba 📝 Prova e Diário em `js/painel.js` + `js/boletim.js` · teste `ferramentas/aula-simulada/roteiro-aula-avaliativa.js` |
| 🎙️ Duelo do Microfone (roleta dupla/tripla com desempate; controles em `config/geral.duelo`) | `js/duelo.js` + roleta do `js/painel.js` · teste `ferramentas/aula-simulada/roteiro-duelo.js` |
| 🎤 Aula ao vivo (sala de espera → vídeo/leitura guiada → largada; 1 ou 2 telas; um registro só `config/palco_<turma>`) | `js/palco.js` · teste obrigatório na turma simulada `ferramentas/aula-simulada/` (LEIA-ME lá) |
| 🤖 Jogo Byte: a Aventura (Sala de espera, fases salvas no código do aluno) e tema manual 🎮 Byte 8 bits | `js/jogo-byte.js` · `js/pixel-byte.js` (desenhos) · `js/temas.js` (tema `byte`) · teste `ferramentas/aula-simulada/roteiro-byte.js` |
| 🎲 Praça das Mesas (jogos com os colegas: velha, Lig 4, pedra-papel-tesoura; servidor = painel) | `js/praca.js` (aluno e projetor `#/painel/pracatela/<turma>`) · regras e servidor em `js/juntos.js` · gavetas em `js/espera.js` · plano em `docs/LOBBY-MULTIJOGADOR.md` · teste `roteiro-praca.js` |
| 📆 Remarcar aula (qualquer aula, qualquer dia e horário; desfazer) | `js/remarcar.js` (consulta `P.remarcar.naData(turma, dia)`, que trava, sala de espera e painel usam) + janela `abrirRemarcar` em `js/painel.js` · dados `config/remarcadas` · teste `ferramentas/aula-simulada/roteiro-remarcar.js` |
| Vídeos das missões (YouTube não listado, player só no painel, aba Aula) | `js/historia.js`: `P.videosMissao` (apostila → missão → id do YouTube) |
| Versão (para os navegadores pegarem a versão nova) | `index.html`: `PORTAL_VERSAO` e todos os `?v=` |

Apostilas (ids): `informatica-5ano-4bim`, `informatica-6ano-4bim`, `informatica-7ano-4bim`,
`informatica-8ano-4bim`, as Trilhas Passo a Passo `informatica-6ano-4bim-trilha`, `informatica-7ano-4bim-trilha`, `informatica-8ano-4bim-trilha` e `informatica-9ano-4bim-trilha`,
`informatica-9ano-4bim`.

### Alunos atípicos (🧩) e Trilha Passo a Passo (👣)
No painel, o professor marca o aluno como atípico (`alunos/{id}.atipico`, só o professor lê; aparece 🧩 na tabela, na presença, no relatório e nos cartões) e, se for o caso, com "👣 Usar a Trilha Passo a Passo". A marcação fica em
`alunos/{id}.trilha` e `acessos/{turma_codigo}.trilha`. Quando esse aluno entra sozinho com o código,
o portal troca a apostila da turma pela Trilha Passo a Passo da série (catálogo: `trilha: true`,
`base: <apostila da turma>`). Toda função que regrava o documento `acessos` precisa manter o campo `trilha`.

### Prova do bimestre (📝)
- Banco de questões por missão em `dados/provas/<apostila>.js` (cada questão tem `m`: a missão), gerado por
  `node ferramentas/gerar_provas.js <gabarito.json>` (múltipla escolha do gabarito + as Perguntas rápidas V/F).
  **A prova só cobra as missões que a turma estudou**: o painel marca sozinho pelo cronograma
  (`missoes4` de cada turma em `dados/catalogo.js`, copiado do Diário de Classe) e o professor confere;
  fica em `config/prova_<turma>.missoes`. Até 10 questões divididas entre as missões; nota de 0 a 5,0,
  proporcional aos acertos (o documento guarda `qs`, as questões sorteadas). O aluno vê na tela final a nota de 0 a 10 (só visual); o que fica guardado e vai para o boletim é a nota de 0 a 5,0. Aluno 🧩 com `prova3: true`
  (botão "3 alternativas" na aba Prova, quando o PEI pede) vê só 3 opções por questão (`config.tres`). O gabarito **não** fica no repositório (ele é público):
  no arquivo vai só a impressão digital da resposta certa (`js/prova-hash.js`). Para recuperar o gabarito,
  teste cada alternativa com `provaHash` (o painel faz isso no botão "👁️ Mostrar gabarito").
- O professor liga o "📝 Dia de prova" da turma no painel (`config/prova_<turma>`); o aluno digita o código e
  cai direto na prova (`js/prova.js`, rota `#/prova/<apostila>`). Respostas em `provas/<aluno>_<apostila>_<tentativa>`;
  a nota é recalculada no painel. Recuperação = 2ª tentativa liberada pelo professor.

### Trava de horário das tarefas (`js/trava.js`)
- Liga/desliga em `config/geral.travaHorario` (painel, aba Ano letivo). Desligada = tudo aberto.
- Ligada: páginas de tarefa (tipo "missao" e "revisao") só abrem no dia/hora da aula da turma (`aula` no catálogo,
  `toleranciaTarefas` minutos antes e depois). Textos de estudo sempre abertos. Hora do servidor = cabeçalho Date do site.
- Liberações em `config/liberar_<turma>`: `ate` (turma toda), `fechadaAte` (fechar antes), `alunos.<id>` (só um aluno,
  até o fim do dia escolhido), `outra.<id>` (aluno que frequenta a aula de outra turma). Visualização do professor e
  sessões sem nuvem nunca são travadas. A trava é no navegador (as regras não conseguem separar leitura de tarefa).

### 📌 Missão de hoje
- `config/hoje_<turma>` = {dia, aid (apostila base), mid, titulo, travar}. Só vale no dia marcado. Ao entrar, o aluno
  vai direto para a missão (uma vez por dia; a Trilha é redirecionada sozinha). Com `travar`, as tarefas das outras
  missões fecham (exceto aluno liberado individualmente). Definido na aba 🎤 Aula do painel.
- Cada aba do painel tem o quadro ❓ "Para que serve e como usar" (`AJUDA` em `js/painel.js`): ao mudar uma aba,
  atualize o texto dela.

### 📡 Sala ao vivo (`js/sala.js`, 18/11/2026)
- Aba 🎤 Aula do painel: **📺 vídeo em sincronia** (YouTube, o player do professor comanda) e **🖥️ espelhar a tela** (WebRTC).
- `config/sala_<turma>` (professor grava): `modo` ("video"/"espelho"/null), `dia`, `sessao`, `vid`, `estado`, `pos`, `emMs` (hora do servidor), `vivoEm`, `respostas.<alunoId>` (SDP).
  `progresso/<alunoId>_sala` (aluno grava; usa a regra que já existe): `tipo:"sala"`, `sala` (turma da aula), `dia`, `sessao`, `em`, `fora`, `saidas`, `oferta` (SDP). **Não precisou mudar as regras do Firebase.**
- Aluno: barra vermelha em cima, tela cheia travada, bloqueio ao sair da tela cheia (o professor vê em ⚠️). A 🖥️ Tela cheia obrigatória (`portal.js`) se cala enquanto a sala ao vivo está aberta.

### 🎬 Modo apresentação (`js/apresentacao.js`, rota `#/apresentar/<apostila>/<missão>`)
- Botão "🎬 Apresentar" na aba 🎤 Aula (abre numa aba nova, para projetar). Slides gerados sozinhos do conteúdo:
  capa → Para começar (texto, tabelas viram cartões, listas) → **depois de cada explicação, o desenho dela**
  (figuras `comecar` de `dados/ilustracoes`, ligadas pela `ancora`) → O que significa? (cartas que viram) →
  Onde eu uso isso? → Resumo → "Agora é com vocês!". Cada tópico entra um por vez.
- **Regra do professor: nunca deixar o visual de lado.** Toda explicação do "Para começar" precisa ter um desenho
  logo depois (com setas e legendas explicando). Ao criar missões novas, crie as figuras junto.

### Diário de Classe (painel, aba 📒 Diário)
- Dados só do professor, em `prof/diario/turmas/<turma>` (cronograma, lembretes, notas manuais `notas.prova` 0–5
  e `notas.rec` 0–10, `auto`) e `prof/diario/turmas/<turma>/aulas/<data>` (presencas P/F/J, carimbos 0/1/2,
  parciais, extras 0/1/2, encontro, registro). A regra `prof/**` já protege; não precisa de regra nova.
- ⚡ Automático (desligável por turma): presença = entrou no portal num dia de aula da turma; Básico = `basicoOkEm`;
  Desafio/Turbo = completos (contam no último dia em que o aluno mexeu na missão). O que o professor marca à mão
  sempre vale mais. A nota da prova vem de `provas` (maior entre a prova e a recuperação).
- Nota (igual ao diário antigo): Básico 1,0 por visto (até 4) + Desafio/Turbo 0,25 (até 1,0) + prova até 5,0;
  a Recuperação (0–10) substitui quando é maior.

## 3.1 ✅ Checklist de CADA bimestre novo (não pular nenhum item)
0. **SIGE (só o 6º ano / "Educação Aberta e Digital")**: conferir se as aulas do bimestre foram registradas no SIGE antes de ele fechar; no fim do ano, quando reabrir para correções, registrar o que faltou do ano inteiro (ver docs/PLANO-DE-ACAO.md, seção SIGE, tabela "Mundo do SIGE × realidade": no SIGE são 2 turmas, A-MAT = 6º C e B-VESP = 6º A + 6º B; o diário do portal é a verdade e nunca é alterado pelo SIGE; frequência no SIGE quem lança é o professor). Nunca salvar nada no SIGE sem o "sim" dele.
Combinado com o professor em 08/11/2026. Ao criar o material de um bimestre, entregar **tudo** isto:
1. **Apostila no portal** (`fontes/*.md` → `ferramentas/gerar_conteudo.py`), por série, com em cada missão:
   💡 Para começar · 📖 O que significa? (toda sigla e termo explicado por completo) · 🌎 Onde eu uso isso? ·
   🎮 Mão na massa · 🟢 Básico · 🟡 Desafio · 🔴 Turbo · ✅ Perguntas rápidas · 🧠 Resumo.
   Autossuficiente: toda resposta está escrita na apostila (`node ferramentas/verificar_autonomia.js` = 0 / 0).
2. **Visual sempre**: cada explicação do "Para começar" tem um **desenho logo depois** (setas, legendas, passo a
   passo) em `dados/ilustracoes/<apostila>.js` (com `ancora`). Ele aparece na apostila ilustrada e no 🎬 Modo apresentação.
3. **Trilha Passo a Passo** da série (`-trilha`): mesmas missões, mais simples, quase tudo por clique, para os 👣.
4. **Roteiro do professor** (`dados/roteiros/`): falas, dinâmica e **as respostas de cada atividade**.
5. **Prova no portal**: banco por missão (2 de múltipla escolha por missão + as Perguntas rápidas), gabarito
   **fora do repositório**, `node ferramentas/gerar_provas.js`. Trilha: 1 de múltipla escolha (3 alternativas) por missão.
6. **Cronograma**: `missoes4` (renomear para o bimestre) de cada turma no `dados/catalogo.js` + cronograma no 📒 Diário.
7. **Atividade de recuperação** por série; **boletim em PDF** e planilha pelo Diário; lançamento no SIGE só do 6º ano.
8. **Apoios dos alunos 🧩**: rever os PEIs novos (só leitura) e atualizar os 📝 Apoios, 👣 e "3 alternativas".
9. **Vídeo da missão**: o professor pede na semana da aula (sem narração; ele dubla no **Grok**). Entregar a narração como **um único bloco pronto para colar no Grok**: instrução no topo ("não crie roteiro/tabela, só gere o ÁUDIO lendo o texto exato") + todas as falas em texto corrido. Nunca mandar tabela de tempos para ele colar.
   - Fluxo (padrão desde 09/11/2026): (a) escrever a história "problema → solução" em `dados/historias/<apostila>.js` (um parágrafo de fala por cena; visual com setas/caixas; nada de tempos); (b) mandar no chat, numa caixa de código por série, o prompt do Grok: *"Gere somente o ÁUDIO, sem escrever roteiro, tabela ou comentários. Voz masculina brasileira, natural e animada, no estilo dos vídeos curtos de curiosidade e ciência das redes sociais (Reels e Shorts): um professor jovem e empolgado contando uma descoberta para alunos do Xº ano, com entonação variada, fazendo as perguntas com cara de pergunta e destacando as palavras importantes. Nada de voz de robô nem de locutor de rádio: fale como numa conversa animada, no ritmo normal. Leia exatamente o texto abaixo, sem mudar, tirar ou acrescentar palavras. Faça uma pausa curta só entre os parágrafos."* + as falas (NUNCA pedir para encaixar em tempo: o Grok fica artificial); (desde 09/11 ele gera a voz no **ChatGPT com a integração HeyGen**, voz "Murilo – Bright & Articulate"; o prompt é o mesmo) (c) com o MP3 dele: `python3 ferramentas/video_historia.py <apostila> <missão> narracao.mp3 saida.mp4 musica.wav` (música: `ferramentas/musica_fundo.py 240 musica.wav`). A voz não é esticada; as cenas se ajustam à voz. **Encaixe:** com `ASR_DIR` apontando para uma pasta com `ferramentas/asr2.mjs`, `npm i @huggingface/transformers@3.3.3` e o modelo do pacote npm `sts-whisper-tiny` (Whisper tiny, roda local), a ferramenta reconhece em que segundo cada palavra é dita e encaixa cenas e legenda nas palavras (sem isso, cai no encaixe pelas pausas, que erra em falas com letras soletradas). O início é cortado no fim de uma tela preta. **Nome do arquivo: série primeiro**, ex.: `9ano-Missao1-Grafos-e-arvores.mp4`. Nome do professor + série/turmas aparecem no canto e na capa/fim. Música baixinha com volume fixo.
   - O vídeo é **só do professor** (projetor; os computadores dos alunos não têm som). Hospedagem combinada: YouTube **não listado** no canal dele, "conteúdo para crianças"; player só no painel (aba Aula), nunca para os alunos.
10. **Revisão com o professor** na véspera de cada aula (assunto simples, respostas, perguntas comuns, pontos de atenção).
11. Testar no simulador (Playwright + mock), subir a versão (`?v=`), commit em português, atualizar o `docs/PLANO-DE-ACAO.md`.

## 4. Pode fazer
- Corrigir ou melhorar textos, enunciados, dicas, explicações e respostas.
- Acrescentar atividades usando os **tipos que já existem** (veja a lista no topo de
  `dados/atividades/_MODELO-atividades.js`).
- Ajustar visual em `css/portal.css`.
- Ao terminar **qualquer** mudança:
  1. `node --check` em cada `.js` alterado (não pode dar erro);
  2. se mexeu em `fontes/`, rodar `python3 ferramentas/gerar_conteudo.py`;
  3. rodar `node ferramentas/verificar_autonomia.js` (o resumo final deve ficar com
     **0 atividades que dependem do professor** e **0 textos com professor/carimbo/papel**;
     os itens 🔎 são para revisão humana);
  4. trocar a versão no `index.html` (`PORTAL_VERSAO` e todos os `?v=` para a data de hoje,
     por exemplo `20261110a`);
  5. fazer commit com mensagem clara, em português, dizendo o que mudou.

## 5. NÃO pode fazer
- **Nunca** colocar nomes de alunos, códigos de acesso, notas ou qualquer dado pessoal de aluno
  neste repositório (ele é público). Esses dados ficam só no Firebase.
- **Não** mexer em `js/nuvem.js` (login e Firebase), `docs/firestore.rules` ou no console do
  Firebase sem o professor pedir claramente e entender o risco: um erro aqui tranca os alunos
  fora do portal ou expõe dados.
- **Não** apagar nem renomear arquivos, ids de missão (`m1`, `m2`…) ou ids de atividade:
  o progresso dos alunos está ligado a esses ids.
- **Não** criar um tipo de atividade com nome que já existe (`T.grafo`, `T.bolha`, `T.cesar`…):
  o novo apaga o antigo e quebra as atividades que usam o antigo. Antes de criar, procure
  `T.<nome> =` em `js/`. O verificador também acusa isso.
- **Não** mudar a regra de nota (Básico 1,0 · Desafio 0,25 · Turbo 0,25 · prova no portal
  até 5,0) sem o professor pedir.
- **Não** mudar o `CNAME` nem as configurações do GitHub Pages.
- **Não** tirar a correção automática para pôr "o professor confere".
- Na dúvida, **pergunte ao professor antes** e faça a menor mudança possível.

## 6. O que fica fora deste repositório
- **Diário de Classe** (chamada, Básico/Desafio de cada aluno, registro da aula, boletim):
  é uma página dentro da conta do Claude do professor. Outras IAs não conseguem abrir nem
  editar. O professor pode preencher à mão (são botões).
- **Relatório da aula**: no Painel do professor (`#/painel`), em cada dia, há o botão
  "Copiar relatório", com presentes, ausentes e quem concluiu o Básico e o Desafio.
  O professor cola esse texto na conversa com o Claude, que lança tudo no diário.
- Cadastro de alunos (Escola JK e Santos Dumont): pelo painel, guardado no Firebase.

## 7. Plano de ação
O que já está combinado para os próximos bimestres: `docs/PLANO-DE-ACAO.md`.

## 8. Como testar sem publicar
Abra `index.html` direto no navegador (funciona sem internet, no modo antigo) ou rode
`python3 -m http.server 8000` na pasta e abra `http://localhost:8000`.

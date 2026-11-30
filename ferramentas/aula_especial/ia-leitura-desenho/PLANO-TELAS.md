## ✅ DECISÃO FINAL (30/11/2026, 13h40): a aula segue o FORMATO PADRÃO
🚦 sala de espera/lobby com jogos → 🎬 vídeo inteiro em sincronia → 📖 leitura guiada curta (o 💡 Para começar, ~200 palavras) → 🏁 largada → apostila interativa em **estações** (o museu), cada aluno sozinho → jogos. Única diferença: o professor marca **aula avaliativa** no seletor.
**Não será feito** (fica só como ideia neste desenho): estações no projetor (T3, T7, T9, T11 e T12 do modo 🎤), vídeo em capítulos e chave de dois modos. As decisões abaixo ficam como histórico.

# 🏛️ Leitura guiada "Visita ao museu" · Quem inventou a IA? · 9º ano (piloto) · DESENHO PARA APROVAÇÃO

> Só o desenho (29/11/2026). Nada foi construído no portal. Ramo `aula-especial-ia-leitura` (saiu de `origin/aula-especial-ia`), só arquivos novos nesta pasta.
> Prints: `prints/T1.png` … `prints/T12.png` (gerados por `prints.py` a partir de `telas.html`). Personagens tirados das MESMAS funções de desenho do vídeo (`pecas.py` → `pecas/`), para o Cronobô e os pioneiros ficarem iguais no vídeo e na leitura.

## 🔨 O que já está construído (30/11/2026, madrugada; ramo `aula-especial-ia-leitura`, NADA publicado)
- `fontes/informatica-9ano-ia.md` → `dados/conteudo/informatica-9ano-ia.js`: apostila do 9º; o 💡 Para começar são as 10 plaquinhas ("🏛️ Sala N · …"), 13 palavras explicadas, "Onde eu uso isso?" por sala, 5 Perguntas rápidas e resumo.
- `js/expedicao.js` (NOVO, tipo de atividade `expedicao`): o modo 🎒 Por conta própria. Cada estação: 🎬 vídeo (rever sem som, com legenda) → 📖 plaquinha **lida da própria apostila** (um texto só) → 👆 interação → 🃏 figurinha + álbum; mapa "você está aqui", peças do Cronobô e relógio do museu em cada estação. Interações: descobrir, lâmpada, escolher (portas, linha do tempo, palavras, cartas, frases), ensinar, etiquetar. Gancho (voto antes e depois, mostrando o voto de antes) e revelação "Quem é o Cronobô?". Estilo dentro do próprio arquivo (não mexe no css/portal.css).
- `dados/atividades/informatica-9ano-ia.js`: o mundo (salas, peças, 10 figurinhas), Mão na massa = voto do gancho; Básico = 10 estações + voto de novo + revelação + 🏆 Grande final do museu (10 perguntas, uma por sala). Tempos do vídeo **provisórios** (`ini/fim: null`) e id do YouTube `null` até a 🏭 Produção 2.0.
- `img/especial-ia/pioneiros/*.webp`: personagens do vídeo (mesmas funções de desenho).
- Catálogo (`informatica-9ano-ia`, `especial: true`, `expedicao: true`) e `index.html` (uma linha: `js/expedicao.js`).
- Teste: `node ferramentas/aula_especial/ia-leitura-desenho/testar_expedicao.js` (percorre tudo como aluno, com erros de propósito; prints em `prints-teste/`): ✅ tudo certo. Verificador do portal: 379 missões, 0 erros. Autonomia: 0 tarefas dependendo do professor.
- **Falta:** 🎤 modo Ao vivo (ligar em `js/palco.js`/`js/painel.js`, precisa da vez no plano), chave do modo e sugestão 🎒 no painel, tempos do vídeo, fotos reais (baixar), XP do placar das estações (conferir com o 🏆 Placar ao vivo), a página 💡 Para começar aparecer antes da visita no 🎒 (decidir), respostas para o ✅ Resposta do professor (`dados/explicacoes-prof.js`).

## 📅 Decisão do professor (30/11, 00h02): OPÇÃO 2, a aula de IA é a avaliação do 4º bimestre (sem prova)
- 9º A (seg 07/12, 13h30) e 9º B (seg 07/12, 15h) → tudo **pronto e aprovado até dom 06/12**; depois 9º C (ter 08/12) e 9º D (qui 10/12).
- **Rede de segurança:** se o pacote do 9º não estiver aprovado até **sex 04/12 à noite**, o 9º faz a prova do portal.
- Nota: interações 50% + Grande final do museu 50%, convertida para 0 a 10 pela 📝 Aula avaliativa da 03 (uma conta só). 6º, 7º e 8º no mesmo modelo, feitos pela 03.

## 🧭 Modelo "Aula Expedição" (aprovado pelo professor em 29/11/2026, 23h58)
Modelo com nome, para replicar quando o assunto pedir (não é obrigatório para toda aula especial). O mundo muda a cada aula (aqui, o 🏛️ museu); a engrenagem é a mesma: **estações** (🎬 trecho do vídeo → 📖 leitura → 👆 interação → 🃏 figurinha → 🗺️ mapa "você está aqui"), com 🎣 pergunta disparadora antes × depois. Nomes técnicos: aula imersiva, aprendizagem por estações.
- **Dois modos, mesmo conteúdo** (chave no painel, por turma):
  - 🎤 **Ao vivo (ritmo do professor, *teacher-paced*)** ⭐ padrão: roleta, leitura em voz alta, Modo Helena maestra, resposta com nomes no projetor.
  - 🎒 **Por conta própria (ritmo do aluno, *self-paced*)**: cada aluno faz as estações sozinho, sem roleta e sem esperar a turma; mesmas plaquinhas, interações (correção automática, robô ajudando) e figurinhas. O vídeo: o professor passa inteiro no projetor (com som; os PCs dos alunos não têm som) e, em cada sala, "🎬 rever o trecho" sem som e com legenda.
  - Com **3 alunos online ou menos**, o painel **sugere** o 🎒 (o professor decide).
- **Tempo da aula Ao vivo (75 min):** 🚦 sala de espera e voto 5 · 🎬 abertura 3 · 🏛️ 10 estações ~45 · 🎬 final, voto de novo e "Quem é o Cronobô?" 7 · 🏆 **Grande final do museu** individual 10 · pódio 5. A missão tradicional depois da largada sai; entra o Grande final do museu (a visita já é a tarefa).
- **Nota (quando for aula avaliativa):** só o que é individual e igual nos dois modos: **interações das 10 salas (50%) + Grande final do museu (50%)**, convertido para 0 a 10 junto com a 📝 Aula avaliativa da conversa 03 (uma conta de nota só). **Não contam para a nota** (só para o placar): ler em voz alta, voto do gancho, rapidez. Quem chega atrasado termina as salas perdidas no modo 🎒 depois da largada.
- **Respostas guardadas por aluno** (cada interação), para o Diário, o relatório e a nota.
- **Apostila do 9º:** as plaquinhas **são** o "💡 Para começar" da apostila (um texto só); a apostila do 9º (piloto) é feita nesta conversa, junto com a visita.

## ✅ Decisão do professor (29/11/2026, 23h42): vídeo e visita JUNTOS, como o 🚂 Trem
Cada sala é uma **estação**: 🎬 o trecho do vídeo daquela época → 📖 plaquinha (mais curta, 2 ou 3 frases que completam o vídeo, sem repetir a narração) → 👆 interação → 🃏 figurinha → 🗺️ mapa.
Abertura do vídeo antes da Sala 1; final do vídeo (virada, "Onde eu uso", amanhecer) antes do voto de novo e do "Quem é o Cronobô?".
**Um vídeo só no YouTube**, tocado em capítulos (início e fim de cada trecho); a Aula ao vivo para sozinha no fim do trecho. Os tempos vêm da 🏭 Produção 2.0 quando o vídeo fechar.
Trechos (pelas cenas do roteiro): abertura 1–3 · S1 4–5 · S2 6 · S3 7–9 · S4 10–11 · S5 12 · S6 13–14 · S7 15 · S8 16–17 · S9 18 · S10 19 e 21 · final 20, 22, 23 (conferir com as 24 cenas do vídeo final).
Motor feito uma vez só (`js/museu.js`, novo) e conteúdo por série em dados (o 9º é o piloto; 6º a 8º só acrescentam dados).

## 1. O caminho da leitura (engrenagem que já existe: palco, roleta, Modo Helena, pergunta, pincel)
🚦 Sala de espera → 🎣 **voto do gancho** "Uma máquina pode pensar?" (T1/T1b) → 🗺️ **mapa** com "📍 você está aqui" (T2) →
em cada uma das 10 salas: 📖 **plaquinha** lida pelo sorteado da 🎡 roleta (T3) → 👆 **interação da sala** (cada sala uma diferente; T4–T7) → 🃏 **figurinha** do pioneiro (T8) → 🗺️ mapa de novo (sala acesa, peça no peito, relógio andando) →
no fim: 🎣 **voto de novo** e o gráfico **antes × depois** (T9) → ❓ **"Quem é o Cronobô?"** (T10) → volta à sala de espera / 🏁 largada.

- **Projetor:** cenário de museu (parede vinho, holofote, piso de tábuas, molduras douradas), vitrine com a **foto real** da máquina, o pioneiro em **ilustração** (nunca foto de rosto), plaquinha de latão, "🌎 Onde eu uso isso?" logo embaixo, mini mapa no canto, 🕛 relógio do museu (meia-noite → 8h), 🧩 peças do Cronobô.
- **Tela do aluno:** a mesma plaquinha (slide 1280 × 720, como hoje) e, na hora da interação, os botões na tela dele; na hora da resposta, todos olham para o projetor (lista de quem acertou e errou, com nomes, regra de 23/11).
- **1 tela (duplicado) e 2 telas (estendido):** igual à leitura guiada de hoje. Com 2 telas, o monitor do professor fica no modo apresentador (T11): prévia, etapas da sala (📖 → 👆 → 🃏 → 🗺️), 👥 A turma agora e o botão ✅ Resposta (só ele vê).
- **🌟 Modo Helena:** a roleta cai num aluno do Modo Helena → ele vira **maestra/maestro** e toca em quem vai ler (T12; mesma regra de 27/11, masculino/feminino pelo avatar). Nas interações, ele recebe a versão com figura grande e 2 opções.
- **Palavras explicadas:** pontilhadas na plaquinha (o professor clica e abre para todos, regra de 20/11). Lista proposta: programa, rede neural, aprendizado de máquina, peso, supercomputador, base de dados, aprendizado profundo, Transformer, atenção, alucinação, fonte confiável.
- **Sons (indispensáveis):** "vuuum" da porta do tempo ao entrar na sala (um por época, como no vídeo), clec da roleta, plim da figurinha, pling-plong da interação, tan-dam da resposta, badalada do relógio a cada sala.

## 2. As 10 salas
| Sala | Peça do Cronobô | Plaquinha (só fatos ✅ de `ia-fontes.md`) | 👆 Interação (diferente em cada sala) | ✅ Resposta | 🌎 Onde eu uso isso? | 📷 Foto real na vitrine |
|---|---|---|---|---|---|---|
| 1 · 1843 Engrenagens | 🗂️ PROGRAMA | Babbage, Máquina Analítica nunca construída inteira; notas da Ada = primeiro programa publicado; o alerta (T3) | Tocar nos 3 ❓ da vitrine (engrenagem, cartão perfurado, notas da Ada) e abrir o "💡 Você sabia?" (T4) | abrir os 3 (+5) | o despertador toca porque um programa manda | Parte da Máquina Analítica montada · Science Museum · Mrjohncummings · **CC BY-SA 2.0** ✅ |
| 2 · 1943 Neurônio | ⚡ NEURÔNIO | McCulloch e Pitts; soma + limite; tudo ou nada | **Acenda a lâmpada:** ligar/desligar 3 entradas até a soma passar do limite | soma ≥ limite (2) | a rede neural que reconhece a sua voz | sem máquina: desenho do neurônio (ideia abstrata) |
| 3 · 1950 Jogo da imitação | 💬 PERGUNTA | Turing, o jogo, a previsão dos 70%, a objeção de Lady Lovelace; **e a pegadinha:** Turing imaginou a máquina demorando e até errando uma conta de propósito, para parecer gente | **Humano ou máquina?** O aluno é o juiz (T5) | **A** (demorou 30 s e errou: 105 621; o certo é 105 721) | o "Não sou um robô" dos sites é um teste ao contrário | Pilot ACE (projeto de Turing) · Science Museum · ⏳ conferir licença da foto exata |
| 4 · 1956 Batismo | 🏷️ NOME: IA | Proposta de 1955 (McCarthy e mais três), encontro de 1956 em Dartmouth | **Arraste o crachá 1956** para a linha do tempo (T6) | entre 1950 e 1958 | todo "IA" que você vê num app | ⏳ foto do prédio de Dartmouth (lugar, sem pessoas) |
| 5 · 1958 Perceptron | 🔁 EXEMPLOS | Rosenblatt; aprende com exemplos; pesos | **Ensine a máquina:** 3 cartões; ela chuta, o aluno marca ✔/✘ e vê o botão de peso girar | marcar certo os 3 | o filtro de spam aprende com exemplos de golpe | Mark I Perceptron · Marinha dos EUA · **domínio público** ✅ (legenda: construído por volta de 1959–1960) |
| 6 · Inverno | (nenhuma: o Cronobô congela) | Invernos (1974–1980 e fim dos anos 1980); Karen Spärck Jones: palavra rara vale mais; Hinton, LeCun e Bengio não desistiram | **Palavra rara:** na busca "a máquina de engrenagens de Babbage", tocar na palavra que mais ajuda o buscador | "Babbage" | no buscador, use a palavra mais específica | máquina Lisp CADR · MIT Museum · ⏳ conferir licença |
| 7 · 1997 Xadrez | ♞ ESTRATÉGIA | Deep Blue x Kasparov (1996 4–2; 1997 3½–2½; ~200 milhões de posições/s); só sabia xadrez | **Qual máquina é desta época?** (3 fotos; T7) | Deep Blue | o adversário nos jogos do celular | Deep Blue · Computer History Museum · James the photographer · **CC BY 2.0** ✅ |
| 8 · 2009–2012 Dados | 👁️ OLHOS | Fei-Fei Li, ImageNet (2009), o salto de 2012; camadas; Prêmio Turing 2018 | **Etiquete as fotos** como no ImageNet (gato, cachorro, banana, carro) | cada etiqueta no lugar | desbloquear pelo rosto, a câmera que reconhece objetos | data center (já no portal, `img/fotos/data-center.webp`) ✅ |
| 9 · 2017 Atenção | 🔦 ATENÇÃO | Transformer (Google, 2017); o exemplo do "banco" | **Ligue o fio:** qual palavra mostra de qual banco a frase fala? (T11) | "dinheiro" (e "praça" na outra frase) | tradutor e corretor do teclado | ⏳ TPU do Google (Wikimedia) ou ficar sem foto |
| 10 · 2022 → Agora | (ele fala!) | assistentes que conversam (fim de 2022; 1 milhão em 5 dias); a IA erra: alucinação; confira a fonte | **Confira a fonte:** o Cronobô diz 3 frases; tocar na alucinação ("Ada Lovelace inventou o celular em 1843") | a frase da Ada | sempre que usar um assistente de IA, conferir | celular (foto livre ⏳) |

- **Figurinhas (10):** Ada · McCulloch e Pitts · Turing · McCarthy · Rosenblatt · Karen Spärck Jones · Kasparov × Deep Blue · Fei-Fei Li · "Equipe do Transformer" (sem rosto: o holofote) · "Você" (a próxima peça). Com as 10, a **figurinha dourada do Cronobô**. Ficam no 🃏 álbum que já existe.
- **Pontos:** +10 quem lê (como hoje), +5 por interação certa, +5 por figurinha, +5 pelos dois votos do gancho. Entram no 📖 XP da leitura (placar, pódio, rei da sala).

## 3. 🎣 O gancho e a revelação
- **Antes (sala de espera):** "Uma máquina pode pensar?" 🤖 Sim · 🙅 Não · 🤔 Depende (sem resposta errada). O voto fica guardado.
- **Depois (fim da visita):** a mesma pergunta; o projetor mostra **antes × depois** (T9) e o Cronobô lembra que o próprio Turing achou a pergunta escorregadia e a trocou por um jogo.
- **❓ Quem é o Cronobô? (T10):** pergunta-revelação para quem não percebeu: cada peça do peito dele se liga por um fio a um app do celular (programa → todo app; pergunta → o assistente que conversa; exemplos → o vídeo recomendado; estratégia → o adversário do jogo; olhos → desbloquear pelo rosto; atenção → tradutor e corretor; neurônio → reconhecer a sua voz; nome IA → o "IA" nos apps). Fecho: "O Cronobô é a IA de hoje." Fica antes do 🏁.

## 4. BNCC (9º ano) · entra como atualidade (decisão de 29/11)
- **EF09CO10** (avaliar a veracidade, a credibilidade e a relevância da informação): Sala 10, "Confira a fonte" (alucinação).
- **EF09CO07** (avaliar aplicações e implicações das tecnologias digitais): "Onde eu uso isso?" de cada sala + "Quem é o Cronobô?".
- **EF09CO08** (distribuição desigual de recursos de computação: equidade, acesso e poder): proposta, pergunta no fim da Sala 8 ou 10: "Treinar uma IA precisa de muitos dados e de computadores enormes (data center). Quem consegue fazer isso?" (precisa de fato verificado antes de entrar).
- Textos conferidos em 2 fontes secundárias (Profez e computacional.com.br); o **PDF oficial** do Parecer CNE/CEB nº 2/2022 no gov.br pediu um código anti-robô e não abriu daqui: confirmar no PDF antes de publicar.

## 5. Controles no painel (regra de 28/11), com padrão ⭐
🏛️ Visita ao museu: ligada ⭐ / leitura comum · Interações: todas as salas ⭐ / só salas ímpares (visita expressa) · Gancho: ligado ⭐ / desligado · Figurinhas: ligadas ⭐ · Automático (avança sozinho depois da resposta) / manual ⭐ · Sons ligados ⭐.

## 6. Fatos novos que entram (precisam ir para `ia-fontes.md` com ✅ antes de construir)
1. Turing (1950), o exemplo do artigo: "Add 34957 to 70764" → pausa de cerca de 30 s → "105621" (resposta errada de propósito). Fonte: o próprio artigo, *Computing Machinery and Intelligence*, *Mind*, 1950 (conferido numa transcrição; falta a 2ª fonte).
2. CAPTCHA = "teste de Turing público e automático para diferenciar computadores e humanos" (para o "Onde eu uso" da Sala 3). ⏳
3. Pilot ACE: computador construído a partir do projeto de Turing, em funcionamento em 1950, hoje no Science Museum. ⏳ (2ª fonte e licença da foto)
4. Licenças: Máquina Analítica (CC BY-SA 2.0) ✅, Deep Blue (CC BY 2.0) ✅, Mark I Perceptron (domínio público) ✅; Pilot ACE, Dartmouth, CADR, TPU e celular ⏳. As fotos são baixadas depois (o servidor do Claude não acessa o Wikimedia; da última vez foi pelo Chrome do professor).

## 7. ⚠️ Ponto de atenção: o tempo
10 salas × (plaquinha ~1,5 min + interação ~1,5 min + figurinha ~0,3 min) ≈ **35 min**, mais que os 15 min da leitura guiada na faixa padrão. Proposta: na aula especial, a visita **é** a aula (vinheta + vídeo 11 min + visita ~35 min + pódio). Alternativa: "visita expressa" (interação só em 5 salas, ~25 min). Decisão do professor.

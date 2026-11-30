/* ============================================================
   ATIVIDADES — ⭐ Aula especial "Quem inventou a IA?" · 9º ano · modelo 🧭 Aula Expedição (30/11/2026)
   Mundo: 🏛️ Museu da Inteligência Artificial, com o robô Cronobô (o mesmo do vídeo).
   Cada estação (tipo "expedicao") = 🎬 trecho do vídeo → 📖 plaquinha (campo "texto"; o 💡 Para começar é o texto curto da leitura guiada) → 👆 interação → 🃏 figurinha.
   Fatos: só os ✅ de ferramentas/aula_especial/ia-fontes.md. Tempos do vídeo: PROVISÓRIOS (null) até a 🏭 Produção 2.0 mandar os finais.
   Nota (aula avaliativa, decisão de 30/11): interações das 10 salas 50% + Desafio final 50% (conversão pela 📝 Aula avaliativa).
   Professor Welington Laignier · Portal da Informática
   ============================================================ */
(function () {
  const P = window.PORTAL; P.expedicao = P.expedicao || {};
  const PECAS = [
    { ic: "🗂️", cor: "#f59e0b", nome: "PROGRAMA" }, { ic: "⚡", cor: "#22c55e", nome: "NEURÔNIO" }, { ic: "💬", cor: "#3b82f6", nome: "PERGUNTA" },
    { ic: "🏷️", cor: "#a855f7", nome: "NOME: IA" }, { ic: "🔁", cor: "#ec4899", nome: "EXEMPLOS" }, { ic: "♞", cor: "#ef4444", nome: "ESTRATÉGIA" },
    { ic: "👁️", cor: "#06b6d4", nome: "OLHOS" }, { ic: "🔦", cor: "#eab308", nome: "ATENÇÃO" }];
  const FIG = {
    f1: { nome: "Ada Lovelace", ano: "⚙️ 1843 · Londres", img: "pioneiros/ada.webp", txt: "Escreveu notas consideradas o primeiro programa de computador publicado.", peca: PECAS[0] },
    f2: { nome: "McCulloch e Pitts", ano: "⚡ 1943", img: "pioneiros/mcculloch.webp", txt: "Descreveram o neurônio artificial com matemática: soma e limite.", peca: PECAS[1] },
    f3: { nome: "Alan Turing", ano: "💬 1950", img: "pioneiros/turing.webp", txt: "Trocou a pergunta “máquinas pensam?” pelo jogo da imitação.", peca: PECAS[2] },
    f4: { nome: "John McCarthy", ano: "🏷️ 1955–1956", img: "pioneiros/mccarthy.webp", txt: "Escreveu, com mais três colegas, o convite com o nome “inteligência artificial”.", peca: PECAS[3] },
    f5: { nome: "Frank Rosenblatt", ano: "🔁 1958", img: "pioneiros/rosenblatt.webp", txt: "Criou o Perceptron, que aprendia com exemplos.", peca: PECAS[4] },
    f6: { nome: "Karen Spärck Jones", ano: "❄️ 1972", img: "pioneiros/karen.webp", txt: "Mostrou que, numa busca, a palavra rara vale mais. Não parou no inverno.", extra: "❄️ quem não desistiu" },
    f7: { nome: "Garry Kasparov × Deep Blue", ano: "♞ 1997 · Nova York", img: "pioneiros/kasparov.webp", txt: "O campeão mundial perdeu a revanche para o supercomputador da IBM.", peca: PECAS[5] },
    f8: { nome: "Fei-Fei Li", ano: "👁️ 2009", img: "pioneiros/feifei.webp", txt: "Liderou o ImageNet: milhões de imagens com etiquetas.", peca: PECAS[6] },
    f9: { nome: "Equipe do Transformer", ano: "🔦 2017", emoji: "🔦", txt: "Pesquisadores do Google: cada palavra presta atenção nas outras.", peca: PECAS[7] },
    f10: { nome: "Você!", ano: "📱 de 2022 até hoje", emoji: "🧑‍💻", txt: "Quem confere o que a IA responde. A próxima peça pode ser a sua.", extra: "🔎 quem confere a fonte" }
  };
  Object.keys(FIG).forEach(k => FIG[k].id = k);
  P.expedicao["informatica-9ano-ia"] = {
    nome: "🏛️ Museu da IA", videoId: "XHfPyHCTfO4",   // vídeo do 9º (🏭 Produção 2.0, 30/11; também em js/historia.js › P.videosMissao)
    salas: [["⚙️", "1843", "Engrenagens"], ["⚡", "1943", "Neurônio"], ["💬", "1950", "Jogo da Imitação"], ["🏷️", "1956", "Batismo"], ["🔁", "1958", "Perceptron"],
      ["❄️", "1974–1990", "Inverno"], ["♞", "1997", "Xadrez"], ["🖼️", "2009–2012", "Dados"], ["🔦", "2017", "Atenção"], ["📱", "2022 →", "Agora"]].map(([ic, ano, nome]) => ({ ic, ano, nome })),
    pecas: PECAS,
    figurinhas: Object.keys(FIG).map(k => FIG[k])
  };
  // capítulos: NÃO usados no formato padrão (30/11: o vídeo passa inteiro antes da leitura). Se um dia houver, preencher ini/fim (segundos). Trechos pelas cenas do roteiro: abertura 1–3 · S1 4–5 · S2 6 · S3 7–9 · S4 10–11 · S5 12 · S6 13–14 · S7 15 · S8 16–17 · S9 18 · S10 19 e 21 · final 20, 22, 23
  const V = n => ({ ini: null, fim: null, cenas: ["4–5", "6", "7–9", "10–11", "12", "13–14", "15", "16–17", "18", "19, 21"][n - 1] });
  const E = (n, o) => Object.assign({ tipo: "expedicao", k: "estacao", mundo: "informatica-9ano-ia", sala: n, fig: "f" + n, figurinha: FIG["f" + n], video: V(n) }, o);

  P.registrarAtividades("informatica-9ano-ia", {
    ae: {
      pratica: [
        { tipo: "expedicao", k: "voto", mundo: "informatica-9ano-ia", titulo: "🎣 Antes da visita", pergunta: "Uma máquina pode pensar?", hora: "00:00",
          sub: "Não tem resposta errada agora. No fim da visita você vota de novo. 👀",
          opcoes: [{ ic: "🤖", t: "Sim, pode", cor: "#16a34a" }, { ic: "🙅", t: "Não, nunca", cor: "#dc2626" }, { ic: "🤔", t: "Depende", cor: "#d97706" }],
          explicacao: "Guarde o seu voto: o próprio Alan Turing achou essa pergunta escorregadia e, em 1950, trocou-a por um jogo. Você vai ver na Sala 3." }
      ],
      basico: [
        E(1, { titulo: "Sala 1 · Londres · 1843", texto: "A Máquina Analítica de Charles Babbage <strong>nunca foi construída inteira</strong>: só um pedaço de teste, que hoje está no Science Museum, um museu de Londres. Para dizer à máquina o que fazer, a ideia era usar <strong>cartões perfurados</strong>: cada fileira de furos era uma ordem. Ada Lovelace escreveu notas com uma lista de passos para a máquina seguir; por isso ela é lembrada pelo primeiro <strong>programa</strong> de computador publicado. E avisou: a máquina não cria nada sozinha, <strong>só faz o que a gente manda</strong>.", hora: "00:20", pecasAntes: 0,
          vitrine: { img: "fotos/maquina-analitica.webp", cred: "Foto real: modelo de teste da Máquina Analítica, a parte que Babbage chegou a montar · Science Museum, Londres · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O despertador do celular toca na hora certa porque um <b>programa</b> manda: ele segue os passos, sem pensar.",
          int: { tipo: "descobrir", titulo: "👆 Toque nos 3 ❓ da vitrine e descubra cada peça", sub: "Cada ❓ abre um “Você sabia?”.",
            itens: [
              { nome: "As engrenagens", img: "fotos/maquina-analitica.webp", texto: "A Máquina Analítica era uma calculadora de <b>engrenagens</b>, toda mecânica. Ela <b>nunca foi construída inteira</b>: só um pedaço de teste, que hoje está no Science Museum, em Londres." },
              { nome: "O cartão perfurado", img: "pioneiros/cartao.webp", texto: "Este é um <b>cartão perfurado</b>: cada fileira de furos era uma ordem. Era assim que se “escrevia” um <b>programa</b> para a máquina." },
              { nome: "As notas da Ada", ic: "📜", texto: "Ada Lovelace escreveu <b>notas</b> com uma lista de passos para a máquina seguir: o primeiro <b>programa</b> publicado. E avisou: a máquina <b>só faz o que a gente manda</b>." }] },
          explicacao: "Ada Lovelace (1843) escreveu o primeiro programa publicado, para a Máquina Analítica de Babbage, e avisou que a máquina só faz o que mandamos." }),

        E(2, { titulo: "Sala 2 · 1943", texto: "Warren McCulloch e Walter Pitts descreveram um <strong>neurônio artificial</strong> com matemática. Ele recebe sinais de entrada, e cada sinal vale <strong>1</strong> (ligado) ou <strong>0</strong> (desligado). O neurônio <strong>soma</strong> os sinais. Se a soma <strong>chegar ao limite</strong>, a lâmpada acende (1). Se não chegar, fica apagada (0). É tudo ou nada.", hora: "01:00", pecasAntes: 1,
          vitrine: { img: "pioneiros/neuronio.webp", cred: "Desenho: o neurônio artificial (uma ideia feita de matemática, não uma máquina)" },
          onde: "As <b>redes neurais</b> (muitos neurônios artificiais ligados) estão no celular, por exemplo para reconhecer a sua voz no assistente.",
          int: { tipo: "lampada", titulo: "⚡ Acenda a lâmpada do neurônio",
            rodadas: [
              { limite: 2, quer: "acesa", pedido: "ligue as entradas (1) até a lâmpada <b>acender</b>. O limite é 2.", erro: "A lâmpada só acende quando a soma chega ao limite (2)." },
              { limite: 3, quer: "acesa", ini: [1, 0, 0], pedido: "agora o limite subiu para 3. Faça a lâmpada <b>acender</b> de novo.", erro: "Com limite 3, a soma precisa chegar a 3: ligue as três entradas." }] },
          explicacao: "O neurônio artificial soma as entradas (cada uma vale 1 ou 0). Se a soma chega ao limite, acende (1); se não, fica apagado (0)." }),

        E(3, { titulo: "Sala 3 · 1950", texto: "No jogo da imitação de Alan Turing, um juiz conversa <strong>por escrito</strong> com dois participantes escondidos: uma pessoa e uma máquina. No exemplo do artigo dele, o juiz pede a conta <strong>34 957 + 70 764</strong>. A resposta vem depois de uns <strong>30 segundos</strong> e está <strong>errada</strong>: 105 621 (o certo é 105 721). Muita gente entende isso como um truque: uma máquina que <strong>demora e erra</strong> parece mais com gente.", hora: "01:40", pecasAntes: 2,
          vitrine: { img: "fotos/pilot-ace.webp", cred: "Foto real: parte do Pilot ACE, computador construído a partir do projeto de Alan Turing · Science Museum, Londres · foto de Robert-brook · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O “<b>Não sou um robô</b>” dos sites (o CAPTCHA) separa pessoas de programas, como no jogo de Turing; só que quem julga é o próprio computador.",
          int: { tipo: "escolher", layout: "porta", titulo: "🕵️ Você é o juiz: quem é a máquina?",
            sub: "O juiz pediu: <b>34 957 + 70 764</b>. Leia as respostas e toque na porta da máquina.",
            opcoes: [
              { letra: "A", t: "(uns 30 segundos de silêncio…) “105 621.”", ok: true },
              { letra: "B", t: "“Conta grande… peraí, deixa eu fazer com calma. Dá 105 721.”", why: "Releia a plaquinha: no exemplo de Turing, a resposta demora uns 30 segundos e vem ERRADA (105 621). Uma máquina que demora e erra parece mais com gente." }] },
          explicacao: "No exemplo do artigo de Turing (1950), a resposta à conta demora uns 30 segundos e vem errada: 105 621 (o certo é 105 721). Muita gente entende isso como um truque para a máquina parecer gente." }),

        E(4, { titulo: "Sala 4 · Dartmouth · 1956", texto: "O nome <em>Artificial Intelligence</em> (<strong>inteligência artificial</strong>, a <strong>IA</strong>) apareceu num convite escrito em <strong>1955</strong> por John McCarthy e mais três colegas. O encontro aconteceu no verão de <strong>1956</strong>, na Faculdade de Dartmouth, nos Estados Unidos, e é considerado o nascimento da área.", hora: "02:20", pecasAntes: 3,
          vitrine: { ic: "🏫", cred: "O encontro de 1956 foi na Faculdade de Dartmouth, nos Estados Unidos: aqui, o crachá do nome novo." },
          onde: "Todo “IA” que você vê num app, num jogo ou na TV vem do nome criado para o encontro de 1956.",
          int: { tipo: "escolher", layout: "linha", titulo: "🗓️ Ponha o crachá no lugar certo da linha do tempo",
            cracha: "<span class=\"exp-cracha\">🏷️ 1956 · nasce o nome “inteligência artificial”</span>", valor: "1956",
            linha: ["1843", "?", "1943", "?", "1950", "?", "1958", "?", "1997"], certo: 5,
            erro: "Olhe os anos: 1956 vem depois de 1950 e antes de 1958." },
          explicacao: "O convite com o nome “inteligência artificial” foi escrito em 1955 por McCarthy e mais três colegas; o encontro foi no verão de 1956, em Dartmouth: entre 1950 (Turing) e 1958 (Perceptron)." }),

        E(5, { titulo: "Sala 5 · 1958", texto: "O Perceptron de Frank Rosenblatt <strong>aprendia com exemplos</strong>, em vez de receber todas as regras prontas. Ele dava um palpite. Errou? Os <strong>pesos</strong> eram ajustados. Acertou? Tudo ficava como estava. O peso é o quanto cada sinal conta, como o botão de volume de cada um. Aprender com exemplos assim se chama <strong>aprendizado de máquina</strong>.", hora: "03:00", pecasAntes: 4,
          vitrine: { img: "fotos/mark1-perceptron.webp", cred: "Foto real: o Mark I Perceptron, a máquina feita com a ideia de Rosenblatt (por volta de 1959–1960), na figura do manual de operação · Wikimedia Commons · domínio público" },
          onde: "O filtro de <b>spam</b> do e-mail aprende com exemplos de golpes.",
          int: { tipo: "ensinar", titulo: "🔁 Ensine a máquina com exemplos", sub: "A máquina dá um palpite. Diga se ela <b>acertou</b> ou <b>errou</b>: é assim que os pesos são ajustados.",
            cartoes: [{ fig: "⭕", nome: "círculo", palpite: "quadrado" }, { fig: "🟥", nome: "quadrado", palpite: "quadrado" }, { fig: "🔺", nome: "triângulo", palpite: "círculo" }] },
          explicacao: "O Perceptron dava um palpite; se errava, os pesos eram ajustados; se acertava, tudo ficava como estava. É o aprendizado de máquina: aprender com exemplos." }),

        E(6, { titulo: "Sala 6 · os invernos da IA", texto: "Duas vezes faltou dinheiro e interesse para a pesquisa: mais ou menos de 1974 a 1980 e de novo no fim dos anos 1980. São os <strong>invernos da IA</strong>. Mesmo assim, teve gente que não parou. Em 1972, Karen Spärck Jones mostrou que, numa busca, a <strong>palavra rara vale mais</strong> que as palavras comuns, como \"a\", \"de\" e \"o\". E Geoffrey Hinton, Yann LeCun e Yoshua Bengio continuaram estudando as redes neurais quando quase ninguém acreditava nelas.", hora: "03:40", pecasAntes: 5,
          vitrine: { img: "fotos/cadr-lisp.webp", cred: "Foto real: os fios por dentro de uma máquina Lisp (CADR), computador de pesquisa em IA do fim dos anos 1970 · MIT Museum · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "No buscador, use a <b>palavra mais específica</b>: ela ajuda mais que as palavras comuns.",
          int: { tipo: "escolher", titulo: "🔎 Palavra rara vale mais", sub: "Alguém buscou: <b>“a máquina de engrenagens de Babbage”</b>. Toque na palavra que <b>mais ajuda</b> o buscador a achar o texto certo.",
            opcoes: [{ t: "a", why: "“a” aparece em quase todo texto: é palavra comum, ajuda pouco." }, { t: "máquina", why: "“máquina” aparece em muitos textos. Procure a palavra mais rara." },
              { t: "de", why: "“de” aparece em quase todo texto: é palavra comum, ajuda pouco." }, { t: "engrenagens", why: "Boa, mas ainda aparece em textos de relógio, bicicleta… Tem uma mais rara." },
              { t: "de", why: "“de” aparece em quase todo texto: é palavra comum, ajuda pouco." }, { t: "Babbage", ok: true }] },
          explicacao: "Karen Spärck Jones (1972): numa busca, a palavra rara vale mais. “Babbage” aparece em poucos textos, então é a que mais ajuda a achar o certo." }),

        E(7, { titulo: "Sala 7 · Nova York · 1997", texto: "Em 1996, o campeão mundial Garry Kasparov venceu o <strong>Deep Blue</strong>, um <strong>supercomputador</strong> da IBM, por 4 a 2. Na revanche, em maio de 1997, em Nova York, a máquina ganhou: 3½ a 2½. O Deep Blue era formado por <strong>dois armários pretos</strong> cheios de processadores e analisava cerca de <strong>200 milhões de posições por segundo</strong>. Mas só sabia jogar xadrez.", hora: "04:20", pecasAntes: 5,
          vitrine: { img: "fotos/deep-blue.webp", cred: "Foto real: um dos dois armários do Deep Blue · Computer History Museum, EUA · foto de James the photographer · Wikimedia Commons · CC BY 2.0" },
          onde: "O adversário dos jogos em que você joga contra o computador.",
          int: { tipo: "escolher", layout: "carta", titulo: "♞ Qual máquina venceu o campeão em 1997?", sub: "Use a plaquinha: como era o Deep Blue?",
            opcoes: [{ img: "fotos/maquina-analitica.webp", t: "Engrenagens de metal", why: "Essa é a Máquina Analítica, de 1843." },
              { img: "fotos/deep-blue.webp", t: "Armários pretos de supercomputador", ok: true },
              { ic: "📱", t: "Celular", why: "Em 1997 não existia celular com IA assim. O Deep Blue era um supercomputador." }] },
          explicacao: "O Deep Blue, supercomputador da IBM formado por dois armários pretos, venceu Kasparov em 1997 (3½ a 2½). Analisava cerca de 200 milhões de posições por segundo, mas só sabia jogar xadrez." }),

        E(8, { titulo: "Sala 8 · 2009 a 2012", texto: "A equipe da professora Fei-Fei Li juntou milhões de imagens, cada uma com uma <strong>etiqueta</strong> dizendo o que aparece nela (gato, carro, banana…). Era o <strong>ImageNet</strong>, pronto em <strong>2009</strong>. Com esses exemplos, em 2012 uma rede neural do laboratório de Hinton deu um salto em reconhecer imagens. Redes com muitas camadas, uma depois da outra, são o <strong>aprendizado profundo</strong>. Em 2018, Hinton, LeCun e Bengio ganharam o Prêmio Turing, chamado de \"Nobel da computação\".", hora: "05:00", pecasAntes: 6,
          vitrine: { img: "img/fotos/data-center.webp", cred: "Foto real: o corredor de um data center, onde as redes neurais são treinadas · PiDatacenters · Wikimedia Commons · CC BY-SA 4.0" },
          onde: "O celular que <b>desbloqueia pelo rosto</b> e a câmera que reconhece objetos.",
          int: { tipo: "etiquetar", titulo: "🏷️ Etiquete as fotos, como no ImageNet", sub: "Cada exemplo precisa de uma <b>etiqueta</b> com o nome do que aparece nele.",
            etiquetas: ["gato", "cachorro", "banana", "carro"],
            itens: [{ fig: "🐱", r: "gato" }, { fig: "🚗", r: "carro" }, { fig: "🍌", r: "banana" }, { fig: "🐶", r: "cachorro" }] },
          explicacao: "O ImageNet (2009) juntou milhões de imagens, cada uma com uma etiqueta. Com esses exemplos, as redes neurais aprenderam a reconhecer imagens." }),

        E(9, { titulo: "Sala 9 · 2017", texto: "Em 2017, pesquisadores do Google apresentaram o <strong>Transformer</strong>. Nele, cada palavra presta <strong>atenção</strong> nas outras da frase para descobrir o sentido. \"Banco\" junto de \"praça\" é o banco de sentar. \"Banco\" junto de \"dinheiro\" é o banco onde se guarda dinheiro.", hora: "05:40", pecasAntes: 7,
          vitrine: { ic: "🔦", cred: "O Transformer é um programa (uma ideia), não uma máquina: aqui, o holofote da atenção." },
          onde: "O <b>tradutor</b> e o <b>corretor</b> do teclado entendem a palavra pelo resto da frase.",
          int: { tipo: "escolher", titulo: "🔦 Ligue o fio da atenção", sub: "Frase: <b>“Fui ao BANCO sacar dinheiro.”</b> Toque na palavra que mostra de <b>qual banco</b> a frase fala.",
            opcoes: [{ t: "Fui", why: "“Fui” não diz que tipo de banco é." }, { t: "ao", why: "“ao” não diz que tipo de banco é." }, { t: "sacar", why: "Quase! Mas qual palavra diz o que vai ser sacado?" }, { t: "dinheiro", ok: true }] },
          explicacao: "No Transformer (2017), cada palavra presta atenção nas outras. “Dinheiro” mostra que é o banco onde se guarda dinheiro, não o banco da praça." }),

        E(10, { titulo: "Sala 10 · de 2022 até hoje", texto: "No fim de 2022, chegaram ao público os <strong>assistentes de IA</strong> que conversam com a gente; um deles juntou 1 milhão de usuários em 5 dias. Mas a IA pode errar: às vezes ela <strong>inventa</strong> uma resposta que parece certa. Isso se chama <strong>alucinação</strong>. A regra de ouro: a IA ajuda, mas <strong>quem confere é você</strong>, numa <strong>fonte confiável</strong>.", hora: "06:20", pecasAntes: 8,
          vitrine: { ic: "📱", cred: "A IA de hoje cabe no bolso: está no celular, nos apps que você usa." },
          onde: "Sempre que usar um assistente de IA para um trabalho, <b>confira</b> a resposta numa fonte confiável.",
          int: { tipo: "escolher", titulo: "🚨 Confira a fonte!", sub: "O Cronobô, empolgado, falou três frases. Uma é uma <b>alucinação</b>. Toque nela.",
            opcoes: [{ t: "“O Deep Blue venceu Kasparov em 1997.”", why: "Essa é verdade: está na Sala 7." },
              { t: "“Ada Lovelace inventou o celular em 1843.”", ok: true },
              { t: "“O ImageNet ficou pronto em 2009.”", why: "Essa é verdade: está na Sala 8." }],
            layout: "frase" },
          explicacao: "Ada Lovelace escreveu o primeiro programa publicado (1843), mas não inventou o celular: a frase parece certa e é falsa. Isso é alucinação. Confira sempre numa fonte confiável." }),

        { tipo: "expedicao", k: "voto", mundo: "informatica-9ano-ia", titulo: "🎣 Depois da visita", pergunta: "E agora: uma máquina pode pensar?", hora: "07:40", pecasAntes: 8, antes: "ae-pratica-1",
          sub: "Vote de novo. No projetor, a turma compara o antes e o depois.",
          opcoes: [{ ic: "🤖", t: "Sim, pode", cor: "#16a34a" }, { ic: "🙅", t: "Não, nunca", cor: "#dc2626" }, { ic: "🤔", t: "Depende", cor: "#d97706" }],
          explicacao: "Mudou de ideia? Tudo bem: pensar de novo depois de aprender é o que os cientistas fazem." },

        { tipo: "expedicao", k: "revelacao", mundo: "informatica-9ano-ia", titulo: "❓ Quem é o Cronobô?", hora: "08:00", pecasAntes: 8,
          sub: "Toque em cada peça do peito dele e descubra onde ela está no seu celular.",
          itens: [
            { ic: "🗂️", peca: "PROGRAMA", cor: "#f59e0b", app: "Todo <b>app</b> é um programa" },
            { ic: "⚡", peca: "NEURÔNIO", cor: "#22c55e", app: "A rede neural que reconhece a sua <b>voz</b>" },
            { ic: "💬", peca: "PERGUNTA", cor: "#3b82f6", app: "O <b>assistente</b> que conversa" },
            { ic: "🏷️", peca: "NOME: IA", cor: "#a855f7", app: "O “<b>IA</b>” escrito nos apps" },
            { ic: "🔁", peca: "EXEMPLOS", cor: "#ec4899", app: "O filtro de <b>spam</b> que aprende" },
            { ic: "♞", peca: "ESTRATÉGIA", cor: "#ef4444", app: "O adversário do <b>jogo</b>" },
            { ic: "👁️", peca: "OLHOS", cor: "#06b6d4", app: "<b>Desbloquear</b> pelo rosto" },
            { ic: "🔦", peca: "ATENÇÃO", cor: "#eab308", app: "O <b>tradutor</b> e o corretor" }],
          fecho: "O Cronobô é a IA de hoje: cada peça dele já está no seu bolso. 🤖📱 E a próxima peça dessa história pode ser a sua.",
          explicacao: "O Cronobô representa a inteligência artificial de hoje: ela foi montada peça por peça, por muita gente, e está no celular." },

        { tipo: "escolha", titulo: "🏆 Desafio final do museu", desafioFinal: true,
          enunciado: "<p>Uma pergunta de cada sala. As respostas estão nas plaquinhas das salas (toque em “📖 Reler a plaquinha” em cada uma).</p>",
          perguntas: [
            { p: "🏛️ Sala 1: por que Ada Lovelace é lembrada?", opcoes: ["Por ter construído a Máquina Analítica inteira", "Pelo primeiro programa de computador publicado", "Por ter inventado o celular"], certo: 1 },
            { p: "🏛️ Sala 2: quando o neurônio artificial acende?", opcoes: ["Sempre que recebe um sinal", "Nunca: ele só fica apagado", "Quando a soma dos sinais chega ao limite"], certo: 2 },
            { p: "🏛️ Sala 3: no jogo da imitação, como o juiz conversa com os participantes?", opcoes: ["Por escrito, sem ver quem responde", "Olhando nos olhos de cada um", "Por telefone"], certo: 0 },
            { p: "🏛️ Sala 4: onde e quando nasceu o nome “inteligência artificial”?", opcoes: ["Em Londres, em 1843", "Em Nova York, em 1997", "No encontro de Dartmouth, em 1956 (o convite é de 1955)"], certo: 2 },
            { p: "🏛️ Sala 5: como o Perceptron aprendia?", opcoes: ["Recebendo todas as regras prontas", "Com exemplos: errou, ajusta os pesos", "Copiando a resposta do colega"], certo: 1 },
            { p: "🏛️ Sala 6: o que foram os invernos da IA?", opcoes: ["Épocas em que faltou dinheiro e interesse para a pesquisa", "Épocas em que os computadores congelaram de frio", "O nome de um jogo de 1974"], certo: 0 },
            { p: "🏛️ Sala 7: o Deep Blue venceu Kasparov em 1997. O que ele sabia fazer?", opcoes: ["Jogar xadrez e conversar com as pessoas", "Reconhecer o rosto do campeão", "Só jogar xadrez"], certo: 2 },
            { p: "🏛️ Sala 8: o que era o ImageNet?", opcoes: ["Milhões de imagens, cada uma com uma etiqueta", "Um celular de 2009", "Um jogo de xadrez"], certo: 0 },
            { p: "🏛️ Sala 9: no Transformer, como a máquina descobre de qual “banco” a frase fala?", opcoes: ["Escolhendo um sentido ao acaso", "Prestando atenção nas outras palavras da frase", "Perguntando ao usuário"], certo: 1 },
            { p: "🏛️ Sala 10: a IA respondeu algo que parece certo, mas é falso. Isso é… e o que eu faço?", opcoes: ["Normal: a IA nunca erra", "Um vírus: desligo o computador", "Alucinação: confiro numa fonte confiável"], certo: 2 }],
          explicacao: "A inteligência artificial foi construída por muita gente, de 1843 até hoje. E a regra de ouro: a IA ajuda, mas quem confere é você." }
      ],
      desafio: [],
      turbo: [],
      vf: [{ v: false, corrigir: { trecho: "foi construída inteira e funcionou em 1843", opcoes: ["foi construída inteira e funcionou em 1843", "nunca foi construída inteira"], certo: "nunca foi construída inteira" } },
        { v: true }, { v: true },
        { v: false, corrigir: { trecho: "e também conversar com as pessoas", opcoes: ["e também conversar com as pessoas", "e só isso"], certo: "e só isso" } },
        { v: true }]
    }
  });
})();

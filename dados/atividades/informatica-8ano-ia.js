/* ============================================================
   ATIVIDADES — ⭐ Aula especial "Quem inventou a IA?" · 8º ano · modelo 🧭 Aula Expedição (30/11/2026)
   Mundo: 🏛️ Museu da Inteligência Artificial, com o robô Cronobô (o mesmo mundo em todas as séries desta aula).
   História do 8º (a do vídeo AYEDPLsJXC0): à meia-noite, o Cronobô acha um celular esquecido com uma POSTAGEM VIRAL
   ("a IA foi inventada por um único gênio, numa única noite!"). Antes de compartilhar, ele INVESTIGA: cada sala do museu
   guarda uma PROVA (as 8 peças do peito dele). No fim, o veredito (FAKE!) e a REGRA DO DETETIVE.
   Linguagem do 8º: descontraída e segura, humor leve, um pouco mais de detalhe (invernos, placar do Deep Blue, pesos).
   BNCC: EF08CO11 (precisão e vieses das fontes) e EF08CO07 (compartilhar com responsabilidade) + Competência geral 5.
   Cada estação (tipo "expedicao") = 📖 plaquinha (campo "texto") → 👆 interação → 🃏 figurinha. O vídeo passa inteiro antes.
   Fatos: só os ✅ de ferramentas/aula_especial/ia-fontes.md. A postagem viral é inventada pela história (sempre como FAKE).
   Nota (📝 aula avaliativa): interações das 9 salas + 🤖 simulador 50% + 🏆 Grande final do museu 50% (js/avaliativa.js).
   Professor Welington Laignier · Portal da Informática
   ============================================================ */
(function () {
  const P = window.PORTAL; P.expedicao = P.expedicao || {};
  const MUNDO = "informatica-8ano-ia";
  const PECAS = [
    { ic: "🗂️", cor: "#f59e0b", nome: "PROGRAMA" }, { ic: "⚡", cor: "#22c55e", nome: "NEURÔNIO" }, { ic: "💬", cor: "#3b82f6", nome: "PERGUNTA" },
    { ic: "🏷️", cor: "#a855f7", nome: "NOME: IA" }, { ic: "🔁", cor: "#ec4899", nome: "EXEMPLOS" }, { ic: "♞", cor: "#ef4444", nome: "ESTRATÉGIA" },
    { ic: "👁️", cor: "#06b6d4", nome: "OLHOS" }, { ic: "🔦", cor: "#eab308", nome: "ATENÇÃO" }];
  const FIG = {
    f1: { nome: "Ada Lovelace", ano: "⚙️ 1843 · Londres", img: "pioneiros/ada.webp", txt: "Escreveu as notas consideradas o primeiro programa de computador publicado. E avisou: a máquina não cria nada sozinha.", peca: PECAS[0] },
    f2: { nome: "McCulloch e Pitts", ano: "⚡ 1943", img: "pioneiros/mcculloch.webp", txt: "Descreveram o neurônio artificial com matemática: um porteiro que soma os sinais e só abre se chegar ao limite.", peca: PECAS[1] },
    f3: { nome: "Alan Turing", ano: "💬 1950", img: "pioneiros/turing.webp", txt: "Perguntou se as máquinas podem pensar e propôs o jogo da imitação, o Teste de Turing.", peca: PECAS[2] },
    f4: { nome: "John McCarthy", ano: "🏷️ 1956 · Dartmouth", img: "pioneiros/mccarthy.webp", txt: "Escreveu, com mais três colegas, o convite do encontro que deu nome à área: inteligência artificial.", peca: PECAS[3] },
    f5: { nome: "Frank Rosenblatt", ano: "🔁 1958", img: "pioneiros/rosenblatt.webp", txt: "Apresentou o Perceptron, que aprendia com exemplos ajustando os pesos.", peca: PECAS[4] },
    f6: { nome: "Karen Spärck Jones", ano: "🔎 1972", img: "pioneiros/karen.webp", txt: "Criou a ideia de que, numa busca, a palavra rara vale mais. Os buscadores usam até hoje.", extra: "❄️ não parou no inverno" },
    f7: { nome: "Garry Kasparov × Deep Blue", ano: "♞ 1997 · Nova York", img: "pioneiros/kasparov.webp", txt: "Na revanche, o supercomputador da IBM venceu o campeão mundial de xadrez: 3½ a 2½.", peca: PECAS[5] },
    f8: { nome: "Fei-Fei Li", ano: "👁️ 2009", img: "pioneiros/feifei.webp", txt: "Liderou o ImageNet: milhões de fotos com etiqueta para as máquinas aprenderem a enxergar.", peca: PECAS[6] },
    f9: { nome: "Você, detetive!", ano: "📱 de 2022 até hoje", emoji: "🕵️", txt: "Quem checa antes de compartilhar. A próxima peça dessa história pode ter o seu nome.", peca: PECAS[7], extra: "🕵️ quem checa" }
  };
  Object.keys(FIG).forEach(k => FIG[k].id = k);
  P.expedicao[MUNDO] = {
    nome: "🏛️ Museu da IA", videoId: "AYEDPLsJXC0",   // vídeo do 8º (🏭 Produção 2.0, 30/11, 7:31); também em js/historia.js › P.videosMissao
    salas: [["⚙️", "1843", "Engrenagens"], ["⚡", "1943", "O porteiro"], ["💬", "1950", "Jogo da imitação"], ["🏷️", "1956", "O nome"], ["🔁", "1958", "Os pesos"],
      ["❄️", "invernos", "Quem não parou"], ["♞", "1997", "A revanche"], ["🖼️", "2009–2018", "Fotos e camadas"], ["📱", "2017 →", "Hoje"]].map(([ic, ano, nome]) => ({ ic, ano, nome })),
    pecas: PECAS,
    figurinhas: Object.keys(FIG).map(k => FIG[k])
  };
  const V = () => ({ ini: null, fim: null });   // o vídeo passa inteiro antes da leitura (formato padrão, 30/11)
  const E = (n, o) => Object.assign({ tipo: "expedicao", k: "estacao", mundo: MUNDO, sala: n, fig: "f" + n, figurinha: FIG["f" + n], video: V(n) }, o);

  P.registrarAtividades(MUNDO, {
    ae: {
      pratica: [
        { tipo: "expedicao", k: "voto", mundo: MUNDO, titulo: "🎣 Antes da investigação", pergunta: "Quem inventou a inteligência artificial?", hora: "00:00",
          sub: "Não tem resposta errada agora. No fim da investigação você vota de novo. 👀",
          opcoes: [{ ic: "🤖", t: "Um robô", cor: "#dc2626" }, { ic: "🧑‍🔬", t: "Um gênio, numa noite", cor: "#d97706" }, { ic: "👥", t: "Muita gente, em muitos anos", cor: "#16a34a" }],
          explicacao: "Guarde o seu voto: nas salas do museu você vai juntar as provas e descobrir se a postagem viral é fato ou fake." }
      ],
      basico: [
        E(1, { titulo: "Sala 1 · Londres · 1843", texto: "Charles Babbage projetou a <strong>Máquina Analítica</strong>, uma calculadora gigante de <strong>engrenagens</strong>. Ela <strong>nunca foi construída</strong>: só um modelo de teste existe, num museu de Londres. Em 1843, Ada Lovelace escreveu notas sobre essa máquina, com uma lista de ordens para ela seguir. Essas notas são consideradas o <strong>primeiro programa de computador</strong> publicado. <strong>Programa</strong> é uma lista de ordens que a máquina segue, passo a passo. E Ada avisou: a máquina <strong>não cria nada sozinha</strong>; só faz o que a gente sabe mandar.", hora: "00:20", pecasAntes: 0,
          vitrine: { img: "fotos/maquina-analitica.webp", cred: "Foto real: modelo de teste da Máquina Analítica, a parte que Babbage chegou a montar · Science Museum, Londres · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "Todo <b>app</b> do celular é um <b>programa</b>: ele segue os passos que alguém escreveu.",
          int: { tipo: "descobrir", titulo: "🔍 Prova 1: toque nos 3 ❓ da vitrine e examine cada pista", sub: "Cada ❓ abre um “Você sabia?”.",
            itens: [
              { nome: "As engrenagens", img: "fotos/maquina-analitica.webp", texto: "A Máquina Analítica era toda de <b>engrenagens</b>, como um relógio gigante. Ela <b>nunca foi construída</b> inteira: só este modelo de teste, que está no Science Museum, em Londres." },
              { nome: "O cartão perfurado", img: "pioneiros/cartao.webp", texto: "As ordens entrariam na máquina por <b>cartões perfurados</b>: cada fileira de furos era uma ordem. Era assim que se “escrevia” um <b>programa</b> para ela." },
              { nome: "As notas da Ada", ic: "📜", texto: "Nas notas de 1843, Ada Lovelace escreveu os passos para a máquina seguir, o primeiro <b>programa</b> publicado. E avisou: a máquina <b>não cria nada sozinha</b>, só faz o que a gente sabe mandar." }] },
          explicacao: "Prova 1: em 1843, Ada Lovelace escreveu as notas consideradas o primeiro programa publicado, para a Máquina Analítica de Babbage, que nunca foi construída. A máquina não cria nada sozinha." }),

        E(2, { titulo: "Sala 2 · 1943", texto: "Warren McCulloch e Walter Pitts descreveram o <strong>neurônio artificial</strong> com matemática. Pense num <strong>porteiro de festa</strong>: ele recebe vários sinais, e cada sinal vale <strong>1</strong> (sim) ou <strong>0</strong> (não). O porteiro <strong>soma</strong> os sinais. Se a soma <strong>chegar ao limite</strong>, ele abre a porta: a saída é 1. Se não chegar, a porta fica fechada: a saída é 0. É <strong>tudo ou nada</strong>.", hora: "01:10", pecasAntes: 1,
          vitrine: { img: "pioneiros/neuronio.webp", cred: "Desenho: o neurônio artificial (uma ideia feita de matemática, não uma máquina)" },
          onde: "Os <b>neurônios artificiais</b>, ligados aos montes, estão no celular, por exemplo para reconhecer a sua voz no assistente.",
          int: { tipo: "lampada", titulo: "🚪 Prova 2: você é o porteiro do neurônio", sub: "Lâmpada acesa = porta aberta (1). Lâmpada apagada = porta fechada (0).",
            rodadas: [
              { limite: 2, quer: "acesa", pedido: "ligue os sinais (1) até a porta <b>abrir</b> (lâmpada acesa). O limite é 2.", erro: "A porta só abre quando a soma dos sinais chega ao limite (2)." },
              { limite: 3, quer: "apagada", ini: [1, 1, 1], pedido: "agora o limite é 3 e a porta tem de ficar <b>fechada</b> (lâmpada apagada). Desligue sinais até a soma ficar <b>abaixo</b> de 3.", erro: "Com limite 3, a porta fecha quando a soma fica menor que 3: desligue pelo menos um sinal." }] },
          explicacao: "Prova 2: o neurônio artificial (1943) soma os sinais, cada um valendo 1 ou 0. Se a soma chega ao limite, a porta abre (1); se não chega, fica fechada (0). É tudo ou nada." }),

        E(3, { titulo: "Sala 3 · 1950", texto: "Alan Turing fez uma pergunta famosa: <strong>as máquinas podem pensar?</strong> E propôs um jogo, o <strong>jogo da imitação</strong>. Um juiz conversa <strong>por escrito</strong> com uma pessoa e com uma máquina, <strong>sem ver nenhuma das duas</strong>. Se o juiz não conseguir descobrir qual é a máquina, ela passou. Até hoje, esse jogo é chamado de <strong>Teste de Turing</strong>.", hora: "02:00", pecasAntes: 2,
          vitrine: { img: "fotos/pilot-ace.webp", cred: "Foto real: parte do Pilot ACE, computador construído a partir do projeto de Alan Turing · Science Museum, Londres · foto de Robert-brook · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O “<b>Não sou um robô</b>” dos sites é um teste que separa pessoas de programas, parecido com o jogo de Turing.",
          int: { tipo: "escolher", titulo: "🕵️ Prova 3: fato ou fake?", sub: "Postagem achada no celular: <b>“No Teste de Turing, o juiz descobre a máquina olhando para ela.”</b> Toque no veredito certo.",
            opcoes: [{ t: "✅ FATO: o juiz olha a máquina de perto", why: "Releia a plaquinha: o juiz NÃO vê nenhuma das duas. Ele conversa por escrito." },
              { t: "🚫 FAKE: o juiz conversa por escrito, sem ver quem responde", ok: true },
              { t: "✅ FATO: o juiz ouve a voz da máquina", why: "Releia a plaquinha: a conversa é por escrito, sem ver ninguém." }] },
          explicacao: "Fake: no jogo da imitação (1950), o juiz conversa por escrito com uma pessoa e uma máquina, sem ver nenhuma das duas. Se não descobrir qual é a máquina, ela passou. É o Teste de Turing." }),

        E(4, { titulo: "Sala 4 · Dartmouth · 1956", texto: "Em <strong>1955</strong>, John McCarthy e mais três colegas escreveram o convite para um encontro de cientistas. Nele aparecia um nome novo, em inglês: <em>Artificial Intelligence</em>. Em português, <strong>inteligência artificial</strong>, a <strong>IA</strong>. O encontro aconteceu no verão de <strong>1956</strong>, na Faculdade de Dartmouth, nos Estados Unidos, e é considerado o nascimento da área. Repare: o nome veio <strong>mais de 100 anos depois</strong> das notas da Ada.", hora: "02:50", pecasAntes: 3,
          vitrine: { ic: "🏫", cred: "O encontro de 1956 foi na Faculdade de Dartmouth, nos Estados Unidos: aqui, o nome novo ganhou o mundo." },
          onde: "Todo “IA” que você vê num app, num jogo ou numa notícia vem do nome usado em 1956.",
          int: { tipo: "escolher", titulo: "🧮 Prova 4: a conta do detetive", sub: "As notas da Ada são de <b>1843</b>. O nome “inteligência artificial” foi usado no encontro de <b>1956</b>. Quantos anos separam uma coisa da outra?",
            opcoes: [{ t: "13 anos", why: "Faça a conta com calma: 1956 − 1843. São mais de 100 anos." },
              { t: "113 anos", ok: true },
              { t: "Nenhum: foi tudo na mesma noite", why: "Essa é a postagem fake falando! Releia a plaquinha: o nome veio mais de 100 anos depois da Ada." }] },
          explicacao: "1956 − 1843 = 113 anos. O nome “inteligência artificial” (Dartmouth, 1956) veio mais de 100 anos depois das notas da Ada: não foi tudo numa noite." }),

        E(5, { titulo: "Sala 5 · 1958", texto: "Frank Rosenblatt apresentou o <strong>Perceptron</strong>, uma rede de neurônios artificiais que <strong>aprende com exemplos</strong>. Cada sinal tem um <strong>peso</strong>, que funciona como um <strong>botão de volume</strong>. A máquina dá um palpite. <strong>Errou?</strong> Os pesos são ajustados. <strong>Acertou?</strong> Ficam como estão. Isso é o <strong>aprendizado de máquina</strong> (em inglês, <em>machine learning</em>): a máquina melhora com exemplos, sem receber todas as regras prontas. E quem escolhe os exemplos e confere o resultado são <strong>pessoas</strong>.", hora: "03:40", pecasAntes: 4,
          vitrine: { img: "fotos/mark1-perceptron.webp", cred: "Foto real: o Mark I Perceptron, a máquina feita com a ideia de Rosenblatt (por volta de 1959–1960), na figura do manual de operação · Wikimedia Commons · domínio público" },
          onde: "O vídeo que aparece <b>recomendado</b> para você foi escolhido por uma máquina que aprende com exemplos.",
          int: { tipo: "ensinar", titulo: "🎛️ Prova 5: ajuste os pesos com exemplos", sub: "A máquina dá um palpite. Diga se ela <b>acertou</b> ou <b>errou</b>: quando erra, os pesos são ajustados.",
            cartoes: [{ fig: "🍎", nome: "maçã", palpite: "banana" }, { fig: "🍌", nome: "banana", palpite: "banana" }, { fig: "🍊", nome: "laranja", palpite: "maçã" }] },
          explicacao: "O Perceptron (1958) aprendia com exemplos: se errava, os pesos (botões de volume de cada sinal) eram ajustados; se acertava, ficavam como estavam. É o aprendizado de máquina, com exemplos escolhidos por pessoas." }),

        E(6, { titulo: "Sala 6 · os invernos da IA", texto: "A empolgação foi grande demais. Prometeram máquinas inteligentes em poucos anos, mas os computadores eram <strong>fracos demais</strong>. Veio a decepção, e o <strong>dinheiro</strong> das pesquisas sumiu. Isso aconteceu <strong>duas vezes</strong>: mais ou menos de <strong>1974 a 1980</strong> e de novo no <strong>fim dos anos 1980</strong>. São os <strong>invernos da IA</strong>. Mas teve gente que não parou. Em 1972, <strong>Karen Spärck Jones</strong> criou uma ideia que os buscadores usam até hoje: numa busca, a <strong>palavra rara vale mais</strong>, porque ajuda a achar o texto certo. E Geoffrey Hinton, Yann LeCun e Yoshua Bengio continuaram apostando nas redes de neurônios artificiais quando quase ninguém acreditava nelas.", hora: "04:30", pecasAntes: 5,
          vitrine: { img: "fotos/cadr-lisp.webp", cred: "Foto real: os fios por dentro de uma máquina Lisp (CADR), computador de pesquisa em IA do fim dos anos 1970 · MIT Museum · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "Quando você pesquisa no buscador, a <b>palavra rara</b> da sua busca é a que mais ajuda a achar o texto certo.",
          int: { tipo: "escolher", titulo: "🔎 Prova extra: palavra rara vale mais", sub: "O Cronobô buscou: <b>“o neurônio artificial de McCulloch e Pitts”</b>. Pela ideia da Karen, qual palavra <b>mais ajuda</b> o buscador a achar o texto certo?",
            opcoes: [{ t: "o", why: "“o” aparece em quase todo texto: não ajuda a separar um do outro. Procure a palavra rara." },
              { t: "de", why: "“de” está em quase todo texto. A palavra rara é a que aparece em poucos textos." },
              { t: "McCulloch", ok: true },
              { t: "e", why: "“e” está em todo lugar. Qual palavra quase nenhum texto tem?" }] },
          explicacao: "Palavra rara vale mais (Karen Spärck Jones, 1972): “McCulloch” aparece em poucos textos, por isso é a que mais ajuda a achar o certo. “o”, “de” e “e” estão em quase todos." }),

        E(7, { titulo: "Sala 7 · Nova York · 1997", texto: "O <strong>Deep Blue</strong>, um <strong>supercomputador</strong> da IBM, ou seja, um computador gigante e muito mais rápido que os comuns, enfrentou o campeão mundial de xadrez <strong>Garry Kasparov</strong>. Em <strong>1996</strong>, Kasparov venceu por <strong>4 a 2</strong>. Na <strong>revanche</strong>, em maio de <strong>1997</strong>, em Nova York, a máquina ganhou por <strong>3½ a 2½</strong> (o ½ é o meio ponto de cada empate). A força dela era <strong>calcular muito rápido</strong>: cerca de <strong>200 milhões de posições por segundo</strong>. Mas o Deep Blue <strong>só sabia jogar xadrez</strong>.", hora: "05:20", pecasAntes: 5,
          vitrine: { img: "fotos/deep-blue.webp", cred: "Foto real: um dos dois armários do Deep Blue · Computer History Museum, EUA · foto de James the photographer · Wikimedia Commons · CC BY 2.0" },
          onde: "O adversário dos jogos em que você joga contra o computador.",
          int: { tipo: "escolher", titulo: "🏆 Prova 6: qual foi o placar da revanche de 1997?", sub: "Confira na plaquinha. Cuidado: um dos placares é de outro ano.",
            opcoes: [{ t: "Kasparov 4 × 2 Deep Blue", why: "Esse é o placar de 1996, quando Kasparov venceu. A revanche foi em 1997." },
              { t: "Deep Blue 3½ × 2½ Kasparov", ok: true },
              { t: "Deep Blue 6 × 0 Kasparov", why: "Não foi um passeio! Releia a plaquinha: a revanche foi apertada, com empates de meio ponto." }] },
          explicacao: "Em 1996, Kasparov venceu por 4 a 2. Na revanche de 1997, em Nova York, o Deep Blue ganhou por 3½ a 2½. Ele calculava cerca de 200 milhões de posições por segundo, mas só sabia jogar xadrez." }),

        E(8, { titulo: "Sala 8 · 2009 a 2018", texto: "A professora <strong>Fei-Fei Li</strong> apostou que, para aprender a <strong>enxergar</strong>, a máquina precisa de muitos exemplos. A equipe dela juntou <strong>milhões de imagens</strong>, cada uma com uma <strong>etiqueta</strong>, o nome do que aparece nela: o <strong>ImageNet</strong>, pronto em <strong>2009</strong>. Em <strong>2012</strong>, uma rede de neurônios artificiais do laboratório de Hinton treinou com essas imagens e deu um salto enorme. O segredo: <strong>muitas camadas</strong>. Uma percebe linhas, outra formas, outra olhos e orelhas, até a última dizer: é um gato! É o <strong>aprendizado profundo</strong> (em inglês, <em>deep learning</em>). Hinton, LeCun e Bengio ganharam o <strong>Prêmio Turing de 2018</strong>, chamado de “Nobel da computação”.", hora: "06:10", pecasAntes: 6,
          vitrine: { img: "img/fotos/data-center.webp", cred: "Foto real: o corredor de um data center, onde as redes neurais são treinadas · PiDatacenters · Wikimedia Commons · CC BY-SA 4.0" },
          onde: "O celular que <b>desbloqueia pelo rosto</b> e a câmera que reconhece objetos.",
          int: { tipo: "etiquetar", titulo: "🏷️ Prova 7: etiquete as fotos, como no ImageNet", sub: "Cada foto precisa de uma <b>etiqueta</b> com o nome do que aparece nela. Sem etiqueta, a máquina não sabe com o que está aprendendo.",
            etiquetas: ["gato", "bicicleta", "árvore", "pássaro"],
            itens: [{ fig: "🚲", r: "bicicleta" }, { fig: "🐱", r: "gato" }, { fig: "🐦", r: "pássaro" }, { fig: "🌳", r: "árvore" }] },
          explicacao: "O ImageNet (2009) juntou milhões de imagens, cada uma com uma etiqueta. Em 2012, uma rede com muitas camadas (aprendizado profundo) deu um salto. Hinton, LeCun e Bengio ganharam o Prêmio Turing de 2018." }),

        E(9, { titulo: "Sala 9 · de 2017 até hoje", texto: "Em <strong>2017</strong>, pesquisadores do Google apresentaram o <strong>Transformer</strong>, um jeito de a máquina ler em que cada palavra <strong>presta atenção</strong> nas outras para entender o sentido. No fim de <strong>2022</strong>, os <strong>assistentes de IA</strong> que conversam chegaram ao público: um deles juntou <strong>1 milhão de usuários em 5 dias</strong>. Mas atenção: a IA também <strong>alucina</strong>. Às vezes ela completa a resposta com algo que parece certo e é falso. Compartilhada sem conferir, essa resposta vira <strong>fake news</strong> em segundos. Por isso, a <strong>regra do detetive</strong>: 🗣️ Quem disse? 📅 Quando? 🔗 Qual é a fonte? 🔎 Outros sites confiáveis dizem o mesmo? Se não passar, <strong>não compartilhe</strong>.", hora: "07:00", pecasAntes: 7,
          vitrine: { ic: "📱", cred: "A IA de hoje cabe no bolso: está no celular, nos apps que você usa." },
          onde: "O <b>tradutor</b>, o <b>corretor</b> do teclado e o filtro que manda o golpe para o <b>spam</b>. E, antes de compartilhar, a <b>regra do detetive</b>.",
          int: { tipo: "escolher", layout: "frase", titulo: "📱 Prova 8: a postagem viral chegou para você", sub: "<b>“URGENTE! A IA foi inventada por um único gênio, numa única noite! Compartilhe!”</b> O que um detetive faz?",
            opcoes: [{ t: "“Compartilho logo: já tem milhares de compartilhamentos.”", why: "Muitos compartilhamentos não provam nada: fake news se espalha rápido justamente porque ninguém checa." },
              { t: "“Acredito: um assistente de IA me disse a mesma coisa.”", why: "A IA pode alucinar! Releia a plaquinha: resposta de IA também precisa ser conferida." },
              { t: "“Faço as 4 perguntas: quem disse, quando, qual é a fonte e se outros sites confiáveis dizem o mesmo.”", ok: true }] },
          explicacao: "A regra do detetive: quem disse? Quando? Qual é a fonte? Outros sites confiáveis dizem o mesmo? Se não passar, não compartilhe. Muitos compartilhamentos e a resposta de uma IA não provam nada." }),

        { tipo: "sim_pc", titulo: "🤖 Simulador: cheque a postagem viral antes de compartilhar",
          enunciado: "<p>A postagem viral chegou na sua <strong>rede social</strong>. Antes de compartilhar, faça como o Cronobô: use a <strong>regra do detetive</strong>, confira numa <strong>fonte confiável</strong> e dê o seu veredito no <strong>caderno do detetive</strong>. O <strong>Bit</strong> ajuda, um passo de cada vez.</p>",
          abertas: ["web"], inicioWeb: "redesocial.exemplo/postagem",
          web: {
            "redesocial.exemplo/postagem": { titulo: "Rede social", html: "<div style=\"font-family:Segoe UI,sans-serif;max-width:760px\"><div style=\"border:1px solid #e5e7eb;border-radius:14px;padding:12px 14px;background:#fff\"><div style=\"display:flex;align-items:center;gap:10px\"><span style=\"display:inline-flex;width:40px;height:40px;border-radius:50%;background:#ef4444;color:#fff;align-items:center;justify-content:center;font-size:20px\">🔥</span><div><b>@noticias_urgentes_br</b><div style=\"font-size:12px;color:#6b7280\">há 2 h · 🌎 Público</div></div></div><p style=\"font-size:17px;margin:10px 0\">🚨 <b>URGENTE!!!</b> A inteligência artificial foi inventada por <b>UM ÚNICO GÊNIO</b>, numa <b>ÚNICA NOITE</b>!!! Os sites escondem isso de você. <b>Compartilhe antes que apaguem!!!</b></p><div style=\"font-size:13px;color:#6b7280;border-top:1px solid #e5e7eb;padding-top:8px\">❤️ 30 mil · 💬 2.100 comentários · 🔁 <b>12.480 compartilhamentos</b></div></div><div style=\"border:2px dashed #7c3aed;border-radius:12px;padding:10px 12px;margin-top:12px;background:#faf5ff\"><b>🕵️ Caderno do detetive</b><p style=\"margin:8px 0 2px\">🗣️ <b>Quem disse?</b></p><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"q1-perfil\"> Um perfil que não mostra o nome de quem escreveu</label><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"q1-museu\"> Um museu, com o nome do autor</label><p style=\"margin:8px 0 2px\">🔗 <b>Qual é a fonte?</b></p><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"q2-livro\"> Um livro de história, citado no fim da postagem</label><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"q2-nenhuma\"> Nenhuma: a postagem não diz de onde tirou isso</label><p style=\"margin:8px 0 2px\">🔎 <b>Outros sites confiáveis dizem o mesmo?</b></p><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"q3-sim\"> Sim: todos dizem que foi um gênio numa noite</label><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"q3-nao\"> Não: o museu diz que a IA foi construída por muita gente, de 1843 até hoje</label><p style=\"margin:8px 0 2px\">⚖️ <b>Veredito</b></p><label style=\"display:inline-block;margin-right:18px\"><input type=\"checkbox\" data-ev=\"v-fato\"> ✅ FATO</label><label style=\"display:inline-block\"><input type=\"checkbox\" data-ev=\"v-fake\"> 🚫 FAKE</label><p style=\"margin:8px 0 2px\">📤 <b>E agora?</b></p><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"d-compartilhar\"> Compartilhar com todo mundo</label><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"d-nao\"> Não compartilhar e responder com a fonte confiável</label></div></div>" },
            "museudacomputacao.exemplo/linha-do-tempo-da-ia": { titulo: "Museu da Computação · Linha do tempo da inteligência artificial", palavras: "inteligencia artificial historia inventou ia linha tempo", resumo: "Página do museu, com o nome da equipe que escreveu e a data.", html: "<p>🏛️ A <b>inteligência artificial não tem um inventor só</b>. Ela foi construída por muitas pessoas, de vários países: Ada Lovelace (1843), McCulloch e Pitts (1943), Alan Turing (1950), o encontro de Dartmouth, onde o nome foi usado (1956), Frank Rosenblatt (1958) e muitas outras.</p><p>No fim de 2022, os assistentes que conversam chegaram ao público. Mas a área já existia havia mais de 60 anos.</p><p style='color:#555'>Texto da equipe de curadores do museu · revisado em 2026</p>" },
            "segredos-revelados-top.exemplo/genio-da-ia": { titulo: "SEGREDO REVELADO: o GÊNIO que criou a IA numa noite!!!", seguro: false, palavras: "inteligencia artificial genio noite inventou", resumo: "Sem autor · sem data · cheio de anúncios · clique e ganhe um brinde!!!", html: "<p>FOI UM GÊNIO, NUMA NOITE, E ESCONDERAM DE VOCÊ!!! 🎁 Clique e ganhe um brinde!!!</p>" }
          },
          passos: [
            { faca: "Leia a postagem. Primeira pergunta do detetive: <b>🗣️ Quem disse?</b> No caderno do detetive, marque a resposta.", ok: "marcar:q1-perfil:sim", erros: { "marcar:q1-museu:sim": "Olhe quem postou: @noticias_urgentes_br. Isso é um museu com autor? Desmarque e escolha a outra." } },
            { faca: "<b>🔗 Qual é a fonte?</b> A postagem mostra de onde tirou a informação? Marque.", ok: "marcar:q2-nenhuma:sim", erros: { "marcar:q2-livro:sim": "Procure na postagem: ela cita algum livro? Não cita nada. Desmarque e marque a outra." } },
            { faca: "Agora a pergunta mais importante: <b>🔎 outros sites confiáveis dizem o mesmo?</b> Para checar, abra uma <b>nova guia</b>: o <b>+</b> ao lado da guia.", ok: "novaAba", onde: "web:novaaba" },
            { faca: "No Buscador, digite <b>história da inteligência artificial</b> e aperte <b>Enter</b>.", ok: "/^buscar:.*[Ii]ntelig/", onde: "web:busca" },
            { faca: "Apareceram dois sites. Abra a <b>fonte confiável</b>: a que diz <b>quem escreveu</b> e <b>quando</b>, e não grita.", ok: "link:museudacomputacao.exemplo/linha-do-tempo-da-ia", erros: { "link:segredos*": "Sem autor, sem data, gritando e prometendo brinde: não é confiável. Clique na seta ← e escolha o outro." } },
            { faca: "Leia o que o museu diz. Depois, volte para a guia da <b>Rede social</b> (a primeira guia, lá em cima).", ok: "aba:0", onde: "aba:0" },
            { faca: "No caderno, marque a resposta da pergunta <b>🔎 Outros sites confiáveis dizem o mesmo?</b>", ok: "marcar:q3-nao:sim", erros: { "marcar:q3-sim:sim": "O museu disse o contrário: muita gente, de 1843 até hoje. Desmarque e marque a outra." } },
            { faca: "Hora do <b>⚖️ veredito</b>. A postagem não passou na regra do detetive. Marque.", ok: "marcar:v-fake:sim", erros: { "marcar:v-fato:sim": "Sem autor, sem fonte e contra o museu? Isso não é fato. Desmarque e marque 🚫 FAKE." } },
            { faca: "<b>📤 E agora?</b> Marque o que o detetive faz com uma postagem fake.", ok: "marcar:d-nao:sim", erros: { "marcar:d-compartilhar:sim": "Compartilhar fake é espalhar fake! Desmarque e escolha a outra." } }
          ],
          fimMsg: "Caso encerrado, detetive! Você checou quem disse, a fonte e outro site confiável, deu o veredito (FAKE) e não espalhou a postagem. 🕵️",
          explicacao: "Quem disse: um perfil sem o nome de quem escreveu. Fonte: nenhuma. Outros sites confiáveis: o museu (tem autor e data, não grita) diz que a IA foi construída por muita gente, de 1843 até hoje. Veredito: FAKE. Atitude: não compartilhar e responder com a fonte confiável. O blog sem autor, sem data e com brinde não é confiável." },

        { tipo: "expedicao", k: "voto", mundo: MUNDO, titulo: "🎣 Depois da investigação", pergunta: "E agora: quem inventou a inteligência artificial?", hora: "07:40", pecasAntes: 8, antes: "ae-pratica-1",
          sub: "Vote de novo. No projetor, a turma compara o antes e o depois.",
          opcoes: [{ ic: "🤖", t: "Um robô", cor: "#dc2626" }, { ic: "🧑‍🔬", t: "Um gênio, numa noite", cor: "#d97706" }, { ic: "👥", t: "Muita gente, em muitos anos", cor: "#16a34a" }],
          explicacao: "As provas mostram mais de 180 anos de história, com gente de vários países. Mudou de ideia? Ótimo: mudar de opinião diante das provas é o que um bom detetive faz." },

        { tipo: "expedicao", k: "revelacao", mundo: MUNDO, titulo: "❓ Quem é o Cronobô?", hora: "08:00", pecasAntes: 8,
          sub: "Toque em cada prova do peito dele e descubra onde ela está no seu celular.",
          itens: [
            { ic: "🗂️", peca: "PROGRAMA", cor: "#f59e0b", app: "Todo <b>app</b> é um programa" },
            { ic: "⚡", peca: "NEURÔNIO", cor: "#22c55e", app: "A rede neural que reconhece a sua <b>voz</b>" },
            { ic: "💬", peca: "PERGUNTA", cor: "#3b82f6", app: "O <b>assistente</b> que conversa" },
            { ic: "🏷️", peca: "NOME: IA", cor: "#a855f7", app: "O “<b>IA</b>” escrito nos apps" },
            { ic: "🔁", peca: "EXEMPLOS", cor: "#ec4899", app: "O <b>vídeo recomendado</b> para você" },
            { ic: "♞", peca: "ESTRATÉGIA", cor: "#ef4444", app: "O adversário do <b>jogo</b>" },
            { ic: "👁️", peca: "OLHOS", cor: "#06b6d4", app: "<b>Desbloquear</b> pelo rosto" },
            { ic: "🔦", peca: "ATENÇÃO", cor: "#eab308", app: "O <b>tradutor</b> e o corretor" }],
          fecho: "O Cronobô é a IA de hoje: cada prova do peito dele já está no seu bolso. 🤖📱 E a próxima peça dessa história pode ser a sua.",
          explicacao: "O Cronobô representa a inteligência artificial de hoje: ela foi montada peça por peça, por muita gente, e está no celular." },

        { tipo: "escolha", titulo: "🏆 Grande final do museu", desafioFinal: true,
          enunciado: "<p>Uma pergunta de cada sala. As respostas estão nas plaquinhas das salas (toque em “📖 Reler a plaquinha” em cada uma).</p>",
          perguntas: [
            { p: "🏛️ Sala 1: o que Ada Lovelace avisou sobre a Máquina Analítica?", opcoes: ["Que a máquina pensava sozinha", "Que a máquina não cria nada sozinha: só faz o que a gente sabe mandar", "Que a máquina já estava pronta e funcionando"], certo: 1 },
            { p: "🏛️ Sala 2: o neurônio artificial é como um porteiro. Quando ele abre a porta?", opcoes: ["Quando a soma dos sinais chega ao limite", "Sempre que alguém bate", "Nunca: a porta fica sempre fechada"], certo: 0 },
            { p: "🏛️ Sala 3: no Teste de Turing, como o juiz conversa?", opcoes: ["Olhando para a máquina", "Ouvindo a voz da máquina", "Por escrito, sem ver nenhuma das duas"], certo: 2 },
            { p: "🏛️ Sala 4: o nome “inteligência artificial” foi usado no encontro de Dartmouth em…", opcoes: ["2022", "1956", "1843"], certo: 1 },
            { p: "🏛️ Sala 5: no Perceptron, o que acontece quando a máquina erra?", opcoes: ["Os pesos são ajustados", "A máquina desliga", "Nada: ela continua igual"], certo: 0 },
            { p: "🏛️ Sala 6: por que vieram os invernos da IA?", opcoes: ["Porque caiu neve nos laboratórios", "Porque a IA já estava pronta", "Porque prometeram demais, os computadores eram fracos e o dinheiro sumiu"], certo: 2 },
            { p: "🏛️ Sala 7: na revanche de 1997, o Deep Blue venceu Kasparov. Qual era a força dele?", opcoes: ["Conversar com o campeão", "Calcular muito rápido: cerca de 200 milhões de posições por segundo", "Jogar qualquer jogo"], certo: 1 },
            { p: "🏛️ Sala 8: o que o ImageNet juntou para as máquinas aprenderem a enxergar?", opcoes: ["Milhões de imagens, cada uma com uma etiqueta", "Uma foto só, bem grande", "Milhões de músicas"], certo: 0 },
            { p: "🏛️ Sala 9: “A IA foi inventada por um único gênio, numa única noite.” Qual é o veredito?", opcoes: ["Fato: foi um gênio, numa noite", "Fato: foi em 2022", "Fake: a IA foi construída por muita gente, em mais de 180 anos"], certo: 2 }],
          explicacao: "Caso encerrado: a inteligência artificial foi construída por muita gente, de 1843 até hoje. E a regra do detetive: quem disse? Quando? Qual é a fonte? Outros sites confiáveis dizem o mesmo? Se não passar, não compartilhe." }
      ],
      desafio: [],
      turbo: [],
      vf: [{ v: false, corrigir: { trecho: "Um único gênio inventou a inteligência artificial numa única noite", opcoes: ["Um único gênio inventou a inteligência artificial numa única noite", "Muita gente construiu a inteligência artificial em mais de 180 anos"], certo: "Muita gente construiu a inteligência artificial em mais de 180 anos" } },
        { v: true },
        { v: true },
        { v: false, corrigir: { trecho: "está sempre certa", opcoes: ["está sempre certa", "pode estar errada e precisa ser conferida"], certo: "pode estar errada e precisa ser conferida" } },
        { v: true }]
    }
  });
})();

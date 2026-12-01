/* ============================================================
   ATIVIDADES — ⭐ Aula especial "Quem inventou a IA?" · 6º ano · CÓPIA FIEL da aula do 7º (decisão do professor, 30/11/2026, 21h25)
   Copiada de dados/atividades/informatica-7ano-ia.js pela conversa 📝 IA 8º e 6º; só o que é da série mudou (id, vídeo, comentários).
   A versão própria do 6º ("as peças perdidas") está guardada em ferramentas/aula_especial/ia-6ano-guardado-aventura/.
   Modelo 🧭 Aula Expedição
   Mundo: 🏛️ Museu da Inteligência Artificial, com o robô Cronobô (o mesmo em todas as séries). História (a do vídeo):
   um raio derrubou a LINHA DO TEMPO do museu e apareceram placas falsas, os MITOS; o Cronobô põe cada placa no ano certo
   e separa mito de verdade (🚦 semáforo). Linguagem: frases curtas, comparações do dia a dia, menos nomes.
   Cada estação (tipo "expedicao") = 📖 plaquinha (campo "texto") → 👆 interação → 🃏 figurinha. O vídeo passa inteiro antes.
   Fatos: só os ✅ de ferramentas/aula_especial/ia-fontes.md (em linguagem simples).
   Nota (📝 aula avaliativa): interações das 9 salas 50% + 🏆 Grande final do museu 50% (js/avaliativa.js).
   Professor Welington Laignier · Portal da Informática
   ============================================================ */
(function () {
  const P = window.PORTAL; P.expedicao = P.expedicao || {};
  const MUNDO = "informatica-6ano-ia";
  const PECAS = [
    { ic: "🗂️", cor: "#f59e0b", nome: "PROGRAMA" }, { ic: "⚡", cor: "#22c55e", nome: "NEURÔNIO" }, { ic: "💬", cor: "#3b82f6", nome: "PERGUNTA" },
    { ic: "🏷️", cor: "#a855f7", nome: "NOME: IA" }, { ic: "🔁", cor: "#ec4899", nome: "EXEMPLOS" }, { ic: "♞", cor: "#ef4444", nome: "ESTRATÉGIA" },
    { ic: "👁️", cor: "#06b6d4", nome: "OLHOS" }, { ic: "🔦", cor: "#eab308", nome: "ATENÇÃO" }];
  const FIG = {
    f1: { nome: "Ada Lovelace", ano: "⚙️ 1843 · Londres", img: "pioneiros/ada.webp", txt: "Escreveu o primeiro programa de computador: uma lista de passos, como uma receita.", peca: PECAS[0] },
    f2: { nome: "McCulloch e Pitts", ano: "⚡ 1943", img: "pioneiros/mcculloch.webp", txt: "Desenharam o neurônio artificial com matemática: um interruptor que soma sinais.", peca: PECAS[1] },
    f3: { nome: "Alan Turing", ano: "💬 1950", img: "pioneiros/turing.webp", txt: "Perguntou se as máquinas podem pensar e inventou o jogo da imitação.", peca: PECAS[2] },
    f4: { nome: "John McCarthy", ano: "🏷️ 1956", img: "pioneiros/mccarthy.webp", txt: "Ajudou a dar o nome à área: inteligência artificial.", peca: PECAS[3] },
    f5: { nome: "Frank Rosenblatt", ano: "🔁 1958", img: "pioneiros/rosenblatt.webp", txt: "Criou uma máquina que aprendia com exemplos: o Perceptron.", peca: PECAS[4] },
    f6: { nome: "Geoffrey Hinton", ano: "❄️ no inverno da IA", img: "pioneiros/hinton.webp", txt: "Um dos cientistas que não desistiram das redes neurais.", extra: "❄️ quem não desistiu" },
    f7: { nome: "Garry Kasparov × Deep Blue", ano: "♞ 1997 · Nova York", img: "pioneiros/kasparov.webp", txt: "O campeão mundial de xadrez perdeu para o supercomputador da IBM.", peca: PECAS[5] },
    f8: { nome: "Fei-Fei Li", ano: "👁️ 2009", img: "pioneiros/feifei.webp", txt: "Juntou, com a equipe dela, milhões de fotos com nome para as máquinas aprenderem a enxergar.", peca: PECAS[6] },
    f9: { nome: "Você!", ano: "📱 de 2022 até hoje", emoji: "🧑‍💻", txt: "Quem confere antes de acreditar. A próxima placa dessa história pode ter o seu nome.", peca: PECAS[7], extra: "🔎 quem confere" }
  };
  Object.keys(FIG).forEach(k => FIG[k].id = k);
  P.expedicao[MUNDO] = {
    nome: "🏛️ Museu da IA", videoId: "xJ89h7fH1pI",   // vídeo do 6º (🏭 Produção 2.0, 30/11, 6:47, cópia do 7º com o selo do 6º); também em js/historia.js › P.videosMissao
    salas: [["⚙️", "1843", "Engrenagens"], ["⚡", "1943", "Neurônio"], ["💬", "1950", "Jogo da Imitação"], ["🏷️", "1956", "O nome"], ["🔁", "1958", "Exemplos"],
      ["❄️", "inverno", "Inverno"], ["♞", "1997", "Xadrez"], ["🖼️", "2009–2012", "Fotos e camadas"], ["📱", "2022 →", "Agora"]].map(([ic, ano, nome]) => ({ ic, ano, nome })),
    pecas: PECAS,
    figurinhas: Object.keys(FIG).map(k => FIG[k])
  };
  const V = () => ({ ini: null, fim: null });   // o vídeo passa inteiro antes da leitura (formato padrão, 30/11)
  const E = (n, o) => Object.assign({ tipo: "expedicao", k: "estacao", mundo: MUNDO, sala: n, fig: "f" + n, figurinha: FIG["f" + n], video: V(n) }, o);
  const MV = [{ t: "🟢 VERDADE" }, { t: "🔴 MITO" }];   // 🚦 semáforo de mito ou verdade

  P.registrarAtividades(MUNDO, {
    ae: {
      pratica: [
        { tipo: "expedicao", k: "voto", mundo: MUNDO, titulo: "🎣 Antes da visita", pergunta: "Quem inventou a inteligência artificial?", hora: "00:00",
          sub: "Não tem resposta errada agora. No fim da visita você vota de novo. 👀",
          opcoes: [{ ic: "🤖", t: "Um robô", cor: "#dc2626" }, { ic: "🧑‍🔬", t: "Um gênio, sozinho", cor: "#d97706" }, { ic: "👥", t: "Muita gente, aos poucos", cor: "#16a34a" }],
          explicacao: "Guarde o seu voto: nas salas do museu você vai descobrir quem colocou cada placa na linha do tempo." }
      ],
      basico: [
        E(1, { titulo: "Sala 1 · Londres · 1843", texto: "Charles Babbage projetou a Máquina Analítica, uma máquina de <strong>engrenagens</strong>. Ela <strong>nunca foi construída inteira</strong>: só um pedaço de teste, que hoje está num museu de Londres. Ada Lovelace escreveu notas com uma lista de passos para essa máquina seguir. Por isso, ela é lembrada pelo primeiro <strong>programa</strong> de computador. Programa é como uma <strong>receita de bolo</strong>: a máquina segue os passos, um por um, e <strong>só faz o que a gente manda</strong>.", hora: "00:20", pecasAntes: 0,
          vitrine: { img: "fotos/maquina-analitica.webp", cred: "Foto real: modelo de teste da Máquina Analítica, a parte que Babbage chegou a montar · Science Museum, Londres · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O despertador do celular toca na hora certa porque um <b>programa</b> manda: ele segue os passos, sem pensar.",
          int: { tipo: "descobrir", titulo: "👆 Toque nos 3 ❓ da vitrine e descubra cada peça", sub: "Cada ❓ abre um “Você sabia?”.",
            itens: [
              { nome: "As engrenagens", img: "fotos/maquina-analitica.webp", texto: "A Máquina Analítica era toda de <b>engrenagens</b>, como um relógio gigante. Ela <b>nunca foi construída inteira</b>: só um pedaço de teste, que está num museu de Londres." },
              { nome: "O cartão perfurado", img: "pioneiros/cartao.webp", texto: "Este é um <b>cartão perfurado</b>: cada fileira de furos era uma ordem. Era assim que se “escrevia” um <b>programa</b> para a máquina." },
              { nome: "As notas da Ada", ic: "📜", texto: "Ada Lovelace escreveu <b>notas</b> com os passos para a máquina seguir: o primeiro <b>programa</b>. Como numa receita, a máquina <b>só faz o que a gente manda</b>." }] },
          explicacao: "Ada Lovelace (1843) escreveu o primeiro programa, uma lista de passos para a Máquina Analítica de Babbage, que nunca foi construída inteira. A máquina só faz o que a gente manda." }),

        E(2, { titulo: "Sala 2 · 1943", texto: "Dois cientistas, Warren McCulloch e Walter Pitts, desenharam um <strong>neurônio artificial</strong> com matemática. Ele funciona como um <strong>interruptor</strong>: recebe sinais, e cada sinal vale <strong>1</strong> (ligado) ou <strong>0</strong> (desligado). O neurônio <strong>soma</strong> os sinais. Se a soma for grande o bastante, ou seja, se <strong>chegar ao limite</strong>, a lâmpada acende. Se não chegar, fica apagada.", hora: "01:10", pecasAntes: 1,
          vitrine: { img: "pioneiros/neuronio.webp", cred: "Desenho: o neurônio artificial (uma ideia feita de matemática, não uma máquina)" },
          onde: "Os <b>neurônios artificiais</b>, ligados aos montes, estão no celular, por exemplo para reconhecer a sua voz no assistente.",
          int: { tipo: "lampada", titulo: "⚡ Acenda a lâmpada do neurônio",
            rodadas: [
              { limite: 2, quer: "acesa", pedido: "ligue as entradas (1) até a lâmpada <b>acender</b>. O limite é 2.", erro: "A lâmpada só acende quando a soma chega ao limite (2)." },
              { limite: 3, quer: "acesa", ini: [1, 0, 0], pedido: "agora o limite subiu para 3. Faça a lâmpada <b>acender</b> de novo.", erro: "Com limite 3, a soma precisa chegar a 3: ligue as três entradas." }] },
          explicacao: "O neurônio artificial soma as entradas (cada uma vale 1 ou 0). Se a soma chega ao limite, acende; se não, fica apagado, como um interruptor." }),

        E(3, { titulo: "Sala 3 · 1950", texto: "Alan Turing fez uma pergunta famosa: <strong>as máquinas podem pensar?</strong> E inventou um jogo, o <strong>jogo da imitação</strong>. Uma pessoa, o juiz, conversa <strong>por escrito</strong> com alguém escondido, <strong>sem ver</strong> quem responde. Se o juiz não conseguir descobrir que do outro lado é uma máquina, a máquina passou no teste.", hora: "02:00", pecasAntes: 2,
          vitrine: { img: "fotos/pilot-ace.webp", cred: "Foto real: parte do Pilot ACE, computador construído a partir do projeto de Alan Turing · Science Museum, Londres · foto de Robert-brook · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O “<b>Não sou um robô</b>” dos sites é um teste que separa pessoas de programas, parecido com o jogo de Turing.",
          int: { tipo: "escolher", titulo: "🚦 Mito ou verdade?", sub: "Uma placa caiu nesta sala: <b>“No jogo de Turing, o juiz olha para a máquina e vê se ela é de metal.”</b>",
            opcoes: [{ t: MV[0].t, why: "Releia a plaquinha: o juiz conversa POR ESCRITO, sem ver quem responde." }, { t: MV[1].t, ok: true }] },
          explicacao: "Mito: no jogo da imitação (1950), o juiz conversa por escrito, sem ver quem responde. Se ele não descobrir que é uma máquina, ela passou no teste." }),

        E(4, { titulo: "Sala 4 · 1956", texto: "Em <strong>1956</strong>, nos Estados Unidos, um grupo de cientistas se reuniu num encontro de verão, na Faculdade de Dartmouth. Foi para esse encontro que a área ganhou um nome em inglês: <em>Artificial Intelligence</em>. Em português, <strong>inteligência artificial</strong>, a <strong>IA</strong>. Um dos que escreveram o convite foi John McCarthy.", hora: "02:50", pecasAntes: 3,
          vitrine: { ic: "🏫", cred: "O encontro de 1956 foi na Faculdade de Dartmouth, nos Estados Unidos: aqui, a placa do nome novo." },
          onde: "Todo “IA” que você vê num app, num jogo ou na TV vem do nome criado em 1956.",
          int: { tipo: "escolher", layout: "linha", titulo: "🗓️ Ponha a placa no lugar certo da linha do tempo",
            cracha: "<span class=\"exp-cracha\">🏷️ 1956 · nasce o nome “inteligência artificial”</span>", valor: "1956",
            linha: ["1843", "?", "1943", "?", "1950", "?", "1958", "?", "1997"], certo: 5,
            erro: "Olhe os anos: 1956 vem depois de 1950 e antes de 1958." },
          explicacao: "O nome “inteligência artificial” nasceu em 1956, no encontro de Dartmouth: na linha do tempo, entre 1950 (Turing) e 1958 (a máquina que aprende com exemplos)." }),

        E(5, { titulo: "Sala 5 · 1958", texto: "Frank Rosenblatt apresentou o <strong>Perceptron</strong>, uma máquina que <strong>aprendia com exemplos</strong>, em vez de receber todas as regras prontas. Ela dava um palpite. <strong>Errou?</strong> Ajustava os seus botões. <strong>Acertou?</strong> Mantinha. Isso se chama <strong>aprendizado de máquina</strong> (em inglês, <em>machine learning</em>): a máquina melhora praticando, como você treinando um jogo. E quem escolhe os exemplos e confere se ela está aprendendo certo são <strong>pessoas</strong>.", hora: "03:40", pecasAntes: 4,
          vitrine: { img: "fotos/mark1-perceptron.webp", cred: "Foto real: o Mark I Perceptron, a máquina feita com a ideia de Rosenblatt (por volta de 1959–1960), na figura do manual de operação · Wikimedia Commons · domínio público" },
          onde: "O vídeo que aparece <b>recomendado</b> para você foi escolhido por uma máquina que aprende com exemplos.",
          int: { tipo: "ensinar", titulo: "🔁 Ensine a máquina com exemplos", sub: "A máquina dá um palpite. Diga se ela <b>acertou</b> ou <b>errou</b>: é assim que ela ajusta os botões.",
            cartoes: [{ fig: "⭕", nome: "círculo", palpite: "quadrado" }, { fig: "🟥", nome: "quadrado", palpite: "quadrado" }, { fig: "🔺", nome: "triângulo", palpite: "círculo" }] },
          explicacao: "A máquina de Rosenblatt (1958) dava um palpite: se errava, ajustava os botões; se acertava, mantinha. É o aprendizado de máquina. E são pessoas que escolhem os exemplos e conferem." }),

        E(6, { titulo: "Sala 6 · o inverno da IA", texto: "Depois veio um tempo difícil. <strong>Prometeram demais</strong>, os computadores ainda eram <strong>fracos</strong> e o <strong>dinheiro</strong> para as pesquisas sumiu. Esse tempo ficou conhecido como o <strong>inverno da inteligência artificial</strong>. Mas alguns cientistas <strong>não desistiram</strong>: Geoffrey Hinton e outros continuaram estudando as redes de neurônios artificiais quando quase ninguém acreditava nelas, e a ideia continuou viva.", hora: "04:30", pecasAntes: 5,
          vitrine: { img: "fotos/cadr-lisp.webp", cred: "Foto real: os fios por dentro de uma máquina Lisp (CADR), computador de pesquisa em IA do fim dos anos 1970 · MIT Museum · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O reconhecimento de voz e de rosto do seu celular usa as redes de neurônios artificiais que alguns cientistas <b>não abandonaram</b> no inverno.",
          int: { tipo: "escolher", titulo: "❄️ Por que veio o inverno da IA?", sub: "Toque na resposta certa. Ela está na plaquinha.",
            opcoes: [{ t: "Caiu neve de verdade dentro dos laboratórios", why: "No museu do vídeo nevou, mas foi só um jeito de mostrar. Releia a plaquinha: o que sumiu?" },
              { t: "Prometeram demais, os computadores eram fracos e o dinheiro sumiu", ok: true },
              { t: "Os cientistas tiraram férias", why: "Não foi isso. Releia a plaquinha: o que aconteceu com o dinheiro das pesquisas?" }] },
          explicacao: "O inverno da IA foi um tempo difícil: prometeram demais, os computadores eram fracos e o dinheiro sumiu. Mas alguns cientistas não desistiram." }),

        E(7, { titulo: "Sala 7 · Nova York · 1997", texto: "Em 1997, em Nova York, o <strong>Deep Blue</strong>, um <strong>supercomputador</strong> da IBM, ou seja, um computador gigante e muito rápido, venceu o campeão mundial de xadrez, <strong>Garry Kasparov</strong>. O Deep Blue era formado por <strong>dois armários pretos</strong> cheios de peças e analisava cerca de <strong>200 milhões de posições por segundo</strong>. Mas ele <strong>só sabia jogar xadrez</strong>.", hora: "05:20", pecasAntes: 5,
          vitrine: { img: "fotos/deep-blue.webp", cred: "Foto real: um dos dois armários do Deep Blue · Computer History Museum, EUA · foto de James the photographer · Wikimedia Commons · CC BY 2.0" },
          onde: "O adversário dos jogos em que você joga contra o computador.",
          int: { tipo: "escolher", layout: "carta", titulo: "♞ Qual máquina venceu o campeão em 1997?", sub: "Use a plaquinha: como era o Deep Blue?",
            opcoes: [{ img: "fotos/maquina-analitica.webp", t: "Engrenagens de metal", why: "Essa é a Máquina Analítica, de 1843." },
              { img: "fotos/deep-blue.webp", t: "Armários pretos de supercomputador", ok: true },
              { ic: "📱", t: "Celular", why: "Em 1997 não existia celular com IA assim. O Deep Blue era um supercomputador." }] },
          explicacao: "O Deep Blue, supercomputador da IBM formado por dois armários pretos, venceu Kasparov em 1997. Analisava cerca de 200 milhões de posições por segundo, mas só sabia jogar xadrez." }),

        E(8, { titulo: "Sala 8 · 2009 a 2012", texto: "Para uma máquina aprender a <strong>enxergar</strong>, ela precisa de muitos exemplos. A professora Fei-Fei Li e a equipe dela juntaram <strong>milhões de fotos</strong>, cada uma com uma <strong>etiqueta</strong>, o nome do que aparece nela (gato, carro, banana…). Era o <strong>ImageNet</strong>, pronto em <strong>2009</strong>. E as redes de neurônios artificiais ganharam <strong>muitas camadas</strong>: uma vê linhas, outra vê formas, até a última dizer: é um gato! Isso é o <strong>aprendizado profundo</strong> (em inglês, <em>deep learning</em>).", hora: "06:10", pecasAntes: 6,
          vitrine: { img: "img/fotos/data-center.webp", cred: "Foto real: o corredor de um data center, onde as redes neurais são treinadas · PiDatacenters · Wikimedia Commons · CC BY-SA 4.0" },
          onde: "O celular que <b>desbloqueia pelo rosto</b> e a câmera que reconhece objetos.",
          int: { tipo: "etiquetar", titulo: "🏷️ Etiquete as fotos, como no ImageNet", sub: "Cada foto precisa de uma <b>etiqueta</b> com o nome do que aparece nela.",
            etiquetas: ["gato", "cachorro", "banana", "carro"],
            itens: [{ fig: "🐱", r: "gato" }, { fig: "🚗", r: "carro" }, { fig: "🍌", r: "banana" }, { fig: "🐶", r: "cachorro" }] },
          explicacao: "O ImageNet (2009) juntou milhões de fotos, cada uma com uma etiqueta. Com esses exemplos e redes de muitas camadas (aprendizado profundo), as máquinas aprenderam a reconhecer imagens." }),

        E(9, { titulo: "Sala 9 · de 2022 até hoje", texto: "No fim de 2022, chegaram para todo mundo os <strong>assistentes de IA</strong> que conversam com a gente. A IA também está no tradutor, no corretor do teclado e no mapa que desvia do trânsito. Mas atenção: a IA <strong>também erra</strong>. Às vezes ela inventa uma resposta que parece certa e é falsa: é a <strong>alucinação</strong>. E muita coisa que se fala sobre a IA é <strong>mito</strong>. A regra do Cronobô: <strong>antes de acreditar, confira</strong>.", hora: "07:00", pecasAntes: 7,
          vitrine: { ic: "📱", cred: "A IA de hoje cabe no bolso: está no celular, nos apps que você usa." },
          onde: "O <b>tradutor</b>, o <b>corretor</b> do teclado e o <b>mapa</b> que desvia do trânsito. E, quando a IA responder, <b>confira</b> antes de acreditar.",
          int: { tipo: "escolher", layout: "frase", titulo: "🚦 Três placas são MITO. Uma é VERDADE.", sub: "Toque na placa <b>verdadeira</b>. As outras vão para a lixeira! 🗑️",
            opcoes: [{ t: "“A inteligência artificial nasceu em 2022.”", why: "MITO! Olhe a linha do tempo: o nome é de 1956, e a história começa lá em 1843." },
              { t: "“Um robô inventou a inteligência artificial.”", why: "MITO! Nenhum robô inventou a IA: foram muitas pessoas, de vários países." },
              { t: "“A máquina aprende sozinha, sem ninguém.”", why: "MITO! Releia a Sala 5: são pessoas que escolhem os exemplos e conferem se a máquina aprende certo." },
              { t: "“A IA foi construída por muita gente, em mais de 180 anos.”", ok: true }] },
          explicacao: "Verdade: a IA foi construída por muita gente, de 1843 até hoje. Mitos: ela não nasceu em 2022 (o nome é de 1956), nenhum robô a inventou e a máquina não aprende sozinha, sem ninguém." }),

        { tipo: "sim_pc", titulo: "🤖 Simulador: confira o assistente de IA",
          enunciado: "<p>Você pediu ajuda a um <strong>assistente de IA</strong> para um trabalho de escola. Ele respondeu rápido… mas <strong>acertou tudo?</strong> Confira numa <strong>fonte confiável</strong>, marque cada frase e corrija as falsas. O <strong>Bit</strong> ajuda, um passo de cada vez.</p>",
          abertas: ["web"], inicioWeb: "assistente-ia.exemplo/conversa",
          web: {
            "assistente-ia.exemplo/conversa": { titulo: "Assistente de IA", html: "<div style=\"font-family:Segoe UI,sans-serif;max-width:760px\"><div style=\"margin-left:auto;max-width:460px;background:#e0e7ff;border-radius:16px 16px 4px 16px;padding:10px 14px;margin-bottom:12px\">Preciso fazer um trabalho: quem inventou a inteligência artificial? Me dá 4 fatos.</div><div><span style=\"display:inline-flex;width:26px;height:26px;border-radius:50%;background:#14213d;color:#fff;align-items:center;justify-content:center\">✨</span> Claro! Aqui vão 4 fatos sobre a história da IA:</div><div style=\"border:2px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fafafa\"><b style=\"color:#6366f1\">1.</b> O nome “inteligência artificial” surgiu num encontro em Dartmouth, nos Estados Unidos, em 1956.<div style=\"margin-top:6px;display:flex;gap:16px\"><label><input type=\"checkbox\" data-ev=\"f1-verdade\"> ✔ Verdade</label><label><input type=\"checkbox\" data-ev=\"f1-falso\"> ✘ Falso</label></div></div><div style=\"border:2px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fafafa\"><b style=\"color:#6366f1\">2.</b> Em 1950, Alan Turing inventou o primeiro celular.<div style=\"margin-top:6px;display:flex;gap:16px\"><label><input type=\"checkbox\" data-ev=\"f2-verdade\"> ✔ Verdade</label><label><input type=\"checkbox\" data-ev=\"f2-falso\"> ✘ Falso</label></div></div><div style=\"border:2px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fafafa\"><b style=\"color:#6366f1\">3.</b> Em 1997, o Deep Blue, da IBM, venceu o campeão de xadrez Garry Kasparov.<div style=\"margin-top:6px;display:flex;gap:16px\"><label><input type=\"checkbox\" data-ev=\"f3-verdade\"> ✔ Verdade</label><label><input type=\"checkbox\" data-ev=\"f3-falso\"> ✘ Falso</label></div></div><div style=\"border:2px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fafafa\"><b style=\"color:#6366f1\">4.</b> A Máquina Analítica de Babbage foi construída inteira e funcionou em 1843.<div style=\"margin-top:6px;display:flex;gap:16px\"><label><input type=\"checkbox\" data-ev=\"f4-verdade\"> ✔ Verdade</label><label><input type=\"checkbox\" data-ev=\"f4-falso\"> ✘ Falso</label></div></div><p style=\"font-size:12px;color:#6b7280\">⚠️ O assistente de IA pode cometer erros. Confira as informações importantes.</p><div style=\"border:2px dashed #6366f1;border-radius:12px;padding:10px;margin-top:10px\"><b>✏️ Correções para o meu trabalho</b><p style=\"margin:6px 0 2px\">Frase 2, o certo é:</p><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"c2-errada\"> Em 1950, Alan Turing inventou o tablet.</label><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"c2-certa\"> Em 1950, Alan Turing propôs o jogo da imitação.</label><p style=\"margin:8px 0 2px\">Frase 4, o certo é:</p><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"c4-certa\"> A Máquina Analítica nunca foi construída inteira.</label><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"c4-errada\"> A Máquina Analítica foi construída em 2022.</label></div></div>" },
            "sciencemuseum.exemplo/maquina-analitica": { titulo: "Science Museum · A Máquina Analítica de Charles Babbage", palavras: "maquina analitica babbage 1843 construida engrenagens", resumo: "Página do museu de ciência de Londres, com autor e data.", html: "<p>⚙️ Charles Babbage projetou a Máquina Analítica, mas <b>nunca terminou a máquina</b>. Só um <b>modelo de teste</b> foi montado, e ele está no acervo do museu, em Londres.</p><p style='color:#555'>Texto da equipe de curadores do Science Museum · Londres</p>" },
            "blog-curiosidades-top.exemplo/maquina-1843": { titulo: "VOCÊ NÃO VAI ACREDITAR: a máquina de 1843 que já era um computador!!!", seguro: false, palavras: "maquina analitica babbage 1843 computador", resumo: "Sem autor · cheio de anúncios · clique e ganhe um brinde!!!", html: "<p>ELA FUNCIONAVA PERFEITAMENTE E FAZIA TUDO SOZINHA!!! Esconderam isso de você!!! 🎁 Clique e ganhe um brinde!!!</p>" }
          },
          passos: [
            { faca: "Leia a resposta do assistente. A <b>frase 4</b> diz que a Máquina Analítica foi construída inteira. Será? Para conferir, abra uma <b>nova guia</b>: o <b>+</b> ao lado da guia.", ok: "novaAba", onde: "web:novaaba" },
            { faca: "No Buscador, digite <b>Máquina Analítica</b> e aperte <b>Enter</b>.", ok: "/^buscar:.*[Aa]nal/", onde: "web:busca" },
            { faca: "Apareceram dois sites. Abra a <b>fonte confiável</b>: a que diz <b>quem escreveu</b> e não exagera.", ok: "link:sciencemuseum.exemplo/maquina-analitica", erros: { "link:blog*": "Esse blog não tem autor, grita com exclamações e promete brinde: não é confiável. Clique na seta ← e escolha o outro." } },
            { faca: "O museu diz que a máquina <b>nunca foi construída inteira</b>. Volte para a guia do <b>Assistente de IA</b> (a primeira guia, lá em cima).", ok: "aba:0", onde: "aba:0" },
            { faca: "Na <b>frase 4</b>, marque <b>✘ Falso</b>: a IA inventou! Isso se chama <b>alucinação</b>.", ok: "marcar:f4-falso:sim", erros: { "marcar:f4-verdade:sim": "O museu acabou de mostrar que a máquina nunca foi construída inteira. Desmarque e marque ✘ Falso." } },
            { faca: "Lá embaixo, em <b>✏️ Correções</b>, marque o que é certo sobre a <b>frase 4</b>.", ok: "marcar:c4-certa:sim", erros: { "marcar:c4-errada:sim": "Em 2022? Não! Releia o que o museu disse." } },
            { faca: "A <b>frase 2</b> diz que Turing inventou o celular em 1950. Na Sala 3 você viu o que ele propôs em 1950. Marque <b>✘ Falso</b> na frase 2.", ok: "marcar:f2-falso:sim", erros: { "marcar:f2-verdade:sim": "Em 1950 não existia celular! Releia a plaquinha da Sala 3." } },
            { faca: "Em <b>✏️ Correções</b>, marque o que é certo sobre a <b>frase 2</b>.", ok: "marcar:c2-certa:sim", erros: { "marcar:c2-errada:sim": "Tablet também não existia em 1950. O que Turing propôs foi um jogo…" } },
            { faca: "A <b>frase 1</b> está certa (você viu na Sala 4). Marque <b>✔ Verdade</b> nela.", ok: "marcar:f1-verdade:sim", erros: { "marcar:f1-falso:sim": "Releia a Sala 4: o nome nasceu em Dartmouth, em 1956." } },
            { faca: "A <b>frase 3</b> também está certa (Sala 7). Marque <b>✔ Verdade</b> nela.", ok: "marcar:f3-verdade:sim", erros: { "marcar:f3-falso:sim": "Releia a Sala 7: o Deep Blue venceu Kasparov em 1997." } }
          ],
          fimMsg: "Você conferiu as 4 frases, pegou 2 alucinações e escolheu a fonte confiável. A IA ajuda, mas quem confere é você! 🔎",
          explicacao: "Frases 1 e 3: verdade (Salas 4 e 7). Frases 2 e 4: alucinações da IA. Turing propôs o jogo da imitação em 1950; a Máquina Analítica nunca foi construída inteira (confirmado no site do museu, a fonte confiável: tem autor e não exagera; o blog sem autor e cheio de exclamações não é confiável)." },

        { tipo: "expedicao", k: "voto", mundo: MUNDO, titulo: "🎣 Depois da visita", pergunta: "E agora: quem inventou a inteligência artificial?", hora: "07:40", pecasAntes: 8, antes: "ae-pratica-1",
          sub: "Vote de novo. No projetor, a turma compara o antes e o depois.",
          opcoes: [{ ic: "🤖", t: "Um robô", cor: "#dc2626" }, { ic: "🧑‍🔬", t: "Um gênio, sozinho", cor: "#d97706" }, { ic: "👥", t: "Muita gente, aos poucos", cor: "#16a34a" }],
          explicacao: "Não existe um inventor só: existe uma turma, de 1843 até hoje. Mudou de ideia? Tudo bem: pensar de novo depois de aprender é o que os cientistas fazem." },

        { tipo: "expedicao", k: "revelacao", mundo: MUNDO, titulo: "❓ Quem é o Cronobô?", hora: "08:00", pecasAntes: 8,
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
          fecho: "O Cronobô é a IA de hoje: cada peça dele já está no seu bolso. 🤖📱 E a próxima placa dessa história pode ter o seu nome.",
          explicacao: "O Cronobô representa a inteligência artificial de hoje: ela foi montada peça por peça, por muita gente, e está no celular." },

        { tipo: "escolha", titulo: "🏆 Grande final do museu", desafioFinal: true,
          enunciado: "<p>Uma pergunta de cada sala. As respostas estão nas plaquinhas das salas (toque em “📖 Reler a plaquinha” em cada uma).</p>",
          perguntas: [
            { p: "🏛️ Sala 1: o que Ada Lovelace escreveu em 1843?", opcoes: ["O primeiro programa de computador, uma lista de passos", "O nome “inteligência artificial”", "As regras do xadrez"], certo: 0 },
            { p: "🏛️ Sala 2: o neurônio artificial funciona como…", opcoes: ["Uma câmera que tira fotos", "Um interruptor: se a soma dos sinais chegar ao limite, acende", "Uma lâmpada sempre acesa"], certo: 1 },
            { p: "🏛️ Sala 3: no jogo de Turing, como o juiz conversa?", opcoes: ["Olhando para a máquina", "Por telefone", "Por escrito, sem ver quem responde"], certo: 2 },
            { p: "🏛️ Sala 4: em que ano a área ganhou o nome “inteligência artificial”?", opcoes: ["1956", "1843", "2022"], certo: 0 },
            { p: "🏛️ Sala 5: como a máquina de 1958 aprendia?", opcoes: ["Recebendo todas as regras prontas", "Com exemplos: errou, ajusta; acertou, mantém", "Copiando a resposta de outra máquina"], certo: 1 },
            { p: "🏛️ Sala 6: o que foi o inverno da IA?", opcoes: ["Um tempo em que caiu neve nos computadores", "O nome de um jogo de xadrez", "Um tempo difícil: prometeram demais, os computadores eram fracos e o dinheiro sumiu"], certo: 2 },
            { p: "🏛️ Sala 7: o Deep Blue venceu o campeão em 1997. O que ele sabia fazer?", opcoes: ["Só jogar xadrez", "Jogar xadrez e conversar", "Dirigir carros"], certo: 0 },
            { p: "🏛️ Sala 8: do que a máquina precisa para aprender a enxergar?", opcoes: ["De uma foto só", "De milhões de fotos, cada uma com uma etiqueta", "De óculos"], certo: 1 },
            { p: "🏛️ Sala 9: “Um robô inventou a inteligência artificial.” Isso é…", opcoes: ["Verdade: foi o Cronobô", "Verdade: foi o Deep Blue", "Mito: a IA foi construída por muita gente"], certo: 2 }],
          explicacao: "A inteligência artificial foi construída por muita gente, de 1843 até hoje. E a regra do Cronobô: antes de acreditar, confira." }
      ],
      desafio: [],
      turbo: [],
      vf: [{ v: false, corrigir: { trecho: "nasceu em 2022", opcoes: ["nasceu em 2022", "ganhou o nome em 1956"], certo: "ganhou o nome em 1956" } },
        { v: true },
        { v: false, corrigir: { trecho: "sozinha, sem nenhuma pessoa", opcoes: ["sozinha, sem nenhuma pessoa", "com exemplos escolhidos por pessoas"], certo: "com exemplos escolhidos por pessoas" } },
        { v: true },
        { v: false, corrigir: { trecho: "Um robô inventou", opcoes: ["Um robô inventou", "Muita gente construiu"], certo: "Muita gente construiu" } }]
    }
  });
})();

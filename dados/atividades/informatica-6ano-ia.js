/* ============================================================
   ATIVIDADES — ⭐ Aula especial "Quem inventou a IA?" · 6º ano · modelo 🧭 Aula Expedição (30/11/2026)
   Mundo: 🏛️ Museu da Inteligência Artificial, com o robô Cronobô (o mesmo mundo em todas as séries desta aula).
   História do 6º (a do vídeo do 6º): à meia-noite, o Cronobô tropeça e se DESMONTA; as 8 PEÇAS do peito somem pelas
   PORTAS DO TEMPO. Atrás de cada porta, uma sala; cada peça dá a ele um PODER (seguir passos, acender, perguntar, ter
   um nome, aprender, jogar, enxergar, falar). No fim, ele fala de novo: a IA foi inventada por uma TURMA.
   Linguagem do 6º: aventura, frases bem curtas, uma ideia por frase, comparações de criança (receita, interruptor, bicicleta).
   BNCC (texto conferido em 30/11): EF06CO02 (instruções sequenciais: a receita do programa), EF06CO01 (classificar informações:
   as etiquetas das fotos) e EF06CO10 (usar a tecnologia analisando os impactos: conferir a IA) + Competência geral 5.
   Cada estação (tipo "expedicao") = 📖 plaquinha (campo "texto") → 👆 interação → 🃏 figurinha. O vídeo passa inteiro antes.
   Fatos: só os ✅ de ferramentas/aula_especial/ia-fontes.md.
   Nota (📝 aula avaliativa): interações das 9 salas + 🤖 simulador 50% + 🏆 Grande final do museu 50% (js/avaliativa.js).
   Professor Welington Laignier · Portal da Informática
   ============================================================ */
(function () {
  const P = window.PORTAL; P.expedicao = P.expedicao || {};
  const MUNDO = "informatica-6ano-ia";
  const PECAS = [
    { ic: "🗂️", cor: "#f59e0b", nome: "PROGRAMA" }, { ic: "⚡", cor: "#22c55e", nome: "NEURÔNIO" }, { ic: "💬", cor: "#3b82f6", nome: "PERGUNTA" },
    { ic: "🏷️", cor: "#a855f7", nome: "NOME: IA" }, { ic: "🔁", cor: "#ec4899", nome: "EXEMPLOS" }, { ic: "♞", cor: "#ef4444", nome: "ESTRATÉGIA" },
    { ic: "👁️", cor: "#06b6d4", nome: "OLHOS" }, { ic: "🔊", cor: "#eab308", nome: "VOZ" }];
  const FIG = {
    f1: { nome: "Ada Lovelace", ano: "⚙️ 1843 · Londres", img: "pioneiros/ada.webp", txt: "Escreveu o primeiro programa de computador: uma lista de ordens, como uma receita.", peca: PECAS[0] },
    f2: { nome: "McCulloch e Pitts", ano: "⚡ 1943", img: "pioneiros/mcculloch.webp", txt: "Desenharam o neurônio artificial: um interruptor que acende quando chega sinal suficiente.", peca: PECAS[1] },
    f3: { nome: "Alan Turing", ano: "💬 1950", img: "pioneiros/turing.webp", txt: "Fez a pergunta que ninguém esquece: as máquinas podem pensar?", peca: PECAS[2] },
    f4: { nome: "John McCarthy", ano: "🏷️ 1956", img: "pioneiros/mccarthy.webp", txt: "Ajudou a dar o nome: inteligência artificial.", peca: PECAS[3] },
    f5: { nome: "Frank Rosenblatt", ano: "🔁 1958", img: "pioneiros/rosenblatt.webp", txt: "Criou uma máquina que aprendia com exemplos.", peca: PECAS[4] },
    f6: { nome: "Geoffrey Hinton", ano: "❄️ no inverno da IA", img: "pioneiros/hinton.webp", txt: "Um dos cientistas que não desistiram, quando quase ninguém acreditava.", extra: "❄️ não desistiu" },
    f7: { nome: "Garry Kasparov × Deep Blue", ano: "♞ 1997", img: "pioneiros/kasparov.webp", txt: "O campeão mundial de xadrez perdeu para um computador gigante.", peca: PECAS[5] },
    f8: { nome: "Fei-Fei Li", ano: "👁️ 2009", img: "pioneiros/feifei.webp", txt: "Juntou milhões de fotos com nome para os computadores aprenderem a enxergar.", peca: PECAS[6] },
    f9: { nome: "Você!", ano: "🔊 hoje", emoji: "🚀", txt: "Quem confere o que a IA diz. A próxima peça pode ser sua!", peca: PECAS[7], extra: "🔎 quem confere" }
  };
  Object.keys(FIG).forEach(k => FIG[k].id = k);
  P.expedicao[MUNDO] = {
    nome: "🏛️ Museu da IA", videoId: "",   // vídeo do 6º: com a 🏭 Produção 2.0 (quando subir, pôr o id aqui e em js/historia.js › P.videosMissao)
    salas: [["⚙️", "1843", "A receita"], ["⚡", "1943", "O interruptor"], ["💬", "1950", "A pergunta"], ["🏷️", "1956", "O nome"], ["🔁", "1958", "Os exemplos"],
      ["❄️", "inverno", "O inverno"], ["♞", "1997", "O xadrez"], ["👁️", "2009", "Os olhos"], ["🔊", "hoje", "A voz"]].map(([ic, ano, nome]) => ({ ic, ano, nome })),
    pecas: PECAS,
    figurinhas: Object.keys(FIG).map(k => FIG[k])
  };
  const V = () => ({ ini: null, fim: null });   // o vídeo passa inteiro antes da leitura (formato padrão, 30/11)
  const E = (n, o) => Object.assign({ tipo: "expedicao", k: "estacao", mundo: MUNDO, sala: n, fig: "f" + n, figurinha: FIG["f" + n], video: V(n) }, o);

  P.registrarAtividades(MUNDO, {
    ae: {
      pratica: [
        { tipo: "expedicao", k: "voto", mundo: MUNDO, titulo: "🎣 Antes da aventura", pergunta: "Quem inventou a inteligência artificial?", hora: "00:00",
          sub: "Não tem resposta errada agora. No fim da aventura você vota de novo. 👀",
          opcoes: [{ ic: "🤖", t: "Um robô", cor: "#dc2626" }, { ic: "🧑‍🔬", t: "Um gênio, sozinho", cor: "#d97706" }, { ic: "👥", t: "Uma turma, em muitos anos", cor: "#16a34a" }],
          explicacao: "Guarde o seu voto: atrás das portas do tempo você vai descobrir quem ajudou a inventar a IA." }
      ],
      basico: [
        E(1, { titulo: "Porta 1 · Londres · 1843", texto: "Charles Babbage desenhou uma máquina gigante de <strong>engrenagens</strong>. Ela <strong>nunca foi construída inteira</strong>. Ada Lovelace escreveu as ordens para essa máquina seguir. Foi o <strong>primeiro programa</strong> de computador! <strong>Programa</strong> é uma lista de ordens em <strong>sequência</strong>, igual a uma <strong>receita de bolo</strong>: primeiro isso, depois aquilo. Se a ordem muda, tudo dá errado!", hora: "00:20", pecasAntes: 0,
          vitrine: { img: "fotos/maquina-analitica.webp", cred: "Foto real: o pedaço de teste da máquina de Babbage, num museu de Londres · Science Museum · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O despertador do celular toca na hora certa porque um <b>programa</b> segue os passos, um depois do outro.",
          int: { tipo: "escolher", layout: "linha", titulo: "🦷 Peça 1: ponha as ordens na sequência certa", sub: "Um programa para escovar os dentes. Falta a ordem <b>“⭐ pôr a pasta na escova”</b>. Em que lugar ela entra?",
            cracha: "<span class=\"exp-cracha\">⭐ pôr a pasta na escova</span>", valor: "⭐ pôr a pasta",
            linha: ["✋ pegar a escova", "?", "🦷 escovar os dentes", "?", "💧 enxaguar a boca"], certo: 1,
            erro: "Opa! Escovar sem pasta não dá. A pasta vem antes de escovar. Tente outra vaga." },
          explicacao: "A sequência certa: pegar a escova → pôr a pasta → escovar os dentes → enxaguar a boca. Um programa é uma lista de ordens em sequência, como a que Ada Lovelace escreveu em 1843." }),

        E(2, { titulo: "Porta 2 · 1943", texto: "Dois cientistas, Warren McCulloch e Walter Pitts, desenharam um <strong>neurônio artificial</strong>. Ele funciona como um <strong>interruptor</strong>. Chegam sinais: cada um vale <strong>1</strong> (ligado) ou <strong>0</strong> (desligado). O neurônio <strong>soma</strong> os sinais. Chegou sinal suficiente, ou seja, a soma chegou ao <strong>limite</strong>? A luz <strong>acende</strong>! Não chegou? Fica apagada.", hora: "01:10", pecasAntes: 1,
          vitrine: { img: "pioneiros/neuronio.webp", cred: "Desenho: o neurônio artificial (uma ideia feita de matemática, não uma máquina)" },
          onde: "Muitos <b>neurônios artificiais</b> ligados juntos ajudam o celular a reconhecer a sua <b>voz</b>.",
          int: { tipo: "lampada", titulo: "⚡ Peça 2: acenda a lâmpada do Cronobô",
            rodadas: [
              { limite: 2, quer: "acesa", pedido: "ligue os sinais (1) até a lâmpada <b>acender</b>. O limite é 2.", erro: "A lâmpada só acende quando a soma chega ao limite (2). Ligue mais um sinal." },
              { limite: 3, quer: "acesa", ini: [1, 0, 0], pedido: "o limite subiu para 3! Acenda a lâmpada de novo.", erro: "Com limite 3, a soma precisa chegar a 3: ligue os três sinais." }] },
          explicacao: "O neurônio artificial soma os sinais (cada um vale 1 ou 0). Se a soma chega ao limite, a luz acende, como um interruptor." }),

        E(3, { titulo: "Porta 3 · 1950", texto: "Alan Turing fez uma pergunta que ninguém esquece: <strong>será que as máquinas podem pensar?</strong> Ele inventou um jogo para testar. Um juiz conversa <strong>por escrito</strong> com alguém escondido, <strong>sem ver</strong> quem é. Se o juiz não descobrir que do outro lado é uma máquina, a máquina passou no teste!", hora: "02:00", pecasAntes: 2,
          vitrine: { img: "fotos/pilot-ace.webp", cred: "Foto real: parte do Pilot ACE, computador construído a partir do projeto de Alan Turing · Science Museum, Londres · foto de Robert-brook · Wikimedia Commons · CC0 (uso livre)" },
          onde: "O “<b>Não sou um robô</b>” dos sites é um teste para saber se quem está ali é gente ou máquina.",
          int: { tipo: "escolher", titulo: "🕵️ Peça 3: no jogo de Turing, como o juiz descobre quem é a máquina?", sub: "A resposta está na plaquinha.",
            opcoes: [{ t: "👀 Olhando bem para ela", why: "Não pode olhar! Releia a plaquinha: o juiz não vê quem está do outro lado." },
              { t: "✍️ Só conversando por escrito, sem ver quem é", ok: true },
              { t: "🔌 Puxando o fio da tomada", why: "Ha-ha! Não. Releia a plaquinha: o juiz só conversa." }] },
          explicacao: "No jogo de Turing (1950), o juiz conversa por escrito, sem ver quem responde. Se não descobrir que é uma máquina, ela passou no teste." }),

        E(4, { titulo: "Porta 4 · 1956", texto: "Em <strong>1956</strong>, nos Estados Unidos, um grupo de cientistas se reuniu num encontro de verão. A ideia ganhou um nome em inglês: <em>Artificial Intelligence</em>. Em português, <strong>inteligência artificial</strong>. A sigla é <strong>IA</strong>: o <strong>I</strong> de inteligência e o <strong>A</strong> de artificial. Quer dizer computadores fazendo coisas que pareciam só de gente, como aprender e decidir.", hora: "02:50", pecasAntes: 3,
          vitrine: { ic: "🏫", cred: "O encontro de 1956 foi numa faculdade dos Estados Unidos. Ali a ideia ganhou nome." },
          onde: "Todo “<b>IA</b>” que você vê num app ou num jogo é a sigla de inteligência artificial.",
          int: { tipo: "escolher", layout: "carta", titulo: "🏷️ Peça 4: o que quer dizer “Artificial Intelligence”?", sub: "Toque na tradução certa.",
            opcoes: [{ ic: "🌐", t: "Internet antiga", why: "Não! Releia a plaquinha: é o nome da ideia em inglês." },
              { ic: "🤖", t: "Inteligência artificial (IA)", ok: true },
              { ic: "🎬", t: "Imagem animada", why: "Não é isso. Releia a plaquinha: em português, o nome é…" }] },
          explicacao: "Artificial Intelligence, em português, é inteligência artificial: a IA. O nome nasceu em 1956." }),

        E(5, { titulo: "Porta 5 · 1958", texto: "Frank Rosenblatt mostrou uma máquina que <strong>aprendia com exemplos</strong>! Ela dava um palpite. <strong>Errou?</strong> Tentava de novo, um pouco diferente. <strong>Acertou?</strong> Guardava. É igual a você aprendendo a <strong>andar de bicicleta</strong>: cai, ajusta e tenta de novo, até conseguir. E quem mostra os exemplos para a máquina são <strong>pessoas</strong>.", hora: "03:40", pecasAntes: 4,
          vitrine: { img: "fotos/mark1-perceptron.webp", cred: "Foto real: o Mark I Perceptron, a máquina feita com a ideia de Rosenblatt (por volta de 1959–1960), na figura do manual de operação · Wikimedia Commons · domínio público" },
          onde: "O vídeo que aparece <b>recomendado</b> para você foi escolhido por uma máquina que aprende com exemplos.",
          int: { tipo: "ensinar", titulo: "🔁 Peça 5: ensine a máquina com exemplos", sub: "A máquina dá um palpite. Diga se ela <b>acertou</b> ou <b>errou</b>.",
            cartoes: [{ fig: "🐶", nome: "cachorro", palpite: "gato" }, { fig: "🐱", nome: "gato", palpite: "gato" }, { fig: "🐟", nome: "peixe", palpite: "peixe" }] },
          explicacao: "A máquina de 1958 aprendia com exemplos: errou, tenta de novo; acertou, guarda. 🐶 disse gato: errou. 🐱 disse gato: acertou. 🐟 disse peixe: acertou." }),

        E(6, { titulo: "Porta 6 · o inverno da IA", texto: "De repente, caiu neve no museu! Na história de verdade, não foi neve: foi um <strong>tempo difícil</strong>. Prometeram máquinas muito inteligentes, mas os computadores ainda eram <strong>fracos</strong>. Quase ninguém acreditou mais na ideia, e o <strong>dinheiro</strong> das pesquisas sumiu. Esse tempo se chama <strong>inverno da inteligência artificial</strong>. Mas alguns cientistas <strong>não desistiram</strong>, como Geoffrey Hinton. E a luz voltou!", hora: "04:30", pecasAntes: 5,
          vitrine: { img: "fotos/cadr-lisp.webp", cred: "Foto real: os fios por dentro de um computador de pesquisa em IA do fim dos anos 1970 · MIT Museum · foto de Daderot · Wikimedia Commons · CC0 (uso livre)" },
          onde: "Os cientistas que <b>não desistiram</b> no inverno ajudaram a criar o reconhecimento de voz do celular.",
          int: { tipo: "escolher", titulo: "❄️ O que foi o inverno da IA?", sub: "Toque na resposta certa. Ela está na plaquinha.",
            opcoes: [{ t: "Caiu neve de verdade dentro dos computadores", why: "No museu do vídeo caiu neve, mas era só um jeito de mostrar. Releia a plaquinha!" },
              { t: "Um tempo em que quase ninguém acreditou na ideia e o dinheiro das pesquisas sumiu", ok: true },
              { t: "Os robôs foram dormir no frio", why: "Ha-ha! Não. Releia a plaquinha: o que sumiu?" }] },
          explicacao: "O inverno da IA foi um tempo difícil: os computadores eram fracos, quase ninguém acreditou na ideia e o dinheiro sumiu. Mas alguns cientistas não desistiram." }),

        E(7, { titulo: "Porta 7 · 1997", texto: "Um computador gigante, o <strong>Deep Blue</strong>, enfrentou o campeão mundial de xadrez, <strong>Garry Kasparov</strong>. E venceu! O Deep Blue era um <strong>supercomputador</strong>: um computador gigante e muito mais rápido que os comuns. Ele calculava <strong>milhões de jogadas por segundo</strong>. Mas tinha um porém: ele <strong>só sabia jogar xadrez</strong>.", hora: "05:20", pecasAntes: 5,
          vitrine: { img: "fotos/deep-blue.webp", cred: "Foto real: um dos dois armários do Deep Blue · Computer History Museum, EUA · foto de James the photographer · Wikimedia Commons · CC BY 2.0" },
          onde: "O adversário dos <b>jogos</b> em que você joga contra o computador.",
          int: { tipo: "escolher", layout: "carta", titulo: "♞ Peça 6: qual destes era o Deep Blue?", sub: "Pista da plaquinha: um computador gigante.",
            opcoes: [{ ic: "📱", t: "Um celular", why: "Em 1997 não tinha celular assim. O Deep Blue era um computador gigante." },
              { img: "fotos/deep-blue.webp", t: "Um supercomputador gigante", ok: true },
              { img: "fotos/maquina-analitica.webp", t: "Uma máquina de engrenagens", why: "Essa é a máquina de 1843, da Porta 1!" }] },
          explicacao: "O Deep Blue era um supercomputador gigante. Em 1997, ele venceu o campeão mundial de xadrez. Calculava milhões de jogadas por segundo, mas só sabia jogar xadrez." }),

        E(8, { titulo: "Porta 8 · 2009", texto: "A professora <strong>Fei-Fei Li</strong> teve uma ideia: para aprender a <strong>enxergar</strong>, o computador precisa ver muitos exemplos. A equipe dela juntou <strong>milhões de fotos</strong>, cada uma com uma <strong>etiqueta</strong>: o nome do que aparece nela (gato, maçã, bola…). Depois de ver muitos exemplos, a máquina olha uma foto nova e diz: <strong>é um gato!</strong>", hora: "06:10", pecasAntes: 6,
          vitrine: { img: "img/fotos/data-center.webp", cred: "Foto real: o corredor de um data center, lugar com muitos computadores onde as máquinas aprendem · PiDatacenters · Wikimedia Commons · CC BY-SA 4.0" },
          onde: "O celular que <b>abre com o seu rosto</b> e a câmera que reconhece as coisas.",
          int: { tipo: "etiquetar", titulo: "🏷️ Peça 7: dê uma etiqueta a cada foto", sub: "Escolha o <b>nome</b> do que aparece em cada foto. É assim que a máquina aprende a enxergar.",
            etiquetas: ["gato", "cachorro", "maçã", "bola"],
            itens: [{ fig: "🍎", r: "maçã" }, { fig: "🐱", r: "gato" }, { fig: "⚽", r: "bola" }, { fig: "🐶", r: "cachorro" }] },
          explicacao: "Fei-Fei Li e a equipe juntaram milhões de fotos, cada uma com uma etiqueta (o nome do que aparece). Com muitos exemplos, a máquina aprendeu a enxergar." }),

        E(9, { titulo: "Porta 9 · hoje", texto: "Hoje existem <strong>assistentes de IA</strong> que conversam com a gente. A última peça encaixou, e o Cronobô <strong>voltou a falar</strong>! Mas, empolgado, ele disse: “Ada Lovelace inventou o celular!”. <strong>Errado!</strong> A IA também <strong>erra</strong>: às vezes inventa uma resposta que parece certa. Por isso, a regra do Cronobô: a IA ajuda, mas <strong>quem confere é você</strong>.", hora: "07:00", pecasAntes: 7,
          vitrine: { ic: "📱", cred: "A IA de hoje cabe no bolso: está no celular, nos apps que você usa." },
          onde: "O <b>tradutor</b> e o <b>corretor</b> do teclado. E, quando a IA responder alguma coisa, <b>confira</b>.",
          int: { tipo: "escolher", layout: "frase", titulo: "🔊 Peça 8: o Cronobô disse “Ada Lovelace inventou o celular!”. O que você faz?", sub: "Toque na melhor atitude.",
            opcoes: [{ t: "“Acredito: robô nunca erra.”", why: "Erra, sim! Releia a plaquinha: a IA também erra." },
              { t: "“Conto para todo mundo agora!”", why: "Calma! Antes de espalhar, é preciso conferir." },
              { t: "“Confiro num site confiável, porque a IA também erra.”", ok: true }] },
          explicacao: "A IA ajuda, mas também erra. Por isso, quem confere é você: num site confiável, que diz quem escreveu." }),

        { tipo: "sim_pc", titulo: "🤖 Simulador: confira o assistente de IA",
          enunciado: "<p>Você pediu ajuda a um <strong>assistente de IA</strong> para um trabalho. Ele respondeu rapidinho… mas <strong>acertou tudo?</strong> Confira num <strong>site confiável</strong> e marque cada frase. O <strong>Bit</strong> ajuda, um passo de cada vez.</p>",
          abertas: ["web"], inicioWeb: "assistente-ia.exemplo/conversa",
          web: {
            "assistente-ia.exemplo/conversa": { titulo: "Assistente de IA", html: "<div style=\"font-family:Segoe UI,sans-serif;max-width:760px\"><div style=\"margin-left:auto;max-width:460px;background:#e0e7ff;border-radius:16px 16px 4px 16px;padding:10px 14px;margin-bottom:12px\">Me conta 3 fatos sobre a história da inteligência artificial?</div><div><span style=\"display:inline-flex;width:26px;height:26px;border-radius:50%;background:#14213d;color:#fff;align-items:center;justify-content:center\">✨</span> Claro! Aqui vão 3 fatos:</div><div style=\"border:2px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fafafa\"><b style=\"color:#6366f1\">1.</b> Em 1843, Ada Lovelace escreveu o primeiro programa de computador.<div style=\"margin-top:6px;display:flex;gap:16px\"><label><input type=\"checkbox\" data-ev=\"f1-verdade\"> ✔ Certo</label><label><input type=\"checkbox\" data-ev=\"f1-falso\"> ✘ Errado</label></div></div><div style=\"border:2px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fafafa\"><b style=\"color:#6366f1\">2.</b> Em 1950, Alan Turing inventou o videogame.<div style=\"margin-top:6px;display:flex;gap:16px\"><label><input type=\"checkbox\" data-ev=\"f2-verdade\"> ✔ Certo</label><label><input type=\"checkbox\" data-ev=\"f2-falso\"> ✘ Errado</label></div></div><div style=\"border:2px solid #e5e7eb;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fafafa\"><b style=\"color:#6366f1\">3.</b> Em 1997, o computador Deep Blue venceu o campeão mundial de xadrez.<div style=\"margin-top:6px;display:flex;gap:16px\"><label><input type=\"checkbox\" data-ev=\"f3-verdade\"> ✔ Certo</label><label><input type=\"checkbox\" data-ev=\"f3-falso\"> ✘ Errado</label></div></div><p style=\"font-size:12px;color:#6b7280\">⚠️ O assistente de IA pode cometer erros. Confira as informações importantes.</p><div style=\"border:2px dashed #6366f1;border-radius:12px;padding:10px;margin-top:10px\"><b>✏️ Correção para o meu trabalho</b><p style=\"margin:6px 0 2px\">Frase 2, o certo é:</p><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"c2-certa\"> Em 1950, Alan Turing perguntou se as máquinas podem pensar.</label><label style=\"display:block\"><input type=\"checkbox\" data-ev=\"c2-errada\"> Em 1950, Alan Turing inventou o celular.</label></div></div>" },
            "museudacomputacao.exemplo/alan-turing": { titulo: "Museu da Computação · Alan Turing", palavras: "alan turing 1950 pensar maquinas", resumo: "Página do museu, com o nome de quem escreveu.", html: "<p>💬 Em 1950, <b>Alan Turing</b> escreveu um texto famoso com a pergunta: <b>as máquinas podem pensar?</b> Nele, ele propôs um jogo: um juiz conversa por escrito, sem ver quem responde.</p><p style='color:#555'>Texto da equipe do museu · revisado em 2026</p>" },
            "curiosidades-top.exemplo/turing-games": { titulo: "VOCÊ NÃO SABIA!!! Turing inventou o VIDEOGAME!!!", seguro: false, palavras: "alan turing videogame 1950", resumo: "Sem autor · cheio de anúncios · ganhe moedas no jogo!!!", html: "<p>ELE INVENTOU O VIDEOGAME E NINGUÉM TE CONTOU!!! 🎮 Clique e ganhe moedas!!!</p>" }
          },
          passos: [
            { faca: "Leia a resposta do assistente. A <b>frase 2</b> diz que Turing inventou o videogame. Será? Para conferir, abra uma <b>nova guia</b>: o <b>+</b> ao lado da guia.", ok: "novaAba", onde: "web:novaaba" },
            { faca: "No Buscador, digite <b>Alan Turing</b> e aperte <b>Enter</b>.", ok: "/^buscar:.*[Tt]uring/", onde: "web:busca" },
            { faca: "Apareceram dois sites. Abra o <b>site confiável</b>: o que diz <b>quem escreveu</b> e não grita.", ok: "link:museudacomputacao.exemplo/alan-turing", erros: { "link:curiosidades*": "Esse site não diz quem escreveu, grita com exclamações e promete moedas: não é confiável. Clique na seta ← e escolha o outro." } },
            { faca: "O museu diz que Turing <b>perguntou se as máquinas podem pensar</b>. Volte para a guia do <b>Assistente de IA</b> (a primeira guia, lá em cima).", ok: "aba:0", onde: "aba:0" },
            { faca: "Na <b>frase 2</b>, marque <b>✘ Errado</b>: a IA inventou essa!", ok: "marcar:f2-falso:sim", erros: { "marcar:f2-verdade:sim": "O museu acabou de mostrar outra coisa. Desmarque e marque ✘ Errado." } },
            { faca: "Lá embaixo, em <b>✏️ Correção</b>, marque o que é certo sobre a <b>frase 2</b>.", ok: "marcar:c2-certa:sim", erros: { "marcar:c2-errada:sim": "Celular em 1950? Não! Releia o que o museu disse." } },
            { faca: "A <b>frase 1</b> está certa (você viu na Porta 1). Marque <b>✔ Certo</b>.", ok: "marcar:f1-verdade:sim", erros: { "marcar:f1-falso:sim": "Releia a Porta 1: Ada escreveu o primeiro programa em 1843." } },
            { faca: "A <b>frase 3</b> também está certa (Porta 7). Marque <b>✔ Certo</b>.", ok: "marcar:f3-verdade:sim", erros: { "marcar:f3-falso:sim": "Releia a Porta 7: o Deep Blue venceu o campeão de xadrez em 1997." } }
          ],
          fimMsg: "Você conferiu as 3 frases, achou o erro da IA e escolheu o site confiável. A IA ajuda, mas quem confere é você! 🔎",
          explicacao: "Frases 1 e 3: certas (Portas 1 e 7). Frase 2: errada; o certo é que Turing perguntou se as máquinas podem pensar (o site do museu, que diz quem escreveu, é o confiável; o site que grita e promete moedas não é)." },

        { tipo: "expedicao", k: "voto", mundo: MUNDO, titulo: "🎣 Depois da aventura", pergunta: "E agora: quem inventou a inteligência artificial?", hora: "07:40", pecasAntes: 8, antes: "ae-pratica-1",
          sub: "Vote de novo. No projetor, a turma compara o antes e o depois.",
          opcoes: [{ ic: "🤖", t: "Um robô", cor: "#dc2626" }, { ic: "🧑‍🔬", t: "Um gênio, sozinho", cor: "#d97706" }, { ic: "👥", t: "Uma turma, em muitos anos", cor: "#16a34a" }],
          explicacao: "Cada peça veio de uma pessoa diferente, numa época diferente: a IA foi inventada por uma turma. Mudou de ideia? Que bom: é assim que a gente aprende!" },

        { tipo: "expedicao", k: "revelacao", mundo: MUNDO, titulo: "❓ Quem é o Cronobô?", hora: "08:00", pecasAntes: 8,
          sub: "Toque em cada peça do peito dele e descubra onde esse poder está no seu celular.",
          itens: [
            { ic: "🗂️", peca: "PROGRAMA", cor: "#f59e0b", app: "Todo <b>app</b> é um programa" },
            { ic: "⚡", peca: "NEURÔNIO", cor: "#22c55e", app: "Reconhecer a sua <b>voz</b>" },
            { ic: "💬", peca: "PERGUNTA", cor: "#3b82f6", app: "O <b>assistente</b> que responde" },
            { ic: "🏷️", peca: "NOME: IA", cor: "#a855f7", app: "O “<b>IA</b>” escrito nos apps" },
            { ic: "🔁", peca: "EXEMPLOS", cor: "#ec4899", app: "O <b>vídeo recomendado</b> para você" },
            { ic: "♞", peca: "ESTRATÉGIA", cor: "#ef4444", app: "O adversário do <b>jogo</b>" },
            { ic: "👁️", peca: "OLHOS", cor: "#06b6d4", app: "<b>Abrir</b> o celular com o rosto" },
            { ic: "🔊", peca: "VOZ", cor: "#eab308", app: "O <b>tradutor</b> que fala" }],
          fecho: "O Cronobô é a IA de hoje: cada poder dele já está no seu bolso. 🤖📱 E ainda tem um espaço vazio no peito dele. A próxima peça pode ser sua!",
          explicacao: "O Cronobô representa a inteligência artificial de hoje: ela foi montada peça por peça, por uma turma, e está no celular." },

        { tipo: "escolha", titulo: "🏆 Grande final do museu", desafioFinal: true,
          enunciado: "<p>Uma pergunta de cada porta. As respostas estão nas plaquinhas (toque em “📖 Reler a plaquinha” em cada sala).</p>",
          perguntas: [
            { p: "🚪 Porta 1: um programa é…", opcoes: ["Uma lista de ordens em sequência, como uma receita", "Um desenho animado", "Um computador gigante"], certo: 0 },
            { p: "🚪 Porta 2: o neurônio artificial funciona como…", opcoes: ["Uma câmera", "Um interruptor: chegou sinal suficiente, a luz acende", "Uma calculadora quebrada"], certo: 1 },
            { p: "🚪 Porta 3: que pergunta Alan Turing fez?", opcoes: ["Quem ganha no xadrez?", "Qual é o maior computador?", "Será que as máquinas podem pensar?"], certo: 2 },
            { p: "🚪 Porta 4: “Artificial Intelligence”, em português, é…", opcoes: ["Inteligência artificial (IA)", "Internet antiga", "Imagem animada"], certo: 0 },
            { p: "🚪 Porta 5: como a máquina de 1958 aprendia?", opcoes: ["Lendo um livro inteiro", "Com exemplos: errou, tenta de novo; acertou, guarda", "Sozinha, sem ninguém"], certo: 1 },
            { p: "🚪 Porta 6: o que foi o inverno da IA?", opcoes: ["Neve de verdade nos computadores", "As férias dos cientistas", "Um tempo em que quase ninguém acreditou na ideia e o dinheiro sumiu"], certo: 2 },
            { p: "🚪 Porta 7: o Deep Blue venceu o campeão de xadrez. O que ele sabia fazer?", opcoes: ["Só jogar xadrez", "Jogar xadrez e conversar", "Fazer bolo"], certo: 0 },
            { p: "🚪 Porta 8: para aprender a enxergar, a máquina precisa de…", opcoes: ["Óculos", "Milhões de fotos, cada uma com uma etiqueta", "Uma foto só"], certo: 1 },
            { p: "🚪 Porta 9: a IA disse uma coisa estranha. O que você faz?", opcoes: ["Acredito, porque robô não erra", "Espalho para todo mundo", "Confiro num site confiável, porque a IA também erra"], certo: 2 }],
          explicacao: "A inteligência artificial foi inventada por uma turma, de 1843 até hoje. E a regra do Cronobô: a IA ajuda, mas quem confere é você." }
      ],
      desafio: [],
      turbo: [],
      vf: [{ v: false, corrigir: { trecho: "Uma pessoa sozinha inventou", opcoes: ["Uma pessoa sozinha inventou", "Uma turma inventou"], certo: "Uma turma inventou" } },
        { v: true },
        { v: true },
        { v: true },
        { v: false, corrigir: { trecho: "nunca erra", opcoes: ["nunca erra", "também erra"], certo: "também erra" } }]
    }
  });
})();

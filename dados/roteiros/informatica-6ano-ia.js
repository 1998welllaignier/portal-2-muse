/* Roteiro da aula (só para o professor) — ⭐ Aula especial: Quem inventou a IA? (6º Ano) · cópia fiel da aula do 7º (decisão do professor, 30/11/2026) · 🏛️ Museu da IA · 📝 aula avaliativa
   Condução da aula: falas, dinâmicas, manejo e as respostas de todas as atividades (o quadro ✅ Respostas é gerado das atividades).
   Professor Welington Laignier · Portal da Informática · 30/11/2026 (conversa Nova 3) */
PORTAL.registrarRoteiro("informatica-6ano-ia", {
  antes: [
    "🔊 Caixinha de som ligada (o vídeo tem som só no projetor)",
    "🖥️ Computadores ligados pelo Veyon, com o portal aberto",
    "▶️ Iniciar aula: missão ⭐ Aula especial – Quem inventou a IA?, com a caixinha 📝 “Esta aula é a AVALIAÇÃO do bimestre” MARCADA",
    "🎬 Vídeo do 6º (🏛️ Museu da IA) pronto na 🎤 Aula ao vivo",
    "📽️ Tela da aula avaliativa no projetor (📝 Prova › 📽️ Abrir a tela da aula avaliativa) para depois da largada",
    "🎮 Jogos da recreação definidos (para quem entregar)"
  ],
  ae: {
    tempoProprio: true,
    datas: "📝 Aula especial do 6º · qui 03/12: 6º A (13h30), 6º B (15h) · 6º C: perdeu a seg 30/11 (feriado), remarcar pelo 📆 Remarcar (sex 04/12 ou seg 07/12), sem revisão rápida · BNCC: atualidade (Cultura Digital), EF06CO02 (instruções sequenciais: o programa), EF06CO01 (classificar informações: as etiquetas das fotos), EF06CO10 (analisar os impactos da tecnologia) e Competência geral 5 · leitura guiada 🟢 curta",
    tempo: [
      { min: 5, icone: "🚦", t: "Sala de espera (lobby): chegada, avatar, jogos" },
      { min: 8, icone: "🎬", t: "Vídeo inteiro do 6º (Museu da IA, mito ou verdade)" },
      { min: 7, icone: "📖", t: "Leitura guiada curta (3 trechos) + roleta" },
      { min: 2, icone: "📝", t: "Aviso da avaliação + 🏁 largada" },
      { min: 43, icone: "🏛️", t: "Apostila sozinho: 9 salas, simulador, voto, revelação e 🏆 Grande final" },
      { min: 10, icone: "🎮", t: "Recreação (quem entregou)" }
    ],
    abertura: [
      { fala: "Hoje é dia de avaliação, mas é uma avaliação diferente: vocês vão visitar um museu! A pontuação da apostila de hoje vira a nota do bimestre." },
      { acao: "Diga com calma o que conta: as atividades que o portal corrige sozinho (as 9 salas, o simulador e o 🏆 Grande final). Ler em voz alta, roleta e quem termina primeiro NÃO contam." },
      { fala: "Acertar de primeira vale mais. Errou? Releia a plaquinha com calma e tente de novo: ainda vale, só um pouquinho menos. Ninguém precisa correr." },
      { fala: "Antes do vídeo, uma pergunta: quem inventou a inteligência artificial? Guardem a resposta na cabeça." },
      { acao: "Passe o vídeo inteiro na 🎤 Aula ao vivo. Depois, a leitura guiada curta, com a roleta." }
    ],
    siglas: "IA = inteligência artificial (em inglês, Artificial Intelligence). Machine learning = aprendizado de máquina; deep learning = aprendizado profundo. Mito = algo que muita gente fala, mas não é verdade. Alucinação = quando a IA inventa uma resposta que parece certa e é falsa.",
    onde: {
      pergunta: "Onde vocês já usaram inteligência artificial hoje, sem perceber?",
      fechamento: "No vídeo recomendado, no celular que abre pelo rosto, no tradutor, no corretor do teclado e no mapa que desvia do trânsito. E a regra do Cronobô: antes de acreditar, confira.",
      dica: "Peça exemplos do celular deles: cada resposta é uma peça do peito do Cronobô."
    },
    demonstracao: "Na largada, mostre pelo Veyon onde fica o mapa das salas (em cima da estação), o botão 📖 Reler a plaquinha e a figurinha que aparece no fim de cada sala. Avise que o simulador abre em tela cheia e que o Bit ajuda um passo de cada vez.",
    atencao: [
      "Sala 3 (mito ou verdade): a placa diz que o juiz OLHA para a máquina. É MITO: no jogo de Turing, ele conversa por escrito, sem ver quem responde.",
      "Sala 4 (linha do tempo): a placa de 1956 vai na vaga entre 1950 e 1958 (a 3ª vaga). Muitos põem logo depois de 1843.",
      "Sala 9: são TRÊS mitos e UMA verdade. A verdade é “A IA foi construída por muita gente, em mais de 180 anos”.",
      "Simulador: a frase 4 (a máquina foi construída inteira) e a frase 2 (Turing inventou o celular) são FALSAS. A fonte confiável é o site do museu (tem autor e não exagera), não o blog cheio de exclamações.",
      "O voto (antes e depois) e a revelação do Cronobô não valem nota: não têm certo nem errado.",
      "Quem faltar hoje faz a prova do portal na 2ª chamada (padrão do painel, em 📝 Prova › Regras da aula avaliativa)."
    ],
    perguntas: [
      { p: "Professor, quem inventou a IA, afinal?", r: "Ninguém sozinho. Foi uma turma de 1843 até hoje: Ada Lovelace, McCulloch e Pitts, Turing, McCarthy, Rosenblatt, Fei-Fei Li e muita gente. Por isso “um robô inventou a IA” é mito." },
      { p: "A IA nasceu em 2022?", r: "Mito. Em 2022 chegaram os assistentes que conversam, mas o nome “inteligência artificial” é de 1956 e a história começa em 1843." },
      { p: "A máquina aprende sozinha?", r: "Ela aprende com exemplos, mas são pessoas que escolhem os exemplos e conferem se ela está aprendendo certo. “Sozinha, sem ninguém” é mito." },
      { p: "O Deep Blue pensava?", r: "Ele calculava cerca de 200 milhões de posições por segundo, mas só sabia jogar xadrez. Não conversava nem fazia outra coisa." },
      { p: "O que é alucinação?", r: "Quando a IA inventa uma resposta que parece certa, mas é falsa. Por isso: antes de acreditar, confira numa fonte confiável." },
      { p: "Quanto eu tirei?", r: "A nota sai no 📒 Meu boletim a partir de amanhã (meia-noite), com a explicação de como foi calculada." }
    ],
    curiosidade: "O Cronobô tem esse nome por causa de “crono”, que vem do grego e quer dizer tempo, como em cronômetro: ele é o robô do tempo."
  }
});

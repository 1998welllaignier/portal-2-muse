/* Roteiro da aula (só para o professor) — ⭐ Aula especial: Quem inventou a IA? (9º Ano) · 🏛️ Museu da IA · 📝 aula avaliativa
   Condução da aula: falas, dinâmicas, manejo e as respostas de todas as atividades (o quadro ✅ Respostas é gerado das atividades).
   Professor Welington Laignier · Portal da Informática · 30/11/2026 (conversa 🏛️ Visita ao museu) */
PORTAL.registrarRoteiro("informatica-9ano-ia", {
  antes: [
    "🔊 Caixinha de som ligada (o vídeo tem som só no projetor)",
    "🖥️ Computadores ligados pelo Veyon, com o portal aberto",
    "▶️ Iniciar aula: escolha a missão ⭐ Aula especial – Quem inventou a IA? (no calendário da turma aparece a 🔁 Revisão: troque) e MARQUE a caixinha 📝 “Esta aula é a AVALIAÇÃO do bimestre”",
    "📢 Vídeo do aviso da última semana do 9º (0:44, youtu.be/O5RX99b9-G4): passa logo depois do lobby e antes do vídeo da aula (a faixa “Obrigado por tudo, 9º ano!” do lobby some quando ele toca)",
    "🎬 Vídeo do 9º (🏛️ Museu da IA, 10 min 28 s) pronto na 🎤 Aula ao vivo",
    "📽️ Tela da aula avaliativa no projetor (📝 Prova › 📽️ Abrir a tela da aula avaliativa) para depois da largada",
    "🎮 Jogos da recreação definidos (para quem entregar)"
  ],
  ae: {
    tempoProprio: true,
    datas: "📝 Aula avaliativa do 4º bimestre · ter 01/12: 9º C (9h) · qui 03/12: 9º D (9h) · 9º A e 9º B: sex 04/12 ou seg 07/12 (a definir pelo professor) · BNCC: EF09CO07, EF09CO08, EF09CO10 e Competência geral 5 (cultura digital) · leitura guiada 🟢 curta (3 trechos, ~200 palavras)",
    tempo: [
      { min: 5, icone: "🚦", t: "Sala de espera (lobby): chegada, avatar, jogos" },
      { min: 1, icone: "📢", t: "Vídeo do aviso da última semana (0:44)" },
      { min: 10, icone: "🎬", t: "Vídeo inteiro do 9º (Cronobô atravessa o Museu da IA)" },
      { min: 6, icone: "📖", t: "Leitura guiada curta (3 trechos) + roleta" },
      { min: 2, icone: "📝", t: "Aviso da avaliação + 🏁 largada" },
      { min: 41, icone: "🏛️", t: "Apostila sozinho: voto, 10 salas, 🤖 simulador, voto de novo, quem é o Cronobô e 🏆 Grande final do museu" },
      { min: 10, icone: "🎮", t: "Recreação (quem entregou)" }
    ],
    abertura: [
      { fala: "Hoje é dia de avaliação, mas é uma avaliação diferente: vocês vão visitar o Museu da Inteligência Artificial com o Cronobô. A pontuação da apostila de hoje vira a nota do bimestre." },
      { acao: "Diga com calma o que conta: as 10 salas, o 🤖 simulador e o 🏆 Grande final do museu (o portal corrige sozinho). Os dois votos, a revelação do Cronobô, ler em voz alta, a roleta e quem termina primeiro NÃO contam." },
      { fala: "Acertar de primeira vale mais. Errou? Toque em “📖 Reler a plaquinha”, leia com calma e tente de novo. Todas as respostas estão nas plaquinhas. Ninguém precisa correr." },
      { fala: "Antes do vídeo, uma pergunta para vocês guardarem: uma máquina pode pensar? No fim da visita, vocês votam de novo." },
      { acao: "Primeiro o 📢 vídeo do aviso da última semana (0:44); depois o vídeo inteiro da aula na 🎤 Aula ao vivo; por fim, a leitura guiada curta do 💡 Para começar, com a roleta." }
    ],
    siglas: "IA = inteligência artificial (em inglês, Artificial Intelligence, AI). Machine learning = aprendizado de máquina (aprender com exemplos); deep learning = aprendizado profundo (redes neurais com muitas camadas). Transformer = o tipo de rede neural de 2017 em que cada palavra presta atenção nas outras. CAPTCHA = o “Não sou um robô” dos sites. Alucinação = quando a IA inventa uma resposta que parece certa e é falsa.",
    onde: {
      pergunta: "Onde vocês já usaram inteligência artificial hoje, sem perceber?",
      fechamento: "No assistente que conversa, no celular que desbloqueia pelo rosto, no tradutor, no corretor do teclado, no filtro de spam do e-mail. E a regra de ouro: a IA ajuda, mas quem confere é você, numa fonte confiável.",
      dica: "Cada exemplo que eles derem é uma peça do peito do Cronobô: é isso que a revelação mostra no fim."
    },
    demonstracao: "Na largada, mostre pelo Veyon o mapa das 10 salas (em cima da estação), o botão 📖 Reler a plaquinha e a figurinha que aparece no fim de cada sala. Avise que o 🤖 simulador abre em tela cheia e que o Bit ajuda um passo de cada vez (💡 Mostre onde).",
    atencao: [
      "Sala 2 (neurônio): a lâmpada só acende quando a soma chega ao limite. Rodada 1: ligar 2 entradas (limite 2). Rodada 2: ligar as 3 (limite 3).",
      "Sala 3 (jogo da imitação): a máquina é a PORTA A, a que demora uns 30 segundos e erra a conta (105 621; o certo é 105 721). É o exemplo do artigo de Turing; muita gente entende como um truque: demorar e errar faz a máquina parecer gente. Quem marca a B costuma achar que máquina sempre acerta.",
      "Sala 4 (linha do tempo): o crachá de 1956 vai na vaga entre 1950 e 1958. Muitos põem logo depois de 1843.",
      "Sala 5 (ensinar a máquina): círculo → ela disse quadrado = ERROU; quadrado → quadrado = ACERTOU; triângulo → círculo = ERROU.",
      "Sala 6: a palavra que mais ajuda é “Babbage” (palavra rara). Sala 9: “dinheiro” mostra de qual banco a frase fala.",
      "Sala 10: a alucinação é “Ada Lovelace inventou o celular em 1843”.",
      "🤖 Simulador: frases 1 (Dartmouth, 1956) e 3 (Deep Blue, 1997) são VERDADE; frases 2 (Turing inventou o celular) e 4 (a máquina foi construída inteira) são FALSAS. A fonte confiável é o site do museu (tem autor e não exagera), não o blog cheio de exclamações.",
      "Os dois votos (“Uma máquina pode pensar?”) e a revelação do Cronobô não valem nota: não têm certo nem errado.",
      "Quem faltar faz a prova do portal na 2ª chamada (padrão do painel, em 📝 Prova › Regras da aula avaliativa)."
    ],
    perguntas: [
      { p: "Professor, quem inventou a IA, afinal?", r: "Ninguém sozinho. Foi muita gente, de 1843 até hoje: Ada Lovelace, McCulloch e Pitts, Turing, McCarthy, Rosenblatt, Karen Spärck Jones, Fei-Fei Li, a equipe do Transformer… É o peito do Cronobô: uma peça de cada um." },
      { p: "Uma máquina pode pensar?", r: "Até hoje ninguém fechou essa resposta. O próprio Turing, em 1950, achou a pergunta escorregadia e trocou por um jogo: se a máquina conversa e ninguém percebe que é máquina, ela passou no jogo. Mudar de ideia depois de aprender é o que os cientistas fazem." },
      { p: "A Máquina Analítica funcionava?", r: "Não: Babbage nunca terminou a máquina. Só um pedaço de teste foi montado e está no Science Museum, em Londres. A Ada escreveu o programa para uma máquina que nunca ficou pronta." },
      { p: "O Deep Blue pensava?", r: "Ele analisava cerca de 200 milhões de posições por segundo, mas só sabia jogar xadrez. Não conversava nem fazia outra coisa." },
      { p: "O que é alucinação?", r: "Quando a IA inventa uma resposta que parece certa, mas é falsa. Por isso a regra de ouro: a IA ajuda, mas quem confere é você, numa fonte confiável." },
      { p: "Quanto eu tirei?", r: "A nota sai no 📒 Meu boletim a partir de amanhã (meia-noite), com a explicação de como foi calculada." }
    ],
    curiosidade: "O Cronobô tem esse nome por causa de “crono”, que vem do grego e quer dizer tempo, como em cronômetro: ele é o robô do tempo."
  }
});

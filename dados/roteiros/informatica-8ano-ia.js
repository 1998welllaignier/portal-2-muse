/* Roteiro da aula (só para o professor) — ⭐ Aula especial: Quem inventou a IA? (8º Ano) · 🏛️ Museu da IA · 🕵️ fato ou fake · 📝 aula avaliativa
   Condução da aula: falas, dinâmicas, manejo e as respostas de todas as atividades (o quadro ✅ Respostas é gerado das atividades).
   Professor Welington Laignier · Portal da Informática · 30/11/2026 */
PORTAL.registrarRoteiro("informatica-8ano-ia", {
  antes: [
    "🔊 Caixinha de som ligada (o vídeo tem som só no projetor)",
    "🖥️ Computadores ligados pelo Veyon, com o portal aberto",
    "▶️ Iniciar aula: missão ⭐ Aula especial – Quem inventou a IA?, com a caixinha 📝 “Esta aula é a AVALIAÇÃO do bimestre” MARCADA (se a turma for fazer a aula valendo nota)",
    "📢 Vídeo do AVISO da última semana logo depois do lobby, antes do vídeo da aula",
    "🎬 Vídeo do 8º (🏛️ Museu da IA · fato ou fake, 7:31) pronto na 🎤 Aula ao vivo",
    "📽️ Tela da aula avaliativa no projetor (📝 Prova › 📽️ Abrir a tela da aula avaliativa) para depois da largada",
    "🎮 Jogos da recreação definidos (para quem entregar)"
  ],
  ae: {
    tempoProprio: true,
    datas: "📝 Aula especial do 8º · qua 02/12: 8º C (7h30), 8º D (9h), 8º A (13h30), 8º B (15h) · avaliações do 8º: qua 09/12 · BNCC: EF08CO11 (precisão e vieses das fontes), EF08CO07 (compartilhar com responsabilidade), Competência geral 5, atualidade (Cultura Digital) · leitura guiada 🟢 curta (3 trechos)",
    tempo: [
      { min: 5, icone: "🚦", t: "Sala de espera (lobby): chegada, avatar, jogos" },
      { min: 1, icone: "📢", t: "Vídeo do aviso da última semana" },
      { min: 8, icone: "🎬", t: "Vídeo inteiro do 8º (Museu da IA, fato ou fake)" },
      { min: 7, icone: "📖", t: "Leitura guiada curta (3 trechos) + roleta" },
      { min: 2, icone: "📝", t: "Aviso da avaliação + 🏁 largada" },
      { min: 42, icone: "🏛️", t: "Apostila sozinho: 9 salas, simulador, voto, revelação e 🏆 Grande final" },
      { min: 10, icone: "🎮", t: "Recreação (quem entregou)" }
    ],
    abertura: [
      { fala: "Hoje vocês são detetives. Uma postagem viral diz que a inteligência artificial foi inventada por um único gênio, numa única noite. Fato ou fake? Vamos investigar." },
      { acao: "Se a aula valer nota, diga com calma o que conta: as atividades que o portal corrige sozinho (as 9 salas, o simulador e o 🏆 Grande final). Ler em voz alta, roleta, votos e quem termina primeiro NÃO contam." },
      { fala: "Acertar de primeira vale mais. Errou? Releia a plaquinha com calma e tente de novo: ainda vale, só um pouquinho menos. Detetive bom não tem pressa." },
      { fala: "Antes do vídeo: levante a mão quem já recebeu uma mensagem com URGENTE e COMPARTILHE. Vocês checaram antes de passar adiante?" },
      { acao: "Passe o vídeo inteiro na 🎤 Aula ao vivo. Depois, a leitura guiada curta, com a roleta." }
    ],
    siglas: "IA = inteligência artificial (em inglês, Artificial Intelligence). Fake news = notícia falsa feita para parecer verdadeira (fake = falso; news = notícias). Postagem viral = publicação que se espalha muito rápido, como um vírus. Machine learning = aprendizado de máquina; deep learning = aprendizado profundo. Peso = o “botão de volume” de cada sinal. Alucinação = quando a IA inventa uma resposta que parece certa e é falsa. Transformer = o jeito de ler de 2017 em que cada palavra presta atenção nas outras (só citado no 8º).",
    onde: {
      pergunta: "Onde vocês já encontraram inteligência artificial hoje, sem perceber? E onde já viram uma fake news?",
      fechamento: "No vídeo recomendado, no rosto que desbloqueia o celular, no tradutor, no corretor e no filtro de spam. E, antes de compartilhar qualquer coisa, a regra do detetive: quem disse, quando, qual é a fonte e se outros sites confiáveis dizem o mesmo.",
      dica: "Peça um exemplo real (sem nomes de colegas) de mensagem “URGENTE” que eles receberam e passe a regra do detetive nela, em voz alta."
    },
    demonstracao: "Na largada, mostre pelo Veyon o mapa das salas (em cima da estação), o botão 📖 Reler a plaquinha e a figurinha do fim de cada sala. Avise que o simulador abre em tela cheia, que o Bit ajuda um passo de cada vez e que o caderno do detetive fica embaixo da postagem.",
    atencao: [
      "Sala 2 (o porteiro): são DUAS rodadas. Na 2ª, a porta tem de ficar FECHADA: a soma precisa ficar abaixo de 3 (desligar pelo menos um sinal). Muitos ligam tudo por costume.",
      "Sala 4 (a conta do detetive): 1956 − 1843 = 113 anos. Quem marca 13 errou a conta.",
      "Sala 6 (palavra rara vale mais): a resposta é “McCulloch”, a palavra que aparece em poucos textos. “o”, “de” e “e” estão em quase todos.",
      "Sala 7 (placar): 4 × 2 é o placar de 1996 (Kasparov venceu). O da revanche de 1997 é Deep Blue 3½ × 2½. O ½ é o meio ponto de cada empate.",
      "Simulador: Quem disse? perfil sem nome · Fonte? nenhuma · Outros sites confiáveis? NÃO (o museu diz o contrário) · Veredito: FAKE · Não compartilhar. A fonte confiável é o site do museu (autor e data), não o blog que grita e promete brinde.",
      "O voto (antes e depois) e a revelação do Cronobô não valem nota: não têm certo nem errado.",
      "Quem faltar faz a prova do portal na 2ª chamada (padrão do painel, em 📝 Prova › Regras da aula avaliativa)."
    ],
    perguntas: [
      { p: "Professor, quem inventou a IA, afinal?", r: "Ninguém sozinho. Foi uma turma de 1843 até hoje: Ada Lovelace, McCulloch e Pitts, Turing, McCarthy, Rosenblatt, Karen Spärck Jones, Fei-Fei Li, Hinton, LeCun, Bengio e muita gente. Por isso a postagem é fake." },
      { p: "Se tem milhares de compartilhamentos, não é verdade?", r: "Não. Muitos compartilhamentos só mostram que a postagem se espalhou, não que é verdadeira. A fake se espalha rápido justamente porque ninguém checa." },
      { p: "A IA mente de propósito?", r: "Não é de propósito: ela aprende padrões e às vezes completa a resposta com algo que parece certo e é falso. Isso se chama alucinação. Por isso a resposta da IA também passa pela regra do detetive." },
      { p: "O que foram os invernos da IA?", r: "Dois tempos em que prometeram demais, os computadores eram fracos e o dinheiro das pesquisas sumiu: mais ou menos de 1974 a 1980 e no fim dos anos 1980. Mas teve gente que não parou." },
      { p: "O Deep Blue pensava?", r: "Ele calculava cerca de 200 milhões de posições por segundo, mas só sabia jogar xadrez. Em 1996 perdeu (4 a 2); na revanche de 1997 ganhou (3½ a 2½)." },
      { p: "Quanto eu tirei?", r: "A nota sai no 📒 Meu boletim a partir de amanhã (meia-noite), com a explicação de como foi calculada." }
    ],
    curiosidade: "O Cronobô tem esse nome por causa de “crono”, que vem do grego e quer dizer tempo, como em cronômetro: ele é o robô do tempo. E a ideia da Karen Spärck Jones (palavra rara vale mais), de 1972, ainda está dentro dos buscadores que vocês usam."
  }
});

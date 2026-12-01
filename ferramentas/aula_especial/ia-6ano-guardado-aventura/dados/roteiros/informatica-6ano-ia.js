/* Roteiro da aula (só para o professor) — ⭐ Aula especial: Quem inventou a IA? (6º Ano) · 🏛️ Museu da IA · 🚪 as peças perdidas · 📝 aula avaliativa
   Condução da aula: falas, dinâmicas, manejo e as respostas de todas as atividades (o quadro ✅ Respostas é gerado das atividades).
   Professor Welington Laignier · Portal da Informática · 30/11/2026 */
PORTAL.registrarRoteiro("informatica-6ano-ia", {
  antes: [
    "🔊 Caixinha de som ligada (o vídeo tem som só no projetor)",
    "🖥️ Computadores ligados pelo Veyon, com o portal aberto",
    "▶️ Iniciar aula: missão ⭐ Aula especial – Quem inventou a IA?, com a caixinha 📝 “Esta aula é a AVALIAÇÃO do bimestre” MARCADA (se a turma for fazer a aula valendo nota)",
    "📢 Vídeo do AVISO da última semana logo depois do lobby, antes do vídeo da aula",
    "🎬 Vídeo do 6º (🏛️ Museu da IA · as peças perdidas) pronto na 🎤 Aula ao vivo (a 🏭 Produção 2.0 está terminando; confira se o id já chegou)",
    "📽️ Tela da aula avaliativa no projetor (📝 Prova › 📽️ Abrir a tela da aula avaliativa) para depois da largada",
    "🎮 Jogos da recreação definidos (para quem entregar)"
  ],
  ae: {
    tempoProprio: true,
    datas: "📝 Aula especial do 6º · qui 03/12: 6º A (13h30), 6º B (15h) · seg 07/12: 6º C (7h30), direto, sem revisão rápida · BNCC: EF06CO02 (instruções sequenciais), EF06CO01 (classificar informações), EF06CO10 (usar a tecnologia analisando os impactos), Competência geral 5, atualidade (Cultura Digital) · leitura guiada 🟢 curta (3 trechos)",
    tempo: [
      { min: 5, icone: "🚦", t: "Sala de espera (lobby): chegada, avatar, jogos" },
      { min: 1, icone: "📢", t: "Vídeo do aviso da última semana" },
      { min: 6, icone: "🎬", t: "Vídeo inteiro do 6º (Museu da IA, as peças perdidas)" },
      { min: 7, icone: "📖", t: "Leitura guiada curta (3 trechos) + roleta" },
      { min: 2, icone: "📝", t: "Aviso da avaliação + 🏁 largada" },
      { min: 44, icone: "🚪", t: "Apostila sozinho: 9 portas, simulador, voto, revelação e 🏆 Grande final" },
      { min: 10, icone: "🎮", t: "Recreação (quem entregou)" }
    ],
    abertura: [
      { fala: "Hoje a aula é uma aventura! Um robô do museu se desmontou, e as peças dele sumiram pelas portas do tempo. Vocês vão ajudar a achar todas." },
      { acao: "Se a aula valer nota, explique em palavras simples: o que conta são as atividades que o portal corrige sozinho (as 9 portas, o simulador e o 🏆 Grande final). Ler em voz alta, roleta, votos e quem termina primeiro NÃO contam." },
      { fala: "Acertar de primeira vale mais. Errou? Sem problema: releia a plaquinha com calma e tente de novo. Não precisa correr." },
      { fala: "Antes do vídeo, uma pergunta: quem vocês acham que inventou a inteligência artificial? Guardem a resposta na cabeça!" },
      { acao: "Passe o vídeo inteiro na 🎤 Aula ao vivo. Depois, a leitura guiada curta, com a roleta." }
    ],
    siglas: "IA = inteligência artificial (em inglês, Artificial Intelligence). Programa = lista de ordens em sequência, como uma receita. Sequência = a ordem certa: primeiro, depois, por último. Etiqueta = o nome do que aparece numa foto. Assistente de IA = programa que conversa com a gente.",
    onde: {
      pergunta: "Onde vocês já viram inteligência artificial no celular ou nos jogos?",
      fechamento: "No vídeo recomendado, no celular que abre com o rosto, no tradutor, no corretor do teclado e no adversário dos jogos. E a regra do Cronobô: a IA ajuda, mas quem confere é você.",
      dica: "Peça para cada um contar uma ordem do “programa” da manhã dele (acordar, escovar os dentes, tomar café…) e mostre que trocar a ordem dá confusão."
    },
    demonstracao: "Na largada, mostre pelo Veyon o mapa das portas (em cima da estação), o botão 📖 Reler a plaquinha e a figurinha do fim de cada porta. Avise que o simulador abre em tela cheia e que o Bit ajuda um passo de cada vez. Lembre: a 1ª porta pede para clicar na VAGA certa da sequência.",
    atencao: [
      "Porta 1 (sequência): a ordem “⭐ pôr a pasta” vai na 1ª vaga, entre “pegar a escova” e “escovar os dentes”. Quem clica na 2ª vaga ganha a dica e tenta de novo.",
      "Porta 2 (lâmpada): são DUAS rodadas. Na 2ª, o limite é 3: tem de ligar os três sinais.",
      "Porta 5 (ensinar): 🐶 disse gato = errou; 🐱 disse gato = acertou; 🐟 disse peixe = acertou.",
      "Porta 6 (inverno): a neve é só do vídeo. A resposta certa fala que quase ninguém acreditou na ideia e o dinheiro sumiu.",
      "Simulador: a frase 2 (Turing inventou o videogame) é a ERRADA; as frases 1 e 3 estão certas. O site confiável é o do museu (diz quem escreveu), não o que grita e promete moedas.",
      "O voto (antes e depois) e a revelação do Cronobô não valem nota: não têm certo nem errado.",
      "Quem faltar faz a prova do portal na 2ª chamada (padrão do painel, em 📝 Prova › Regras da aula avaliativa).",
      "Alunos 🧩: a leitura das plaquinhas é curta, mas, se precisar, leia junto e deixe o aluno tocar na resposta."
    ],
    perguntas: [
      { p: "Professor, quem inventou a IA, afinal?", r: "Ninguém sozinho! Foi uma turma, em mais de 180 anos: Ada Lovelace, Alan Turing, Fei-Fei Li e muita gente." },
      { p: "O Cronobô é de verdade?", r: "Ele é um personagem do museu. Ele representa a IA de hoje: cada peça dele é um poder que a IA tem e que já está no celular." },
      { p: "A IA pensa igual a gente?", r: "Essa foi a pergunta de Alan Turing! A IA aprende com muitos exemplos, mas também erra. Por isso, quem confere é você." },
      { p: "Por que o robô disse que a Ada inventou o celular?", r: "Para mostrar que a IA também erra: às vezes inventa uma resposta que parece certa. Em 1843 não existia celular!" },
      { p: "Quanto eu tirei?", r: "A nota sai no 📒 Meu boletim a partir de amanhã (meia-noite), com a explicação de como foi calculada." }
    ],
    curiosidade: "O Cronobô tem esse nome por causa de “crono”, que vem do grego e quer dizer tempo, como em cronômetro: ele é o robô do tempo. E a sigla IA vem do português; em inglês, a sigla é AI (Artificial Intelligence)."
  }
});

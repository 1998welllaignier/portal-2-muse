/* ================= 8º ano · 🚂 Trem da Revisão · Estação Missão 3 · Dados pessoais e informação confiável ================= */
const F0 = "Trem da Revisão! Estação Missão 3: dados pessoais e informação confiável.",
  F1 = "Lembra do aplicativo de lanterna da Bia, que pedia acesso aos contatos? Ela desceu nesta estação para relembrar como proteger os dados e não espalhar notícia falsa.",
  F2 = "Dado pessoal é tudo o que identifica você: nome, endereço, telefone, CPF, foto e localização. Os dados sensíveis pedem cuidado extra, como saúde, religião e biometria. E a LGPD é a lei que protege esses dados.",
  F3 = "Nas permissões, pergunte: o aplicativo precisa disso para funcionar? Lanterna pedindo contatos é motivo para desconfiar. E tudo o que você publica, curte e comenta forma a sua pegada digital.",
  F4 = "Antes de compartilhar uma notícia, faça as quatro perguntas do checador: quem publicou? Quando? Outros confirmam? E como está escrita? Notícia falsa é desinformação, a famosa fake news.",
  F5 = "Opa, pegadinha! A Bia achou que, depois de apagar uma postagem, ela some para sempre. Não! Alguém pode ter salvado um print: a pegada digital pode durar muitos anos.",
  F6 = "Desafio relâmpago do fiscal! Um jogo de corrida pede acesso ao seu microfone e aos seus contatos. Você permite ou desconfia? Pense bem... Desconfia! O jogo não precisa disso para funcionar.",
  F7 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F8 = "Onde eu uso isso? No cadastro que pede CPF e localização, nas permissões dos jogos e nas correntes do grupo da família.",
  F9 = "Estação Missão 3 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 3", COR = COR_TREM[2];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]], draw(t, D) { chegada(t, M, COR, "🕵️"); aberturaTrem(t, "Missão 3", "dados pessoais e informação confiável"); } },
 { chip: "LEMBRA DA BIA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "lanterna"), "pop"], [em(F1, "contatos"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const la = em(F1, "lanterna"), de = em(F1, "desceu"); desce(t, M, COR, de, bia, () => { if (t > la) cartaoC("🔦 Lanterna quer acessar: 👥 contatos · 📷 câmera · 📍 localização", 640, 220, 1000, "#fecaca", seg(t, la, la + .4)); }); } },
 { chip: "DADOS PESSOAIS", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "nome"), "pop"], [em(F2, "sensíveis"), "alerta"], [em(F2, "LGPD"), "ding"]],
   draw(t, D) { const nm = em(F2, "nome"), se = em(F2, "sensíveis"), lg = em(F2, "LGPD"); g.save(); camera(t, [[0, 640, 360, 1], [lg, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > lg ? "LGPD: A LEI QUE PROTEGE" : "DADO PESSOAL", 640, 150, seg(t, t > lg ? lg : 0, (t > lg ? lg : 0) + .4), 50);
     [["👤 nome", "nome"], ["🏠 endereço", "endereço"], ["📞 telefone", "telefone"], ["🪪 CPF", "CPF"], ["🖼️ foto", "foto"], ["📍 localização", "localização"]].forEach(([s, w], i) => cartaoC(s, 300 + (i % 3) * 340, 270 + Math.floor(i / 3) * 90, 300, "#bfdbfe", seg(t, em(F2, w) - .1, em(F2, w) + .3)));
     if (t > se) cartaoC("⚠️ sensíveis: saúde, religião, biometria", 640, 470, 700, "#fecaca", seg(t, se, se + .4)); if (t > lg) { escudo(1100, 470, .5); } } },
 { chip: "PERMISSÕES", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "precisa"), "pop"], [em(F3, "desconfiar"), "alerta"], [em(F3, "pegada"), "ding"]],
   draw(t, D) { const pr = em(F3, "precisa"), dc = em(F3, "desconfiar"), pg = em(F3, "pegada"); g.save(); camera(t, [[0, 640, 360, 1], [pg, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > pg ? "PEGADA DIGITAL 👣" : "PERMISSÕES", 640, 150, seg(t, t > pg ? pg : 0, (t > pg ? pg : 0) + .4), 54);
     if (t < pg) { cartaoC("🤔 Ele PRECISA disso para funcionar?", 640, 280, 700, "#fde68a", seg(t, pr, pr + .4)); if (t > dc) { cartaoC("🔦 lanterna ➜ 👥 contatos?", 640, 400, 560, "#fecaca", seg(t, dc - .3, dc + .1)); xVermelho(960, 400, 26, seg(t, dc, dc + .3)); } }
     else { ["📝 publica", "❤️ curte", "💬 comenta"].forEach((s, i) => cartaoC(s, 330 + i * 310, 300, 260, "#bfdbfe", seg(t, pg - .6 + i * .2, pg - .2 + i * .2))); emo("👣", 640, 460, 80); etq("fica visível por muitos anos", 640, 540, "#fde68a", seg(t, pg + .4, pg + .8)); } } },
 { chip: "INFORMAÇÃO CONFIÁVEL", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "quem"), "pop"], [em(F4, "Quando"), "pop"], [em(F4, "confirmam"), "pop"], [em(F4, "escrita"), "pop"], [em(F4, "desinformação"), "alerta"]],
   draw(t, D) { const de = em(F4, "desinformação"); g.save(); camera(t, [[0, 640, 360, 1], [de, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("AS 4 PERGUNTAS DO CHECADOR", 640, 150, seg(t, 0, .4), 46);
     [["🧑 Quem publicou?", "quem"], ["📅 Quando?", "Quando"], ["🔁 Outros confirmam?", "confirmam"], ["✍️ Como está escrita?", "escrita"]].forEach(([s, w], i) => cartaoC(s, 400 + (i % 2) * 480, 280 + Math.floor(i / 2) * 100, 420, "#bbf7d0", seg(t, em(F4, w) - .1, em(F4, w) + .3)));
     if (t > de) cartaoC("❌ notícia falsa = desinformação (fake news)", 640, 500, 760, "#fecaca", seg(t, de, de + .4)); } },
 { chip: "PEGADINHA", fala: F5, sfx: [[.05, "alerta"], [em(F5, "Não"), "alerta"], [em(F5, "pegada"), "ding"]],
   draw(t, D) { pegadinha(t, F5, "🗑️ Apagou a postagem, sumiu para sempre", "✅ Pode ter print: a pegada digital dura anos", "Não", "pegada", tombo(bia)); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F6, sfx: [[.05, "whoosh"], [em(F6, "Pense"), "pop"], [em(F6, "desconfia", 1), "festa"]],
   draw(t, D) { desafio(t, F6, "🏎️ Jogo de corrida pede 🎤 microfone e 👥 contatos. Você…", ["permite", "desconfia"], 1, "Pense", "desconfia", fiscalDesafio, 1); } },
 cenaCarimbo(F7, M, COR),
 { chip: "ONDE EU USO ISSO?", fala: F8, sfx: [[.1, "whoosh"], [em(F8, "cadastro"), "pop"], [em(F8, "permissões"), "pop"], [em(F8, "correntes"), "pop"]],
   draw(t, D) { ondeUso(t, F8, [["cadastro", "📝", "Cadastros:", "pedem CPF e localização"], ["permissões", "🎮", "Permissões dos jogos:", "só o necessário"], ["correntes", "👨‍👩‍👧", "Grupo da família:", "cheque antes de repassar"]]); } },
 cenaFim(F9, "Missão 3", COR, [BIA])
];

/* ================= 6º ano · 🚂 Trem da Revisão · Estação Missão 3 · Cidadão digital ================= */
const DUDA = { camisa: "#8b5cf6", cabelo: "longo" }; const duda = o => boneco(Object.assign({}, DUDA, o));
const F0 = "Trem da Revisão! Estação Missão 3: cidadão digital.",
  F1 = "Lembra do grupo da turma, onde mandaram uma foto do Leo com um apelido feio? Ele desceu nesta estação para relembrar como ser um bom cidadão digital.",
  F2 = "Na internet, escreva como se a pessoa estivesse na sua frente. Ofender, zombar ou espalhar fotos de alguém, várias vezes, é cyberbullying. E, se algo assustar você, conte a um adulto de confiança.",
  F3 = "Para se proteger: não divulgue endereço, telefone nem senhas, e desconfie de prêmios fáceis e de estranhos. Use senha forte: longa, com letras, números e símbolos.",
  F4 = "Trocar um aparelho que ainda funciona só porque ficou velho é obsolescência. E aparelho jogado no lixo comum vira lixo eletrônico, que contamina o solo e a água. As atitudes conscientes são: consertar, doar, usar por mais tempo e levar a um ponto de coleta.",
  F5 = "Opa, pegadinha! O Leo achou que a data do aniversário é uma boa senha, porque é fácil de lembrar. Não! Senha com data, com nome ou com um, dois, três é fácil de descobrir.",
  F6 = "Desafio relâmpago do fiscal! O tablet da família quebrou a tela, mas ainda liga. O que é mais consciente: consertar ou jogar no lixo? Pense bem... Consertar!",
  F7 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F8 = "Onde eu uso isso? No grupo da turma no WhatsApp, na senha do celular e do jogo, e no celular velho da família.",
  F9 = "Estação Missão 3 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 3", COR = COR_TREM[2];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]], draw(t, D) { chegada(t, M, COR, "🌎"); aberturaTrem(t, "Missão 3", "cidadão digital"); } },
 { chip: "LEMBRA DO LEO?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "apelido"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const ap = em(F1, "apelido"), de = em(F1, "desceu"); desce(t, M, COR, de, leo, () => { if (t > ap) cartaoC("💬 Grupo da turma: 📸 foto do Leo + apelido feio 😂😂", 640, 220, 900, "#fecaca", seg(t, ap, ap + .4)); }); } },
 { chip: "RESPEITO", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "frente"), "pop"], [em(F2, "cyberbullying"), "alerta"], [em(F2, "adulto"), "ding"]],
   draw(t, D) { const fr = em(F2, "frente"), cb = em(F2, "cyberbullying"), ad = em(F2, "adulto"); g.save(); camera(t, [[0, 640, 360, 1], [ad, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > cb ? "CYBERBULLYING" : "RESPEITO", 640, 150, seg(t, t > cb ? cb : 0, (t > cb ? cb : 0) + .4), 56);
     if (t > fr) cartaoC("🗣️ escreva como se a pessoa estivesse na sua frente", 640, 270, 900, "#bbf7d0", seg(t, fr - .4, fr));
     if (t > cb - 1.5) ["😡 ofender", "😝 zombar", "📸 espalhar fotos"].forEach((s, i) => cartaoC(s, 330 + i * 310, 380, 270, "#fecaca", seg(t, em(F2, ["Ofender", "zombar", "espalhar"][i]) - .1, em(F2, ["Ofender", "zombar", "espalhar"][i]) + .3)));
     if (t > ad) cartaoC("🧑‍🏫 algo assustou? conte a um adulto de confiança", 640, 500, 860, "#fde68a", seg(t, ad - .3, ad + .1)); } },
 { chip: "SE PROTEJA", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "divulgue"), "alerta"], [em(F3, "desconfie"), "alerta"], [em(F3, "forte"), "ding"]],
   draw(t, D) { const dv = em(F3, "divulgue"), dc = em(F3, "desconfie"), fo = em(F3, "forte"); g.save(); camera(t, [[0, 640, 360, 1], [fo, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("SE PROTEJA", 640, 150, seg(t, 0, .4), 58);
     if (t > dv) { cartaoC("🤐 não divulgue: endereço, telefone, senhas", 640, 270, 800, "#fecaca", seg(t, dv, dv + .4)); } if (t > dc) cartaoC("🎁❓ desconfie de prêmios fáceis e de estranhos", 640, 370, 800, "#fecaca", seg(t, dc, dc + .4));
     if (t > fo) { cartaoC("🔐 senha forte: Lua#Azul2026!", 640, 480, 560, "#bbf7d0", seg(t, fo, fo + .4), "longa · letras · números · símbolos"); escudo(1050, 480, .45); } } },
 { chip: "CONSUMO CONSCIENTE", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "obsolescência"), "pop"], [em(F4, "eletrônico"), "alerta"], [em(F4, "consertar"), "ding"]],
   draw(t, D) { const ob = em(F4, "obsolescência"), el = em(F4, "eletrônico"), at = em(F4, "atitudes"); g.save(); camera(t, [[0, 640, 360, 1], [at, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > at ? "ATITUDES CONSCIENTES" : t > el ? "LIXO ELETRÔNICO" : "OBSOLESCÊNCIA", 640, 150, seg(t, t > at ? at : t > el ? el : ob, (t > at ? at : t > el ? el : ob) + .4), 50);
     if (t < at) { emo("📱", 400, 380, 110); if (t > ob) etq("ainda funciona, mas ficou “velho”", 400, 480, "#fde68a", seg(t, ob, ob + .4)); if (t > el) { emo("🗑️", 880, 380, 110); etiqueta("contamina o solo e a água", 880, 520, 880, 440, seg(t, el, el + .4)); } }
     else [["🔧 consertar", "consertar"], ["🎁 doar", "doar"], ["⏳ usar por mais tempo", "usar"], ["♻️ ponto de coleta", "coleta"]].forEach(([s, w], i) => cartaoC(s, 400 + (i % 2) * 480, 290 + Math.floor(i / 2) * 110, 420, "#bbf7d0", seg(t, em(F4, w, w === "usar" ? 0 : 0) - .1, em(F4, w) + .3))); } },
 { chip: "PEGADINHA", fala: F5, legenda: F5.replace("um, dois, três", "1, 2, 3"), sfx: [[.05, "alerta"], [em(F5, "Não"), "alerta"], [em(F5, "descobrir"), "ding"]],
   draw(t, D) { pegadinha(t, F5, "🎂 Data do aniversário é uma boa senha", "✅ Data, nome ou 123 são fáceis de descobrir", "Não", "data", tombo(leo)); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F6, sfx: [[.05, "whoosh"], [em(F6, "Pense"), "pop"], [em(F6, "consertar", 1), "festa"]],
   draw(t, D) { desafio(t, F6, "📱 Tablet com a tela quebrada, mas que ainda liga. O mais consciente é…", ["consertar", "jogar no lixo"], 0, "Pense", "consertar", fiscalDesafio, 1); } },
 cenaCarimbo(F7, M, COR),
 { chip: "ONDE EU USO ISSO?", fala: F8, sfx: [[.1, "whoosh"], [em(F8, "grupo"), "pop"], [em(F8, "senha"), "pop"], [em(F8, "velho"), "pop"]],
   draw(t, D) { ondeUso(t, F8, [["grupo", "💬", "Grupo da turma:", "com respeito"], ["senha", "🔐", "Senha do celular:", "senha forte"], ["velho", "♻️", "Celular velho:", "conserto ou coleta"]]); } },
 cenaFim(F9, "Missão 3", COR, [LEO, DUDA])
];

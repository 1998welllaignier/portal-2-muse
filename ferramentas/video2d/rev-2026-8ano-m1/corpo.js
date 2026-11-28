/* ================= 8º ano · 🚂 Trem da Revisão · Estação Missão 1 · Buscar e ordenar listas ================= */
const F0 = "Trem da Revisão! Estação Missão 1: buscar e ordenar listas.",
  F1 = "Lembra da Bia, procurando o contato de um amigo no meio de centenas de nomes? Ela desceu nesta estação para relembrar como o computador busca e ordena.",
  F2 = "Na busca sequencial, olhamos os itens um por um, do começo ao fim, até achar. Funciona em qualquer lista, mesmo bagunçada, mas numa lista grande demora.",
  F3 = "Na busca binária, olhamos o item do meio. Se o procurado for maior, descartamos a metade da esquerda; se for menor, a da direita. A cada tentativa, metade da lista vai embora. Mas ela só funciona em lista ordenada.",
  F4 = "Para ordenar, existe o método da bolha: comparar os vizinhos e trocar os que estão fora de ordem. As passadas se repetem até não haver nenhuma troca, e o maior vai subindo para o fim, como uma bolha.",
  F5 = "Opa, pegadinha! A Bia achou que a busca binária começa pelo primeiro item da lista. Não! A busca binária começa sempre pelo item do meio.",
  F6 = "Desafio relâmpago do fiscal! Na lista dois, quatro, seis, oito, dez, procurando o dez, qual item a busca binária olha primeiro? Pense bem... O seis, que está no meio!",
  F7 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F8 = "Onde eu uso isso? Nos contatos do celular em ordem alfabética, na tabela do campeonato e no botão de ordenar por menor preço da loja on-line.",
  F9 = "Estação Missão 1 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 1", COR = COR_TREM[0], L8 = [3, 7, 12, 18, 25, 31, 40, 52];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]], draw(t, D) { chegada(t, M, COR, "🔎"); aberturaTrem(t, "Missão 1", "buscar e ordenar listas"); } },
 { chip: "LEMBRA DA BIA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "centenas"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const ce = em(F1, "centenas"), de = em(F1, "desceu"); desce(t, M, COR, de, bia, () => { if (t > ce) { cartaoC("📱 Contatos: Abel, Ana, Bruno, Carla, Davi… (300 nomes!)", 640, 220, 900, "#fff", seg(t, ce, ce + .4)); } }); } },
 { chip: "BUSCA SEQUENCIAL", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "um"), "pop"], [em(F2, "demora"), "alerta"]],
   draw(t, D) { const um = em(F2, "um"), dm = em(F2, "demora"); g.save(); camera(t, [[0, 640, 360, 1], [dm, 640, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("BUSCA SEQUENCIAL", 640, 150, seg(t, 0, .4), 54);
     const ord = [25, 3, 40, 12, 52, 7, 31, 18], at = t > um ? Math.min(7, Math.floor((t - um) * 1.6)) : -1; ord.forEach((v, i) => caixaN(220 + i * 120, 330, v, i < at ? "#cbd5e1" : i === at ? "#fde68a" : "#fff", seg(t, .3 + i * .05, .6 + i * .05), i === at));
     if (at >= 0) { g.fillStyle = "#facc15"; g.font = `900 40px ${F}`; g.textAlign = "center"; g.fillText("⬇", 220 + at * 120, 270); } etq("procurando o 31: um por um…", 640, 440, "#fff", seg(t, um, um + .4));
     if (t > dm) cartaoC("✅ qualquer lista · 🐢 lista grande demora", 640, 540, 720, "#fde68a", seg(t, dm - .5, dm)); } },
 { chip: "BUSCA BINÁRIA", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "meio"), "ding"], [em(F3, "metade", 1), "pop"], [em(F3, "ordenada"), "alerta"]],
   draw(t, D) { const me = em(F3, "meio"), mt = em(F3, "metade", 1), or = em(F3, "ordenada"); g.save(); camera(t, [[0, 640, 360, 1], [mt, 640, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("BUSCA BINÁRIA", 640, 150, seg(t, 0, .4), 56);
     const fora = t > mt ? 4 : 0; L8.forEach((v, i) => caixaN(220 + i * 120, 330, v, i < fora ? "#475569" : i === 3 && t > me ? "#fde68a" : "#fff", seg(t, .3 + i * .05, .6 + i * .05), i === 3 && t > me && t < mt));
     etq("procurando o 40", 640, 250, "#fff", seg(t, .5, .9)); if (t > me) etiqueta("o meio", 520, 450, 580, 380, seg(t, me, me + .4)); if (t > mt) etq("✂️ metade da esquerda: fora!", 400, 500, "#fecaca", seg(t, mt, mt + .4));
     if (t > or) cartaoC("⚠️ só funciona em lista ORDENADA", 640, 560, 620, "#fde68a", seg(t, or, or + .4)); } },
 { chip: "MÉTODO DA BOLHA", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "vizinhos"), "pop"], [em(F4, "trocar"), "pop"], [em(F4, "bolha", 1), "ding"]],
   draw(t, D) { const vz = em(F4, "vizinhos"), tr = em(F4, "trocar"), bo = em(F4, "bolha", 1); g.save(); camera(t, [[0, 640, 360, 1], [bo, 640, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("MÉTODO DA BOLHA", 640, 150, seg(t, 0, .4), 56);
     const passos = [[5, 2, 8, 1], [2, 5, 8, 1], [2, 5, 8, 1], [2, 5, 1, 8]], p = t > tr ? Math.min(3, Math.floor((t - tr) / 1.2)) : 0, L = passos[p], hl = [0, 1, 2][Math.min(2, p)];
     L.forEach((v, i) => caixaN(460 + i * 120, 340, v, v === 8 && p === 3 ? "#bbf7d0" : (i === hl || i === hl + 1) && t > vz ? "#fde68a" : "#fff", seg(t, .3 + i * .1, .6 + i * .1)));
     if (t > vz && p < 3) etq("compara os vizinhos", 640, 440, "#fff", seg(t, vz, vz + .4)); if (t > bo) { emo("🫧", 820, 260, 54); etiqueta("o maior sobe para o fim", 920, 520, 820, 390, seg(t, bo, bo + .4)); } } },
 { chip: "PEGADINHA", fala: F5, sfx: [[.05, "alerta"], [em(F5, "Não"), "alerta"], [em(F5, "meio"), "ding"]],
   draw(t, D) { pegadinha(t, F5, "🔎 A busca binária começa pelo PRIMEIRO item", "✅ A busca binária começa pelo item do MEIO", "Não", "meio", tombo(bia)); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F6, legenda: "Desafio relâmpago do fiscal! Na lista 2, 4, 6, 8, 10, procurando o 10, qual item a busca binária olha primeiro? Pense bem... O 6, que está no meio!", sfx: [[.05, "whoosh"], [em(F6, "Pense"), "pop"], [em(F6, "seis", 1), "festa"]],
   draw(t, D) { desafio(t, F6, "🔎 Lista 2, 4, 6, 8, 10 (procurando o 10): olha primeiro o…", ["2", "6", "10"], 1, "Pense", "seis", fiscalDesafio, 1); } },
 cenaCarimbo(F7, M, COR),
 { chip: "ONDE EU USO ISSO?", fala: F8, sfx: [[.1, "whoosh"], [em(F8, "contatos"), "pop"], [em(F8, "campeonato"), "pop"], [em(F8, "preço"), "pop"]],
   draw(t, D) { ondeUso(t, F8, [["contatos", "📱", "Contatos do celular:", "em ordem alfabética"], ["campeonato", "🏆", "Tabela do campeonato:", "ordenada por pontos"], ["preço", "🛒", "Loja on-line:", "menor preço primeiro"]]); } },
 cenaFim(F9, "Missão 1", COR, [BIA])
];

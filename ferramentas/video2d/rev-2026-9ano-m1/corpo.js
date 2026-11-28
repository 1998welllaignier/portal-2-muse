/* ================= 9º ano · 🚂 Trem da Revisão · Estação Missão 1 · Grafos e árvores ================= */
const DAVI = { camisa: "#16a34a" };
const davi = o => boneco(Object.assign({}, DAVI, o));
const VG = { A: [300, 400], B: [640, 260], C: [640, 540], D: [980, 400] };
const AG = [["A", "B", 4], ["B", "D", 5], ["A", "C", 3], ["C", "D", 3]];
// grafo: o = {k, pesos, hl:[["A","B"],...], cor:{A:"#..."}, rot:true}
function grafo(o) { o = o || {}; const k = o.k == null ? 1 : o.k, on = (a, b) => (o.hl || []).some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  AG.forEach(([a, b, p], i) => { const kk = seg(k, .2 + i * .1, .5 + i * .1); if (kk <= 0) return; const [x1, y1] = VG[a], [x2, y2] = VG[b]; g.save(); g.globalAlpha = cl(kk); g.strokeStyle = on(a, b) ? (o.corHl || "#facc15") : "#94a3b8"; g.lineWidth = on(a, b) ? 12 : 7; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(lerp(x1, x2, cl(kk)), lerp(y1, y2, cl(kk))); g.stroke(); g.restore();
    if (o.pesos && kk >= 1) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; g.fillStyle = "#fff"; g.beginPath(); g.arc(mx, my, 24, 0, 7); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 3; g.stroke(); g.fillStyle = NAVY; g.font = `900 24px ${F}`; g.textAlign = "center"; g.fillText(String(p), mx, my + 8); } });
  Object.entries(VG).forEach(([n, [x, y]], i) => { const kk = seg(k, i * .08, .3 + i * .08); if (kk <= 0) return; const z = back(cl(kk)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = (o.cor && o.cor[n]) || "#fff"; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); g.fillStyle = NAVY; g.font = `900 34px ${F}`; g.textAlign = "center"; g.fillText(n, 0, 12); g.restore(); }); }
const F0 = "Trem da Revisão! Estação Missão 1: grafos e árvores.",
  F1 = "Lembra da corrida do Davi até a praça? Ele desceu nesta estação para relembrar como o computador acha o melhor caminho.",
  F2 = "Um grafo tem pontos, chamados vértices, ligados por linhas, chamadas arestas. Cada esquina é um vértice, e cada rua é uma aresta.",
  F3 = "Cada aresta pode ter um peso: a distância, o tempo ou o custo. E o comprimento de um caminho é a soma dos pesos.",
  F4 = "Veja este exemplo. O caminho á, bê, dê soma quatro mais cinco: nove. O caminho á, cê, dê soma três mais três: seis. O mais curto é á, cê, dê.",
  F5 = "Uma árvore é um grafo sem ciclos, que começa na raiz e se divide até as folhas. As pastas do computador formam uma árvore. E, numa árvore de decisão, cada pergunta é de sim ou não, e cada folha é uma resposta.",
  F6 = "Opa, pegadinha! O Davi disse que o caminho com menos paradas é sempre o mais curto. Não! O mais curto é o que tem a menor soma dos pesos.",
  F7 = "Desafio relâmpago do fiscal! Um caminho tem os pesos cinco e cinco. O outro tem os pesos dois, dois e dois. Qual é o mais curto? Pense bem... O de três paradas, que soma seis!",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? No aplicativo de mapas, nas sugestões de amizade nas redes sociais e nas pastas do celular.",
  F10 = "Estação Missão 1 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 1", COR = COR_TREM[0];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); emo("🗺️", 990, 640, 60); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 1", "grafos e árvores"); } },
 { chip: "LEMBRA DO DAVI?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "praça"), "pop"], [em(F1, "desceu"), "pop"], [em(F1, "melhor"), "ding"]],
   draw(t, D) { const pr = em(F1, "praça"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [pr, 760, 340, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) davi({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > pr && t < de) { placaShow("🏫 escola ➜ 🌳 praça: qual caminho?", 640, 200, seg(t, pr, pr + .4)); } if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "GRAFO", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "vértices"), "pop"], [em(F2, "arestas"), "pop"], [em(F2, "esquina"), "ding"]],
   draw(t, D) { const ve = em(F2, "vértices"), ar = em(F2, "arestas"), es = em(F2, "esquina"); g.save(); camera(t, [[0, 640, 380, 1], [ve, 600, 400, 1.04], [es, 640, 400, .98]]); painelEstacao(t, COR); grafo({ k: seg(t, .3, 2.2) }); g.restore(); palavra("GRAFO", 640, 150, seg(t, 0, .4), 60);
     if (t > ve) etiqueta("vértice (ponto)", 230, 250, 290, 360, seg(t, ve, ve + .4)); if (t > ar) etiqueta("aresta (linha)", 470, 230, 470, 330, seg(t, ar, ar + .4)); if (t > es) { etq("🏠 esquina = vértice", 330, 600, "#fde68a", seg(t, es, es + .4)); etq("🛣️ rua = aresta", 950, 600, "#fde68a", seg(t, es + .6, es + 1)); } } },
 { chip: "PESO E CAMINHO", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "peso"), "pop"], [em(F3, "soma"), "ding"]],
   draw(t, D) { const pe = em(F3, "peso"), so = em(F3, "soma"); g.save(); camera(t, [[0, 640, 430, .9], [pe, 640, 440, .92]]); painelEstacao(t, COR); grafo({ pesos: t > pe, hl: t > so ? [["A", "B"], ["B", "D"]] : [] }); g.restore(); palavra("PESO", 640, 150, seg(t, pe, pe + .4), 60);
     if (t > pe) ["📏 distância", "⏱️ tempo", "💰 custo"].forEach((s, i) => etq(s, 1130, 240 + i * 50, "#fde68a", seg(t, em(F3, ["distância", "tempo", "custo"][i]), em(F3, ["distância", "tempo", "custo"][i]) + .4)));
     if (t > so) cartaoC("comprimento do caminho = soma dos pesos", 640, 582, 760, "#bbf7d0", seg(t, so, so + .4)); } },
 { chip: "O MAIS CURTO", fala: F4, legenda: "Veja este exemplo. O caminho A → B → D soma 4 + 5 = 9. O caminho A → C → D soma 3 + 3 = 6. O mais curto é A → C → D.", sfx: [[.1, "whoosh"], [em(F4, "nove"), "pop"], [em(F4, "seis"), "pop"], [em(F4, "curto"), "festa"]],
   draw(t, D) { const c1 = em(F4, "caminho"), no = em(F4, "nove"), c2 = em(F4, "caminho", 1), se = em(F4, "seis"), cu = em(F4, "curto"); g.save(); camera(t, [[0, 640, 400, 1], [c1, 640, 330, 1.06], [c2, 640, 470, 1.06], [cu, 640, 400, 1]]); painelEstacao(t, COR);
     grafo({ pesos: true, hl: t > cu ? [["A", "C"], ["C", "D"]] : t > c2 ? [["A", "C"], ["C", "D"]] : t > c1 ? [["A", "B"], ["B", "D"]] : [], corHl: t > cu ? "#22c55e" : "#facc15" }); g.restore();
     if (t > no) etq("A → B → D = 4 + 5 = 9", 1080, 230, "#fecaca", seg(t, no, no + .4)); if (t > se) etq("A → C → D = 3 + 3 = 6", 1080, 590, "#bbf7d0", seg(t, se, se + .4)); if (t > cu) placaShow("O MAIS CURTO: A → C → D ✅", 640, 150, seg(t, cu, cu + .4), "#86efac"); } },
 { chip: "ÁRVORE", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "raiz"), "pop"], [em(F5, "pastas"), "pop"], [em(F5, "decisão"), "ding"], [em(F5, "resposta"), "festa"]],
   draw(t, D) { const ra = em(F5, "raiz"), pa = em(F5, "pastas"), dc = em(F5, "decisão"); g.save(); camera(t, [[0, 640, 380, 1], [pa, 640, 390, 1.04], [dc, 640, 380, 1]]); painelEstacao(t, COR); g.restore(); palavra(t > dc ? "ÁRVORE DE DECISÃO" : "ÁRVORE", 640, 150, seg(t, t > dc ? dc : 0, (t > dc ? dc : 0) + .4), 54);
     if (t < dc) { const T = { "C:": [640, 250, "💾"], "Escola": [420, 380, "📁", "C:"], "Fotos": [860, 380, "📁", "C:"], "trabalho.docx": [300, 510, "📄", "Escola"], "prova.pdf": [540, 510, "📄", "Escola"], "praia.jpg": [860, 510, "🖼️", "Fotos"] };
       Object.entries(T).forEach(([n, [x, y, e, p]], i) => { const k = seg(t, ra + i * .2, ra + .4 + i * .2); if (k <= 0) return; if (p) { g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#94a3b8"; g.lineWidth = 5; g.beginPath(); g.moveTo(T[p][0], T[p][1] + 26); g.lineTo(x, y - 26); g.stroke(); g.restore(); } cartaoC(e + " " + n, x, y, 220, i === 0 ? "#fde68a" : "#fff", k); });
       if (t > ra) etiqueta("raiz", 900, 240, 760, 250, seg(t, ra, ra + .4)); if (t > pa) etq("sem ciclos: nenhum caminho volta", 640, 600, "#bbf7d0", seg(t, pa, pa + .4)); }
     else { cartaoC("🐾 Tem quatro patas?", 640, 260, 400, "#fde68a", seg(t, dc, dc + .4)); seta(560, 310, 420, 400, seg(t, dc + .3, dc + .7), "#22c55e"); seta(720, 310, 860, 400, seg(t, dc + .3, dc + .7), "#ef4444"); etq("sim", 470, 345, "#bbf7d0", seg(t, dc + .5, dc + .8)); etq("não", 810, 345, "#fecaca", seg(t, dc + .5, dc + .8));
       cartaoC("🐶 cachorro", 400, 460, 260, "#bbf7d0", seg(t, dc + .8, 1.2 + dc)); cartaoC("🐦 passarinho", 880, 460, 260, "#bbf7d0", seg(t, dc + .9, 1.3 + dc)); const re = em(F5, "resposta"); if (t > re) etiqueta("folha = resposta", 640, 600, 520, 500, seg(t, re, re + .4)); } } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "menor"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🚏 Menos paradas = sempre o mais curto", "✅ O mais curto é o de MENOR SOMA dos pesos", "Não", "menor", (t, te, tc) => { davi({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: "Desafio relâmpago do fiscal! Um caminho tem os pesos 5 e 5. O outro tem os pesos 2, 2 e 2. Qual é o mais curto? Pense bem... O de 3 paradas, que soma 6!", sfx: [[.05, "whoosh"], [em(F7, "Pense"), "pop"], [em(F7, "paradas"), "festa"]],
   draw(t, D) { desafio(t, F7, "Qual caminho é o mais curto?", ["5 + 5 = 10", "2 + 2 + 2 = 6"], 1, "Pense", "paradas", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "mapas"), "pop"], [em(F9, "amizade"), "pop"], [em(F9, "pastas"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["mapas", "🗺️", "Aplicativo de mapas:", "o caminho mais curto"], ["amizade", "🤝", "Redes sociais:", "amizades são arestas"], ["pastas", "📁", "Pastas do celular:", "formam uma árvore"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 1", COR, [DAVI]); } }
];

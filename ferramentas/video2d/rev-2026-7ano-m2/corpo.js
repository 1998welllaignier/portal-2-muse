/* ================= 7º ano · 🚂 Trem da Revisão · Estação Missão 2 · Algoritmos (decomposição, lista, reúso, depuração) ================= */
function casinha(x, y, s, deCabeca, k) { if (k <= 0) return; const z = back(cl(k)) * s; g.save(); g.translate(x, y); g.scale(z, z); if (deCabeca) g.rotate(Math.PI);
  g.fillStyle = "#fde68a"; g.strokeStyle = NAVY; g.lineWidth = 4; g.fillRect(-50, -10, 100, 80); g.strokeRect(-50, -10, 100, 80); g.fillStyle = "#dc2626"; g.beginPath(); g.moveTo(-62, -10); g.lineTo(0, -70); g.lineTo(62, -10); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#7c2d12"; g.fillRect(-14, 30, 28, 40); g.restore(); }
function blocoC(txt, x, y, w, cor, k, hl) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); if (hl) { g.shadowColor = "#facc15"; g.shadowBlur = 24; } g.fillStyle = cor; rr(-w / 2, -28, w, 56, 12); g.fill(); g.shadowBlur = 0;
  g.fillStyle = "#fff"; g.font = `800 24px ${F}`; g.textAlign = "center"; g.fillText(txt, 0, 9); g.restore(); }
const F0 = "Trem da Revisão! Estação Missão 2: algoritmos.",
  F1 = "Lembra da festa surpresa da turma da Ana? Ela desceu nesta estação para relembrar as quatro ideias que deixaram tudo pronto.",
  F2 = "A primeira é a decomposição: dividir um problema grande em partes menores, mais fáceis de resolver. Convites, comida, música e decoração.",
  F3 = "A segunda é a lista. Os dados ficam em ordem, e cada item ocupa uma posição. Na posição um, o bolo; na posição dois, os balões.",
  F4 = "A terceira é o reúso. Você dá um nome a um bloco de passos, como desenhar casa, e usa quantas vezes quiser, sem reescrever.",
  F5 = "A quarta é a depuração. Um erro no algoritmo se chama bug. Depurar é procurar e corrigir o erro. E, depois de corrigir, teste de novo!",
  F6 = "Opa, pegadinha! A Ana disse que reúso é escrever a mesma parte várias vezes. Não! No reúso, você escreve uma vez, dá um nome e usa de novo.",
  F7 = "Desafio relâmpago do fiscal! A casinha saiu de cabeça para baixo. Procurar e corrigir esse erro é decomposição ou depuração? Pense... três, dois, um! Depuração!",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? Ao dividir as tarefas de um trabalho em grupo, na lista de compras e quando você revisa uma redação procurando erros.",
  F10 = "Estação Missão 2 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 2", COR = COR_TREM[1];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); emo("🎉", 990, 640, 60); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 2", "algoritmos"); } },
 { chip: "LEMBRA DA FESTA?", fala: F1, legenda: F1.replace("quatro ideias", "4 ideias"), sfx: [[.1, "whoosh"], [em(F1, "festa"), "festa"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const fe = em(F1, "festa"), de = em(F1, "desceu"), qu = em(F1, "quatro"); g.save(); camera(t, [[0, 640, 360, 1], [fe, 760, 340, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) ana({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > fe && t < de) { placaShow("🎉 FESTA SURPRESA!", 640, 200, seg(t, fe, fe + .4)); confete(t, fe); } if (t > qu) ["✂️", "📋", "🔁", "🐞"].forEach((e, i) => { const k = seg(t, qu + i * .15, qu + .4 + i * .15); if (k > 0) emo(e, 880 + i * 90, 260, 54 * back(cl(k))); });
     if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "DECOMPOSIÇÃO", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "dividir"), "pop"], [em(F2, "Convites"), "pop"], [em(F2, "decoração"), "ding"]],
   draw(t, D) { const di = em(F2, "dividir"), cv = em(F2, "Convites"); g.save(); camera(t, [[0, 640, 360, 1], [cv, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("DECOMPOSIÇÃO", 640, 150, seg(t, 0, .4), 58);
     cartaoC("🎉 Festa surpresa (problema grande)", 640, 250, 600, "#fde68a", seg(t, .5, .9)); if (t > di) etq("✂️ dividir em partes menores", 640, 330, "#fff", seg(t, di, di + .4));
     [["✉️ convites", "convites"], ["🍰 comida", "comida"], ["🎵 música", "música"], ["🎈 decoração", "decoração"]].forEach(([s, w], i) => { const t0 = em(F2, w), x = 250 + i * 260; if (t > t0 - .3) { seta(640, 360, x, 430, seg(t, t0 - .3, t0), "#facc15"); cartaoC(s, x, 480, 230, ["#bfdbfe", "#fecaca", "#ddd6fe", "#bbf7d0"][i], seg(t, t0 - .1, t0 + .3)); } }); } },
 { chip: "LISTA E POSIÇÃO", fala: F3, legenda: F3.replace("posição um", "posição 1").replace("posição dois", "posição 2"), sfx: [[.1, "whoosh"], [em(F3, "posição"), "pop"], [em(F3, "bolo"), "pop"], [em(F3, "balões"), "pop"]],
   draw(t, D) { const po = em(F3, "posição"), bo = em(F3, "bolo"), ba = em(F3, "balões"); g.save(); camera(t, [[0, 640, 360, 1], [bo, 600, 380, 1.05]]); painelEstacao(t, COR); g.restore(); palavra("LISTA", 640, 150, seg(t, 0, .4), 60);
     [["🎂 bolo", bo], ["🎈 balões", ba], ["🥤 suco", 99], ["✉️ convites", 99]].forEach(([s, t0], i) => { const y = 250 + i * 72, k = seg(t, .5 + i * .2, .9 + i * .2), on = t > t0 && t < t0 + 1.6; if (k <= 0) return;
       g.save(); g.globalAlpha = cl(k); g.fillStyle = on ? "#facc15" : "#334155"; rr(380, y - 30, 80, 60, 12); g.fill(); g.fillStyle = on ? NAVY : "#fff"; g.font = `900 30px ${F}`; g.textAlign = "center"; g.fillText(String(i + 1), 420, y + 11);
       g.fillStyle = on ? "#fde68a" : "#fff"; rr(470, y - 30, 360, 60, 12); g.fill(); g.fillStyle = NAVY; g.font = `800 26px ${F}`; g.textAlign = "left"; g.fillText(s, 490, y + 9); g.restore(); });
     if (t > po) etiqueta("posição", 250, 250, 375, 250, seg(t, po, po + .4)); if (t > bo) etq("cada item ocupa uma posição", 980, 560, "#fde68a", seg(t, bo, bo + .4)); } },
 { chip: "REÚSO", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "nome"), "pop"], [em(F4, "desenhar"), "ding"], [em(F4, "quantas"), "festa"]],
   draw(t, D) { const no = em(F4, "nome"), de = em(F4, "desenhar"), qu = em(F4, "quantas"); g.save(); camera(t, [[0, 640, 360, 1], [qu, 720, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("REÚSO", 640, 150, seg(t, 0, .4), 60);
     if (t > no) { const k = seg(t, no, no + .4); blocoC("🏠 desenhar casa:", 300, 260, 360, "#7c3aed", k); blocoC("desenhe um quadrado", 330, 330, 340, "#0891b2", seg(t, no + .2, no + .6)); blocoC("em cima, um triângulo", 330, 395, 340, "#0891b2", seg(t, no + .4, no + .8)); }
     if (t > de) etiqueta("escrito uma vez só", 300, 500, 300, 430, seg(t, de, de + .4)); if (t > qu) [0, 1, 2].forEach(i => { casinha(720 + i * 170, 400, .9, false, seg(t, qu + i * .3, qu + .4 + i * .3)); rotulo("desenhar casa", 720 + i * 170, 510, "#e2e8f0", seg(t, qu + i * .3, qu + .4 + i * .3)); }); } },
 { chip: "BUG E DEPURAÇÃO", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "bug"), "alerta"], [em(F5, "procurar"), "pop"], [em(F5, "teste"), "ding"]],
   draw(t, D) { const bu = em(F5, "bug"), pr = em(F5, "procurar"), co = em(F5, "corrigir", 1), te = em(F5, "teste"); g.save(); camera(t, [[0, 640, 360, 1], [bu, 520, 380, 1.08], [te, 640, 360, 1]]); painelEstacao(t, COR); g.restore(); palavra(t > pr ? "DEPURAÇÃO" : "BUG 🐞", 640, 150, seg(t, t > pr ? pr : bu, (t > pr ? pr : bu) + .4), 58);
     const certo = t > co; casinha(480, 400, 1.3, !certo, 1); if (!certo && t > bu) { emo("🐞", 600, 330, 54); etiqueta("o erro: o triângulo embaixo", 860, 290, 560, 430, seg(t, bu, bu + .4)); } if (t > pr && !certo) { g.save(); g.translate(Math.sin(t * 3) * 20, 0); lupa(560, 380, .8); g.restore(); }
     if (certo) { visto(640, 340, 30, seg(t, co, co + .3)); } if (t > te) { cartaoC("🧪 corrigiu? Teste de novo!", 900, 450, 420, "#bbf7d0", seg(t, te, te + .4)); } } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "escreve"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🔁 Reúso é escrever a mesma parte várias vezes", "✅ Reúso: escreve uma vez, dá um nome e usa de novo", "Não", "escreve", (t, te, tc) => { ana({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: F7.replace("três, dois, um", "3, 2, 1"), sfx: [[.05, "whoosh"], [em(F7, "três"), "pop"], [em(F7, "dois"), "pop"], [emE(F7, "um"), "pop"], [em(F7, "depuração", 1), "festa"]],
   draw(t, D) { desafio(t, F7, "🏠 Corrigir a casinha de cabeça para baixo é…", ["decomposição", "depuração"], 1, "três", "depuração", (t, tc, tr) => { if (t < tc) casinha(640, 560, .6, true, 1); fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }, 1); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "tarefas"), "pop"], [em(F9, "lista"), "pop"], [em(F9, "redação"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["tarefas", "👥", "Trabalho em grupo:", "decomposição"], ["lista", "🛒", "Lista de compras:", "lista"], ["redação", "📝", "Revisar a redação:", "depuração"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 2", COR, [ANA]); } }
];

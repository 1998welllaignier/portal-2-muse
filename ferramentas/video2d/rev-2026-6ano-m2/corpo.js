/* ================= 6º ano · 🚂 Trem da Revisão · Estação Missão 2 · Algoritmos ================= */
const DUDA = { camisa: "#8b5cf6", cabelo: "longo" };
const duda = o => boneco(Object.assign({}, DUDA, o));
function blocoC(txt, x, y, w, cor, k, hl) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); if (hl) { g.shadowColor = "#facc15"; g.shadowBlur = 24; } g.fillStyle = cor; rr(-w / 2, -28, w, 56, 12); g.fill(); g.shadowBlur = 0;
  g.fillStyle = "#fff"; g.font = `800 24px ${F}`; g.textAlign = "center"; g.fillText(txt, 0, 9); g.restore(); }
function porta(x, y, s, aberta) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#78350f"; rr(-70, -200, 140, 200, 8); g.fill(); g.fillStyle = "#1e293b"; g.fillRect(-60, -190, 120, 190);
  if (aberta) { g.fillStyle = "#b45309"; g.beginPath(); g.moveTo(-60, -190); g.lineTo(-20, -170); g.lineTo(-20, -10); g.lineTo(-60, 0); g.closePath(); g.fill(); g.fillStyle = "#fde68a"; g.fillRect(-18, -188, 76, 186); }
  else { g.fillStyle = "#b45309"; g.fillRect(-60, -190, 120, 190); g.fillStyle = "#facc15"; g.beginPath(); g.arc(40, -90, 8, 0, 7); g.fill(); } g.restore(); }
const F0 = "Trem da Revisão! Estação Missão 2: algoritmos.",
  F1 = "Lembra do robozinho da Duda, que ficou parado quando ela disse só: vai lá? Ela desceu nesta estação para relembrar como ele chegou à estrela.",
  F2 = "Algoritmo é uma sequência de passos, em ordem, para resolver um problema. Uma receita de bolo é um algoritmo. E a ordem importa: se os passos trocarem de lugar, dá errado!",
  F3 = "São três tipos de instrução. A primeira é a sequência: um passo depois do outro. Ande, vire, ande.",
  F4 = "A repetição faz um passo acontecer várias vezes. Em vez de ande, ande, ande, ande, escreva: repita quatro vezes, ande. O algoritmo fica mais curto e faz a mesma coisa.",
  F5 = "E a seleção escolhe um caminho: se a porta estiver aberta, então passe; senão, abra a porta. A pergunta é a condição, e a resposta só pode ser sim ou não.",
  F6 = "Opa, pegadinha! A Duda disse que repetir passos deixa o algoritmo mais longo. Não! A repetição deixa o algoritmo mais curto, e ele faz a mesma coisa.",
  F7 = "Desafio relâmpago do fiscal! O despertador que toca todo dia, na mesma hora, é sequência, repetição ou seleção? Pense... três, dois, um! Repetição!",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? Na receita de bolo, no despertador que toca todo dia e na senha do celular: se estiver certa, abre; senão, mostra erro.",
  F10 = "Estação Missão 2 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 2", COR = COR_TREM[1];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); robozinho(1000, 690, .8, t, true); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 2", "algoritmos"); } },
 { chip: "LEMBRA DA DUDA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "parado"), "alerta"], [em(F1, "desceu"), "pop"], [em(F1, "estrela"), "ding"]],
   draw(t, D) { const pa = em(F1, "parado"), de = em(F1, "desceu"), es = em(F1, "estrela"); g.save(); camera(t, [[0, 640, 360, 1], [pa, 760, 380, 1.1], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) duda({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     robozinho(820, 690, .8, t, t > es); if (t > pa && t < de) emo("❓", 870, 540, 50); if (t > es) estrela(1000, 620, 30); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t < pa + .8) balao("Vai lá!", 330, 330, seg(t, .3, .7)); else if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "ALGORITMO", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "receita"), "pop"], [em(F2, "ordem", 1), "alerta"]],
   draw(t, D) { const re = em(F2, "receita"), or = em(F2, "importa"), er = em(F2, "errado"); g.save(); camera(t, [[0, 640, 360, 1], [or, 640, 380, 1.05]]); painelEstacao(t, COR); g.restore(); palavra("ALGORITMO", 640, 150, seg(t, 0, .4), 62);
     cartaoC("passos, em ordem, para resolver um problema", 640, 250, 820, "#fde68a", seg(t, .8, 1.2));
     const troca = t > or + .4, ord = troca ? [0, 2, 1, 3] : [0, 1, 2, 3], nomes = ["1. misture os ingredientes", "2. coloque na forma", "3. leve ao forno", "4. espere esfriar"];
     ord.forEach((j, i) => blocoC(nomes[j], 640, 360 + i * 64, 520, troca && (i === 1 || i === 2) ? "#dc2626" : ["#ca8a04", "#7c3aed", "#0891b2", "#16a34a"][j], seg(t, re + i * .2, re + .3 + i * .2)));
     if (t > re) emo("🎂", 1000, 430, 70); if (troca) { xVermelho(950, 455, 30, seg(t, or + .4, or + .7)); etiqueta("a ordem importa!", 1060, 560, 920, 470, seg(t, er - .2, er + .3)); } } },
 { chip: "SEQUÊNCIA", fala: F3, legenda: F3.replace("três tipos", "3 tipos"), sfx: [[.1, "whoosh"], [em(F3, "sequência"), "pop"], [em(F3, "Ande"), "pop"], [em(F3, "vire"), "pop"], [em(F3, "ande", 1), "pop"]],
   draw(t, D) { const sq = em(F3, "sequência"), a1 = em(F3, "Ande"), vi = em(F3, "vire"), a2 = em(F3, "ande", 1); g.save(); camera(t, [[0, 640, 360, 1], [a1, 600, 380, 1.05]]); painelEstacao(t, COR); g.restore(); palavra("SEQUÊNCIA", 640, 150, seg(t, sq, sq + .4), 60);
     [["ande ➜", a1], ["vire ↻", vi], ["ande ➜", a2]].forEach(([s, t0], i) => blocoC(s, 300, 270 + i * 80, 260, ["#16a34a", "#7c3aed", "#16a34a"][i], seg(t, t0 - .2, t0 + .2), t > t0 && t < t0 + .9));
     const x = 620 + 180 * cl((t - a1) / .8), y = 420 - 150 * cl((t - a2) / .8); robozinho(x, y, .7, t, t > a2 + .8); if (t > vi) etq("um passo depois do outro", 900, 560, "#fde68a", seg(t, vi, vi + .4)); } },
 { chip: "REPETIÇÃO", fala: F4, legenda: F4.replace("repita quatro vezes", "repita 4 vezes"), sfx: [[.1, "whoosh"], [em(F4, "Em"), "pop"], [em(F4, "repita"), "ding"], [em(F4, "curto"), "festa"]],
   draw(t, D) { const ev = em(F4, "Em"), rp = em(F4, "repita"), cu = em(F4, "curto"); g.save(); camera(t, [[0, 640, 360, 1], [rp, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("REPETIÇÃO", 640, 150, seg(t, 0, .4), 60);
     for (let i = 0; i < 4; i++) blocoC("ande ➜", 330, 260 + i * 70, 220, "#16a34a", seg(t, ev + i * .25, ev + .3 + i * .25)); if (t > rp) { g.save(); g.globalAlpha = .55; g.fillStyle = "#0f172a"; rr(200, 220, 260, 290, 14); g.fill(); g.restore(); xVermelho(330, 365, 40, seg(t, rp, rp + .3)); }
     if (t > rp) { const k = seg(t, rp + .2, rp + .6); blocoC("🔁 repita 4 vezes:", 860, 300, 380, "#ea580c", k); blocoC("ande ➜", 900, 370, 260, "#16a34a", k); }
     if (t > cu) etiqueta("mais curto e faz o mesmo!", 860, 500, 860, 410, seg(t, cu, cu + .4)); } },
 { chip: "SELEÇÃO", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "se"), "pop"], [em(F5, "senão"), "pop"], [em(F5, "condição"), "ding"]],
   draw(t, D) { const se = em(F5, "se"), sn = em(F5, "senão"), co = em(F5, "condição"), sm = em(F5, "sim"); g.save(); camera(t, [[0, 640, 360, 1], [sn, 640, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("SELEÇÃO", 640, 150, seg(t, 0, .4), 60);
     porta(240, 560, 1, Math.floor(t / 1.6) % 2 === 0); robozinho(380, 540, .6, t, false);
     cartaoC("🚪 A porta está aberta?", 760, 260, 520, "#fde68a", seg(t, se, se + .4)); if (t > co) etiqueta("condição", 1130, 330, 1010, 270, seg(t, co, co + .4));
     if (t > se + .5) { seta(660, 310, 600, 400, seg(t, se + .5, se + .9), "#22c55e"); cartaoC("SIM ➜ passe", 600, 450, 300, "#bbf7d0", seg(t, se + .7, se + 1.1)); }
     if (t > sn) { seta(860, 310, 920, 400, seg(t, sn, sn + .4), "#ef4444"); cartaoC("NÃO ➜ abra a porta", 940, 450, 340, "#fecaca", seg(t, sn + .2, sn + .6)); }
     if (t > sm) etq("só sim ou não", 760, 560, "#fff", seg(t, sm, sm + .4)); } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "curto"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🔁 Repetir deixa o algoritmo mais LONGO", "✅ A repetição deixa o algoritmo mais CURTO", "Não", "curto", (t, te, tc) => { duda({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: F7.replace("três, dois, um", "3, 2, 1"), sfx: [[.05, "whoosh"], [em(F7, "três"), "pop"], [em(F7, "dois"), "pop"], [em(F7, "um"), "pop"], [em(F7, "Repetição"), "festa"]],
   draw(t, D) { desafio(t, F7, "⏰ O despertador que toca todo dia, na mesma hora, é…", ["sequência", "repetição", "seleção"], 1, "três", "Repetição", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "receita"), "pop"], [em(F9, "despertador"), "pop"], [em(F9, "senha"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["receita", "🎂", "Receita de bolo:", "passos em ordem"], ["despertador", "⏰", "Despertador:", "repetição"], ["senha", "🔐", "Senha do celular:", "seleção"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 2", COR, [DUDA]); } }
];

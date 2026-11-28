/* ================= 9º ano · 🚂 Trem da Revisão · Estação Missão 2 · Criptografia e ataques ================= */
const LIA = { camisa: "#e11d48", cabelo: "longo" }, DAVI = { camisa: "#16a34a" };
const lia = o => boneco(Object.assign({}, LIA, o)), davi = o => boneco(Object.assign({}, DAVI, o));
const ALF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function fitaAlf(x0, y, de, ate, hl, k, desl) { for (let i = de; i <= ate; i++) { const kk = seg(k, (i - de) * .03, .3 + (i - de) * .03); if (kk <= 0) continue; const x = x0 + (i - de) * 62, on = hl && hl.includes(i);
  g.save(); g.globalAlpha = cl(kk); g.fillStyle = on ? "#facc15" : "#fff"; rr(x - 26, y - 30, 52, 60, 10); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 3; rr(x - 26, y - 30, 52, 60, 10); g.stroke(); g.fillStyle = NAVY; g.font = `900 30px ${F}`; g.textAlign = "center"; g.fillText(ALF[i], x, y + 11); g.restore(); }
  if (desl) desl.forEach(([a, b, kk]) => { if (kk <= 0) return; const xa = x0 + (a - de) * 62, xb = x0 + (b - de) * 62; g.save(); g.globalAlpha = cl(kk); g.strokeStyle = "#f97316"; g.lineWidth = 5; g.beginPath(); g.moveTo(xa, y - 36); g.quadraticCurveTo((xa + xb) / 2, y - 110, lerp(xa, xb, cl(kk)), y - 36); g.stroke(); g.restore(); }); }
const F0 = "Trem da Revisão! Estação Missão 2: criptografia e ataques.",
  F1 = "Lembra da mensagem secreta da Lia para o Davi? Ela desceu nesta estação para relembrar como proteger uma mensagem e como se defender dos ataques.",
  F2 = "Criptografar é transformar a mensagem para que só quem tem a chave consiga ler. A mensagem original é o texto claro; embaralhada, ela vira texto cifrado.",
  F3 = "Na cifra de César, cada letra anda no alfabeto sempre o mesmo número de casas. Com a chave três, o á vira dê. E a palavra oi vira érre, ele.",
  F4 = "Testar todas as senhas, uma por uma, até acertar, é o ataque de força bruta. Por isso a senha longa protege: uma senha com quatro números tem dez mil combinações; com seis números, tem um milhão.",
  F5 = "O ransomware tranca os arquivos e pede dinheiro para devolvê-los: a melhor defesa é ter backup, uma cópia de segurança. E a engenharia social engana a pessoa, e não o computador, como o phishing, a mensagem falsa que pede a sua senha.",
  F6 = "Opa, pegadinha! A Lia disse que engenharia social é um programa que testa todas as senhas. Não! Isso é força bruta. Engenharia social é enganar a pessoa.",
  F7 = "Desafio relâmpago do fiscal! Com a chave três, a letra bê vira qual letra? Pense... três, dois, um! A letra ê!",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? Nas conversas com criptografia de ponta a ponta, no aplicativo do banco e no backup dos seus arquivos.",
  F10 = "Estação Missão 2 revisada! E lembre: use o que aprendeu só para se proteger. Todos a bordo!";
const M = "MISSÃO 2", COR = COR_TREM[1];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); cadeado(990, 650, .7, false); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 2", "criptografia e ataques"); } },
 { chip: "LEMBRA DA LIA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "secreta"), "pop"], [em(F1, "desceu"), "pop"], [em(F1, "ataques"), "alerta"]],
   draw(t, D) { const se = em(F1, "secreta"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [se, 640, 330, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) lia({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     davi({ x: 1000, y: 700, s: .7, olhar: -1, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .3) }); fiscal({ x: 1160, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > se && t < de) placaShow("✉️ uma mensagem secreta 🤫", 640, 200, seg(t, se, se + .4)); if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "CRIPTOGRAFIA", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "chave"), "ding"], [em(F2, "claro"), "pop"], [em(F2, "cifrado"), "pop"]],
   draw(t, D) { const ch = em(F2, "chave"), cl_ = em(F2, "claro"), ci = em(F2, "cifrado"); g.save(); camera(t, [[0, 640, 360, 1], [ci, 680, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("CRIPTOGRAFIA", 640, 150, seg(t, 0, .4), 58);
     if (t > ch) { emo("🔑", 640, 290, 70); etq("só quem tem a chave lê", 640, 340, "#fde68a", seg(t, ch, ch + .4)); }
     if (t > cl_) cartaoC("OI, DAVI!", 300, 460, 300, "#bbf7d0", seg(t, cl_, cl_ + .4), "texto claro"); if (t > ci) { seta(470, 460, 800, 460, seg(t, ci - .3, ci), "#facc15"); cartaoC("RL, GDYL!", 980, 460, 300, "#fecaca", seg(t, ci, ci + .4), "texto cifrado"); } } },
 { chip: "CIFRA DE CÉSAR", fala: F3, legenda: "Na cifra de César, cada letra anda no alfabeto sempre o mesmo número de casas. Com a chave 3, o A vira D. E a palavra OI vira RL.", sfx: [[.1, "whoosh"], [em(F3, "chave"), "pop"], [em(F3, "vira"), "ding"], [em(F3, "oi"), "pop"]],
   draw(t, D) { const ch = em(F3, "chave"), vi = em(F3, "vira"), oi = em(F3, "palavra"); g.save(); camera(t, [[0, 640, 360, 1], [vi, 520, 380, 1.06], [oi, 640, 380, 1]]); painelEstacao(t, COR); g.restore(); palavra("CIFRA DE CÉSAR", 640, 150, seg(t, 0, .4), 56);
     if (t < oi) { fitaAlf(330, 380, 0, 9, t > vi ? [0, 3] : [0], seg(t, .4, 1.4), [[0, 3, seg(t, ch, vi)]]); if (t > ch) etq("🔑 chave 3: anda 3 casas", 640, 520, "#fde68a", seg(t, ch, ch + .4)); if (t > vi) placaShow("A ➜ D", 640, 260, seg(t, vi, vi + .4), "#bbf7d0"); }
     else { fitaAlf(150, 380, 7, 18, [8, 11, 14, 17], seg(t, oi, oi + .6), [[14, 17, seg(t, oi + .5, oi + 1.1)], [8, 11, seg(t, oi + .9, oi + 1.5)]]); placaShow("OI ➜ RL", 640, 260, seg(t, oi + 1.2, oi + 1.6), "#bbf7d0"); } } },
 { chip: "FORÇA BRUTA", fala: F4, legenda: "Testar todas as senhas, uma por uma, até acertar, é o ataque de força bruta. Por isso a senha longa protege: uma senha com 4 números tem 10.000 combinações; com 6 números, tem 1.000.000.", sfx: [[.1, "whoosh"], [em(F4, "força"), "alerta"], [em(F4, "quatro"), "pop"], [em(F4, "seis"), "ding"]],
   draw(t, D) { const fo = em(F4, "força"), qu = em(F4, "quatro"), se = em(F4, "seis"); g.save(); camera(t, [[0, 640, 360, 1], [qu, 640, 400, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("FORÇA BRUTA", 640, 150, seg(t, fo, fo + .4), 58);
     if (t < qu) { const n = String(Math.floor(t * 37) % 10000).padStart(4, "0"); cartaoC("🔢 " + n, 640, 330, 300, "#fff", seg(t, .3, .7)); etq("testa uma por uma…", 640, 420, "#fecaca", seg(t, .6, 1)); robozinho(940, 420, .7, t, false); }
     else { cartaoC("🔢 4 números", 400, 330, 340, "#fecaca", seg(t, qu, qu + .4), "10.000 combinações"); if (t > se) { cartaoC("🔢 6 números", 880, 330, 340, "#bbf7d0", seg(t, se, se + .4), "1.000.000 de combinações"); etiqueta("senha longa protege mais!", 880, 500, 880, 390, seg(t, se + .3, se + .7)); } } } },
 { chip: "ATAQUES", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "ransomware"), "alerta"], [em(F5, "backup"), "ding"], [em(F5, "engenharia"), "alerta"], [em(F5, "phishing"), "alerta"]],
   draw(t, D) { const ra = em(F5, "ransomware"), bk = em(F5, "backup"), en = em(F5, "engenharia"), fi = em(F5, "phishing"); g.save(); camera(t, [[0, 640, 380, 1], [fi, 660, 390, 1.03]]); painelEstacao(t, COR); g.restore(); palavra("ATAQUES E DEFESAS", 640, 150, seg(t, 0, .4), 50);
     if (t > ra) { const k = seg(t, ra, ra + .4); arquivo(250, 340, 1.3 * back(cl(k)), 0, "#64748b"); cadeado(285, 385, .5, false); emo("💰", 160, 300, 40); etq("💀 ransomware tranca", 250, 470, "#fecaca", k); }
     if (t > bk) { const k = seg(t, bk, bk + .4); emo("💾", 560, 370, 70 * back(cl(k))); etq("✅ backup = cópia", 560, 470, "#bbf7d0", k); seta(330, 400, 500, 400, seg(t, bk, bk + .4), "#22c55e"); }
     if (t > en) { const k = seg(t, en, en + .4), z = back(cl(k)); g.save(); g.translate(960, 360); g.scale(z, z); g.fillStyle = "#0f172a"; rr(-90, -150, 180, 300, 24); g.fill(); g.fillStyle = "#fff"; rr(-76, -130, 152, 250, 14); g.fill();
       g.fillStyle = "#dc2626"; g.font = `800 16px ${F}`; g.textAlign = "center"; g.fillText("🎁 Você ganhou!", 0, -70); g.fillStyle = NAVY; g.font = `700 16px ${F}`; g.fillText("Mande a sua", 0, -30); g.fillText("senha aqui 👇", 0, -8); g.fillStyle = "#2563eb"; rr(-60, 20, 120, 40, 10); g.fill(); g.fillStyle = "#fff"; g.font = `800 16px ${F}`; g.fillText("ENVIAR", 0, 46); g.restore();
       etq("🎣 engenharia social engana a pessoa", 960, 545, "#fde68a", k); if (t > fi) { xVermelho(1085, 230, 26, seg(t, fi, fi + .3)); etiqueta("phishing: mensagem falsa", 760, 250, 870, 300, seg(t, fi + .2, fi + .6)); } } } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "enganar"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🤖 Engenharia social = programa que testa senhas", "✅ Engenharia social é ENGANAR a pessoa", "Não", "enganar", (t, te, tc) => { const fb = em(F6, "força"); if (t > fb && t < tc) etq("isso é força bruta!", 640, 560, "#fde68a", seg(t, fb, fb + .4)); lia({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: "Desafio relâmpago do fiscal! Com a chave 3, a letra B vira qual letra? Pense... 3, 2, 1! A letra E!", sfx: [[.05, "whoosh"], [em(F7, "Pense"), "pop"], [em(F7, "letra", 2), "festa"]],
   draw(t, D) { desafio(t, F7, "🔑 Com a chave 3, a letra B vira…", ["C", "E", "D"], 1, "Pense", "letra", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }, 2); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "conversas"), "pop"], [em(F9, "banco"), "pop"], [em(F9, "backup"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["conversas", "💬", "Conversas:", "de ponta a ponta"], ["banco", "🏦", "Aplicativo do banco:", "conexão cifrada"], ["backup", "💾", "Backup:", "cópia de segurança"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 2", COR, [LIA, DAVI]); } }
];

/* ================= 7º ano · 🚂 Trem da Revisão · Estação Missão 3 · Segurança e convivência digital ================= */
function fone(x, y, s, k, linhas, cor) { if (k <= 0) return; const z = back(cl(k)) * s; g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#0f172a"; rr(-100, -170, 200, 340, 26); g.fill(); g.fillStyle = "#fff"; rr(-86, -150, 172, 290, 14); g.fill();
  g.fillStyle = cor || "#16a34a"; rr(-86, -150, 172, 40, 14); g.fill(); g.fillStyle = "#fff"; g.font = `800 15px ${F}`; g.textAlign = "center"; g.fillText("💬 Mensagens", 0, -124);
  (linhas || []).forEach((l, i) => { g.fillStyle = "#e2e8f0"; rr(-76, -96 + i * 54, 152, 46, 10); g.fill(); g.fillStyle = NAVY; g.font = `700 13px ${F}`; g.fillText(l, 0, -68 + i * 54); }); g.restore(); }
const F0 = "Trem da Revisão! Estação Missão 3: segurança e convivência digital.",
  F1 = "Lembra do celular do Leo, que apitou com um prêmio falso? Ele desceu nesta estação para relembrar como se proteger e como conviver bem na internet.",
  F2 = "Golpe é uma mensagem falsa que finge ser de um banco, de uma loja ou de um amigo, para roubar senhas e dados. Esse golpe também se chama phishing. Os sinais são: pressa, prêmio fácil, link estranho, erros de português e pedido de senha ou de código.",
  F3 = "Para se proteger: nunca passe o código que chega por SMS, use senha forte e diferente em cada conta, e ative a verificação em duas etapas, um código extra além da senha.",
  F4 = "E nada de baixar jogos de sites desconhecidos: eles podem trazer malware, um programa malicioso, como o vírus.",
  F5 = "Na convivência, discordar é normal: critique a ideia, nunca a pessoa. Isso é empatia: se colocar no lugar do outro e pensar em como ele vai se sentir.",
  F6 = "Quando alguém ofende, exclui ou expõe uma pessoa várias vezes na internet, isso é cyberbullying. O que fazer: guardar provas com um print, bloquear, denunciar e contar a um adulto de confiança.",
  F7 = "Opa, pegadinha! O Leo achou que um jogo baixado de qualquer site é seguro, porque é só um jogo. Não! Um site desconhecido pode trazer malware.",
  F8 = "Desafio relâmpago do fiscal! A mensagem diz: oi, sou eu, sua tia, troquei de número, me passa o código que chegou aí. Isso é golpe ou é de verdade? Pense bem... É golpe!",
  F9 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F10 = "Onde eu uso isso? Na mensagem de troquei de número que chega para a família, no código do WhatsApp, que nunca se passa, e nos comentários de vídeos e jogos.",
  F11 = "Estação Missão 3 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 3", COR = COR_TREM[2];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); escudo(990, 650, .5); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 3", "segurança e convivência digital"); } },
 { chip: "LEMBRA DO LEO?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "apitou"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const ap = em(F1, "apitou"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [ap, 640, 330, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) leo({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > ap && t < de) { fone(640, 380, .9, seg(t, ap, ap + .4), ["🎁 Você ganhou um", "celular! Clique já!", "⏰ só 10 minutos"], "#dc2626"); }
     if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "GOLPE E PHISHING", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "phishing"), "alerta"], [em(F2, "pressa"), "pop"], [em(F2, "código"), "pop"]],
   draw(t, D) { const ph = em(F2, "phishing"), si = em(F2, "sinais"); g.save(); camera(t, [[0, 640, 360, 1], [si, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > ph ? "PHISHING 🎣" : "GOLPE", 640, 150, seg(t, t > ph ? ph : 0, (t > ph ? ph : 0) + .4), 58);
     fone(300, 420, .85, seg(t, .4, .8), ["🏦 Seu banco: confirme", "a senha AGORA!!", "👉 bit.ly/xxx"], "#dc2626");
     [["⏰ pressa", "pressa"], ["🎁 prêmio fácil", "prêmio"], ["🔗 link estranho", "link"], ["✍️ erros de português", "erros"], ["🔑 pede senha ou código", "senha", 1]].forEach(([s, w, n], i) => { const t0 = em(F2, w, n || 0); if (t > t0 - .1) cartaoC(s, 860, 250 + i * 76, 420, "#fecaca", seg(t, t0 - .1, t0 + .3)); });
     if (t > si) etiqueta("sinais de golpe", 560, 230, 640, 250, seg(t, si, si + .4)); } },
 { chip: "COMO SE PROTEGER", fala: F3, legenda: F3.replace("duas etapas", "2 etapas"), sfx: [[.1, "whoosh"], [em(F3, "código"), "alerta"], [em(F3, "forte"), "pop"], [em(F3, "duas"), "ding"]],
   draw(t, D) { const co = em(F3, "código"), fo = em(F3, "forte"), du = em(F3, "duas"); g.save(); camera(t, [[0, 640, 360, 1], [du, 760, 380, 1.05]]); painelEstacao(t, COR); g.restore(); palavra("PROTEJA-SE", 640, 150, seg(t, 0, .4), 58);
     if (t > co) { cartaoC("🔢 código do SMS: nunca passe!", 360, 290, 520, "#fecaca", seg(t, co, co + .4)); xVermelho(650, 290, 22, seg(t, co + .3, co + .6)); }
     if (t > fo) cartaoC("🔐 senha forte e diferente", 360, 420, 520, "#bbf7d0", seg(t, fo, fo + .4));
     if (t > du) { cartaoC("✅ verificação em duas etapas", 920, 350, 460, "#bbf7d0", seg(t, du, du + .4), "senha + código extra"); escudo(920, 520, .5); } } },
 { chip: "MALWARE", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "malware"), "alerta"], [em(F4, "vírus"), "alerta"]],
   draw(t, D) { const ma = em(F4, "malware"), vi = em(F4, "vírus"); g.save(); camera(t, [[0, 640, 360, 1], [ma, 640, 390, 1.06]]); painelEstacao(t, COR); g.restore(); palavra("MALWARE", 640, 150, seg(t, ma, ma + .4), 60);
     cartaoC("🎮 jogo-gratis-mega.xyz", 400, 300, 440, "#fff", seg(t, .3, .7), "site desconhecido"); seta(620, 300, 820, 380, seg(t, ma - .3, ma), "#ef4444");
     if (t > ma) { emo("🦠", 900, 430, 110 * back(cl(seg(t, ma, ma + .4)))); etq("programa malicioso", 900, 520, "#fecaca", seg(t, ma + .2, ma + .6)); } if (t > vi) etq("ex.: vírus", 900, 570, "#fff", seg(t, vi, vi + .4)); } },
 { chip: "EMPATIA", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "ideia"), "pop"], [em(F5, "empatia"), "ding"]],
   draw(t, D) { const id = em(F5, "ideia"), ne = em(F5, "nunca"), ep = em(F5, "empatia"); g.save(); camera(t, [[0, 640, 360, 1], [ep, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > ep ? "EMPATIA ❤️" : "DISCORDAR É NORMAL", 640, 150, seg(t, t > ep ? ep : 0, (t > ep ? ep : 0) + .4), 52);
     if (t > id) cartaoC("✅ “Eu não concordo com essa ideia.”", 640, 280, 700, "#bbf7d0", seg(t, id, id + .4)); if (t > ne) { cartaoC("❌ “Você é burro!”", 640, 390, 700, "#fecaca", seg(t, ne, ne + .4)); }
     ana({ x: 280, y: 640, s: .6, olhar: 1, braco: -.4, bracoE: .3, boca: "riso", pisca: pisca(t) }); leo({ x: 1000, y: 640, s: .6, olhar: -1, braco: -.4, bracoE: .3, boca: t > ep ? "riso" : "o", pisca: pisca(t + .5) });
     if (t > ep) etiqueta("se colocar no lugar do outro", 640, 520, 900, 560, seg(t, ep, ep + .4)); } },
 { chip: "CYBERBULLYING", fala: F6, sfx: [[.1, "whoosh"], [em(F6, "cyberbullying"), "alerta"], [em(F6, "guardar"), "pop"], [em(F6, "adulto"), "ding"]],
   draw(t, D) { const cb = em(F6, "cyberbullying"), fz = em(F6, "fazer"); g.save(); camera(t, [[0, 640, 360, 1], [fz, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("CYBERBULLYING", 640, 150, seg(t, cb, cb + .4), 54);
     if (t < fz) ["😡 ofende", "🚫 exclui", "📢 expõe"].forEach((s, i) => cartaoC(s, 330 + i * 310, 320, 260, "#fecaca", seg(t, em(F6, ["ofende", "exclui", "expõe"][i]), em(F6, ["ofende", "exclui", "expõe"][i]) + .4)));
     else [["📸 guardar provas", "guardar"], ["🚫 bloquear", "bloquear"], ["🚩 denunciar", "denunciar"], ["🧑‍🏫 contar a um adulto", "adulto"]].forEach(([s, w], i) => cartaoC((i + 1) + ". " + s, 640, 260 + i * 80, 560, "#bbf7d0", seg(t, em(F6, w) - .2, em(F6, w) + .2))); } },
 { chip: "PEGADINHA", fala: F7, sfx: [[.05, "alerta"], [em(F7, "Não"), "alerta"], [em(F7, "malware"), "ding"]],
   draw(t, D) { pegadinha(t, F7, "🎮 Jogo de qualquer site é seguro", "✅ Site desconhecido pode trazer MALWARE", "Não", "malware", (t, te, tc) => { leo({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F8, sfx: [[.05, "whoosh"], [em(F8, "Pense"), "pop"], [em(F8, "golpe", 1), "festa"]],
   draw(t, D) { desafio(t, F8, "📱 “Oi, sou sua tia, troquei de número. Me passa o código?”", ["é golpe", "é de verdade"], 0, "Pense", "golpe", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }, 1); } },
 { chip: "CARIMBO", fala: F9, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F9, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F10, sfx: [[.1, "whoosh"], [em(F10, "troquei"), "pop"], [em(F10, "WhatsApp"), "pop"], [em(F10, "comentários"), "pop"]],
   draw(t, D) { ondeUso(t, F10, [["troquei", "📵", "“Troquei de número”:", "pode ser golpe"], ["WhatsApp", "🔢", "Código do WhatsApp:", "nunca se passa"], ["comentários", "💬", "Comentários:", "com respeito"]]); } },
 { chip: "", fala: F11, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 3", COR, [LEO]); } }
];

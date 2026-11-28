/* ================= 9º ano · 🚂 Trem da Revisão · Estação Missão 3 · Autoria, imagem e deepfakes ================= */
const LIA = { camisa: "#e11d48", cabelo: "longo" }, DAVI = { camisa: "#16a34a" };
const lia = o => boneco(Object.assign({}, LIA, o)), davi = o => boneco(Object.assign({}, DAVI, o));
function tela(x, y, w, h, k, desenhar) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#0f172a"; rr(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 16); g.fill(); g.fillStyle = "#1e293b"; g.fillRect(-w / 2, -h / 2, w, h); if (desenhar) desenhar(w, h); g.restore(); }
function rosto(x, y, s, t, falso) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#f1c7a0"; g.beginPath(); g.arc(0, 0, 60, 0, 7); g.fill(); g.fillStyle = "#3b2416"; g.beginPath(); g.arc(0, -14, 62, Math.PI * 1.05, Math.PI * 1.95); g.fill();
  const pis = falso ? (Math.floor(t * 1.3) % 3 === 0) : false; g.fillStyle = NAVY; if (pis) { g.fillRect(-28, -6, 16, 3); g.fillRect(12, -6, 16, 3); } else { g.beginPath(); g.arc(-20, -5, 6, 0, 7); g.arc(20, -5, 6, 0, 7); g.fill(); }
  const ab = falso ? Math.abs(Math.sin(t * 3.1 + 1.4)) : Math.abs(Math.sin(t * 9)); g.fillStyle = "#7f1d1d"; g.beginPath(); g.ellipse(falso ? 8 : 0, 30, 18, 4 + ab * 10, 0, 0, 7); g.fill(); g.restore(); }
const F0 = "Trem da Revisão! Estação Missão 3: autoria, imagem e deepfakes.",
  F1 = "Lembra do vídeo falso do famoso, que prometia celulares de graça? A Lia desceu nesta estação para relembrar como não cair em conteúdo falso e como respeitar quem cria.",
  F2 = "Deepfake é um vídeo, uma foto ou um áudio falso, feito com inteligência artificial, que imita o rosto ou a voz de uma pessoa real. A inteligência artificial generativa cria textos, imagens, vozes e vídeos novos a partir de um pedido.",
  F3 = "Os sinais de alerta são: boca fora de sincronia, voz robótica, piscar estranho, dedos deformados, letras borradas e nenhum site de notícias confirmando. O que fazer: não clicar, não compartilhar e avisar quem mandou.",
  F4 = "O conteúdo falso se espalha por dinheiro, por política, por humor, por ódio, ou por engano, quando a pessoa acredita e repassa sem checar.",
  F5 = "Ninguém pode publicar a foto ou o vídeo de uma pessoa sem autorização: esse é o direito de imagem. Criar um deepfake de um colega, mesmo de brincadeira, é cyberbullying e pode ser crime.",
  F6 = "Quem cria uma obra é o autor e tem o direito autoral. Copiar um trabalho e dizer que é seu é plágio. Podem ser usadas as obras de domínio público e as que têm licença Creative Commons, desde que você dê o crédito ao autor.",
  F7 = "Opa, pegadinha! O Davi achou que, se é só de brincadeira, pode fazer um deepfake do colega. Não! Mesmo de brincadeira, desrespeita o direito de imagem e pode ser crime.",
  F8 = "Desafio relâmpago do fiscal! A Lia usou uma foto com licença Creative Commons e escreveu o nome do autor embaixo. Isso é plágio ou é dar o crédito? Pense bem... É dar o crédito!",
  F9 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F10 = "Onde eu uso isso? Na música de outra pessoa que bloqueia um vídeo, na imagem do trabalho da escola, que precisa de crédito, e nos golpes com voz falsa de famosos.",
  F11 = "Estação Missão 3 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 3", COR = COR_TREM[2];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); emo("🎭", 990, 650, 54); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 3", "autoria, imagem e deepfakes"); } },
 { chip: "LEMBRA DO VÍDEO FALSO?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "falso"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const fa = em(F1, "falso"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [fa, 640, 330, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) lia({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > fa && t < de) { tela(640, 360, 420, 240, seg(t, fa, fa + .4), (w, h) => { rosto(0, -10, 1.1, t, true); g.fillStyle = "#facc15"; g.font = `800 18px ${F}`; g.textAlign = "center"; g.fillText("🎁 celulares de graça!", 0, 100); }); }
     if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "DEEPFAKE E IA", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "artificial"), "pop"], [em(F2, "generativa"), "ding"]],
   draw(t, D) { const ia = em(F2, "artificial"), ge = em(F2, "generativa"); g.save(); camera(t, [[0, 640, 360, 1], [ge, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > ge ? "IA GENERATIVA" : "DEEPFAKE", 640, 150, seg(t, t > ge ? ge : 0, (t > ge ? ge : 0) + .4), 58);
     if (t < ge) { tela(400, 390, 320, 230, seg(t, .3, .7), () => rosto(0, 0, 1.2, t, false)); tela(880, 390, 320, 230, seg(t, ia - .3, ia + .1), () => rosto(0, 0, 1.2, t, true)); etq("pessoa real", 400, 540, "#bbf7d0", seg(t, .5, .9)); etq("🤖 falso, feito por IA", 880, 540, "#fecaca", seg(t, ia, ia + .4)); }
     else { cartaoC("✍️ “Crie uma foto de um gato astronauta”", 640, 280, 760, "#fff", seg(t, ge, ge + .4)); seta(640, 340, 640, 400, seg(t, ge + .3, ge + .6), "#facc15"); ["📝", "🖼️", "🎤", "🎬"].forEach((e, i) => { const k = seg(t, ge + .6 + i * .2, ge + 1 + i * .2); if (k > 0) emo(e, 400 + i * 160, 490, 70 * back(cl(k))); }); } } },
 { chip: "SINAIS DE ALERTA", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "boca"), "pop"], [em(F3, "dedos"), "pop"], [em(F3, "fazer"), "ding"]],
   draw(t, D) { const fz = em(F3, "fazer"); g.save(); camera(t, [[0, 640, 360, 1], [fz, 640, 380, 1.03]]); painelEstacao(t, COR); g.restore(); palavra(t > fz ? "O QUE FAZER" : "SINAIS DE ALERTA", 640, 150, seg(t, t > fz ? fz : 0, (t > fz ? fz : 0) + .4), 54);
     if (t < fz) [["👄 boca fora de sincronia", "boca"], ["🤖 voz robótica", "voz"], ["👁️ piscar estranho", "piscar"], ["✋ dedos deformados", "dedos"], ["🔤 letras borradas", "letras"], ["📰 nenhum jornal confirma", "nenhum"]].forEach(([s, w], i) => { const t0 = em(F3, w); if (t > t0 - .1) cartaoC(s, 400 + (i % 2) * 480, 270 + Math.floor(i / 2) * 110, 440, "#fecaca", seg(t, t0 - .1, t0 + .3)); });
     else [["🚫 não clicar", "clicar"], ["🙅 não compartilhar", "compartilhar"], ["📣 avisar quem mandou", "avisar"]].forEach(([s, w], i) => cartaoC(s, 640, 280 + i * 100, 520, "#bbf7d0", seg(t, em(F3, w) - .2, em(F3, w) + .2))); } },
 { chip: "POR QUE ESPALHAM?", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "dinheiro"), "pop"], [em(F4, "engano"), "alerta"]],
   draw(t, D) { const en = em(F4, "engano"); g.save(); camera(t, [[0, 640, 360, 1], [en, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("POR QUE ESPALHAM?", 640, 150, seg(t, 0, .4), 52);
     [["💰 dinheiro", "dinheiro"], ["🗳️ política", "política"], ["😂 humor", "humor"], ["😠 ódio", "ódio"]].forEach(([s, w], i) => cartaoC(s, 250 + i * 260, 300, 230, "#fde68a", seg(t, em(F4, w) - .1, em(F4, w) + .3)));
     if (t > en) { cartaoC("🤷 por engano: repassa sem checar", 640, 450, 640, "#fecaca", seg(t, en, en + .4)); etiqueta("cheque antes de repassar!", 640, 570, 640, 500, seg(t, en + .5, en + .9)); } } },
 { chip: "DIREITO DE IMAGEM", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "autorização"), "alerta"], [em(F5, "crime"), "alerta"]],
   draw(t, D) { const au = em(F5, "autorização"), cr = em(F5, "Criar"); g.save(); camera(t, [[0, 640, 360, 1], [cr, 640, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("DIREITO DE IMAGEM", 640, 150, seg(t, 0, .4), 52);
     g.save(); g.translate(400, 380); g.fillStyle = "#fff"; rr(-110, -120, 220, 240, 10); g.fill(); g.restore(); rosto(400, 360, 1, t, false); if (t > au) { cartaoC("📸 só com autorização", 400, 560, 360, "#fde68a", seg(t, au, au + .4)); }
     if (t > cr) { cartaoC("🎭 deepfake do colega", 900, 320, 420, "#fecaca", seg(t, cr, cr + .4), "mesmo de brincadeira"); cartaoC("= cyberbullying e pode ser crime", 900, 450, 520, "#fecaca", seg(t, cr + .6, cr + 1)); } } },
 { chip: "AUTORIA", fala: F6, sfx: [[.1, "whoosh"], [em(F6, "plágio"), "alerta"], [em(F6, "Creative"), "ding"], [em(F6, "crédito"), "festa"]],
   draw(t, D) { const pl = em(F6, "plágio"), dp = em(F6, "domínio"), cd = em(F6, "crédito"); g.save(); camera(t, [[0, 640, 360, 1], [dp, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > dp ? "PODE USAR, COM CRÉDITO" : "DIREITO AUTORAL", 640, 150, seg(t, t > dp ? dp : 0, (t > dp ? dp : 0) + .4), 50);
     if (t < dp) { cartaoC("👩‍🎨 o autor tem o direito autoral", 640, 290, 640, "#fde68a", seg(t, .3, .7)); if (t > pl) { cartaoC("📋 copiar e dizer que é seu = PLÁGIO", 640, 420, 720, "#fecaca", seg(t, pl - .3, pl + .1)); xVermelho(1040, 420, 26, seg(t, pl, pl + .3)); } }
     else { cartaoC("📜 domínio público", 400, 320, 360, "#bbf7d0", seg(t, dp, dp + .4)); cartaoC("🅲🅲 Creative Commons", 880, 320, 400, "#bbf7d0", seg(t, em(F6, "Creative"), em(F6, "Creative") + .4)); if (t > cd) { cartaoC("📷 Foto: Ana Souza · CC BY", 640, 470, 520, "#fff", seg(t, cd, cd + .4)); etiqueta("o crédito", 980, 560, 860, 490, seg(t, cd + .3, cd + .7)); } } } },
 { chip: "PEGADINHA", fala: F7, sfx: [[.05, "alerta"], [em(F7, "Não"), "alerta"], [em(F7, "desrespeita"), "ding"]],
   draw(t, D) { pegadinha(t, F7, "😜 De brincadeira, pode fazer deepfake do colega", "✅ Mesmo de brincadeira: desrespeita e pode ser crime", "Não", "desrespeita", (t, te, tc) => { davi({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F8, sfx: [[.05, "whoosh"], [em(F8, "Pense"), "pop"], [em(F8, "crédito", 1), "festa"]],
   draw(t, D) { desafio(t, F8, "📷 Foto com licença CC e o nome do autor embaixo: é…", ["plágio", "dar o crédito"], 1, "Pense", "crédito", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }, 1); } },
 { chip: "CARIMBO", fala: F9, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F9, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F10, sfx: [[.1, "whoosh"], [em(F10, "música"), "pop"], [em(F10, "imagem"), "pop"], [em(F10, "golpes"), "pop"]],
   draw(t, D) { ondeUso(t, F10, [["música", "🎵", "Música de outra pessoa:", "bloqueia o vídeo"], ["imagem", "🖼️", "Trabalho da escola:", "imagem com crédito"], ["golpes", "🎭", "Voz falsa de famoso:", "pode ser golpe"]]); } },
 { chip: "", fala: F11, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 3", COR, [LIA, DAVI]); } }
];

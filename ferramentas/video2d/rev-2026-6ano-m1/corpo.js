/* ================= 6º ano · Revisão relâmpago · Missão 1 · O computador e meus arquivos ================= */
const DUDA6 = { camisa: "#0ea5e9" };
function pecaCard(x, y, nome, desenhar, cor, k, hl) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); if (hl) { g.shadowColor = "#facc15"; g.shadowBlur = 26; } g.fillStyle = cor; rr(-110, -110, 220, 220, 24); g.fill(); g.shadowBlur = 0; g.restore();
  g.save(); g.translate(x, y - 10); g.scale(z, z); desenhar(); g.restore(); g.fillStyle = NAVY; g.font = `800 22px ${F}`; g.textAlign = "center"; if (z > .7) g.fillText(nome, x, y + 88); }
const F0 = "Trem da Revisão! Estação Missão 1: o computador e meus arquivos.",
  F1 = "Lembra da Ana, que perdeu o desenho porque fechou o programa sem salvar? Ela desceu nesta estação para relembrar tudo com a gente, bem rapidinho.",
  F2 = "O computador trabalha em três etapas: entrada, processamento e saída. Entrada é quando ele recebe informações, pelo teclado, pelo mouse ou pelo microfone. Processamento é o trabalho da CPU, o cérebro do computador. E saída é quando ele mostra o resultado, no monitor, na caixa de som ou na impressora.",
  F3 = "As peças que dá para tocar são o hardware. Os programas, como o navegador e os jogos, são o software.",
  F4 = "Para não perder o trabalho, salve! Escolha onde guardar, dê um nome e clique em Salvar, ou use Control mais S. Se fechar o programa sem salvar, você pode perder tudo.",
  F5 = "As pastas são como gavetas: servem para organizar os arquivos. E cada arquivo tem nome, tipo, tamanho e data. Essas informações sobre o arquivo se chamam metadados.",
  F6 = "Opa, pegadinha! A Ana disse que o monitor é entrada. Não! Ele só mostra o resultado, então é saída. Já o teclado é entrada, porque é por ele que você manda as informações.",
  F7 = "Desafio relâmpago do fiscal! O microfone é entrada ou saída? Pense... três, dois, um! Entrada! Ele recebe a sua voz.",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? Toda foto que você tira no celular vira um arquivo, com nome, tamanho e data. E quando separa as fotos em álbuns, está organizando em pastas.",
  F10 = "Estação Missão 1 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 1", COR = COR_TREM[0];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); fiscal({ x: 1110, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 1", "o computador e meus arquivos"); } },
 { chip: "LEMBRA DA ANA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "perdeu"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const pe = em(F1, "perdeu"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [pe, 520, 330, 1.12], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) ana({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1110, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > pe && t < de) { g.fillStyle = "rgba(10,16,36,.6)"; rr(330, 210, 620, 260, 20); g.fill(); monitor(640, 470, .9, (x0, y0, w, h) => { g.fillStyle = "#e2e8f0"; g.fillRect(x0, y0, w, h); emo("❓", x0 + w / 2, y0 + h / 2 + 20, 60); }); placaShow("o desenho sumiu! 😱", 640, 180, seg(t, pe, pe + .4), "#fecaca"); }
     if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "ENTRADA · PROCESSAMENTO · SAÍDA", fala: F2, legenda: F2.replace("três etapas", "3 etapas"), sfx: [[.1, "whoosh"], [em(F2, "Entrada"), "pop"], [em(F2, "Processamento"), "pop"], [em(F2, "saída", 1), "pop"]],
   draw(t, D) { const te = em(F2, "Entrada"), tp = em(F2, "Processamento"), ts = em(F2, "saída", 1); g.save(); camera(t, [[0, 640, 360, 1.04], [3, 640, 360, 1]]); painelEstacao(t, COR); g.restore(); palavra("3 ETAPAS", 640, 100, seg(t, 0, .4), 56); if (t > tp && t < ts) etiqueta("o cérebro do computador", 640, 560, 640, 470, seg(t, tp + .3, tp + .7));
     const at = t > ts ? 2 : t > tp ? 1 : t > te ? 0 : -1;
     pecaCard(260, 340, "ENTRADA", () => { teclado(0, 10, .55); }, "#bfdbfe", seg(t, .6, 1), at === 0); pecaCard(640, 340, "PROCESSAMENTO", () => { gabinete(0, 70, .55, at === 1); }, "#fde68a", seg(t, .9, 1.3), at === 1); pecaCard(1020, 340, "SAÍDA", () => { monitor(0, 70, .42, (x0, y0, w, h) => desenhoAna(x0, y0, w, h, 1)); }, "#bbf7d0", seg(t, 1.2, 1.6), at === 2);
     seta(380, 340, 515, 340, seg(t, 1, 1.4), "#facc15"); seta(760, 340, 895, 340, seg(t, 1.3, 1.7), "#facc15");
     if (at === 0) ["⌨️ teclado", "🖱️ mouse", "🎤 microfone"].forEach((s, i) => etq(s, 260, 500 + i * 44, "#bfdbfe", seg(t, em(F2, ["teclado", "mouse", "microfone"][i]), em(F2, ["teclado", "mouse", "microfone"][i]) + .3)));
     if (at === 1) { etq("🧠 CPU: o cérebro", 640, 510, "#fde68a", seg(t, em(F2, "CPU"), em(F2, "CPU") + .3)); }
     if (at === 2) ["🖥️ monitor", "🔊 caixa de som", "🖨️ impressora"].forEach((s, i) => etq(s, 1020, 500 + i * 44, "#bbf7d0", seg(t, em(F2, ["monitor", "caixa", "impressora"][i]), em(F2, ["monitor", "caixa", "impressora"][i]) + .3))); } },
 { chip: "HARDWARE E SOFTWARE", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "hardware"), "pop"], [em(F3, "software"), "pop"]],
   draw(t, D) { const th = em(F3, "hardware"), tw = em(F3, "software"); g.save(); camera(t, [[0, 640, 360, 1], [tw, 640, 360, 1.03]]); painelEstacao(t, COR); g.restore();
     if (t > th) { palavra("HARDWARE", 340, 140, seg(t, th, th + .4), 54); g.save(); g.translate(340, 330); gabinete(-110, 150, .9, true); monitor(80, 140, .72, (x0, y0, w, h) => { g.fillStyle = "#1e3a8a"; g.fillRect(x0, y0, w, h); }); g.restore(); etq("✋ dá para tocar", 340, 520, "#fde68a", seg(t, th + .3, th + .7)); }
     if (t > tw) { palavra("SOFTWARE", 940, 140, seg(t, tw, tw + .4), 54); [["🌐", "navegador"], ["🎮", "jogos"], ["🎨", "desenho"]].forEach(([e, n], i) => { const k = seg(t, tw + .2 + i * .2, tw + .6 + i * .2); if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(820 + i * 120, 330); g.scale(z, z); g.fillStyle = "#fff"; rr(-50, -50, 100, 100, 22); g.fill(); g.restore(); emo(e, 820 + i * 120, 350, 52 * z); rotulo(n, 820 + i * 120, 410, "#e2e8f0", k); }); etq("💻 os programas", 940, 520, "#bbf7d0", seg(t, tw + .5, tw + .9)); } } },
 { chip: "SALVAR", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "nome"), "pop"], [em(F4, "Salvar"), "ding"], [em(F4, "Control"), "pop"], [em(F4, "perder"), "alerta"]],
   draw(t, D) { const no = em(F4, "nome"), sv = em(F4, "Salvar"), ct = em(F4, "Control"), pd = em(F4, "perder"); painelEstacao(t, COR); palavra("SALVE!", 640, 100, seg(t, 0, .4), 64);
     g.save(); camera(t, [[0, 640, 360, 1], [ct, 640, 360, 1], [ct + .5, 960, 380, 1.12], [pd, 640, 360, 1]]);
     g.fillStyle = "#fff"; rr(170, 170, 560, 320, 18); g.fill(); g.fillStyle = "#334155"; rr(170, 170, 560, 44, 18); g.fill(); g.fillStyle = "#fff"; g.font = `800 20px ${F}`; g.textAlign = "left"; g.fillText("💾 Salvar como", 190, 200);
     pasta(260, 300, .6, "#f5b82e", "", false); g.fillStyle = NAVY; g.font = `700 20px ${F}`; g.fillText("Ana › Desenhos", 320, 306); g.fillStyle = "#e2e8f0"; rr(200, 360, 500, 46, 10); g.fill(); if (t > no) { g.fillStyle = NAVY; g.font = `700 22px ${F}`; g.fillText("desenho-da-ana".slice(0, Math.floor((t - no) * 14)), 216, 391); }
     g.fillStyle = t > sv ? "#16a34a" : "#2563eb"; rr(560, 425, 140, 46, 12); g.fill(); g.fillStyle = "#fff"; g.font = `800 22px ${F}`; g.textAlign = "center"; g.fillText("Salvar", 630, 455);
     if (t > ct) { teclado(960, 420, .9, t < pd ? ["Ctrl", "S"] : null); etq("Ctrl + S", 960, 290, "#fde68a", seg(t, ct, ct + .3)); } g.restore();
     if (t > sv && t < ct) visto(700, 400, 26, seg(t, sv, sv + .3)); if (t > pd) cartaoC("❌ fechou sem salvar = pode perder tudo", 640, 580, 760, "#fecaca", seg(t, pd, pd + .4)); } },
 { chip: "PASTAS E METADADOS", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "gavetas"), "pop"], [em(F5, "nome"), "pop"], [em(F5, "metadados"), "ding"]],
   draw(t, D) { const ga = em(F5, "gavetas"), no = em(F5, "nome"), me = em(F5, "metadados"); painelEstacao(t, COR);
     g.save(); camera(t, [[0, 640, 360, 1], [no, 640, 360, 1], [no + .6, 700, 360, 1.04]]); [["Desenhos", "#f5b82e"], ["Fotos", "#60a5fa"], ["Escola", "#4ade80"]].forEach(([n, c], i) => { const k = seg(t, ga - .2 + i * .2, ga + .2 + i * .2); if (k > 0) pasta(200 + i * 0, 200 + i * 130, .9 * back(cl(k)), c, "", i === 0); if (k > .6) { g.fillStyle = "#fff"; g.font = `800 26px ${F}`; g.textAlign = "left"; g.fillText(n, 280, 214 + i * 130); } });
     if (t > no) { arquivo(780, 340, 1.4, 0, ROSA, "desenho"); ["📛 nome: desenho-da-ana", "📄 tipo: imagem", "⚖️ tamanho: 2 MB", "📅 data: dia em que salvou"].forEach((s, i) => etq(s, 1010, 230 + i * 62, "#fde68a", seg(t, no + i * .35, no + .3 + i * .35))); } g.restore();
     if (t > me) palavra("METADADOS", 640, 585, seg(t, me, me + .4), 54); } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "saída"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🖥️ O monitor é ENTRADA", "✅ O monitor é SAÍDA: só mostra o resultado", "Não", "saída", (t, te, tc) => { const tk = em(F6, "teclado"); ana({ x: 1180, y: 628, s: .5, olhar: 1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); if (t > tk) cartaoC("⌨️ O teclado é ENTRADA: manda as informações", 640, 590, 900, "#bfdbfe", seg(t, tk, tk + .4)); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: F7.replace("três, dois, um", "3, 2, 1"), sfx: [[.05, "whoosh"], [em(F7, "três"), "pop"], [em(F7, "dois"), "pop"], [em(F7, "um"), "pop"], [em(F7, "Entrada"), "festa"]],
   draw(t, D) { desafio(t, F7, "🎤 O microfone é entrada ou saída?", ["entrada", "saída"], 0, "três", "Entrada", (t, tc, tr) => { fiscal({ x: 1150, y: 700, s: .6, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); emo("📣", 1090, 470, 40); }); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "foto"), "pop"], [em(F9, "álbuns"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["foto", "📸", "Foto do celular:", "vira um arquivo"], ["álbuns", "🗂️", "Álbuns de fotos:", "são pastas"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 1", COR, [ANA]); } }
];

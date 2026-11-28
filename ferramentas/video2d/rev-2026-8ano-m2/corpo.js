/* ================= 8º ano · 🚂 Trem da Revisão · Estação Missão 2 · A internet por dentro ================= */
const F0 = "Trem da Revisão! Estação Missão 2: a internet por dentro.",
  F1 = "Lembra do vídeo da Bia, que veio lá do outro lado do mundo? Ela desceu nesta estação para relembrar o caminho dele.",
  F2 = "Primeiro, o DNS, a agenda de contatos da internet, troca o nome do site pelo endereço IP do servidor.",
  F3 = "O pedido sai pelo roteador, passa pelo provedor e entra no backbone, as estradas principais da internet. Para atravessar o oceano, os dados viajam por cabos submarinos de fibra óptica.",
  F4 = "O vídeo fica num data center: um prédio com milhares de servidores ligados o tempo todo. Guardar as suas fotos nesses servidores, pela internet, é usar a nuvem.",
  F5 = "Dividir uma tarefa em partes, feitas ao mesmo tempo por vários núcleos, é processamento em paralelo. E quando vários computadores disputam a mesma impressora, é concorrência.",
  F6 = "Opa, pegadinha! A Bia achou que, se um data center ficar sem energia, todas as fotos somem. Não! As empresas guardam cópias em vários data centers: é um sistema distribuído.",
  F7 = "Desafio relâmpago do fiscal! Um trabalho leva sessenta minutos com um núcleo só. Com quatro núcleos em paralelo, quanto tempo leva? Pense bem... Quinze minutos!",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? O vídeo que você assiste vem de um data center, as fotos na nuvem aparecem em outro celular e a fila da impressora é concorrência.",
  F10 = "Estação Missão 2 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 2", COR = COR_TREM[1];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]], draw(t, D) { chegada(t, M, COR, "🌐"); aberturaTrem(t, "Missão 2", "a internet por dentro"); } },
 { chip: "LEMBRA DA BIA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "mundo"), "pop"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const mu = em(F1, "mundo"), de = em(F1, "desceu"); desce(t, M, COR, de, bia, () => { if (t > mu) placaShow("🎬 um vídeo do outro lado do mundo!", 640, 200, seg(t, mu, mu + .4)); }); } },
 { chip: "DNS", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "DNS"), "ding"], [em(F2, "IP"), "pop"]],
   draw(t, D) { const dn = em(F2, "DNS"), ip = em(F2, "IP"); g.save(); camera(t, [[0, 640, 360, 1], [ip, 760, 380, 1.05]]); painelEstacao(t, COR); g.restore(); palavra("DNS", 640, 150, seg(t, dn, dn + .4), 64);
     cartaoC("🌐 videos.com.br", 330, 330, 380, "#fff", seg(t, .3, .7), "o nome do site"); if (t > dn) { emo("📒", 640, 350, 80); etq("agenda de contatos da internet", 640, 430, "#fde68a", seg(t, dn + .2, dn + .6)); seta(520, 330, 590, 330, seg(t, dn, dn + .4), "#facc15"); }
     if (t > ip) { seta(700, 330, 770, 330, seg(t, ip - .2, ip + .2), "#facc15"); cartaoC("🔢 142.250.0.10", 950, 330, 360, "#bbf7d0", seg(t, ip, ip + .4), "o endereço IP"); } } },
 { chip: "O CAMINHO", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "roteador"), "pop"], [em(F3, "provedor"), "pop"], [em(F3, "backbone"), "pop"], [em(F3, "submarinos"), "ding"]],
   draw(t, D) { const pa = [["📶 roteador", "roteador"], ["🏢 provedor", "provedor"], ["🛣️ backbone", "backbone"], ["🌊 cabo submarino", "submarinos"]]; g.save(); camera(t, [[0, 640, 360, 1], [em(F3, "submarinos"), 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("O CAMINHO", 640, 150, seg(t, 0, .4), 58);
     pa.forEach(([s, w], i) => { const t0 = em(F3, w), x = 220 + i * 280; if (t > t0 - .2) { cartaoC(s, x, 330, 250, "#bfdbfe", seg(t, t0 - .2, t0 + .2)); if (i) seta(x - 150, 330, x - 130, 330, seg(t, t0 - .2, t0), "#facc15"); } });
     const k = em(F3, "submarinos"); if (t > k) { g.fillStyle = "#1e3a8a"; rr(150, 440, 980, 110, 18); g.fill(); g.strokeStyle = "#38bdf8"; g.lineWidth = 8; g.beginPath(); g.moveTo(170, 520); g.bezierCurveTo(500, 470, 800, 560, 1110, 500); g.stroke(); pacote(170 + ((t - k) * 300) % 940, 505, .6, 1, "#facc15", 0); etq("fibra óptica no fundo do mar", 640, 470, "#fff", seg(t, k, k + .4)); } } },
 { chip: "DATA CENTER E NUVEM", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "data"), "pop"], [em(F4, "nuvem"), "ding"]],
   draw(t, D) { const dc = em(F4, "data"), nu = em(F4, "nuvem"); g.save(); camera(t, [[0, 640, 360, 1], [nu, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > nu ? "NUVEM ☁️" : "DATA CENTER", 640, 150, seg(t, t > nu ? nu : dc, (t > nu ? nu : dc) + .4), 58);
     for (let i = 0; i < 5; i++) { const k = seg(t, dc + i * .12, dc + .4 + i * .12); if (k <= 0) continue; g.save(); g.globalAlpha = cl(k); g.fillStyle = "#1e293b"; rr(200 + i * 80, 260, 64, 260, 8); g.fill(); for (let j = 0; j < 8; j++) { g.fillStyle = (Math.floor(t * 4) + i + j) % 3 ? "#22c55e" : "#334155"; g.fillRect(212 + i * 80, 276 + j * 30, 10, 8); } g.restore(); }
     if (t > dc) etq("milhares de servidores ligados o tempo todo", 400, 560, "#fde68a", seg(t, dc + .5, dc + .9)); if (t > nu) { nuvem(900, 330, 1.2); emo("📸", 900, 345, 50); seta(560, 380, 800, 340, seg(t, nu, nu + .4), "#facc15"); etq("suas fotos, pela internet", 900, 450, "#bbf7d0", seg(t, nu + .3, nu + .7)); } } },
 { chip: "PARALELO E CONCORRÊNCIA", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "paralelo"), "ding"], [em(F5, "concorrência"), "alerta"]],
   draw(t, D) { const pa = em(F5, "paralelo"), co = em(F5, "concorrência"); g.save(); camera(t, [[0, 640, 360, 1], [co, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > co ? "CONCORRÊNCIA" : "PROCESSAMENTO EM PARALELO", 640, 150, seg(t, t > co ? co : 0, (t > co ? co : 0) + .4), t > co ? 56 : 46);
     if (t < co) { for (let i = 0; i < 4; i++) { const k = seg(t, .5 + i * .2, .9 + i * .2); if (k <= 0) continue; cartaoC("⚙️ núcleo " + (i + 1), 260 + i * 250, 300, 210, "#bfdbfe", k); g.fillStyle = "#334155"; rr(170 + i * 250, 360, 180, 24, 12); g.fill(); g.fillStyle = "#22c55e"; rr(170 + i * 250, 360, 180 * cl((t - .8) / 3), 24, 12); g.fill(); } if (t > pa) etq("todos ao mesmo tempo!", 640, 470, "#fde68a", seg(t, pa, pa + .4)); }
     else { impressora(900, 420, 1.1, .5); for (let i = 0; i < 4; i++) emo("💻", 260 + i * 110, 430, 50); etiqueta("todos disputam a vez: fila", 520, 540, 800, 420, seg(t, co, co + .4)); } } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "distribuído"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "⚡ Data center sem energia: as fotos somem", "✅ Há cópias em vários lugares: sistema DISTRIBUÍDO", "Não", "cópias", tombo(bia)); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: "Desafio relâmpago do fiscal! Um trabalho leva 60 minutos com um núcleo só. Com 4 núcleos em paralelo, quanto tempo leva? Pense bem... 15 minutos!", sfx: [[.05, "whoosh"], [em(F7, "Pense"), "pop"], [em(F7, "Quinze"), "festa"]],
   draw(t, D) { desafio(t, F7, "⚙️ 60 minutos com 1 núcleo. Com 4 núcleos em paralelo:", ["60 minutos", "15 minutos", "4 minutos"], 1, "Pense", "Quinze", fiscalDesafio); } },
 cenaCarimbo(F8, M, COR),
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "vídeo"), "pop"], [em(F9, "nuvem"), "pop"], [em(F9, "impressora"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["vídeo", "🎬", "Vídeos:", "vêm de um data center"], ["nuvem", "☁️", "Fotos na nuvem:", "em outro celular"], ["impressora", "🖨️", "Fila da impressora:", "concorrência"]]); } },
 cenaFim(F10, "Missão 2", COR, [BIA])
];

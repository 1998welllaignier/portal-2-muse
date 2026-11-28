/* ================= 7º ano · 🚂 Trem da Revisão · Estação Missão 1 · Redes e internet ================= */


function aparelho(e, x, y, k, rot) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 3; g.stroke(); g.restore(); emo(e, x, y + 16 * z, 40 * z); if (rot && z > .7) rotulo(rot, x, y + 64, "#e2e8f0", k); }
const F0 = "Trem da Revisão! Estação Missão 1: redes e internet.",
  F1 = "Lembra do áudio do Léo, que chegou na casa da prima em um segundo? Ele desceu nesta estação para relembrar essa viagem com a gente.",
  F2 = "Uma rede é formada por aparelhos ligados para trocar informações. E a internet não é um único computador gigante: é uma rede de redes, com milhões de redes ligadas no mundo inteiro.",
  F3 = "Cada aparelho tem um endereço í pê, como o endereço de uma casa. O roteador mostra o caminho, como um carteiro. E os sites e os vídeos ficam guardados nos servidores.",
  F4 = "As mensagens não viajam inteiras: elas são divididas em pacotes numerados. Os pacotes podem chegar fora de ordem, e os números ajudam a montar tudo de novo.",
  F5 = "Para todos se entenderem, os aparelhos seguem protocolos: regras combinadas, como as regras de trânsito. E o cadeado com agá tê tê pê ésse no navegador mostra que a conexão é protegida.",
  F6 = "Opa, pegadinha! O Léo disse que o cadeado no navegador quer dizer conexão sem proteção. Não! O cadeado mostra que a conexão está protegida.",
  F7 = "Desafio relâmpago do fiscal! Quem mostra o caminho dos pacotes na rede: o servidor ou o roteador? Pense... três, dois, um! O roteador!",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? Toda mensagem, todo vídeo e todo jogo online viaja pela internet em pacotes, seguindo protocolos.",
  F10 = "Estação Missão 1 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 1", COR = COR_TREM[0];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); roteador(990, 690, .7, t); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 1", "redes e internet"); } },
 { chip: "LEMBRA DO LÉO?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "segundo"), "ding"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const sg = em(F1, "segundo"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [sg, 640, 330, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) leo({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t < de) { celular(300, 380, .8); celular(980, 380, .8); pacotes(360, 330, 920, 330, t, 4, "#38bdf8"); if (t > sg) placaShow("chegou em 1 segundo! ⚡", 640, 200, seg(t, sg, sg + .4)); }
     else balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "REDE E INTERNET", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "rede"), "pop"], [em(F2, "internet"), "pop"], [em(F2, "milhões"), "ding"]],
   draw(t, D) { const re = em(F2, "rede"), it = em(F2, "internet"), mi = em(F2, "milhões"); g.save(); camera(t, [[0, 640, 360, 1], [it, 640, 380, .96], [mi, 640, 380, .9]]); painelEstacao(t, COR);
     const grupo = (cx, cy, k) => { const ps = [[-110, -50], [110, -50], [-110, 70], [110, 70]]; ps.forEach(([dx, dy], i) => { if (k > .2) linha(cx, cy, cx + dx, cy + dy, "#94a3b8", 4); }); aparelho("📡", cx, cy, k); ["💻", "📱", "🖨️", "💻"].forEach((e, i) => aparelho(e, cx + ps[i][0], cy + ps[i][1], seg(k, .2 + i * .15, .5 + i * .15))); };
     grupo(640, 380, seg(t, re, re + 1)); if (t > it) { [[250, 300], [1030, 300], [250, 520], [1030, 520]].forEach(([x, y], i) => { const k = seg(t, it + i * .2, it + .5 + i * .2); if (k > .3) linha(640, 380, x, y, "#facc15", 6); aparelho("🌐", x, y, k); }); }
     g.restore(); palavra(t > it ? "REDE DE REDES" : "REDE", 640, 150, seg(t, t > it ? it : re, (t > it ? it : re) + .4), 58); if (t > re && t < it) etiqueta("aparelhos ligados", 960, 220, 760, 330, seg(t, re + .4, re + .8)); if (t > mi) etq("🌎 milhões de redes no mundo todo", 640, 610, "#fde68a", seg(t, mi, mi + .4)); } },
 { chip: "IP · ROTEADOR · SERVIDOR", fala: F3, legenda: F3.replace("í pê", "IP"), sfx: [[.1, "whoosh"], [em(F3, "endereço"), "pop"], [em(F3, "roteador"), "pop"], [em(F3, "servidores"), "pop"]],
   draw(t, D) { const en = em(F3, "endereço"), ro = em(F3, "roteador"), sv = em(F3, "servidores"); g.save(); camera(t, [[0, 640, 360, 1], [en, 560, 380, 1.04], [sv, 700, 380, 1.04]]); painelEstacao(t, COR);
     casa(260, 470, .9, "#fde68a", "192.168.0.5"); aparelho("💻", 260, 300, seg(t, en, en + .4)); if (t > en) etq("📍 endereço IP", 260, 220, "#fde68a", seg(t, en + .3, en + .7));
     if (t > ro) { roteador(640, 470, 1, t); pacotes(330, 420, 560, 420, t, 2, "#38bdf8"); pacotes(720, 420, 900, 420, t, 2, "#38bdf8"); etq("🧭 mostra o caminho", 640, 260, "#bbf7d0", seg(t, ro + .3, ro + .7)); }
     if (t > sv) { predio(1000, 480, .8, "#475569", "servidor"); etq("🗄️ guarda sites e vídeos", 1000, 220, "#bfdbfe", seg(t, sv, sv + .4)); } g.restore();
     palavra("QUEM FAZ O QUÊ?", 640, 150, seg(t, 0, .4), 52); } },
 { chip: "PACOTES", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "pacotes"), "pop"], [em(F4, "fora"), "alerta"], [em(F4, "montar"), "ding"]],
   draw(t, D) { const pc = em(F4, "pacotes"), fo = em(F4, "fora"), mo = em(F4, "montar"); g.save(); camera(t, [[0, 640, 360, 1], [fo, 700, 380, 1.06], [mo, 640, 360, 1]]); painelEstacao(t, COR); g.restore(); palavra("PACOTES NUMERADOS", 640, 150, seg(t, pc, pc + .4), 56);
     const ord = t > mo + .3 ? [1, 2, 3, 4] : t > fo ? [3, 1, 4, 2] : [1, 2, 3, 4];
     if (t < pc) { g.fillStyle = "#fff"; rr(440, 300, 400, 140, 20); g.fill(); emo("🎤 áudio do Léo", 640, 385, 34); }
     else ord.forEach((n, i) => { const x = t > fo ? 330 + i * 200 : lerp(640, 330 + i * 200, cl((t - pc) / .8)); pacote(x, 380, 1.2, n, ["#38bdf8", "#a78bfa", "#f472b6", "#34d399"][n - 1], t > fo && t < mo + .3 ? Math.sin(t * 4 + i) * .2 : 0); });
     if (t > fo && t < mo + .3) etq("chegaram fora de ordem! 😮", 640, 520, "#fecaca", seg(t, fo, fo + .4)); if (t > mo + .3) { visto(1120, 380, 30, seg(t, mo + .3, mo + .6)); etiqueta("os números montam de novo", 640, 540, 640, 440, seg(t, mo + .3, mo + .7)); } } },
 { chip: "PROTOCOLOS E HTTPS", fala: F5, legenda: F5.replace("agá tê tê pê ésse", "HTTPS"), sfx: [[.1, "whoosh"], [em(F5, "protocolos"), "pop"], [em(F5, "trânsito"), "pop"], [em(F5, "cadeado"), "ding"]],
   draw(t, D) { const pr = em(F5, "protocolos"), tr = em(F5, "trânsito"), ca = em(F5, "cadeado"); g.save(); camera(t, [[0, 640, 360, 1], [ca, 900, 380, 1.08]]); painelEstacao(t, COR); g.restore(); palavra("PROTOCOLOS", 640, 150, seg(t, pr, pr + .4), 58);
     cartaoC("📜 regras combinadas para os aparelhos se entenderem", 640, 250, 900, "#fde68a", seg(t, pr + .3, pr + .7));
     if (t > tr) { emo("🚦", 330, 440, 110); etq("como as regras de trânsito", 330, 540, "#fff", seg(t, tr, tr + .4)); }
     if (t > ca) { g.fillStyle = "#fff"; rr(660, 380, 500, 70, 35); g.fill(); g.strokeStyle = "#16a34a"; g.lineWidth = 4; rr(660, 380, 500, 70, 35); g.stroke(); cadeado(712, 415, .45, false); g.fillStyle = NAVY; g.font = `700 26px ${F}`; g.textAlign = "left"; g.fillText("https://site.com.br", 750, 425);
       etiqueta("🔒 conexão protegida", 910, 540, 712, 450, seg(t, ca + .3, ca + .7)); } } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "protegida"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🔒 O cadeado quer dizer conexão SEM proteção", "✅ O cadeado mostra que a conexão está PROTEGIDA", "Não", "protegida", (t, te, tc) => { leo({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: F7.replace("três, dois, um", "3, 2, 1"), sfx: [[.05, "whoosh"], [em(F7, "três"), "pop"], [em(F7, "dois"), "pop"], [emE(F7, "um"), "pop"], [em(F7, "roteador", 1), "festa"]],
   draw(t, D) { desafio(t, F7, "🧭 Quem mostra o caminho dos pacotes na rede?", ["o servidor", "o roteador"], 1, "três", "roteador", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }, 1); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "mensagem"), "pop"], [em(F9, "vídeo"), "pop"], [em(F9, "jogo"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["mensagem", "💬", "Mensagens:", "viajam em pacotes"], ["vídeo", "🎬", "Vídeos:", "vêm dos servidores"], ["jogo", "🎮", "Jogos online:", "seguem protocolos"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 1", COR, [LEO]); } }
];

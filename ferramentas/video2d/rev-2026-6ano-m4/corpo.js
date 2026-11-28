/* ================= 6º ano · 🚂 Trem da Revisão · Estação Missão 4 · Guardar, compactar e achar arquivos ================= */
const DUDA = { camisa: "#8b5cf6", cabelo: "longo" }; const duda = o => boneco(Object.assign({}, DUDA, o));
function lampada(x, y, on, k) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); if (on) { g.shadowColor = "#fde047"; g.shadowBlur = 30; } g.fillStyle = on ? "#fde047" : "#475569"; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill(); g.shadowBlur = 0; g.fillStyle = "#94a3b8"; g.fillRect(-12, 26, 24, 18);
  g.fillStyle = "#fff"; g.font = `900 26px ${F}`; g.textAlign = "center"; g.fillText(on ? "1" : "0", 0, 80); g.restore(); }
const F0 = "Trem da Revisão! Estação Missão 4: guardar, compactar e achar arquivos.",
  F1 = "Lembra do celular da Duda, que apitou armazenamento cheio? Ela desceu nesta estação para relembrar o segredo dos bits e bytes.",
  F2 = "Dentro do computador, tudo vira zero e um. Cada zero ou um é um bit, como uma lâmpada apagada ou acesa. Oito bits formam um byte, mais ou menos o espaço de uma letra.",
  F3 = "Os arquivos têm muitos bytes, então usamos medidas maiores, cada uma cerca de mil vezes maior: quilobyte, megabyte, gigabyte e terabyte. Um texto ocupa poucos quilobytes; uma foto, alguns megabytes; um vídeo, centenas de megabytes.",
  F4 = "Para mandar muitos arquivos de uma vez, dá para compactar: juntar tudo num arquivo zip, menor. Para usar, é só descompactar. E, para achar um arquivo, busque pelo nome na lupa e olhe a extensão, as letras depois do ponto, que mostram o tipo do arquivo.",
  F5 = "Opa, pegadinha! A Duda achou que as mensagens de texto encheram o celular, porque eram mil. Não! Texto ocupa pouquinho; os vídeos é que ocupam muito espaço.",
  F6 = "Desafio relâmpago do fiscal! O que ocupa mais espaço: um texto de uma página ou um vídeo de um minuto? Pense bem... O vídeo!",
  F7 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F8 = "Onde eu uso isso? No aviso de armazenamento cheio do celular, ao mandar vários arquivos de uma vez num zip e ao procurar uma foto pelo nome.",
  F9 = "Estação Missão 4 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 4", COR = COR_TREM[3];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]], draw(t, D) { chegada(t, M, COR, "🗜️"); aberturaTrem(t, "Missão 4", "guardar, compactar e achar arquivos"); } },
 { chip: "LEMBRA DA DUDA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "cheio"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const ch = em(F1, "cheio"), de = em(F1, "desceu"); desce(t, M, COR, de, duda, () => { if (t > ch) placaShow("⚠️ Armazenamento cheio!", 640, 200, seg(t, ch, ch + .4), "#fecaca"); }); } },
 { chip: "BIT E BYTE", fala: F2, legenda: F2.replace("Oito bits", "8 bits"), sfx: [[.1, "whoosh"], [em(F2, "bit"), "pop"], [em(F2, "Oito"), "ding"]],
   draw(t, D) { const bi = em(F2, "bit"), oi = em(F2, "Oito"); g.save(); camera(t, [[0, 640, 360, 1], [oi, 640, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > oi ? "8 BITS = 1 BYTE" : "BIT", 640, 150, seg(t, t > oi ? oi : bi, (t > oi ? oi : bi) + .4), 58);
     const bits = [0, 1, 0, 0, 0, 0, 0, 1], n = t > oi ? 8 : t > bi ? 2 : 0; bits.forEach((b, i) => { if (i < n) lampada(250 + i * 112, 330, b === 1 && Math.floor(t * 2 + i) % 3 !== 0 || (t > oi && b === 1), seg(t, (i < 2 ? bi : oi) + i * .08, (i < 2 ? bi : oi) + .3 + i * .08)); });
     if (t > oi + .8) { etiqueta("= o espaço de mais ou menos 1 letra (A)", 640, 560, 640, 470, seg(t, oi + .8, oi + 1.2)); } } },
 { chip: "KB · MB · GB · TB", fala: F3, legenda: F3.replace("cerca de mil vezes", "cerca de 1.000 vezes"), sfx: [[.1, "whoosh"], [em(F3, "quilobyte"), "pop"], [em(F3, "megabyte"), "pop"], [em(F3, "gigabyte"), "pop"], [em(F3, "terabyte"), "ding"], [em(F3, "vídeo"), "alerta"]],
   draw(t, D) { const te = em(F3, "texto"); g.save(); camera(t, [[0, 640, 360, 1], [te, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("DO MENOR PARA O MAIOR", 640, 150, seg(t, 0, .4), 50);
     [["KB", "quilobyte"], ["MB", "megabyte"], ["GB", "gigabyte"], ["TB", "terabyte"]].forEach(([s, w], i) => { const t0 = em(F3, w); if (t > t0 - .1) { caixaN(280 + i * 240, 280, s, ["#bbf7d0", "#bfdbfe", "#fde68a", "#fecaca"][i], seg(t, t0 - .1, t0 + .3), false, 110 + i * 20); if (i) etq("×1000", 160 + i * 240, 230, "#fff", seg(t, t0, t0 + .3)); } });
     if (t > te) [["📝 texto: poucos KB", "texto"], ["🖼️ foto: alguns MB", "foto"], ["🎬 vídeo: centenas de MB", "vídeo"]].forEach(([s, w], i) => cartaoC(s, 640, 380 + i * 70, 520, ["#bbf7d0", "#bfdbfe", "#fecaca"][i], seg(t, em(F3, w) - .1, em(F3, w) + .3))); } },
 { chip: "COMPACTAR E ACHAR", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "compactar"), "pop"], [em(F4, "zip"), "ding"], [em(F4, "lupa"), "pop"], [em(F4, "extensão"), "ding"]],
   draw(t, D) { const co = em(F4, "compactar"), zp = em(F4, "zip"), lu = em(F4, "busque"), ex = em(F4, "extensão"); g.save(); camera(t, [[0, 640, 360, 1], [lu, 640, 380, 1.03]]); painelEstacao(t, COR); g.restore(); palavra(t > lu ? "ACHAR O ARQUIVO" : "COMPACTAR", 640, 150, seg(t, t > lu ? lu : co, (t > lu ? lu : co) + .4), 54);
     if (t < lu) { const j = cl((t - zp) / .8); [0, 1, 2, 3].forEach(i => arquivo(lerp(260 + i * 110, 820, j), 340, 1 - j * .5, 0, ["#2f7be0", "#ff6fa5", "#2fc26f", "#ffd23f"][i])); if (t > zp) { emo("🗜️", 900, 360, 90); etq("fotos.zip: um só e menor", 900, 450, "#bbf7d0", seg(t, zp, zp + .4)); } }
     else { cartaoC("🔍 passeio", 400, 300, 380, "#fff", seg(t, lu, lu + .4), "busque pelo nome"); if (t > ex) { cartaoC("passeio.jpg", 860, 300, 340, "#fde68a", seg(t, ex, ex + .4)); etiqueta("extensão: o tipo do arquivo", 860, 460, 930, 330, seg(t, ex + .3, ex + .7)); } } } },
 { chip: "PEGADINHA", fala: F5, sfx: [[.05, "alerta"], [em(F5, "Não"), "alerta"], [em(F5, "vídeos"), "ding"]],
   draw(t, D) { pegadinha(t, F5, "💬 Mil mensagens de texto encheram o celular", "✅ Texto ocupa pouco: os VÍDEOS ocupam muito", "Não", "Texto", tombo(duda)); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F6, sfx: [[.05, "whoosh"], [em(F6, "Pense"), "pop"], [em(F6, "vídeo", 1), "festa"]],
   draw(t, D) { desafio(t, F6, "Ocupa mais espaço: 📝 1 página de texto ou 🎬 1 minuto de vídeo?", ["o texto", "o vídeo"], 1, "Pense", "vídeo", fiscalDesafio, 1); } },
 cenaCarimbo(F7, M, COR),
 { chip: "ONDE EU USO ISSO?", fala: F8, sfx: [[.1, "whoosh"], [em(F8, "armazenamento"), "pop"], [em(F8, "zip"), "pop"], [em(F8, "procurar"), "pop"]],
   draw(t, D) { ondeUso(t, F8, [["armazenamento", "📱", "Armazenamento cheio:", "os vídeos ocupam muito"], ["zip", "🗜️", "Vários arquivos:", "num zip"], ["procurar", "🔍", "Achar uma foto:", "pelo nome"]]); } },
 cenaFim(F9, "Missão 4", COR, [DUDA])
];

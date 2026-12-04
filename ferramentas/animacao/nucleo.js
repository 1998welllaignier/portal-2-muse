/* ============================================================================
   🎬 NÚCLEO DA ANIMAÇÃO EM CÓDIGO — Portal da Informática · Prof. Welington Laignier
   (nasceu no estudo de 03/12/2026: 6º ano 2027 · M2 refeito; regras em docs/CARDAPIO-ANIMACAO.md)

   Cada quadro é função pura do tempo t (segundos do áudio da voz): nada de estado
   entre quadros, nada de Math.random() sem semente. O renderizador do mg-styles-15
   chama window.renderAt(t) em qualquer ordem, em vários processos.

   O vídeo define ANTES de carregar este arquivo:
     palavras.js  → window.FALAS (texto de cada cena), TEMPOS (início de cada palavra,
                    em segundos), CORTES (pausas entre as cenas), FIM (duração do áudio)
     window.VIDEO = { serie: "Informática · 6º ano", trocas: { 1: [["dois mais três", "2 + 3"]] } }
   e, DEPOIS deste arquivo (e dos módulos personagem.js / isometrico.js), o cenas.js
   com CENAS[k] = { chip, sons(), draw(t) } e, no fim, iniciarVideo(CENAS).
   ============================================================================ */
const W = 1920, H = 1080, c = document.getElementById("c"), g = c.getContext("2d");
const F = "Poppins, 'Noto Color Emoji', sans-serif";
const NAVY = "#1e2a4a", YEL = "#ffd23f";
const VID = window.VIDEO || {};
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => cl((t - a) / (b - a));
const eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, eout = k => 1 - Math.pow(1 - k, 3), ein = k => k * k * k;
const back = k => { const s = 2.2; k -= 1; return k * k * ((s + 1) * k + s) + 1; };            // entra passando um pouco e volta
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }; // "aleatório" com semente
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function poly(pts, fill, stroke, lw) { g.beginPath(); pts.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 3; g.lineJoin = "round"; g.stroke(); } }
function txt(s, x, y, size, peso, cor, al, base) { g.font = `${peso} ${size}px ${F}`; g.fillStyle = cor; g.textAlign = al || "center"; g.textBaseline = base || "middle"; g.fillText(s, x, y); }

/* ---------------- registro dos textos (para o verificador: legenda, selo, bordas) ---------------- */
window.__modo = "cena"; window.__txt = []; window.__leg = null;
{ const orig = g.fillText.bind(g);
  g.fillText = function (s, x, y, mw) {
    if (window.__modo === "cena" && String(s).trim() && g.globalAlpha > .35) {
      const m = g.getTransform(), fs = parseFloat((g.font.match(/(\d+(\.\d+)?)px/) || [0, 20])[1]), w = g.measureText(s).width; let x0 = x;
      if (g.textAlign === "center") x0 = x - w / 2; else if (g.textAlign === "right" || g.textAlign === "end") x0 = x - w;
      let yt = y - fs * .78, yb = y + fs * .22; if (g.textBaseline === "middle") { yt = y - fs * .5; yb = y + fs * .5; } else if (g.textBaseline === "top") { yt = y; yb = y + fs; }
      const P = [[x0, yt], [x0 + w, yt], [x0, yb], [x0 + w, yb]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]);
      const xs = P.map(p => p[0]), ys = P.map(p => p[1]); window.__txt.push({ s: String(s), x1: Math.min(...xs), x2: Math.max(...xs), y1: Math.min(...ys), y2: Math.max(...ys) });
    }
    return orig(s, x, y, mw);
  }; }
/** conflitos do quadro atual: texto da cena embaixo da legenda, do selo ou da etiqueta da etapa, ou cortado na borda */
window.conferir = () => { const out = [], cruza = (a, b) => a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;
  const SELO = { x1: W - 530, x2: W - 16, y1: 16, y2: 124 };
  for (const T of window.__txt) {
    if (T.x2 < 0 || T.x1 > W || T.y2 < 0 || T.y1 > H) continue;                 // fora da tela: não conta
    if (window.__leg && cruza(T, window.__leg)) out.push(["legenda", T.s]);
    if (cruza(T, SELO)) out.push(["selo", T.s]);
    if (window.__chip && cruza(T, window.__chip)) out.push(["etapa", T.s]);
    if ((T.x1 < -2 || T.x2 > W + 2 || T.y1 < -2 || T.y2 > H + 2) && (T.x2 - T.x1) < W) out.push(["cortado", T.s]);
  } return out; };

/* ---------------- tempo: cenas e palavras ---------------- */
const NC = FALAS.length;
const INI = [], FIMC = [];
for (let k = 0; k < NC; k++) INI.push(k ? (CORTES[k - 1][0] + CORTES[k - 1][1]) / 2 : 0);   // a cena começa no meio da pausa
for (let k = 0; k < NC; k++) FIMC.push(k < NC - 1 ? INI[k + 1] : FIM);
const PAL = FALAS.map(f => f.split(/\s+/));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
/** tempo (absoluto) em que a palavra começa na cena k (n = qual ocorrência, a partir de 0). Use para marcar TUDO o que acontece. */
function wt(k, w, n = 0) { const alvo = norm(w); let c2 = 0; for (let i = 0; i < PAL[k].length; i++) if (norm(PAL[k][i]).startsWith(alvo) && c2++ === n) return TEMPOS[k][i];
  console.warn("palavra não achada", k, w); window.__faltou = (window.__faltou || []).concat([[k, w]]); return INI[k]; }

/* ---------------- legenda de UMA linha, acendendo na palavra exata ---------------- */
// o que a voz fala por extenso, a legenda escreve do jeito certo (VIDEO.trocas)
const TROCAS = VID.trocas || {};
let LEG = null;
function montarLegendas() {
  LEG = []; g.font = `700 50px ${F}`; const MAXW = 1620, larg = s => g.measureText(s).width;
  for (let k = 0; k < NC; k++) {
    const ws = PAL[k], T = TEMPOS[k], tok = []; const tr = (TROCAS[k] || []).map(([a, b]) => [a.split(" ").map(norm), a.split(" ").length, b]);
    for (let i = 0; i < ws.length;) {
      let feito = false;
      for (const [an, n, b] of tr) { if (i + n > ws.length) continue; let ok = true; for (let z = 0; z < n; z++) if (norm(ws[i + z]) !== an[z]) { ok = false; break; }
        if (ok) { const pont = (ws[i + n - 1].match(/[.,:;!?…]+$/) || [""])[0]; let d = b; if (pont && !/[.,:;!?…]$/.test(d)) d += pont;
          const pd = d.split(" "); const t0 = T[i], t1 = T[i + n - 1]; pd.forEach((p, z) => tok.push({ s: p, t: lerp(t0, t1, pd.length > 1 ? z / (pd.length - 1) : 0) })); i += n; feito = true; break; } }
      if (!feito) { tok.push({ s: ws[i], t: T[i] }); i++; }
    }
    // pedaços de uma linha: frase a frase, depois nas vírgulas, depois em partes iguais
    const frases = []; let cur = [];
    tok.forEach((w, i) => { cur.push(w); if (/[.!?…:]$/.test(w.s) || i === tok.length - 1) { frases.push(cur); cur = []; } });
    const caber = arr => larg(arr.map(w => w.s).join(" ")) <= MAXW, out = [];
    for (const fr of frases) {
      if (caber(fr)) { out.push(fr); continue; }
      const partes = []; let c3 = []; fr.forEach((w, i) => { c3.push(w); if (/,$/.test(w.s) || i === fr.length - 1) { partes.push(c3); c3 = []; } });
      const j = []; partes.forEach(p => { if (j.length && caber(j[j.length - 1].concat(p))) j[j.length - 1] = j[j.length - 1].concat(p); else j.push(p); });
      for (const p of j) { if (caber(p)) { out.push(p); continue; }
        for (let n = 2; n < 6; n++) { const tam = Math.ceil(p.length / n), pp = []; for (let i = 0; i < p.length; i += tam) pp.push(p.slice(i, i + tam)); if (pp.every(caber)) { pp.forEach(x => out.push(x)); break; } } }
    }
    LEG.push(out);
  }
}
function legenda(t) {
  window.__leg = null; if (!LEG) montarLegendas();
  let k = -1; for (let i = 0; i < NC; i++) if (t >= INI[i] && t < FIMC[i]) k = i; if (k < 0) return;
  const ch = LEG[k]; let ci = -1;
  for (let i = 0; i < ch.length; i++) if (t >= ch[i][0].t - .18) ci = i; if (ci < 0) return;
  const pedaco = ch[ci], fimP = ci < ch.length - 1 ? ch[ci + 1][0].t - .18 : Math.min(FIMC[k] - .05, pedaco[pedaco.length - 1].t + 2.2);
  if (t > fimP) return;
  const a = cl(seg(t, pedaco[0].t - .18, pedaco[0].t - .02)) * cl(seg(t, fimP + .001, fimP - .12));
  g.save(); g.globalAlpha = a; g.font = `700 50px ${F}`;
  const esp = g.measureText(" ").width, ws = pedaco.map(w => g.measureText(w.s).width), tot = ws.reduce((x, y) => x + y, 0) + esp * (ws.length - 1);
  g.fillStyle = "#141a2e"; rr(960 - tot / 2 - 34, 968, tot + 68, 84, 26); g.fill();
  if (a > .3) window.__leg = { x1: 960 - tot / 2 - 34, x2: 960 + tot / 2 + 34, y1: 968, y2: 1052 };
  let x = 960 - tot / 2; g.textBaseline = "middle"; g.textAlign = "left";
  pedaco.forEach((w, i) => { const dito = t >= w.t - .04, prox = i < pedaco.length - 1 ? pedaco[i + 1].t : w.t + .45, agora = dito && t < prox;
    g.fillStyle = agora ? YEL : dito ? "#ffffff" : "#c9d1e0";
    if (agora) { const p = 1 + .07 * Math.sin(Math.PI * seg(t, w.t - .04, w.t + .16)); g.save(); g.translate(x + ws[i] / 2, 1010); g.scale(p, p); g.textAlign = "center"; g.fillText(w.s, 0, 2); g.restore(); }
    else g.fillText(w.s, x, 1012);
    x += ws[i] + esp; });
  g.restore();
}
/* faixa da legenda: tudo o que importa fica ACIMA de y = 940 (em pixels da tela) */
const LIMITE_LEGENDA = 940;

/* ---------------- selo do professor e etiqueta da etapa ---------------- */
function selo(t) {
  g.save(); g.fillStyle = "rgba(20,28,52,.86)"; rr(W - 520, 26, 494, 88, 22); g.fill(); g.strokeStyle = YEL; g.lineWidth = 3; rr(W - 520, 26, 494, 88, 22); g.stroke();
  g.fillStyle = YEL; g.beginPath(); g.arc(W - 478, 70, 30, 0, 7); g.fill(); txt("W", W - 478, 72, 34, 900, NAVY);
  txt("Prof. Welington Laignier", W - 438, 56, 33, 800, YEL, "left"); txt(VID.serie || "Informática", W - 438, 92, 22, 600, "#fff", "left");
  g.restore();
}
function etapa(t, nome, t0) {
  window.__chip = null; if (!nome) return; const k = eout(seg(t, t0, t0 + .45)); if (k <= 0) return;
  g.save(); g.globalAlpha = k; g.translate(lerp(-60, 0, k), 0); g.font = `800 30px ${F}`; const w = g.measureText(nome).width + 48;
  g.fillStyle = "rgba(0,0,0,.25)"; rr(32, 40, w, 62, 31); g.fill(); g.fillStyle = YEL; rr(28, 34, w, 62, 31); g.fill(); txt(nome, 28 + w / 2, 66, 30, 800, NAVY); g.restore();
  window.__chip = { x1: 20, x2: 36 + w, y1: 28, y2: 104 };
}
/* conceito em letras grandes amarelas com contorno azul-escuro, entrando com pulinho */
function palavra(s, x, y, k, tam, rot) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.rotate(rot == null ? -.03 : rot); g.scale(z, z);
  g.font = `900 ${tam || 110}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = (tam || 110) * .2; g.strokeStyle = NAVY; g.strokeText(s, 0, 0); g.fillStyle = YEL; g.fillText(s, 0, 0); g.restore();
}
/** 0..1: quanto um rótulo (centro sx, sy na TELA, meia largura hw, meia altura hh) está longe do selo, da etapa,
 *  da faixa da legenda e das bordas. Multiplique a opacidade do rótulo por isso: ele some com suavidade em vez de
 *  ficar embaixo de algo (extras: retângulos {x1,x2,y1,y2} a evitar, ex.: um painel fixo do vídeo). */
function zonaLivre(sx, sy, hw, hh, extras) {
  const Z = [{ x1: W - 540, x2: W + 400, y1: -400, y2: 130 }, { x1: -400, x2: 540, y1: -400, y2: 112 }, { x1: -400, x2: W + 400, y1: LIMITE_LEGENDA, y2: H + 400 },
    { x1: -400, x2: 20, y1: -400, y2: H + 400 }, { x1: W - 20, x2: W + 400, y1: -400, y2: H + 400 }].concat(extras || []);
  let f = 1; for (const z of Z) { const dx = Math.max(z.x1 - (sx + hw), (sx - hw) - z.x2, 0), dy = Math.max(z.y1 - (sy + hh), (sy - hh) - z.y2, 0); f = Math.min(f, cl(Math.max(dx, dy) / 50)); }
  return f;
}
/* termo em inglês: o termo grande (como a voz fala, em inglês), a tradução embaixo e uma linha de explicação */
function termoIngles(ing, pt, expl, x, y, k, s) {
  adesivo(fora => { g.font = `900 92px ${F}`; let w = Math.max(g.measureText(ing).width + 160, 760); g.font = `800 50px ${F}`; w = Math.max(w, g.measureText("= " + pt).width + 80); g.font = `800 40px ${F}`; w = Math.max(w, g.measureText(expl || "").width + 80); rr(-w / 2, -150, w, 300, 44); if (fora) return g.stroke();
    g.fillStyle = "#1d4ed8"; g.fill(); g.fillStyle = "rgba(255,255,255,.14)"; rr(-w / 2 + 16, -134, w - 32, 132, 32); g.fill();
    txt("🇺🇸", -w / 2 + 66, -78, 52, 400, "#fff"); g.save(); g.translate(30, -72); g.font = `900 92px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 18; g.strokeStyle = NAVY; g.strokeText(ing, 0, 0); g.fillStyle = YEL; g.fillText(ing, 0, 0); g.restore();
    txt(pt ? "= " + pt : "", 0, 30, 50, 800, "#fff"); if (expl) txt(expl, 0, 100, 40, 800, "#fde68a"); }, x, y, s || 1, -.02, k);
}
/* balão de fala branco */
function balao(s, x, y, k, lado) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.font = `800 44px ${F}`; const w = g.measureText(s).width + 64;
  g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-w / 2, -48, w, 96, 40); g.fill(); g.stroke();
  const d = lado || 1; g.beginPath(); g.moveTo(-18 * d, 44); g.lineTo(-44 * d, 92); g.lineTo(18 * d, 44); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.fillRect(-20, 38, 40, 9);
  txt(s, 0, 2, 44, 800, NAVY); g.restore();
}
/* etiqueta amarela com seta */
function etiqueta(s, x, y, ax, ay, k) {
  if (k <= 0) return; const a = eout(cl(k)); g.save(); g.globalAlpha = cl(k * 3);
  g.strokeStyle = NAVY; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); const ex = lerp(x, ax, a), ey = lerp(y, ay, a); g.lineTo(ex, ey); g.stroke();
  if (a > .9) { const an = Math.atan2(ay - y, ax - x); g.fillStyle = NAVY; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax - 24 * Math.cos(an - .45), ay - 24 * Math.sin(an - .45)); g.lineTo(ax - 24 * Math.cos(an + .45), ay - 24 * Math.sin(an + .45)); g.fill(); }
  g.font = `800 32px ${F}`; const w = g.measureText(s).width + 40; g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 4; rr(x - w / 2, y - 30, w, 60, 18); g.fill(); g.stroke(); txt(s, x, y + 2, 32, 800, NAVY); g.restore();
}
/* marcas pintadas de emoção (!, ?, estrelas, brilho, gota, coração, lâmpada) */
function marca(tipo, x, y, k, t) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
  if (tipo === "!" || tipo === "?") { g.rotate(Math.sin(t * 3) * .12); g.font = `900 130px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 16; g.strokeStyle = NAVY; g.strokeText(tipo, 0, 0); g.fillStyle = tipo === "!" ? "#ff5a36" : "#60a5fa"; g.fillText(tipo, 0, 0); }
  else if (tipo === "estrelas") { for (let i = 0; i < 4; i++) { const a = t * 1.8 + i * 1.57; estrela(Math.cos(a) * 120, Math.sin(a * 1.2) * 46, 26 + 6 * Math.sin(t * 6 + i), a); } }
  else if (tipo === "brilho") { for (let i = 0; i < 3; i++) { const s2 = .6 + .4 * Math.sin(t * 7 + i * 2); estrela(Math.cos(i * 2.1) * 70, Math.sin(i * 2.1) * 50, 22 * s2, 0); } }
  else if (tipo === "gota") { const d = (t * .8) % 1; g.translate(0, d * 30); g.globalAlpha = 1 - d * .6; g.fillStyle = "#7dd3fc"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(28, 0, 0, 22); g.quadraticCurveTo(-28, 0, 0, -40); g.fill(); g.stroke(); }
  else if (tipo === "coracao") { const p = 1 + .1 * Math.sin(t * 8); g.scale(p, p); g.fillStyle = "#f43f5e"; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -30, -50, 0, -22); g.bezierCurveTo(30, -50, 60, -10, 0, 30); g.fill(); g.stroke(); }
  else if (tipo === "lampada") { const b = .6 + .4 * Math.sin(t * 9); const rg = g.createRadialGradient(0, -10, 0, 0, -10, 110); rg.addColorStop(0, `rgba(253,224,71,${.55 * b})`); rg.addColorStop(1, "rgba(253,224,71,0)"); g.fillStyle = rg; g.beginPath(); g.arc(0, -10, 110, 0, 7); g.fill();
    g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 5; g.beginPath(); g.arc(0, -18, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#94a3b8"; rr(-16, 14, 32, 22, 6); g.fill(); g.stroke(); }
  g.restore();
}
function estrela(x, y, r, a) { g.save(); g.translate(x, y); g.rotate(a || 0); g.beginPath(); for (let k = 0; k < 10; k++) { const rr2 = k % 2 ? r * .45 : r; g.lineTo(Math.cos(k * Math.PI / 5 - Math.PI / 2) * rr2, Math.sin(k * Math.PI / 5 - Math.PI / 2) * rr2); } g.closePath();
  g.fillStyle = YEL; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 4; g.stroke(); g.restore(); }
/* confete de comemoração (fixo no tempo t0) */
function confete(t, t0, x, y) { const d = t - t0; if (d < 0 || d > 3) return; for (let i = 0; i < 46; i++) { const a = hash(i) * Math.PI * 2, v = 260 + hash(i + 7) * 420, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d * .7 + 420 * d * d;
  g.save(); g.translate(px, py); g.rotate(d * 8 + i); g.globalAlpha = cl(1 - d / 3); g.fillStyle = ["#f43f5e", YEL, "#22c55e", "#3b82f6", "#a855f7"][i % 5]; g.fillRect(-9, -5, 18, 10); g.restore(); } }

/* ---------------- câmera: keyframes [t, x, y, zoom, (entrada: "in"/"out")] + deriva que nunca para ---------------- */
function camAt(t, kf) {
  let x = kf[0][1], y = kf[0][2], z = kf[0][3];
  for (let i = 0; i < kf.length - 1; i++) { const [t0, x0, y0, z0] = kf[i], [t1, x1, y1, z1, e1] = kf[i + 1];
    if (t <= t1) { const f = e1 === "in" ? ein : e1 === "out" ? eout : eio, k = f(seg(t, t0, t1)); x = lerp(x0, x1, k); y = lerp(y0, y1, k); z = Math.exp(lerp(Math.log(z0), Math.log(z1), k)); return [x, y, z]; }
    x = x1; y = y1; z = z1; }
  return [x, y, z];
}
/** aplica a câmera (centro x, y do mundo e zoom z). A "deriva" mantém a câmera sempre viva (nunca congela). */
function aplicaCam(x, y, z, t, deriva) { const d = deriva == null ? 1 : deriva; x += Math.sin(t * .37) * 10 * d; y += Math.sin(t * .29 + 1) * 7 * d; z *= 1 + Math.sin(t * .23) * .006 * d;
  g.setTransform(z, 0, 0, z, W / 2 - x * z, H / 2 - y * z); return [x, y, z]; }
/** mundo → tela (para efeitos que seguem alguém depois que a câmera mexeu) */
function naTela(x, y) { const m = g.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }

/* ---------------- transições do próprio meio ---------------- */
function clarao(t, t0, dur, cor) { const k = 1 - Math.abs(seg(t, t0 - dur / 2, t0 + dur / 2) * 2 - 1); if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = cor || "#fff"; g.globalAlpha = k; g.fillRect(0, 0, W, H); g.restore(); }
/** cortina diagonal: desenha A, e por cima B dentro do corte que corre da direita para a esquerda (k 0→1) */
function cortinaDiagonal(k, desenhaB) { if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const xe = lerp(W + 500, -500, eio(k)); g.beginPath(); g.moveTo(xe, 0); g.lineTo(W + 600, 0); g.lineTo(W + 600, H); g.lineTo(xe - 400, H); g.closePath(); g.clip(); desenhaB(); g.restore();
  if (k < 1) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = "#fff"; g.lineWidth = 18; g.beginPath(); g.moveTo(xe, 0); g.lineTo(xe - 400, H); g.stroke(); g.restore(); } }
/** íris: círculo que abre (k 0→1) a partir de um ponto da tela */
function iris(k, x, y, desenhaB) { if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.arc(x, y, Math.hypot(W, H) * eio(k), 0, 7); g.clip(); desenhaB(); g.restore(); }

/* ============================================================================
   ADESIVO — forma com borda branca grossa e sombra macia ("sticker explainer")
   desenho(fora): quando fora = true, só faz o caminho e dá stroke (a borda branca)
   ============================================================================ */
function adesivo(desenho, x, y, s, rot, k) {
  if (k <= 0) return; const z = s * back(cl(k)); g.save(); g.translate(x, y); g.rotate((rot || 0) + (1 - eout(cl(k))) * .25); g.scale(z, z);
  g.save(); g.shadowColor = "rgba(30,45,60,.30)"; g.shadowBlur = 30; g.shadowOffsetY = 14; g.lineJoin = "round"; g.strokeStyle = "#fff"; g.lineWidth = 26; desenho(true); g.restore();
  desenho(false); g.restore();
}
/** cartão-adesivo padrão: C = { n, tit, sub, cor, ic: (t) => desenho centrado }, carimbo 0..1 (✓ que salta) */
function cartaoAdesivo(C, t, fora, carimbo, w, h) {
  w = w || 820; h = h || 600; rr(-w / 2, -h / 2, w, h, 48); if (fora) return g.stroke();
  g.fillStyle = C.cor; g.fill(); g.fillStyle = "rgba(255,255,255,.12)"; rr(-w / 2 + 16, -h / 2 + 16, w - 32, 150, 36); g.fill();
  if (C.n) { g.fillStyle = "#fff"; g.beginPath(); g.arc(-w / 2 + 84, -h / 2 + 86, 46, 0, 7); g.fill(); txt(C.n, -w / 2 + 84, -h / 2 + 89, 56, 900, C.cor); }
  let tam = 92; g.font = `900 ${tam}px ${F}`; const lw0 = g.measureText(C.tit).width; if (lw0 > w - 330) tam = Math.floor(tam * (w - 330) / lw0);
  g.save(); g.translate(10, -h / 2 + 90); g.font = `900 ${tam}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = tam * .2; g.strokeStyle = NAVY; g.strokeText(C.tit, 0, 0); g.fillStyle = YEL; g.fillText(C.tit, 0, 0); g.restore();
  if (C.ic) { g.save(); g.translate(0, 20 + Math.sin(t * 2 + (C.x || 0)) * 6); C.ic(t); g.restore(); }
  if (C.sub) { g.fillStyle = "#fff"; rr(-w / 2 + 40, h / 2 - 116, w - 80, 80, 26); g.fill(); txt(C.sub, 0, h / 2 - 74, 40, 800, NAVY); }
  if (carimbo == null) return;
  g.save(); g.translate(w / 2 - 76, -h / 2 + 86);
  if (carimbo > 0) { const z = back(cl(carimbo)); g.scale(z, z); g.rotate(-.2); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.strokeStyle = "#16a34a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(-22, 0); g.lineTo(-6, 18); g.lineTo(26, -20); g.stroke(); }
  else { g.setLineDash([10, 10]); g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.stroke(); }
  g.restore();
}
/** a "tela grande" (fundo claro com grade) onde os adesivos colam; a câmera passeia por ela */
function telaGrandeFundo(t, cam, cor) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = cor || "#e9eef4"; g.fillRect(0, 0, W, H); aplicaCam(cam[0], cam[1], cam[2], t);
  g.strokeStyle = "rgba(47,58,74,.08)"; g.lineWidth = 2; for (let gx = -2400; gx < 5200; gx += 80) { g.beginPath(); g.moveTo(gx, -1800); g.lineTo(gx, 1800); g.stroke(); } for (let gy = -1800; gy < 1800; gy += 80) { g.beginPath(); g.moveTo(-2400, gy); g.lineTo(5200, gy); g.stroke(); } }
/** trilha tracejada com seta entre dois pontos da tela grande (k 0→1 desenha) */
function setaTracejada(x0, y0, x1, y1, k, t) { if (k <= 0) return; g.save(); g.setLineDash([24, 18]); g.lineDashOffset = -t * 50; g.strokeStyle = NAVY; g.lineWidth = 10; g.lineCap = "round";
  const xe = lerp(x0, x1, eout(k)), ye = lerp(y0, y1, eout(k)); g.beginPath(); g.moveTo(x0, y0); g.lineTo(xe, ye); g.stroke(); g.setLineDash([]);
  if (k > .9) { const a = Math.atan2(y1 - y0, x1 - x0); g.fillStyle = NAVY; g.beginPath(); g.moveTo(xe + 30 * Math.cos(a), ye + 30 * Math.sin(a)); g.lineTo(xe - 6 * Math.cos(a) - 26 * Math.sin(a), ye - 6 * Math.sin(a) + 26 * Math.cos(a)); g.lineTo(xe - 6 * Math.cos(a) + 26 * Math.sin(a), ye - 6 * Math.sin(a) - 26 * Math.cos(a)); g.fill(); } g.restore(); }
/** bilhete amarelo que viaja (o "passageiro" da história) */
function bilhete(x, y, t, s, texto) { g.save(); g.translate(x, y + Math.sin(t * 3) * 10); g.rotate(-.08 + Math.sin(t * 1.7) * .04); g.scale(s || 1, s || 1);
  g.save(); g.shadowColor = "rgba(30,45,60,.3)"; g.shadowBlur = 24; g.shadowOffsetY = 10; g.fillStyle = "#fff"; rr(-168, -88, 336, 176, 34); g.fill(); g.restore();
  g.fillStyle = YEL; rr(-150, -70, 300, 140, 24); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke();
  g.setLineDash([8, 8]); g.beginPath(); g.moveTo(70, -62); g.lineTo(70, 62); g.stroke(); g.setLineDash([]);
  txt(texto || "2 + 3", -36, 4, 64, 900, NAVY); txt("➜", 110, 2, 48, 900, NAVY); g.restore(); }

/* ---------------- sons (lidos pelo montador do áudio: sons.js) ---------------- */
/* tipos (audio.py): whoosh, voa, desce, pop, click, toque, tec, ding, sino, sumiu, desliga, zum, som, impressora, alerta, foto, misterio, festa */

/* ---------------- o quadro ---------------- */
function iniciarVideo(CENAS) {
  window.renderAt = async t => {
    t = Math.min(t, FIM - .001); window.__txt = []; window.__modo = "cena";
    let k = 0; for (let i = 0; i < NC; i++) if (t >= INI[i]) k = i;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.setLineDash([]);
    (CENAS[k] || CENAS[0]).draw(t);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.setLineDash([]); window.__modo = "fixo";
    etapa(t, (CENAS[k] || {}).chip, INI[k] + .15); selo(t); legenda(t); window.__modo = "cena";
  };
  window.listaSons = () => { const s = []; CENAS.forEach(C => C && C.sons && C.sons().forEach(x => s.push(x))); return s.sort((a, b) => a[0] - b[0]); };
  window.DEMO = { width: W, height: H, fps: 30, duration: FIM };
  Promise.all(["900", "800", "700", "600"].map(p => document.fonts.load(`${p} 40px Poppins`))).then(() => { window.renderAt(INI[Math.min(1, NC - 1)]); window.__ready = true; });
}

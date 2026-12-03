/* ============================================================================
   6º ano · Missão 2 · "Entrada, processamento e saída: a viagem do 2 + 3"
   VERSÃO DE ESTUDO (🎨 Estudo de Animação, 03/12/2026) — Prof. Welington Laignier
   Estilos: isométrico 2.5D (a cidade dentro do computador) + adesivo explicativo
   (cartões com borda branca, câmera passeando numa tela grande) + a Lara com
   emoções atuadas (antecipação → reação → acomodação, nunca parada; técnica do
   ClaudeAnimationBase, sem usar o personagem do kit).
   Cada quadro é função pura do tempo t (segundos do áudio original, 0 → 206,5).
   ============================================================================ */
const W = 1920, H = 1080, c = document.getElementById("c"), g = c.getContext("2d");
const F = "Poppins, 'Noto Color Emoji', sans-serif";
const NAVY = "#1e2a4a", YEL = "#ffd23f", PELE = "#f1c7a0", CABELO = "#5a2e17", ROXO = "#8b5cf6";
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => cl((t - a) / (b - a));
const eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, eout = k => 1 - Math.pow(1 - k, 3), ein = k => k * k * k;
const back = k => { const s = 2.2; k -= 1; return k * k * ((s + 1) * k + s) + 1; };
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function poly(pts, fill, stroke, lw) { g.beginPath(); pts.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 3; g.lineJoin = "round"; g.stroke(); } }
function txt(s, x, y, size, peso, cor, al, base) { g.font = `${peso} ${size}px ${F}`; g.fillStyle = cor; g.textAlign = al || "center"; g.textBaseline = base || "middle"; g.fillText(s, x, y); }

/* ---------------- tempo: cenas e palavras ---------------- */
const NC = FALAS.length;
const INI = [], FIMC = [];
for (let k = 0; k < NC; k++) { INI.push(k ? (CORTES[k - 1][0] + CORTES[k - 1][1]) / 2 : 0); }
for (let k = 0; k < NC; k++) FIMC.push(k < NC - 1 ? INI[k + 1] : FIM);
const PAL = FALAS.map(f => f.split(/\s+/));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
/** tempo (absoluto) em que a palavra começa, na cena k (n = qual ocorrência) */
function wt(k, w, n = 0) { const alvo = norm(w); let c2 = 0; for (let i = 0; i < PAL[k].length; i++) if (norm(PAL[k][i]).startsWith(alvo) && c2++ === n) return TEMPOS[k][i];
  console.warn("palavra não achada", k, w); return INI[k]; }
const fimFala = k => { const T = TEMPOS[k]; return T[T.length - 1] + .6; };

/* ---------------- legenda de UMA linha, acendendo na palavra exata ---------------- */
// o que a voz fala por extenso, a legenda escreve do jeito certo
const TROCAS = {
  1: [["dois mais três", "2 + 3"], ["cinco", "5"]],
  3: [["o dois, o mais e o três", "o 2, o + e o 3"]],
  5: [["cê pê u.", "CPU."], ["cê pê u", "CPU"], ["unidade central de processamento", "Unidade Central de Processamento"], ["dois mais três…", "2 + 3…"], ["cinco!", "5!"]],
  6: [["o cinco", "o 5"]], 7: [["cê pê u", "CPU"]], 9: [["agá dê", "HD"], ["ésse ésse dê", "SSD"]],
  11: [["contrôl ésse", "Ctrl + S"]], 12: [["quatro mais quatro", "4 + 4"], ["oito", "8"]] };
let LEG = null;
function montarLegendas() {
  LEG = [];
  g.font = `700 50px ${F}`; const MAXW = 1620, larg = s => g.measureText(s).width;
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
    const caber = arr => larg(arr.map(w => w.s).join(" ")) <= MAXW;
    const out = [];
    for (const fr of frases) {
      if (caber(fr)) { out.push(fr); continue; }
      let partes = [], c3 = []; fr.forEach((w, i) => { c3.push(w); if (/,$/.test(w.s) || i === fr.length - 1) { partes.push(c3); c3 = []; } });
      // junta vírgulas pequenas enquanto couber
      const j = []; partes.forEach(p => { if (j.length && caber(j[j.length - 1].concat(p))) j[j.length - 1] = j[j.length - 1].concat(p); else j.push(p); });
      for (const p of j) { if (caber(p)) { out.push(p); continue; }
        let n = 2; while (n < 6) { const tam = Math.ceil(p.length / n); const pp = []; for (let i = 0; i < p.length; i += tam) pp.push(p.slice(i, i + tam)); if (pp.every(caber)) { pp.forEach(x => out.push(x)); break; } n++; } }
    }
    LEG.push(out);
  }
}
function legenda(t) {
  if (!LEG) montarLegendas();
  let k = -1; for (let i = 0; i < NC; i++) if (t >= INI[i] && t < FIMC[i]) k = i; if (k < 0) return;
  const ch = LEG[k]; let ci = -1;
  for (let i = 0; i < ch.length; i++) if (t >= ch[i][0].t - .18) ci = i; if (ci < 0) return;
  const pedaco = ch[ci], fimP = ci < ch.length - 1 ? ch[ci + 1][0].t - .18 : Math.min(FIMC[k] - .05, pedaco[pedaco.length - 1].t + 2.2);
  if (t > fimP) return;
  const a = cl(seg(t, pedaco[0].t - .18, pedaco[0].t - .02)) * cl(seg(t, fimP + .001, fimP - .12));
  g.save(); g.globalAlpha = a; g.font = `700 50px ${F}`;
  const esp = g.measureText(" ").width, ws = pedaco.map(w => g.measureText(w.s).width), tot = ws.reduce((x, y) => x + y, 0) + esp * (ws.length - 1);
  g.fillStyle = "rgba(14,20,40,.80)"; rr(960 - tot / 2 - 34, 968, tot + 68, 84, 26); g.fill();
  let x = 960 - tot / 2; g.textBaseline = "middle"; g.textAlign = "left";
  pedaco.forEach((w, i) => { const dito = t >= w.t - .04, prox = i < pedaco.length - 1 ? pedaco[i + 1].t : w.t + .45, agora = dito && t < prox;
    g.fillStyle = agora ? YEL : dito ? "#ffffff" : "rgba(255,255,255,.45)";
    if (agora) { const p = 1 + .07 * Math.sin(Math.PI * seg(t, w.t - .04, w.t + .16)); g.save(); g.translate(x + ws[i] / 2, 1010); g.scale(p, p); g.textAlign = "center"; g.fillText(w.s, 0, 2); g.restore(); }
    else g.fillText(w.s, x, 1012);
    x += ws[i] + esp; });
  g.restore();
}

/* ---------------- selo do professor e etiqueta da etapa ---------------- */
function selo(t) {
  g.save(); g.fillStyle = "rgba(20,28,52,.86)"; rr(W - 520, 26, 494, 88, 22); g.fill(); g.strokeStyle = YEL; g.lineWidth = 3; rr(W - 520, 26, 494, 88, 22); g.stroke();
  // "W" redondo do professor
  g.fillStyle = YEL; g.beginPath(); g.arc(W - 478, 70, 30, 0, 7); g.fill(); txt("W", W - 478, 72, 34, 900, NAVY);
  txt("Prof. Welington Laignier", W - 438, 56, 33, 800, YEL, "left"); txt("Informática · 6º ano", W - 438, 92, 22, 600, "#fff", "left");
  g.restore();
}
function etapa(t, nome, t0) {
  if (!nome) return; const k = eout(seg(t, t0, t0 + .45)); if (k <= 0) return;
  g.save(); g.globalAlpha = k; g.translate(lerp(-60, 0, k), 0); g.font = `800 30px ${F}`; const w = g.measureText(nome).width + 48;
  g.fillStyle = "rgba(0,0,0,.25)"; rr(32, 40, w, 62, 31); g.fill(); g.fillStyle = YEL; rr(28, 34, w, 62, 31); g.fill(); txt(nome, 28 + w / 2, 66, 30, 800, NAVY); g.restore();
}
/* conceito em letras grandes amarelas com contorno azul-escuro, entrando com pulinho */
function palavra(s, x, y, k, tam, rot) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.rotate(rot == null ? -.03 : rot); g.scale(z, z);
  g.font = `900 ${tam || 110}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = (tam || 110) * .2; g.strokeStyle = NAVY; g.strokeText(s, 0, 0); g.fillStyle = YEL; g.fillText(s, 0, 0); g.restore();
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
/* marcas pintadas de emoção (!, ?, estrelas, gotinha) */
function marca(tipo, x, y, k, t) {
  if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z);
  if (tipo === "!" || tipo === "?") { g.rotate(Math.sin(t * 3) * .12); g.font = `900 130px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 16; g.strokeStyle = NAVY; g.strokeText(tipo, 0, 0); g.fillStyle = tipo === "!" ? "#ff5a36" : "#60a5fa"; g.fillText(tipo, 0, 0); }
  else if (tipo === "estrelas") { for (let i = 0; i < 4; i++) { const a = t * 1.8 + i * 1.57, xx = Math.cos(a) * 120, yy = Math.sin(a * 1.2) * 46; estrela(xx, yy, 26 + 6 * Math.sin(t * 6 + i), a); } }
  else if (tipo === "brilho") { for (let i = 0; i < 3; i++) { const s2 = .6 + .4 * Math.sin(t * 7 + i * 2); estrela(Math.cos(i * 2.1) * 70, Math.sin(i * 2.1) * 50, 22 * s2, 0); } }
  g.restore();
}
function estrela(x, y, r, a) { g.save(); g.translate(x, y); g.rotate(a || 0); g.beginPath(); for (let k = 0; k < 10; k++) { const rr2 = k % 2 ? r * .45 : r; g.lineTo(Math.cos(k * Math.PI / 5 - Math.PI / 2) * rr2, Math.sin(k * Math.PI / 5 - Math.PI / 2) * rr2); } g.closePath();
  g.fillStyle = YEL; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 4; g.stroke(); g.restore(); }

/* ---------------- câmera: keyframes [t, x, y, zoom] + deriva que nunca para ---------------- */
function camAt(t, kf) {
  let x = kf[0][1], y = kf[0][2], z = kf[0][3];
  for (let i = 0; i < kf.length - 1; i++) { const [t0, x0, y0, z0, ez] = kf[i], [t1, x1, y1, z1, e1] = kf[i + 1];
    if (t <= t1) { const f = e1 === "in" ? ein : e1 === "out" ? eout : eio, k = f(seg(t, t0, t1)); x = lerp(x0, x1, k); y = lerp(y0, y1, k); z = Math.exp(lerp(Math.log(z0), Math.log(z1), k)); return [x, y, z]; }
    x = x1; y = y1; z = z1; }
  return [x, y, z];
}
function aplicaCam(x, y, z, t, deriva) { const d = deriva == null ? 1 : deriva; x += Math.sin(t * .37) * 10 * d; y += Math.sin(t * .29 + 1) * 7 * d; z *= 1 + Math.sin(t * .23) * .006 * d;
  g.setTransform(z, 0, 0, z, W / 2 - x * z, H / 2 - y * z); return [x, y, z]; }

/* ============================================================================
   A LARA — personagem com emoções atuadas
   origem = cintura (no meio), escala s; parte "corpo" (cabelo, tronco, cabeça)
   ou "bracos" (para desenhar as mãos por cima da mesa/teclado)
   ============================================================================ */
const POSES = {
  //            olho pup  olhX olhY  sobr  angS  boca     abre  braçoD(a1,a2)   braçoE(a1,a2)    incl   frente
  foco:       { olho: .9, pup: 1, ox: -.8, oy: .5, sob: 0, ang: .12, boca: "sorri", abre: .4, bd: [.15, -.61], be: [.15, -.61], incl: -.04, fr: 0 },
  surpresa:   { olho: 1.5, pup: .62, ox: -.2, oy: -.1, sob: 1, ang: -.1, boca: "uau", abre: 1, bd: [.9, -3.57], be: [.9, -3.57], incl: 0, fr: -12 },
  curiosa:    { olho: 1.05, pup: 1, ox: -1, oy: .1, sob: .5, ang: .25, boca: "hmm", abre: .5, bd: [1.4, -3.82], be: [.15, -.61], incl: -.13, fr: 16, sobD: 1.1 },
  animada:    { olho: 1.15, pup: 1.1, ox: .2, oy: -.2, sob: .7, ang: -.15, boca: "riso", abre: 1, bd: [2.6, .54], be: [.5, -.4], incl: .06, fr: -4 },
  maravilhada:{ olho: 1.3, pup: 1.15, ox: 0, oy: -.4, sob: .8, ang: -.1, boca: "riso", abre: .7, bd: [.6, .3], be: [.6, .3], incl: 0, fr: 0 },
  feliz:      { olho: 1, pup: 1, ox: 0, oy: 0, sob: .4, ang: 0, boca: "riso", abre: .8, bd: [.4, .2], be: [.4, .2], incl: 0, fr: 0, felizes: 1 } };
const NUM = ["olho", "pup", "ox", "oy", "sob", "ang", "abre", "incl", "fr"];
/** estado da Lara no tempo t, dada a "partitura" de emoções [[t, emoção], ...] */
function laraPose(t, keys) {
  let i = 0; for (let n = 0; n < keys.length; n++) if (t >= keys[n][0]) i = n;
  const cur = POSES[keys[i][1]], prev = POSES[keys[Math.max(0, i - 1)][1]], tc = keys[i][0], nxt = keys[i + 1];
  const take = i > 0 ? seg(t, tc, tc + .45) : 1, kb = i > 0 ? back(take) : 1, ant = nxt ? seg(t, nxt[0] - .3, nxt[0]) : 0;
  const P = { emo: keys[i][1], desde: t - tc, take, ant };
  NUM.forEach(n => P[n] = lerp(prev[n] || 0, cur[n] || 0, kb));
  P.sobD = lerp(prev.sobD || prev.sob, cur.sobD || cur.sob, kb);
  P.boca = take < .25 ? prev.boca : cur.boca; P.felizes = take < .25 ? prev.felizes : cur.felizes;
  P.bd = [lerp(prev.bd[0], cur.bd[0], kb), lerp(prev.bd[1], cur.bd[1], kb)]; P.be = [lerp(prev.be[0], cur.be[0], kb), lerp(prev.be[1], cur.be[1], kb)];
  // corpo: antecipação (encolhe, aperta os olhos) e reação (estica, pulinho, acomoda com passa e volta)
  P.sx = 1; P.sy = 1; P.dy = 0; P.rot = 0;
  P.sy *= 1 - .08 * eout(ant); P.sx *= 1 + .05 * eout(ant); P.olho *= 1 - .75 * eout(ant);
  if (take < 1) { const k = take, est = Math.sin(k * Math.PI * 2.2) * Math.pow(1 - k, 1.4) * .14; P.dy -= Math.sin(k * Math.PI) * 26; P.sy *= 1 + est; P.sx *= 1 - est * .6; if (k < .25) P.olho *= .3 + 2.8 * k; }
  // movimento próprio de cada emoção (nunca parada)
  const e = P.emo, d = P.desde;
  P.respira = Math.sin(t * 2.4) * .012;
  if (e === "foco") { P.tecla = 1; P.incl += Math.sin(t * 1.3) * .02; P.oy += Math.sin(t * 2) * .1; }
  if (e === "surpresa") { P.dy += Math.sin(t * 31) * 1.6; P.rot = Math.sin(t * 2) * .01; }
  if (e === "curiosa") { P.incl += Math.sin(t * 1.4) * .05; P.ox += Math.sin(t * .9) * .15; P.bd[1] += Math.sin(t * 5) * .08; }
  if (e === "animada") { const h = Math.abs(Math.sin(t * Math.PI * 2.1)); P.dy -= h * 14; P.bd[0] += Math.sin(t * 9) * .12; P.bd[1] += Math.sin(t * 9 + 1) * .15; }
  if (e === "maravilhada") { P.ox = Math.sin(t * .8) * .9; P.incl += Math.sin(t * .8) * .06; P.dy -= Math.abs(Math.sin(t * 2.2)) * 6; }
  if (e === "feliz") { const h = Math.abs(Math.sin(t * Math.PI * 1.6)); P.dy -= h * 16; P.bd[0] = 2.4 + Math.sin(t * 8) * .2; P.be[0] = 2.4 - Math.sin(t * 8) * .2; P.bd[1] = .4; P.be[1] = .4; }
  // piscadas naturais (fora da surpresa)
  if (e !== "surpresa") { const per = 3.3, ph = (t + hash(Math.floor(t / per)) * 1.2) % per; if (ph < .13) P.olho *= Math.abs(ph - .065) / .065 * .9 + .05; }
  P.velCabelo = (take < 1 ? Math.cos(take * Math.PI * 2.2) * (1 - take) : 0) + Math.sin(t * 2.1) * .15;
  return P;
}
function linhaGrossa(x0, y0, x1, y1, cor, lw) { g.lineCap = "round"; g.strokeStyle = NAVY; g.lineWidth = lw + 9; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = cor; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
function braco(lado, a1, a2, tecla, t) {
  const sx = 82 * lado, sy = -165, L = 90; const A1 = a1 * lado, A2 = (a1 + a2) * lado;
  const ex = sx + Math.sin(A1) * L, ey = sy + Math.cos(A1) * L; let hx = ex + Math.sin(A2) * L, hy = ey + Math.cos(A2) * L;
  if (tecla) hy -= Math.max(0, Math.sin(t * 15 + (lado > 0 ? 0 : 1.7))) * 14 * tecla;
  linhaGrossa(ex, ey, hx, hy, PELE, 30); linhaGrossa(sx, sy, ex, ey, ROXO, 40);
  g.fillStyle = PELE; g.strokeStyle = NAVY; g.lineWidth = 4.5; g.beginPath(); g.arc(hx, hy, 21, 0, 7); g.fill(); g.stroke();
}
function lara(x, y, s, P, t, parte, pernas) {
  g.save(); g.translate(x, y + P.dy * s); g.rotate(P.rot || 0); g.scale(s * P.sx, s * P.sy * (1 + (P.respira || 0)));
  if (parte !== "bracos") {
    if (pernas) { // pernas e tênis (só quando ela aparece de corpo inteiro)
      const pk = pernas.passo || 0; linhaGrossa(-30, -10, -34 - pk * 18, 150, "#1e3a8a", 40); linhaGrossa(30, -10, 34 + pk * 18, 150, "#1e3a8a", 40);
      g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-74 - pk * 18, 140, 58, 30, 14); g.fill(); g.stroke(); rr(16 + pk * 18, 140, 58, 30, 14); g.fill(); g.stroke(); }
    // cabelo de trás (balança atrasado: acompanhamento)
    const sw = (P.velCabelo || 0) * 10;
    g.fillStyle = CABELO; g.strokeStyle = NAVY; g.lineWidth = 5;
    g.beginPath(); g.moveTo(-98, -300); g.bezierCurveTo(-118, -220, -112 + sw, -150, -94 + sw * 1.4, -120); g.lineTo(-52, -140); g.lineTo(52, -140); g.lineTo(94 + sw * 1.4, -120); g.bezierCurveTo(112 + sw, -150, 118, -220, 98, -300); g.closePath(); g.fill(); g.stroke();
    // tronco
    g.fillStyle = ROXO; g.beginPath(); g.moveTo(-80, 20); g.lineTo(-76, -140); g.quadraticCurveTo(-80, -178, -40, -182); g.lineTo(40, -182); g.quadraticCurveTo(80, -178, 76, -140); g.lineTo(80, 20); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-26, -182); g.lineTo(0, -150); g.lineTo(26, -182); g.closePath(); g.fill(); g.stroke(); // gola
    estrela(40, -110, 16, 0); // estrelinha da camiseta (marca da Lara)
    // pescoço e cabeça (cabeça inclina; os olhos lideram)
    g.fillStyle = PELE; rr(-20, -212, 40, 36, 8); g.fill();
    g.save(); g.translate(0, -205); g.rotate(P.incl || 0); g.translate((P.fr || 0) * .3, 0); g.translate(0, 205);
    g.fillStyle = PELE; g.beginPath(); g.arc(0, -292, 92, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "rgba(240,110,120,.45)"; g.beginPath(); g.ellipse(-58, -258, 16, 10, 0, 0, 7); g.ellipse(58, -258, 16, 10, 0, 0, 7); g.fill();
    // olhos
    const ox = (P.ox || 0) * 8, oy = (P.oy || 0) * 7;
    [-34, 34].forEach(ex => {
      if (P.felizes) { g.strokeStyle = NAVY; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.arc(ex, -284, 17, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; }
      const ry = 25 * Math.max(.05, P.olho);
      g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(ex, -290, 21, ry, 0, 0, 7); g.fill(); g.stroke();
      if (P.olho > .25) { g.save(); g.beginPath(); g.ellipse(ex, -290, 21, ry, 0, 0, 7); g.clip();
        g.fillStyle = "#2b1a12"; g.beginPath(); g.arc(ex + ox, -290 + oy, 12 * P.pup, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(ex + ox + 4, -294 + oy, 4, 0, 7); g.fill(); g.restore(); } });
    // sobrancelhas (lado direito pode subir mais: "uma sobrancelha erguida")
    g.strokeStyle = "#3b1e0e"; g.lineWidth = 8; g.lineCap = "round";
    [[-34, -1, P.sob], [34, 1, P.sobD]].forEach(([bx, ld, sb]) => { const by = -330 - sb * 16 - (P.olho > 1.2 ? 6 : 0); g.save(); g.translate(bx, by); g.rotate(-(P.ang || 0) * ld); g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.stroke(); g.restore(); });
    // nariz e boca
    g.strokeStyle = "#b9785a"; g.lineWidth = 4; g.beginPath(); g.arc(0, -266, 6, .1 * Math.PI, .9 * Math.PI); g.stroke();
    const ab = P.abre || 0; g.strokeStyle = "#7a2e1e"; g.fillStyle = "#7a2e1e"; g.lineWidth = 5;
    if (P.boca === "sorri") { g.beginPath(); g.arc(0, -252, 18, .18 * Math.PI, .82 * Math.PI); g.stroke(); }
    else if (P.boca === "uau") { g.beginPath(); g.ellipse(0, -236, 15, 20 * (.6 + .4 * ab), 0, 0, 7); g.fill(); g.fillStyle = "#f87171"; g.beginPath(); g.ellipse(0, -226, 8, 5, 0, 0, 7); g.fill(); }
    else if (P.boca === "hmm") { g.beginPath(); g.moveTo(-14, -240); g.quadraticCurveTo(4, -246, 18, -238); g.stroke(); }
    else { g.beginPath(); g.moveTo(-28, -248); g.quadraticCurveTo(0, -246 + 38 * ab, 28, -248); g.closePath(); g.fill(); g.fillStyle = "#f87171"; g.beginPath(); g.ellipse(0, -238 + 10 * ab, 11, 6 * ab, 0, 0, 7); g.fill(); }
    // franja e presilha
    g.fillStyle = CABELO; g.strokeStyle = NAVY; g.lineWidth = 5;
    g.beginPath(); g.arc(0, -292, 97, Math.PI + .1, 2 * Math.PI - .1); g.quadraticCurveTo(78, -330, 44, -326); g.quadraticCurveTo(14, -342, -12, -322); g.quadraticCurveTo(-48, -342, -74, -312); g.quadraticCurveTo(-90, -300, -96, -282); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = YEL; g.beginPath(); g.ellipse(60, -352, 16, 10, -.5, 0, 7); g.fill(); g.stroke();
    g.restore();
  }
  if (parte !== "corpo") { braco(-1, P.be[0], P.be[1], P.tecla, t); braco(1, P.bd[0], P.bd[1], P.tecla, t); }
  g.restore();
}

/* ============================================================================
   ISOMÉTRICO 2.5D — projeção 2:1 feita à mão (como no teste "Cidade Teclado")
   ============================================================================ */
const TW = 128, TH = 64;
const IP = (i, j, h = 0) => [(i - j) * TW / 2, (i + j) * TH / 2 - h];
function caixaI(i, j, a, b, h, cor, z0 = 0, contorno) {
  const A = IP(i, j + b, z0), B = IP(i + a, j + b, z0), C = IP(i + a, j, z0);
  const At = IP(i, j + b, z0 + h), Bt = IP(i + a, j + b, z0 + h), Ct = IP(i + a, j, z0 + h), Dt = IP(i, j, z0 + h);
  const st = contorno === false ? null : "rgba(30,42,74,.55)";
  poly([A, B, Bt, At], cor[1], st, 2); poly([B, C, Ct, Bt], cor[2], st, 2); poly([Dt, Ct, Bt, At], cor[0], st, 2);
}
function noChao(i, j, h, s, size, peso, cor) { const [x, y] = IP(i, j, h); g.save(); g.translate(x, y); g.transform(1, .5, -1, .5, 0, 0);
  g.font = `${peso} ${size}px ${F}`; g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 0, 0); g.restore(); }
// texto "pintado" numa parede virada para a esquerda-baixo (face j+b)
function naParedeE(i, j, h, s, size, peso, cor) { const [x, y] = IP(i, j, h); g.save(); g.translate(x, y); g.transform(1, .5, 0, 1, 0, 0);
  g.font = `${peso} ${size}px ${F}`; g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 0, 0); g.restore(); }

/* ============================================================================
   ADESIVO — forma com borda branca grossa e sombra macia
   ============================================================================ */
function adesivo(desenho, x, y, s, rot, k) {
  if (k <= 0) return; const z = s * back(cl(k)); g.save(); g.translate(x, y); g.rotate((rot || 0) + (1 - eout(cl(k))) * .25); g.scale(z, z);
  g.save(); g.shadowColor = "rgba(30,45,60,.30)"; g.shadowBlur = 30; g.shadowOffsetY = 14; g.lineJoin = "round"; g.strokeStyle = "#fff"; g.lineWidth = 26; desenho(true); g.restore();
  desenho(false); g.restore();
}

/* ---------------- sons (lidos pelo montador do áudio) ---------------- */
window.SFX = [];
const somUma = new Set(); function som(t0, tipo) { const k = tipo + "@" + t0.toFixed(2); if (!somUma.has(k)) { somUma.add(k); window.SFX.push([+t0.toFixed(3), tipo]); } }

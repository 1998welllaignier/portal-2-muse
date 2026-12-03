/* ============================ CENAS ============================ */
const CENAS = [];

/* ---------- peças da sala (cena 1) ---------- */
function teclas(x, y, w, h, t, aperta) { // teclado em perspectiva sobre a mesa
  poly([[x - w / 2 + 18, y - h / 2], [x + w / 2 - 18, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], "#334155", NAVY, 4);
  for (let r = 0; r < 3; r++) for (let q = 0; q < 12; q++) { const u = (q + .5) / 12, v = (r + .5) / 3, yy = y - h / 2 + 6 + v * (h - 12), ww = lerp(w - 36, w, v) - 24, xx = x - ww / 2 + u * ww;
    const on = aperta && aperta(r, q); g.fillStyle = on ? YEL : "#e2e8f0"; rr(xx - 12, yy - 5 + (on ? 2 : 0), 24, 10, 3); g.fill(); }
}
function sala(t, cx, cy) {
  // parede (camada de trás anda mais devagar: profundidade)
  g.save(); g.translate((cx - 960) * .35, (cy - 540) * .35);
  const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, "#fde9c8"); gr.addColorStop(1, "#f3cf9b"); g.fillStyle = gr; g.fillRect(-1400, -900, 4700, 2700);
  // janela com céu e nuvens andando
  g.save(); rr(1420, 120, 380, 300, 18); g.clip(); const ceu = g.createLinearGradient(0, 120, 0, 420); ceu.addColorStop(0, "#7dd3fc"); ceu.addColorStop(1, "#e0f2fe"); g.fillStyle = ceu; g.fillRect(1420, 120, 380, 300);
  for (let i = 0; i < 3; i++) { const nx = 1380 + ((t * 18 + i * 170) % 520), ny = 190 + i * 60; g.fillStyle = "#fff"; g.beginPath(); g.arc(nx, ny, 26, 0, 7); g.arc(nx + 30, ny - 10, 30, 0, 7); g.arc(nx + 62, ny, 24, 0, 7); g.fill(); }
  g.fillStyle = "#86efac"; g.beginPath(); g.ellipse(1610, 440, 260, 70, 0, 0, 7); g.fill(); g.restore();
  g.strokeStyle = "#fff"; g.lineWidth = 16; rr(1420, 120, 380, 300, 18); g.stroke(); g.strokeStyle = NAVY; g.lineWidth = 5; rr(1412, 112, 396, 316, 22); g.stroke();
  g.strokeStyle = "#fff"; g.lineWidth = 10; g.beginPath(); g.moveTo(1610, 120); g.lineTo(1610, 420); g.stroke();
  // quadro de avisos com desenhos dos alunos
  g.fillStyle = "#b45309"; rr(60, 140, 300, 220, 14); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); g.fillStyle = "#fbbf24"; rr(74, 154, 272, 192, 8); g.fill();
  [["#fff", 92, 172, -.08], ["#bfdbfe", 200, 190, .06], ["#fecaca", 120, 260, .04]].forEach(([cor, x, y, r]) => { g.save(); g.translate(x + 50, y + 40); g.rotate(r + Math.sin(t * 1.2 + x) * .02); g.fillStyle = cor; g.fillRect(-50, -40, 100, 80); g.fillStyle = "#ef4444"; g.beginPath(); g.arc(0, -36, 6, 0, 7); g.fill(); g.restore(); });
  g.restore();
}
function mesa(t) {
  poly([[250, 650], [1750, 650], [1820, 740], [180, 740]], "#e0a86a", NAVY, 5);
  g.fillStyle = "#c98b4f"; g.fillRect(180, 740, 1640, 400); g.strokeStyle = NAVY; g.lineWidth = 5; g.strokeRect(180, 740, 1640, 400);
  g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(180, 740, 1640, 26);
}
function monitor(t, conteudo) {
  g.fillStyle = "#475569"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(670, 600, 60, 62, 8); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(700, 668, 120, 18, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#1e293b"; rr(378, 228, 644, 394, 26); g.fill(); g.stroke();
  g.save(); rr(400, 250, 600, 350, 12); g.clip(); conteudo(400, 250, 600, 350); g.restore();
  g.fillStyle = "#22c55e"; g.beginPath(); g.arc(700, 611, 5, 0, 7); g.fill();
}
function calculadora(t, x0, y0, w, h) {
  const td = wt(1, "dois"), tm = wt(1, "mais"), t3 = wt(1, "três"), tq = wt(1, "num"), t5 = wt(1, "cinco");
  g.fillStyle = "#f1f5f9"; g.fillRect(x0, y0, w, h); g.fillStyle = "#cbd5e1"; g.fillRect(x0, y0, w, 40); txt("Calculadora", x0 + 22, y0 + 21, 22, 700, NAVY, "left");
  [["#ef4444", 0], ["#f59e0b", 1], ["#22c55e", 2]].forEach(([c2, i]) => { g.fillStyle = c2; g.beginPath(); g.arc(x0 + w - 24 - i * 26, y0 + 20, 8, 0, 7); g.fill(); });
  g.fillStyle = "#0f172a"; rr(x0 + 24, y0 + 56, w - 48, 84, 12); g.fill();
  let s = "0"; if (t >= td) s = "2"; if (t >= tm) s = "2 +"; if (t >= t3) s = "2 + 3"; if (t >= tq) s = "2 + 3 =";
  if (t >= tq && t < t5) s += " " + ".".repeat(1 + Math.floor((t - tq) * 4) % 3);
  if (t >= t5) { const k = back(seg(t, t5, t5 + .4)); g.save(); g.translate(x0 + w - 60, y0 + 100); g.scale(k, k); txt("5", 0, 0, 66, 900, "#86efac", "right"); g.restore();
    txt("2 + 3 =", x0 + 48, y0 + 100, 30, 700, "#94a3b8", "left"); }
  else txt(s, x0 + w - 60, y0 + 100, 52, 800, "#e2e8f0", "right");
  const lab = [["7", "8", "9", "+"], ["4", "5", "6", "−"], ["1", "2", "3", "="], ["0", ",", "C", "×"]], hits = { "2": td, "+": tm, "3": t3, "=": tq };
  lab.forEach((row, r) => row.forEach((L, q) => { const bx = x0 + 36 + q * 134, by = y0 + 160 + r * 46, th = hits[L], on = th != null && t >= th && t < th + .3;
    g.fillStyle = on ? YEL : L === "=" ? "#3b82f6" : "#e2e8f0"; rr(bx, by + (on ? 3 : 0), 118, 38, 8); g.fill(); txt(L, bx + 59, by + 20 + (on ? 3 : 0), 24, 800, L === "=" && !on ? "#fff" : NAVY); }));
}
function portal(t, x0, y0, w, h, k) { // o "túnel" de trilhas que leva para dentro do computador
  g.fillStyle = "#06122b"; g.fillRect(x0, y0, w, h); const cx = x0 + w / 2, cy = y0 + h / 2;
  for (let i = 0; i < 14; i++) { const f = ((i / 14 + t * .9) % 1), s = Math.pow(f, 2.2) * 2.2; g.strokeStyle = `rgba(${i % 2 ? "56,189,248" : "250,204,21"},${(1 - f) * .9 * k})`; g.lineWidth = 3 + 8 * f;
    rr(cx - w * s / 2, cy - h * s / 2, w * s, h * s, 30 * s); g.stroke(); }
  for (let i = 0; i < 26; i++) { const a = i * 2.4, f = ((hash(i) + t * .7) % 1); g.fillStyle = `rgba(255,255,255,${f * k})`; g.beginPath(); g.arc(cx + Math.cos(a) * f * w * .7, cy + Math.sin(a) * f * h * .7, 2 + 4 * f, 0, 7); g.fill(); }
}

/* cena 0: abertura (será feita depois da aprovação da amostra) */
CENAS[0] = { chip: "", draw(t) { g.fillStyle = "#0b1a3a"; g.fillRect(0, 0, W, H); } };

/* ---------- cena 1: o mistério do 2 + 3 (a Lara atua) ---------- */
CENAS[1] = { chip: "O MISTÉRIO",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "dois"), "click"], [wt(1, "mais"), "click"], [wt(1, "três"), "click"], [wt(1, "num"), "click"], [wt(1, "cinco"), "ding"],
    [wt(1, "arregalou") - .05, "pop"], [wt(1, "mas") , "misterio"], [wt(1, "vamos"), "pop"], [wt(1, "computador", 1) - .1, "whoosh"], [wt(1, "descobrir") + .2, "voa"]]; },
  draw(t) {
    const tA = wt(1, "arregalou"), tM = wt(1, "mas"), tV = wt(1, "vamos"), tC = wt(1, "computador", 1), tP = wt(1, "piscar"), t5 = wt(1, "cinco");
    const [cx, cy, z] = camAt(t, [[INI[1], 960, 540, 1], [wt(1, "digitou"), 1010, 560, 1.12], [wt(1, "calculadora"), 830, 520, 1.25], [t5 - .2, 720, 470, 1.42],
      [tA - .25, 760, 470, 1.42], [tA + .35, 1240, 400, 1.75], [tM + .1, 1240, 410, 1.7], [tM + .9, 990, 470, 1.18], [tV, 1010, 470, 1.2], [tC - .1, 940, 470, 1.25], [INI[2] - .02, 700, 425, 9, "in"]]);
    aplicaCam(cx, cy, z, t, t > tC ? 0 : 1); sala(t, cx, cy);
    const P = laraPose(t, [[INI[1], "foco"], [tA - .05, "surpresa"], [tM - .05, "curiosa"], [tV - .05, "animada"]]);
    const digitando = (t > wt(1, "digitou") - .2 && t < wt(1, "três") + .35) || (t > wt(1, "num") - .1 && t < wt(1, "num") + .3);
    P.tecla = P.emo === "foco" ? (digitando ? 1 : .12) : 0;
    if (t > tP - .05 && t < tP + .4) { const k = seg(t, tP - .05, tP + .4); P.olho *= Math.abs(Math.cos(k * Math.PI)); } // "num piscar de olhos": ela pisca bem devagar
    lara(1290, 668, 1.05, P, t, "corpo");
    mesa(t);
    const kp = seg(t, tC + .55, INI[2] - .3);
    monitor(t, (x0, y0, w, h) => { calculadora(t, x0, y0, w, h); if (kp > 0) { g.globalAlpha = kp; portal(t, x0, y0, w, h, kp); g.globalAlpha = 1; } });
    const tecs = [[1, 9, wt(1, "dois")], [0, 10, wt(1, "mais")], [1, 10, wt(1, "três")], [2, 11, wt(1, "num")]];
    teclas(1290, 698, 420, 56, t, (r, q) => tecs.some(([rr2, qq, th]) => rr2 === r && qq === q && t >= th && t < th + .25) || (digitando && hash(r * 13 + q + Math.floor(t * 9)) > .93));
    g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(1560, 700, 34, 22, 0, 0, 7); g.fill(); g.stroke(); // mouse
    lara(1290, 668, 1.05, P, t, "bracos");
    // porta-lápis na frente (camada da frente anda mais rápido)
    g.save(); g.translate(-(cx - 960) * .25, 0); g.fillStyle = "#ef4444"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(1700, 610, 90, 110, 12); g.fill(); g.stroke();
    [["#3b82f6", -20, -.2], [YEL, 10, .1], ["#22c55e", 34, .25]].forEach(([c2, dx, r]) => { g.save(); g.translate(1745 + dx, 615); g.rotate(r + Math.sin(t * 2 + dx) * .03); g.fillStyle = c2; rr(-7, -110, 14, 110, 4); g.fill(); g.stroke(); g.restore(); }); g.restore();
    // conceito "2 + 3 = 5" e as marcas de emoção
    palavra("2 + 3 = 5", 700, 175, seg(t, t5 + .05, t5 + .45) * (1 - seg(t, tA + .2, tA + .5)), 96);
    const hx = 1290, hy = 668 - 292 * 1.05;
    marca("!", hx + 150, hy - 120, seg(t, tA + .05, tA + .35) * (1 - seg(t, tM - .2, tM)), t);
    marca("?", hx + 150, hy - 120, seg(t, tM + .1, tM + .4) * (1 - seg(t, tV - .2, tV)), t);
    balao("O quê?!", hx - 250, hy - 150, seg(t, tA + .25, tA + .6) * (1 - seg(t, tM - .2, tM)), 1);
    marca("estrelas", hx + 40, hy - 160, seg(t, tV + .1, tV + .4) * (1 - seg(t, tC, tC + .3)), t);
    // entrada no computador: brilho branco no fim do mergulho
    g.setTransform(1, 0, 0, 1, 0, 0); const fl = seg(t, INI[2] - .25, INI[2]); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${fl})`; g.fillRect(0, 0, W, H); }
  } };

/* ---------- a cidade isométrica dentro do computador ---------- */
const PREDIOS = [ // centro (ci, cj), tamanho (a, b), altura, cores [topo, esq, dir], nome, rótulo (onde fica, em px do mundo)
  { id: "ent", ci: 1, cj: 4, a: 3, b: 2.4, h: 46, cor: ["#93c5fd", "#3b82f6", "#1d4ed8"], nome: "ESTAÇÃO ENTRADA", lab: [-192, -30], lcor: "#2563eb" },
  { id: "cpu", ci: 4.5, cj: .5, a: 2.6, b: 2.6, h: 70, cor: ["#c4b5fd", "#8b5cf6", "#6d28d9"], nome: "FÁBRICA CPU", lab: [256, -110], lcor: "#7c3aed" },
  { id: "sai", ci: 8, cj: -3, a: 2.6, b: .4, h: 210, cor: ["#475569", "#334155", "#1e293b"], nome: "TELÃO SAÍDA", lab: [704, -150], lcor: "#16a34a" },
  { id: "ram", ci: 3, cj: 6.5, a: 3.2, b: 1, h: 26, cor: ["#5eead4", "#14b8a6", "#0f766e"], nome: "MESA RAM", lab: [-430, 380], lcor: "#0e7490" },
  { id: "dep", ci: 7.6, cj: 4, a: 2.2, b: 2, h: 64, cor: ["#fcd34d", "#f59e0b", "#b45309"], nome: "DEPÓSITO", lab: [430, 470], lcor: "#b45309" }];
const CAPAC = [[-1, 1], [0, 8.5], [10.5, 5], [12, -1], [6, 8], [2, -3.5], [11, -5], [-1.5, 5.5], [9.5, 1.6], [1, 1.2]];
function engr(x, y, r, a, cor) { g.save(); g.translate(x, y); g.scale(1, .5); g.rotate(a); g.fillStyle = cor; for (let i = 0; i < 10; i++) { g.save(); g.rotate(i * Math.PI / 5); g.fillRect(-r * .14, -r * 1.2, r * .28, r * .4); g.restore(); } g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.arc(0, 0, r * .35, 0, 7); g.fill(); g.restore(); }
function predio(p, t, kh) {
  const i = p.ci - p.a / 2, j = p.cj - p.b / 2, h = Math.max(2, p.h * kh);
  if (p.id === "sai") { // o telão: base e um monitor gigante em pé
    caixaI(i - .1, j - .5, p.a + .2, 1.4, 18 * Math.min(1, kh * 2), ["#94a3b8", "#64748b", "#475569"]);
    caixaI(i + 1.1, j, .4, .4, Math.max(2, 40 * kh), ["#94a3b8", "#64748b", "#475569"], 18);
    if (kh > .2) { const hh = (p.h - 60) * kh; caixaI(i, j, p.a, p.b, hh, p.cor, 58);
      const tela = [IP(i + .14, j + p.b, 72), IP(i + p.a - .14, j + p.b, 72), IP(i + p.a - .14, j + p.b, 44 + hh), IP(i + .14, j + p.b, 44 + hh)];
      const lig = .6 + .4 * Math.sin(t * 3); poly(tela, `rgba(34,197,94,${.55 + .25 * lig})`);
      if (window.TELAO5 && t >= window.TELAO5) { g.save(); const [x, y] = IP(p.ci, j + p.b, 58 + hh / 2); g.translate(x, y); g.transform(1, .5, 0, 1, 0, 0); g.scale(back(seg(t, window.TELAO5, window.TELAO5 + .4)), back(seg(t, window.TELAO5, window.TELAO5 + .4)));
        txt("5", 0, 0, 110, 900, "#fff"); g.restore(); } }
    return; }
  caixaI(i, j, p.a, p.b, h, p.cor);
  if (kh < .7) return;
  if (p.id === "ent") { // teclado no telhado: as teclas são prediozinhos
    for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) { const hi = 10 + 6 * Math.sin(t * 2 + r + q * .7); caixaI(i + .25 + q * .52, j + .25 + r * .66, .42, .5, hi, ["#f8fafc", "#cbd5e1", "#94a3b8"], h); }
    const [x, y] = IP(i + p.a, j + p.b * .5, h * .5); g.fillStyle = "#fde68a"; for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x + 14, y - 10 + n * 2, 4 + 2 * Math.sin(t * 5 + n), 0, 7); g.fill(); }
  }
  if (p.id === "cpu") { // pinos dourados nas bordas, "CPU" no telhado e engrenagens girando
    for (let n = 0; n < 6; n++) { caixaI(i + .2 + n * .4, j + p.b, .18, .22, 8, ["#fde047", "#eab308", "#a16207"]); caixaI(i + p.a, j + .2 + n * .4, .22, .18, 8, ["#fde047", "#eab308", "#a16207"]); }
    caixaI(i + .45, j + .45, p.a - .9, p.b - .9, 10, ["#ddd6fe", "#a78bfa", "#7c3aed"], h);
    noChao(p.ci, p.cj, h + 10, "CPU", 44, 900, "#4c1d95");
    const [x1, y1] = IP(i + p.a * .8, j + p.b * .2, h + 30), [x2, y2] = IP(i + p.a * .25, j + p.b * .8, h + 26);
    engr(x1, y1, 22, t * 2.2, "#f5f3ff"); engr(x2, y2, 16, -t * 3, "#ede9fe");
    for (let n = 0; n < 3; n++) { const f = (t * .6 + n / 3) % 1, [x, y] = IP(i + .4, j + .4, h + 18); g.fillStyle = `rgba(255,255,255,${.7 * (1 - f)})`; g.beginPath(); g.arc(x + f * 20, y - f * 90, 8 + f * 14, 0, 7); g.fill(); } // fumacinha
  }
  if (p.id === "ram") { for (let n = 0; n < 5; n++) caixaI(i + .2 + n * .6, j + .25, .45, .5, 8, ["#1f2937", "#111827", "#030712"], h);
    for (let n = 0; n < 14; n++) { const [x, y] = IP(i + .1 + n * .22, j + p.b, 3); g.fillStyle = "#facc15"; g.fillRect(x - 3, y - 12, 6, 10); } }
  if (p.id === "dep") { caixaI(i + .3, j + .2, .7, .6, 14, ["#d6a36a", "#b07a3c", "#8a5a26"], h); caixaI(i + 1.1, j + .9, .7, .6, 22, ["#d6a36a", "#b07a3c", "#8a5a26"], h);
    const port = [IP(i + .7, j + p.b, 0), IP(i + 1.5, j + p.b, 0), IP(i + 1.5, j + p.b, 38), IP(i + .7, j + p.b, 38)]; poly(port, "#78350f"); }
}
function capacitor(i, j, t, n) { const [x, y] = IP(i, j); g.fillStyle = "rgba(0,0,0,.18)"; g.beginPath(); g.ellipse(x + 6, y + 3, 22, 11, 0, 0, 7); g.fill();
  const cor = n % 2 ? "#2563eb" : "#111827"; g.fillStyle = cor; g.fillRect(x - 18, y - 52, 36, 52); g.beginPath(); g.ellipse(x, y, 18, 9, 0, 0, Math.PI); g.fill();
  g.fillStyle = n % 2 ? "#93c5fd" : "#6b7280"; g.beginPath(); g.ellipse(x, y - 52, 18, 9, 0, 0, 7); g.fill(); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 7, y - 54); g.lineTo(x + 7, y - 50); g.stroke();
  g.fillStyle = n % 2 ? "#bfdbfe" : "#9ca3af"; g.fillRect(x + 8, y - 46, 5, 40); }
function trilhaI(pts, cor, lw) { g.strokeStyle = cor; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); pts.forEach(([i, j], k) => { const [x, y] = IP(i, j); k ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); }
function pulsos(pts, t, vel, cor, n) { // dados viajando pelas trilhas (nunca param)
  const L = []; let tot = 0; for (let k = 0; k < pts.length - 1; k++) { const d = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]); L.push(d); tot += d; }
  for (let m = 0; m < n; m++) { let f = ((t * vel + m / n) % 1) * tot, k = 0; while (k < L.length - 1 && f > L[k]) { f -= L[k]; k++; }
    const u = f / L[k], i = lerp(pts[k][0], pts[k + 1][0], u), j = lerp(pts[k][1], pts[k + 1][1], u), [x, y] = IP(i, j);
    const rg = g.createRadialGradient(x, y, 0, x, y, 18); rg.addColorStop(0, cor); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 18, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
}
const ROTA = [[1, 4], [4.5, .5], [8, -3]];
function cidade(t, kSobe, extra) {
  // fundo: o "espaço" dentro do gabinete, com brilhos
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#0b1a3a"); gr.addColorStop(1, "#122a5c"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const x = hash(i) * W, y = hash(i + 50) * H * .8, a = .3 + .3 * Math.sin(t * 2 + i); g.fillStyle = `rgba(147,197,253,${a})`; g.fillRect(x, y, 3, 3); } g.restore();
  // a placa-mãe: uma ilha flutuante
  caixaI(-2, -6, 16, 16, 34, ["#2f9e6b", "#1f7a52", "#16613f"], -34);
  g.save(); g.globalAlpha = .22; g.strokeStyle = "#d1fae5"; g.lineWidth = 1.5; for (let i = -2; i <= 14; i++) trilhaI([[i, -6], [i, 10]], "#d1fae5", 1.5); for (let j = -6; j <= 10; j++) trilhaI([[-2, j], [14, j]], "#d1fae5", 1.5); g.restore();
  // trilhas douradas: a rota da informação e os ramais
  trilhaI(ROTA, "#a16207", 26); trilhaI(ROTA, "#fbbf24", 16); g.save(); g.setLineDash([10, 14]); g.lineDashOffset = -t * 40; trilhaI(ROTA, "#fff7cc", 3); g.restore();
  trilhaI([[4.5, .5], [4.5, 6.5], [3, 6.5]], "#ca8a04", 8); trilhaI([[4.5, .5], [7.6, .5], [7.6, 4]], "#ca8a04", 8);
  pulsos(ROTA, t, .16, "rgba(250,204,21,.9)", 4); pulsos([[4.5, .5], [4.5, 6.5], [3, 6.5]], t, .22, "rgba(94,234,212,.9)", 2); pulsos([[4.5, .5], [7.6, .5], [7.6, 4]], t, .2, "rgba(252,211,77,.9)", 2);
  // LEDs piscando no chão
  for (let n = 0; n < 12; n++) { const [x, y] = IP(-1 + hash(n + 9) * 14, -5 + hash(n + 19) * 14); g.fillStyle = (Math.floor(t * 3 + n) % 3) ? "rgba(134,239,172,.9)" : "rgba(34,197,94,.35)"; g.beginPath(); g.ellipse(x, y, 6, 3, 0, 0, 7); g.fill(); }
  // tudo o que fica em pé, de trás para a frente
  const obj = [];
  PREDIOS.forEach((p, n) => obj.push([p.ci + p.cj + p.a / 2 + p.b / 2, () => predio(p, t, kSobe(n, p))]));
  CAPAC.forEach(([i, j], n) => obj.push([i + j, () => capacitor(i, j, t, n)]));
  if (extra) extra.forEach(e => obj.push(e));
  obj.sort((a, b) => a[0] - b[0]).forEach(o => o[1]());
}
function rotulo(p, k) { adesivo(fora => { g.font = `800 34px ${F}`; const w = g.measureText(p.nome).width + 50; rr(-w / 2, -32, w, 64, 32); if (fora) return g.stroke(); g.fillStyle = p.lcor; g.fill(); txt(p.nome, 0, 2, 34, 800, "#fff"); }, p.lab[0], p.lab[1], 1, 0, k); }

/* adesivos de "todo computador" */
function celularDes(fora) { rr(-70, -120, 140, 240, 26); if (fora) return g.stroke(); g.fillStyle = NAVY; g.fill(); g.fillStyle = "#60a5fa"; rr(-56, -100, 112, 184, 12); g.fill();
  for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { g.fillStyle = ["#fbbf24", "#f87171", "#34d399", "#a78bfa"][(r + q) % 4]; rr(-44 + q * 32, -84 + r * 34, 24, 24, 6); g.fill(); }
  g.fillStyle = "#cbd5e1"; g.beginPath(); g.arc(0, 104, 8, 0, 7); g.fill(); }
function caixaDes(fora) { g.beginPath(); g.moveTo(-120, 90); g.lineTo(120, 90); g.lineTo(100, -20); g.lineTo(40, -20); g.lineTo(40, -110); g.lineTo(-90, -110); g.lineTo(-90, -20); g.lineTo(-100, -20); g.closePath(); if (fora) return g.stroke();
  g.fillStyle = "#16a34a"; g.fill(); g.fillStyle = "#0f172a"; rr(-76, -96, 104, 50, 8); g.fill(); txt("R$ 5,00", -24, -70, 22, 800, "#86efac");
  for (let r = 0; r < 2; r++) for (let q = 0; q < 4; q++) { g.fillStyle = "#dcfce7"; rr(-86 + q * 44, 0 + r * 30, 34, 22, 5); g.fill(); } g.fillStyle = "#166534"; rr(-110, 64, 220, 22, 6); g.fill(); }

/* ---------- a tela grande dos adesivos (entrada → processamento → saída) ---------- */
function tecladoDes(s) { g.save(); g.scale(s, s); g.fillStyle = "#334155"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-170, -60, 340, 120, 16); g.fill(); g.stroke();
  for (let r = 0; r < 3; r++) for (let q = 0; q < 9; q++) { g.fillStyle = (r === 1 && q === 2) || (r === 0 && q === 8) ? YEL : "#e2e8f0"; rr(-150 + q * 33 + r * 6, -44 + r * 30, 26, 22, 5); g.fill(); } g.restore(); }
function chipDes(s, t) { g.save(); g.scale(s, s); g.fillStyle = "#eab308"; for (let n = 0; n < 6; n++) { const p = -62 + n * 25; g.fillRect(p - 5, -104, 10, 24); g.fillRect(p - 5, 80, 10, 24); g.fillRect(-104, p - 5, 24, 10); g.fillRect(80, p - 5, 24, 10); }
  g.fillStyle = "#6d28d9"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-80, -80, 160, 160, 18); g.fill(); g.stroke(); g.fillStyle = "#c4b5fd"; rr(-52, -52, 104, 104, 10); g.fill(); txt("CPU", 0, 2, 40, 900, "#3b0764");
  g.save(); g.translate(64, -64); g.rotate(t * 2); g.fillStyle = "#fff"; for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * Math.PI / 4); g.fillRect(-4, -26, 8, 10); g.restore(); } g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); g.restore(); g.restore(); }
function monitorDes(s, t, mostra5) { g.save(); g.scale(s, s); g.fillStyle = "#475569"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-20, 60, 40, 40, 6); g.fill(); g.stroke(); rr(-80, 96, 160, 18, 8); g.fill(); g.stroke();
  g.fillStyle = "#1e293b"; rr(-160, -100, 320, 170, 16); g.fill(); g.stroke(); g.fillStyle = "#22c55e"; rr(-144, -86, 288, 142, 8); g.fill();
  if (mostra5) txt("5", 0, -14, 96, 900, "#fff"); g.restore(); }
const CART = [
  { x: 0, cor: "#2563eb", n: "1", tit: "ENTRADA", sub: "a informação chega", ic: (t) => tecladoDes(1) },
  { x: 1150, cor: "#7c3aed", n: "2", tit: "PROCESSAMENTO", sub: "o computador faz a conta", ic: (t) => chipDes(.95, t) },
  { x: 2300, cor: "#16a34a", n: "3", tit: "SAÍDA", sub: "o resultado aparece", ic: (t) => monitorDes(.95, t, true) }];
function cartaoDes(C, t, fora, carimbo) {
  const w = 820, h = 600; rr(-w / 2, -h / 2, w, h, 48); if (fora) return g.stroke();
  g.fillStyle = C.cor; g.fill(); g.fillStyle = "rgba(255,255,255,.12)"; rr(-w / 2 + 16, -h / 2 + 16, w - 32, 150, 36); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(-w / 2 + 84, -h / 2 + 86, 46, 0, 7); g.fill(); txt(C.n, -w / 2 + 84, -h / 2 + 89, 56, 900, C.cor);
  let tam = 92; g.font = `900 ${tam}px ${F}`; const lw0 = g.measureText(C.tit).width; if (lw0 > w - 330) tam = Math.floor(tam * (w - 330) / lw0); g.save(); g.translate(10, -h / 2 + 90); g.font = `900 ${tam}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = tam * .2; g.strokeStyle = NAVY; g.strokeText(C.tit, 0, 0); g.fillStyle = YEL; g.fillText(C.tit, 0, 0); g.restore();
  g.save(); g.translate(0, 20 + Math.sin(t * 2 + C.x) * 6); C.ic(t); g.restore();
  g.fillStyle = "#fff"; rr(-w / 2 + 40, h / 2 - 116, w - 80, 80, 26); g.fill(); txt(C.sub, 0, h / 2 - 74, 40, 800, NAVY);
  // espaço do carimbo (vai ganhar o ✓ quando o 2 + 3 passar por aqui)
  g.save(); g.translate(w / 2 - 76, -h / 2 + 86); if (carimbo > 0) { const z = back(cl(carimbo)); g.scale(z, z); g.rotate(-.2); g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.strokeStyle = "#16a34a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(-22, 0); g.lineTo(-6, 18); g.lineTo(26, -20); g.stroke(); }
  else { g.setLineDash([10, 10]); g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.stroke(); } g.restore();
}
function bilhete(x, y, t, s) { g.save(); g.translate(x, y + Math.sin(t * 3) * 10); g.rotate(-.08 + Math.sin(t * 1.7) * .04); g.scale(s || 1, s || 1);
  g.save(); g.shadowColor = "rgba(30,45,60,.3)"; g.shadowBlur = 24; g.shadowOffsetY = 10; g.fillStyle = "#fff"; rr(-168, -88, 336, 176, 34); g.fill(); g.restore();
  g.fillStyle = YEL; rr(-150, -70, 300, 140, 24); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke();
  g.setLineDash([8, 8]); g.beginPath(); g.moveTo(70, -62); g.lineTo(70, 62); g.stroke(); g.setLineDash([]);
  txt("2 + 3", -36, 4, 64, 900, NAVY); txt("➜", 110, 2, 48, 900, NAVY); g.restore(); }
function telaGrande(t, cam, ks, carimbos) { // ks[n] = quando o cartão n "cola"
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#e9eef4"; g.fillRect(0, 0, W, H);
  const [x, y, z] = cam; aplicaCam(x, y, z, t);
  g.strokeStyle = "rgba(47,58,74,.08)"; g.lineWidth = 2; for (let gx = -1600; gx < 4200; gx += 80) { g.beginPath(); g.moveTo(gx, -1400); g.lineTo(gx, 1400); g.stroke(); } for (let gy = -1400; gy < 1400; gy += 80) { g.beginPath(); g.moveTo(-1600, gy); g.lineTo(4200, gy); g.stroke(); }
  // trilha tracejada entre as paradas
  CART.forEach((C, n) => { if (n === 0) return; const k = seg(t, ks[n] - .2, ks[n] + .3); if (k <= 0) return; g.save(); g.setLineDash([24, 18]); g.lineDashOffset = -t * 50; g.strokeStyle = NAVY; g.lineWidth = 10; g.lineCap = "round";
    const x0 = CART[n - 1].x + 440, x1 = lerp(x0, C.x - 450, eout(k)); g.beginPath(); g.moveTo(x0, 0); g.lineTo(x1, 0); g.stroke(); g.setLineDash([]); if (k > .9) { g.fillStyle = NAVY; g.beginPath(); g.moveTo(x1 + 30, 0); g.lineTo(x1 - 6, -26); g.lineTo(x1 - 6, 26); g.fill(); } g.restore(); });
  CART.forEach((C, n) => { // vaga tracejada esperando o cartão (a regra do jogo: 3 paradas)
    g.save(); g.setLineDash([22, 16]); g.strokeStyle = "rgba(30,42,74,.35)"; g.lineWidth = 6; rr(C.x - 410, -300, 820, 600, 48); g.stroke(); txt(C.n, C.x, 0, 160, 900, "rgba(30,42,74,.12)"); g.restore();
    adesivo(fora => cartaoDes(C, t, fora, carimbos ? carimbos[n] : 0), C.x, 0, 1, [-.03, .02, -.02][n], seg(t, ks[n], ks[n] + .45)); });
  bilhete(-640, -40, t, 1);
}

/* ---------- cena 2: a cidade e as 3 etapas ---------- */
CENAS[2] = { chip: "A CIDADE COMPUTADOR",
  sons() { const s = [[INI[2] + .02, "festa"], [wt(2, "cidade"), "pop"], [wt(2, "celular"), "pop"], [wt(2, "caixa"), "pop"], [wt(2, "etapas") - .2, "whoosh"], [wt(2, "entrada"), "pop"], [wt(2, "processamento"), "pop"], [wt(2, "saída"), "pop"]];
    PREDIOS.forEach((p, n) => s.push([wt(2, "cada") + n * .26, "toque"])); return s; },
  draw(t) {
    const tE = wt(2, "etapas"), tSobe = wt(2, "parece") - .2, tCada = wt(2, "cada");
    const ks = [wt(2, "entrada"), wt(2, "processamento"), wt(2, "saída")];
    const wipe = seg(t, tE - .35, tE + .15);
    if (wipe < 1) {
      const cam = camAt(t, [[INI[2], 224, 120, 2.6], [tSobe + .2, 224, 170, 1.15, "out"], [tCada - .1, 224, 190, .95], [tCada + 1.4, 300, 180, .97], [wt(2, "celular") - .2, 224, 140, .86], [tE, 300, 140, .9]]);
      g.setTransform(1, 0, 0, 1, 0, 0); aplicaCam(cam[0], cam[1], cam[2], t);
      const P = laraPose(t, [[INI[2], "maravilhada"]]);
      cidade(t, (n, p) => back(seg(t, tSobe + Math.hypot(p.ci - 4.5, p.cj - 1.5) * .08, tSobe + .55 + Math.hypot(p.ci - 4.5, p.cj - 1.5) * .08)),
        [[10.6, () => { const [x, y] = IP(5.2, 5.4); lara(x, y - 34, .2, P, t, null, { passo: 0 }); }]]);
      PREDIOS.forEach((p, n) => rotulo(p, seg(t, tCada + n * .26, tCada + n * .26 + .4)));
      adesivo(celularDes, -600, -170, 1, -.12 + Math.sin(t * 1.5) * .04, seg(t, wt(2, "celular"), wt(2, "celular") + .4));
      adesivo(caixaDes, 1020, -190, 1, .1 + Math.sin(t * 1.3) * .04, seg(t, wt(2, "caixa"), wt(2, "caixa") + .4));
      // brilho de chegada (vindo de dentro da tela)
      g.setTransform(1, 0, 0, 1, 0, 0); const fl = 1 - seg(t, INI[2], INI[2] + .5); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${fl})`; g.fillRect(0, 0, W, H); }
    }
    if (wipe > 0) { // a tela grande desliza por cima (corte diagonal)
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const xe = lerp(W + 500, -500, eio(wipe)); g.beginPath(); g.moveTo(xe, 0); g.lineTo(W + 600, 0); g.lineTo(W + 600, H); g.lineTo(xe - 400, H); g.closePath(); g.clip();
      const cam = camAt(t, [[tE - .35, 380, 30, .74], [ks[0] + .2, 300, 30, .78], [ks[1] + .1, 1150, 30, .78], [ks[2] + .1, 1950, 30, .78], [FIMC[2] + .4, 1100, 40, .57]]);
      telaGrande(t, cam, ks, null); g.restore();
      if (wipe < 1) { g.setTransform(1, 0, 0, 1, 0, 0); const xe = lerp(W + 500, -500, eio(wipe)); g.strokeStyle = "#fff"; g.lineWidth = 18; g.beginPath(); g.moveTo(xe, 0); g.lineTo(xe - 400, H); g.stroke(); }
    }
  } };

/* cenas 3 a 14: virão depois da aprovação da amostra */
for (let k = 3; k < NC; k++) CENAS[k] = { chip: "", draw(t) { g.fillStyle = "#0b1a3a"; g.fillRect(0, 0, W, H); txt("cena " + k, 960, 500, 60, 800, "#fff"); } };

/* ============================ quadro ============================ */
window.renderAt = async t => {
  t = Math.min(t, FIM - .001);
  let k = 0; for (let i = 0; i < NC; i++) if (t >= INI[i]) k = i;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.setLineDash([]);
  CENAS[k].draw(t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.setLineDash([]);
  etapa(t, CENAS[k].chip, INI[k] + .15);
  selo(t); legenda(t);
};
window.listaSons = () => { const s = []; CENAS.forEach(C => C.sons && C.sons().forEach(x => s.push(x))); return s.sort((a, b) => a[0] - b[0]); };

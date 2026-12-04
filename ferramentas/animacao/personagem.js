/* ============================================================================
   🎭 PERSONAGEM COM EMOÇÕES ATUADAS (técnica do ClaudeAnimationBase, sem o boneco do kit)
   - Cada mudança de emoção tem: ANTECIPAÇÃO (encolhe e aperta os olhos ~0,3 s antes),
     REAÇÃO (estica, pulinho, os olhos abrem) e ACOMODAÇÃO (passa do ponto e volta).
   - Cada emoção tem o seu movimento próprio: o personagem NUNCA fica parado.
   - Os olhos lideram; o cabelo e os braços chegam depois (acompanhamento).
   - Braços nunca iguais ao mesmo tempo (sem "gêmeos"): cada braço tem a sua pose.

   Uso:
     const LARA = { camisa: "#8b5cf6", cabelo: "#5a2e17", tipo: "longo", enfeite: "estrela" };
     const P = pose(t, [[t0, "foco"], [t1, "surpresa"], [t2, "curiosa"]]);   // a "partitura" das emoções
     personagem(LARA, x, y, escala, P, t, "corpo");   // cabelo, tronco e cabeça
     ... desenhe a mesa / o teclado aqui (o que fica ENTRE o corpo e as mãos) ...
     personagem(LARA, x, y, escala, P, t, "bracos");  // braços e mãos por cima
     personagem(LARA, x, y, escala, P, t, null, { passo: 0 });   // corpo inteiro, com pernas
   A origem (x, y) é a CINTURA. Altura da cabeça ao quadril ≈ 390 × escala; com pernas, +170 × escala.
   Emoções prontas: foco, surpresa, curiosa, pensando, animada, maravilhada, feliz, orgulhosa,
   triste, preocupada, assustada, confusa, explicando. Para criar outra: copie uma linha de POSES.
   ============================================================================ */
const PELE = "#f1c7a0";
const POSES = {
  //            olho = abertura (1 normal) · pup = pupila · ox/oy = para onde olha (-1..1) · sob = sobrancelha sobe · ang = sobrancelha franze (+) ou se aflige (−)
  //            boca: sorri | riso | uau | hmm | triste | ondulada · bd/be = braço direito/esquerdo [ombro, cotovelo] · incl = cabeça inclina · fr = corpo vai para a frente
  foco:       { olho: .9, pup: 1, ox: -.8, oy: .5, sob: 0, ang: .12, boca: "sorri", abre: .4, bd: [.15, -.61], be: [.15, -.61], incl: -.04, fr: 0 },
  surpresa:   { olho: 1.5, pup: .62, ox: -.2, oy: -.1, sob: 1, ang: -.1, boca: "uau", abre: 1, bd: [.9, -3.57], be: [.9, -3.57], incl: 0, fr: -12 },
  curiosa:    { olho: 1.05, pup: 1, ox: -1, oy: .1, sob: .5, ang: .25, boca: "hmm", abre: .5, bd: [1.4, -3.82], be: [.15, -.61], incl: -.13, fr: 16, sobD: 1.1 },
  pensando:   { olho: .95, pup: 1, ox: .6, oy: -.8, sob: .3, ang: .1, boca: "hmm", abre: .4, bd: [1.4, -3.82], be: [.3, .2], incl: .08, fr: 0, sobD: .8 },
  animada:    { olho: 1.15, pup: 1.1, ox: .2, oy: -.2, sob: .7, ang: -.15, boca: "riso", abre: 1, bd: [2.6, .54], be: [.5, -.4], incl: .06, fr: -4 },
  maravilhada:{ olho: 1.3, pup: 1.15, ox: 0, oy: -.4, sob: .8, ang: -.1, boca: "riso", abre: .7, bd: [.6, .3], be: [.6, .3], incl: 0, fr: 0 },
  feliz:      { olho: 1, pup: 1, ox: 0, oy: 0, sob: .4, ang: 0, boca: "riso", abre: .8, bd: [.4, .2], be: [.4, .2], incl: 0, fr: 0, felizes: 1 },
  orgulhosa:  { olho: .75, pup: 1, ox: 0, oy: 0, sob: .3, ang: .05, boca: "sorri", abre: .6, bd: [.6, -1.24], be: [.6, -1.24], incl: .06, fr: -6 },
  triste:     { olho: .75, pup: 1, ox: 0, oy: .6, sob: .2, ang: -.35, boca: "triste", abre: .5, bd: [.08, .05], be: [.1, .08], incl: -.08, fr: 6 },
  preocupada: { olho: 1.05, pup: .9, ox: -.3, oy: 0, sob: .6, ang: -.3, boca: "ondulada", abre: .5, bd: [.35, -.9], be: [.38, -.95], incl: .04, fr: 4 },
  assustada:  { olho: 1.5, pup: .5, ox: 0, oy: 0, sob: 1, ang: -.35, boca: "uau", abre: .55, bd: [.9, -3.57], be: [.9, -3.57], incl: 0, fr: -16 },
  confusa:    { olho: 1, pup: 1, ox: .4, oy: -.2, sob: -.2, ang: .1, boca: "ondulada", abre: .5, bd: [2.2, -4.94], be: [.2, .1], incl: .1, fr: 0, sobD: 1.1 },
  explicando: { olho: 1, pup: 1, ox: .9, oy: 0, sob: .4, ang: 0, boca: "riso", abre: .5, bd: [1.6, .1], be: [.3, .1], incl: .03, fr: 0 } };
const NUM_POSE = ["olho", "pup", "ox", "oy", "sob", "ang", "abre", "incl", "fr"];
/** estado do personagem no tempo t, dada a "partitura" de emoções [[t, emoção], ...] */
function pose(t, keys) {
  let i = 0; for (let n = 0; n < keys.length; n++) if (t >= keys[n][0]) i = n;
  const cur = POSES[keys[i][1]], prev = POSES[keys[Math.max(0, i - 1)][1]], tc = keys[i][0], nxt = keys[i + 1];
  const take = i > 0 ? seg(t, tc, tc + .45) : 1, kb = i > 0 ? back(take) : 1, ant = nxt ? seg(t, nxt[0] - .3, nxt[0]) : 0;
  const P = { emo: keys[i][1], desde: t - tc, take, ant };
  NUM_POSE.forEach(n => P[n] = lerp(prev[n] || 0, cur[n] || 0, kb));
  P.sobD = lerp(prev.sobD != null ? prev.sobD : prev.sob, cur.sobD != null ? cur.sobD : cur.sob, kb);
  P.boca = take < .25 ? prev.boca : cur.boca; P.felizes = take < .25 ? prev.felizes : cur.felizes;
  P.bd = [lerp(prev.bd[0], cur.bd[0], kb), lerp(prev.bd[1], cur.bd[1], kb)]; P.be = [lerp(prev.be[0], cur.be[0], kb), lerp(prev.be[1], cur.be[1], kb)];
  // corpo: antecipação (encolhe, aperta os olhos) e reação (estica, pulinho, acomoda com "passa e volta")
  P.sx = 1; P.sy = 1; P.dy = 0; P.rot = 0;
  P.sy *= 1 - .08 * eout(ant); P.sx *= 1 + .05 * eout(ant); P.olho *= 1 - .75 * eout(ant);
  if (take < 1) { const k = take, est = Math.sin(k * Math.PI * 2.2) * Math.pow(1 - k, 1.4) * .14; P.dy -= Math.sin(k * Math.PI) * 26; P.sy *= 1 + est; P.sx *= 1 - est * .6; if (k < .25) P.olho *= .3 + 2.8 * k; }
  // movimento próprio de cada emoção (nunca parado)
  const e = P.emo; P.respira = Math.sin(t * 2.4) * .012;
  if (e === "foco") { P.tecla = 1; P.incl += Math.sin(t * 1.3) * .02; P.oy += Math.sin(t * 2) * .1; }
  if (e === "surpresa") { P.dy += Math.sin(t * 31) * 1.6; P.rot = Math.sin(t * 2) * .01; }
  if (e === "assustada") { P.dy += Math.sin(t * 37) * 3; P.rot = Math.sin(t * 29) * .012; }
  if (e === "curiosa" || e === "pensando") { P.incl += Math.sin(t * 1.4) * .05; P.ox += Math.sin(t * .9) * .15; P.bd[1] += Math.sin(t * 5) * .08; }
  if (e === "animada") { const h = Math.abs(Math.sin(t * Math.PI * 2.1)); P.dy -= h * 14; P.bd[0] += Math.sin(t * 9) * .12; P.bd[1] += Math.sin(t * 9 + 1) * .15; }
  if (e === "maravilhada") { P.ox = Math.sin(t * .8) * .9; P.incl += Math.sin(t * .8) * .06; P.dy -= Math.abs(Math.sin(t * 2.2)) * 6; }
  if (e === "feliz") { const h = Math.abs(Math.sin(t * Math.PI * 1.6)); P.dy -= h * 16; P.bd[0] = 2.4 + Math.sin(t * 8) * .2; P.be[0] = 2.4 - Math.sin(t * 8) * .2; P.bd[1] = .4; P.be[1] = .4; }
  if (e === "orgulhosa") { P.dy -= Math.abs(Math.sin(t * 1.8)) * 5; P.incl += Math.sin(t * 1.1) * .03; }
  if (e === "triste") { P.dy += 6 + Math.sin(t * 1.1) * 3; P.incl += Math.sin(t * .7) * .03; }
  if (e === "preocupada") { P.ox += Math.sin(t * 3.1) * .35; P.dy += Math.sin(t * 13) * 1.2; }
  if (e === "confusa") { P.bd[1] += Math.sin(t * 14) * .18; P.ox = Math.sin(t * 1.3) * .7; P.incl += Math.sin(t * 1.3) * .05; }
  if (e === "explicando") { P.bd[0] += Math.sin(t * 2.2) * .08; P.dy -= Math.abs(Math.sin(t * 2.4)) * 4; }
  // piscadas naturais (fora do susto)
  if (e !== "surpresa" && e !== "assustada") { const per = 3.3, ph = (t + hash(Math.floor(t / per)) * 1.2) % per; if (ph < .13) P.olho *= Math.abs(ph - .065) / .065 * .9 + .05; }
  P.velCabelo = (take < 1 ? Math.cos(take * Math.PI * 2.2) * (1 - take) : 0) + Math.sin(t * 2.1) * .15;
  return P;
}
function linhaGrossa(x0, y0, x1, y1, cor, lw) { g.lineCap = "round"; g.strokeStyle = NAVY; g.lineWidth = lw + 9; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = cor; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
function bracoP(cfg, lado, a1, a2, tecla, t) {
  const sx = 82 * lado, sy = -165, L = 90; const A1 = a1 * lado, A2 = (a1 + a2) * lado;
  const ex = sx + Math.sin(A1) * L, ey = sy + Math.cos(A1) * L; let hx = ex + Math.sin(A2) * L, hy = ey + Math.cos(A2) * L;
  if (tecla) hy -= Math.max(0, Math.sin(t * 15 + (lado > 0 ? 0 : 1.7))) * 14 * tecla;   // digitando: as mãos alternam
  linhaGrossa(ex, ey, hx, hy, cfg.pele || PELE, 30); linhaGrossa(sx, sy, ex, ey, cfg.camisa, 40);
  g.fillStyle = cfg.pele || PELE; g.strokeStyle = NAVY; g.lineWidth = 4.5; g.beginPath(); g.arc(hx, hy, 21, 0, 7); g.fill(); g.stroke();
}
/** desenha o personagem. cfg = { camisa, cabelo, tipo: "longo"|"curto", pele, calca, enfeite: "estrela"|null } */
function personagem(cfg, x, y, s, P, t, parte, pernas) {
  const pele = cfg.pele || PELE, cab = cfg.cabelo || "#5a2e17";
  g.save(); g.translate(x, y + P.dy * s); g.rotate(P.rot || 0); g.scale(s * P.sx, s * P.sy * (1 + (P.respira || 0)));
  if (parte !== "bracos") {
    if (pernas) { const pk = pernas.passo || 0; linhaGrossa(-30, -10, -34 - pk * 18, 150, cfg.calca || "#1e3a8a", 40); linhaGrossa(30, -10, 34 + pk * 18, 150, cfg.calca || "#1e3a8a", 40);
      g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-74 - pk * 18, 140, 58, 30, 14); g.fill(); g.stroke(); rr(16 + pk * 18, 140, 58, 30, 14); g.fill(); g.stroke(); }
    g.fillStyle = cab; g.strokeStyle = NAVY; g.lineWidth = 5;
    if (cfg.tipo !== "curto") { const sw = (P.velCabelo || 0) * 10; // cabelo de trás (balança atrasado)
      g.beginPath(); g.moveTo(-98, -300); g.bezierCurveTo(-118, -220, -112 + sw, -150, -94 + sw * 1.4, -120); g.lineTo(-52, -140); g.lineTo(52, -140); g.lineTo(94 + sw * 1.4, -120); g.bezierCurveTo(112 + sw, -150, 118, -220, 98, -300); g.closePath(); g.fill(); g.stroke(); }
    // tronco
    g.fillStyle = cfg.camisa; g.beginPath(); g.moveTo(-80, 20); g.lineTo(-76, -140); g.quadraticCurveTo(-80, -178, -40, -182); g.lineTo(40, -182); g.quadraticCurveTo(80, -178, 76, -140); g.lineTo(80, 20); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-26, -182); g.lineTo(0, -150); g.lineTo(26, -182); g.closePath(); g.fill(); g.stroke();
    if (cfg.enfeite === "estrela") estrela(40, -110, 16, 0);
    // pescoço e cabeça
    g.fillStyle = pele; rr(-20, -212, 40, 36, 8); g.fill();
    g.save(); g.translate(0, -205); g.rotate(P.incl || 0); g.translate((P.fr || 0) * .3, 0); g.translate(0, 205);
    g.fillStyle = pele; g.beginPath(); g.arc(0, -292, 92, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "rgba(240,110,120,.45)"; g.beginPath(); g.ellipse(-58, -258, 16, 10, 0, 0, 7); g.ellipse(58, -258, 16, 10, 0, 0, 7); g.fill();
    const ox = (P.ox || 0) * 8, oy = (P.oy || 0) * 7;
    [-34, 34].forEach(ex => {
      if (P.felizes) { g.strokeStyle = NAVY; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.arc(ex, -284, 17, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; }
      const ry = 25 * Math.max(.05, P.olho);
      g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(ex, -290, 21, ry, 0, 0, 7); g.fill(); g.stroke();
      if (P.olho > .25) { g.save(); g.beginPath(); g.ellipse(ex, -290, 21, ry, 0, 0, 7); g.clip();
        g.fillStyle = "#2b1a12"; g.beginPath(); g.arc(ex + ox, -290 + oy, 12 * P.pup, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(ex + ox + 4, -294 + oy, 4, 0, 7); g.fill(); g.restore(); } });
    // sobrancelhas (ang > 0 franze = foco/bravo; ang < 0 aflige = triste/susto). Conferir sempre de perto!
    g.strokeStyle = "#3b1e0e"; g.lineWidth = 8; g.lineCap = "round";
    [[-34, -1, P.sob], [34, 1, P.sobD]].forEach(([bx, ld, sb]) => { const by = -330 - sb * 16 - (P.olho > 1.2 ? 6 : 0); g.save(); g.translate(bx, by); g.rotate(-(P.ang || 0) * ld); g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.stroke(); g.restore(); });
    g.strokeStyle = "#b9785a"; g.lineWidth = 4; g.beginPath(); g.arc(0, -266, 6, .1 * Math.PI, .9 * Math.PI); g.stroke();
    const ab = P.abre || 0; g.strokeStyle = "#7a2e1e"; g.fillStyle = "#7a2e1e"; g.lineWidth = 5;
    if (P.boca === "sorri") { g.beginPath(); g.arc(0, -252, 18, .18 * Math.PI, .82 * Math.PI); g.stroke(); }
    else if (P.boca === "uau") { g.beginPath(); g.ellipse(0, -236, 15, 20 * (.6 + .4 * ab), 0, 0, 7); g.fill(); g.fillStyle = "#f87171"; g.beginPath(); g.ellipse(0, -226, 8, 5, 0, 0, 7); g.fill(); }
    else if (P.boca === "hmm") { g.beginPath(); g.moveTo(-14, -240); g.quadraticCurveTo(4, -246, 18, -238); g.stroke(); }
    else if (P.boca === "triste") { g.beginPath(); g.arc(0, -224, 18, 1.2 * Math.PI, 1.8 * Math.PI); g.stroke(); }
    else if (P.boca === "ondulada") { g.beginPath(); for (let xx = -18; xx <= 18; xx += 2) g.lineTo(xx, -240 + Math.sin(xx * .35 + t * 5) * 3.5); g.stroke(); }
    else { g.beginPath(); g.moveTo(-28, -248); g.quadraticCurveTo(0, -246 + 38 * ab, 28, -248); g.closePath(); g.fill(); g.fillStyle = "#f87171"; g.beginPath(); g.ellipse(0, -238 + 10 * ab, 11, 6 * ab, 0, 0, 7); g.fill(); }
    // franja (cobre todo o alto da cabeça)
    g.fillStyle = cab; g.strokeStyle = NAVY; g.lineWidth = 5;
    if (cfg.tipo === "curto") { g.beginPath(); g.arc(0, -292, 97, Math.PI + .25, 2 * Math.PI - .25); g.quadraticCurveTo(70, -350, 40, -340); g.quadraticCurveTo(20, -362, -6, -342); g.quadraticCurveTo(-36, -364, -60, -340); g.quadraticCurveTo(-84, -336, -90, -318); g.closePath(); g.fill(); g.stroke();
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * 30, -378 + Math.abs(i) * 6, 20, 0, 7); g.fill(); } }
    else { g.beginPath(); g.arc(0, -292, 97, Math.PI + .1, 2 * Math.PI - .1); g.quadraticCurveTo(78, -330, 44, -326); g.quadraticCurveTo(14, -342, -12, -322); g.quadraticCurveTo(-48, -342, -74, -312); g.quadraticCurveTo(-90, -300, -96, -282); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = YEL; g.beginPath(); g.ellipse(60, -352, 16, 10, -.5, 0, 7); g.fill(); g.stroke(); }
    g.restore();
  }
  if (parte !== "corpo") { bracoP(cfg, -1, P.be[0], P.be[1], P.tecla, t); bracoP(cfg, 1, P.bd[0], P.bd[1], P.tecla, t); }
  g.restore();
}
/** onde fica a cabeça (para pôr marcas !, ?, balões) — em coordenadas do mundo */
const cabecaDe = (x, y, s) => [x, y - 292 * s];

/* ============================================================================
   6º ano · M2 — cenas 0 e 3 a 14 (seguindo o MAPA.md aprovado em 03/12/2026)
   ============================================================================ */

/* ---------- a regra do jogo: os 3 carimbos da viagem ---------- */
const CARIMBO = [wt(3, "embarcaram"), wt(5, "cinco"), wt(6, "surgiu")];
const carimboK = (n, t) => seg(t, CARIMBO[n], CARIMBO[n] + .4);
window.TELAO5 = wt(6, "cinco");
/** os 3 mini cartões no alto da tela, ganhando o ✓ (aparece nas cenas da cidade) */
function hudViagem(t, k) {
  if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = cl(k);
  ["ENTRADA", "PROCESSAMENTO", "SAÍDA"].forEach((nome, n) => { const C = CART[n], x = 700 + n * 260, y = 190 - (1 - eout(cl(k))) * 40, ck = carimboK(n, t);
    g.save(); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 14; g.fillStyle = "#fff"; rr(x - 122, y - 36, 244, 72, 36); g.fill(); g.restore();
    g.fillStyle = C.cor; rr(x - 114, y - 28, 228, 56, 28); g.fill(); txt(nome, x - 14, y + 2, nome.length > 9 ? 19 : 26, 900, "#fff");
    g.fillStyle = "#fff"; g.beginPath(); g.arc(x + 88, y, 20, 0, 7); g.fill();
    if (ck > 0) { g.save(); g.translate(x + 88, y); const z = back(cl(ck)); g.scale(z, z); g.strokeStyle = "#16a34a"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-2, 8); g.lineTo(11, -9); g.stroke(); g.restore(); }
    else { g.save(); g.setLineDash([4, 4]); g.strokeStyle = C.cor; g.lineWidth = 3; g.beginPath(); g.arc(x + 88, y, 13, 0, 7); g.stroke(); g.restore(); } });
  for (let n = 0; n < 2; n++) { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(824 + n * 260, 180); g.lineTo(838 + n * 260, 190); g.lineTo(824 + n * 260, 200); g.fill(); }
  g.restore();
}

/* ---------- o trem da informação (isométrico) ---------- */
const PARADAS = [0, .5, 1];
function tremI(u, t, carga) { // u = 0 (Entrada) … .5 (Fábrica) … 1 (Telão)
  const est = PARADAS.some(p => Math.abs(u - p) < .07); if (est) return;   // dentro da estação: escondido pelo prédio
  [[u, "#ef4444", "#b91c1c", "#7f1d1d", true], [u - .07, "#3b82f6", "#1d4ed8", "#1e3a8a", false]].forEach(([uu, c1, c2, c3, loc]) => {
    if (PARADAS.some(p => Math.abs(uu - p) < .07) || uu < 0) return;
    const [i, j] = noCaminho(ROTA, uu); caixaI(i - .32, j - .26, .64, .52, 30, [c1, c2, c3], 6);
    const [x, y] = IP(i, j, 36);
    if (loc) { g.fillStyle = "#1e293b"; g.fillRect(x - 8, y - 34, 16, 26); for (let n = 0; n < 3; n++) { const f = (t * 1.6 + n / 3) % 1; g.fillStyle = `rgba(255,255,255,${.75 * (1 - f)})`; g.beginPath(); g.arc(x - f * 30, y - 40 - f * 60, 7 + f * 12, 0, 7); g.fill(); } }
    else if (carga) { carga.forEach((s, n) => { const xx = x - 30 + n * 30, yy = y - 14 + Math.sin(t * 8 + n) * 3; g.fillStyle = s === "5" ? "#22c55e" : YEL; g.strokeStyle = NAVY; g.lineWidth = 3; g.beginPath(); g.arc(xx, yy, 15, 0, 7); g.fill(); g.stroke(); txt(s, xx, yy + 1, 20, 900, NAVY); }); }
  });
}
/* a Lara pequena dentro da cidade (corpo inteiro) */
function laraCidade(i, j, P, t, s) { const [x, y] = IP(i, j); lara(x, y - 34 * (s || .2) / .2, s || .2, P, t, null, { passo: 0 }); }
/* cidade já pronta (prédios em pé) com extras ordenados por profundidade */
const todosEmPe = () => 1;

/* ---------- desenhos dos adesivos (cada um centrado em 0, 0; "fora" = só o contorno para a borda branca) ---------- */
const DES = {
  teclado(f) { if (f) { rr(-180, -70, 360, 140, 18); return g.stroke(); } tecladoDes(1); },
  mouse(f) { g.beginPath(); g.ellipse(0, 0, 70, 105, 0, 0, 7); if (f) return g.stroke(); g.fillStyle = "#e2e8f0"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); g.beginPath(); g.moveTo(0, -105); g.lineTo(0, -20); g.moveTo(-70, -20); g.lineTo(70, -20); g.stroke(); g.fillStyle = "#94a3b8"; rr(-8, -80, 16, 34, 8); g.fill(); },
  microfone(f) { rr(-50, -120, 100, 150, 50); if (f) { g.stroke(); rr(-80, 40, 160, 90, 20); return g.stroke(); } g.fillStyle = "#64748b"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke();
    for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-40, -90 + n * 28); g.lineTo(40, -90 + n * 28); g.strokeStyle = "#cbd5e1"; g.lineWidth = 4; g.stroke(); }
    g.strokeStyle = NAVY; g.lineWidth = 8; g.beginPath(); g.arc(0, -10, 72, .1 * Math.PI, .9 * Math.PI); g.stroke(); g.beginPath(); g.moveTo(0, 62); g.lineTo(0, 110); g.stroke(); rr(-50, 104, 100, 18, 9); g.fillStyle = NAVY; g.fill(); },
  camera(f) { g.beginPath(); g.arc(0, -20, 95, 0, 7); if (f) { g.stroke(); rr(-70, 80, 140, 40, 14); return g.stroke(); } g.fillStyle = "#1e293b"; g.fill(); g.fillStyle = "#334155"; g.beginPath(); g.arc(0, -20, 60, 0, 7); g.fill();
    g.fillStyle = "#38bdf8"; g.beginPath(); g.arc(0, -20, 34, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(-12, -32, 10, 0, 7); g.fill(); g.fillStyle = "#ef4444"; g.beginPath(); g.arc(60, -88, 9, 0, 7); g.fill(); g.fillStyle = "#475569"; rr(-70, 80, 140, 40, 14); g.fill(); },
  leitor(f) { g.beginPath(); g.moveTo(-130, -70); g.lineTo(110, -90); g.lineTo(130, -20); g.lineTo(-20, 0); g.lineTo(-40, 120); g.lineTo(-110, 120); g.lineTo(-90, 0); g.lineTo(-140, -10); g.closePath(); if (f) return g.stroke();
    g.fillStyle = "#f59e0b"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); g.fillStyle = "#1e293b"; rr(60, -84, 60, 62, 8); g.fill(); g.fillStyle = "#ef4444"; rr(116, -70, 10, 36, 4); g.fill(); },
  gabinete(f) { rr(-110, -170, 220, 340, 22); if (f) return g.stroke(); g.fillStyle = "#334155"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke();
    g.fillStyle = "#0f172a"; rr(-80, -140, 160, 230, 12); g.fill(); g.fillStyle = "#16a34a"; rr(-66, -126, 132, 200, 8); g.fill(); g.fillStyle = "#7c3aed"; rr(-30, -80, 60, 60, 8); g.fill(); g.strokeStyle = YEL; g.lineWidth = 6; rr(-40, -90, 80, 80, 12); g.stroke();
    g.fillStyle = "#22c55e"; g.beginPath(); g.arc(0, 130, 12, 0, 7); g.fill(); },
  caixaSom(f) { rr(-90, -140, 180, 280, 24); if (f) return g.stroke(); g.fillStyle = "#1e293b"; g.fill(); g.fillStyle = "#475569"; g.beginPath(); g.arc(0, -60, 40, 0, 7); g.fill(); g.beginPath(); g.arc(0, 50, 62, 0, 7); g.fill(); g.fillStyle = "#94a3b8"; g.beginPath(); g.arc(0, 50, 22, 0, 7); g.arc(0, -60, 14, 0, 7); g.fill(); },
  impressora(f) { rr(-150, -60, 300, 140, 24); if (f) { g.stroke(); rr(-90, -150, 180, 100, 8); return g.stroke(); } g.fillStyle = "#f8fafc"; rr(-90, -150, 180, 110, 8); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke();
    g.fillStyle = "#64748b"; rr(-150, -60, 300, 140, 24); g.fill(); g.stroke(); g.fillStyle = "#0f172a"; rr(-110, 30, 220, 16, 8); g.fill(); g.fillStyle = "#22c55e"; g.beginPath(); g.arc(110, -24, 9, 0, 7); g.fill(); },
  fone(f) { g.lineWidth = f ? 52 : 24; g.lineCap = "round"; g.strokeStyle = f ? "#fff" : NAVY; g.beginPath(); g.arc(0, 10, 120, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); if (f) { rr(-160, -10, 80, 130, 30); g.stroke(); rr(80, -10, 80, 130, 30); return g.stroke(); }
    g.fillStyle = "#ef4444"; rr(-160, -10, 80, 130, 30); g.fill(); rr(80, -10, 80, 130, 30); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; rr(-160, -10, 80, 130, 30); g.stroke(); rr(80, -10, 80, 130, 30); g.stroke(); },
  hd(f) { rr(-120, -150, 240, 300, 20); if (f) return g.stroke(); g.fillStyle = "#94a3b8"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); g.fillStyle = "#cbd5e1"; g.beginPath(); g.arc(0, -20, 90, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#64748b"; g.beginPath(); g.arc(0, -20, 18, 0, 7); g.fill();
    g.strokeStyle = "#1e293b"; g.lineWidth = 12; g.beginPath(); g.moveTo(90, 110); g.lineTo(20, 10); g.stroke(); },
  ssd(f) { rr(-150, -100, 300, 200, 20); if (f) return g.stroke(); g.fillStyle = "#1d4ed8"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); g.fillStyle = "#dbeafe"; rr(-120, -70, 170, 60, 8); g.fill(); txt("SSD", -35, -38, 40, 900, NAVY); for (let n = 0; n < 4; n++) { g.fillStyle = "#0f172a"; rr(-120 + n * 62, 20, 48, 48, 6); g.fill(); } },
  pendrive(f) { rr(-60, -60, 120, 210, 24); if (f) { g.stroke(); rr(-40, -140, 80, 90, 6); return g.stroke(); } g.fillStyle = "#cbd5e1"; rr(-40, -140, 80, 90, 6); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); g.fillStyle = NAVY; g.fillRect(-20, -120, 14, 14); g.fillRect(6, -120, 14, 14);
    g.fillStyle = "#16a34a"; rr(-60, -60, 120, 210, 24); g.fill(); g.stroke(); },
  cartao(f) { g.beginPath(); g.moveTo(-90, -130); g.lineTo(50, -130); g.lineTo(90, -90); g.lineTo(90, 130); g.lineTo(-90, 130); g.closePath(); if (f) return g.stroke(); g.fillStyle = "#0f172a"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke();
    for (let n = 0; n < 6; n++) { g.fillStyle = "#eab308"; rr(-70 + n * 24, -116, 14, 36, 4); g.fill(); } g.fillStyle = "#f8fafc"; rr(-70, -40, 140, 120, 10); g.fill(); txt("SD", 0, 22, 54, 900, NAVY); },
  computador(f) { rr(-200, -150, 400, 260, 26); if (f) { g.stroke(); rr(-80, 100, 160, 70, 10); return g.stroke(); } g.fillStyle = "#475569"; rr(-30, 100, 60, 50, 6); g.fill(); rr(-100, 140, 200, 24, 12); g.fill();
    g.fillStyle = "#1e293b"; rr(-200, -150, 400, 260, 26); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); g.fillStyle = "#38bdf8"; rr(-176, -126, 352, 212, 14); g.fill(); g.fillStyle = "#e0f2fe"; rr(-120, -90, 240, 140, 10); g.fill(); g.fillStyle = "#3b82f6"; rr(-120, -90, 240, 28, 10); g.fill(); g.fillStyle = "#94a3b8"; for (let n = 0; n < 3; n++) rr(-100, -44 + n * 28, 160 - n * 30, 12, 6), g.fill(); },
  papel(f) { rr(-70, -90, 140, 180, 12); if (f) return g.stroke(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); for (let n = 0; n < 5; n++) { g.fillStyle = n ? "#94a3b8" : "#3b82f6"; rr(-48, -64 + n * 26, n ? 96 : 70, 10, 5); g.fill(); } },
  energia(f) { g.beginPath(); g.arc(0, 0, 110, 0, 7); if (f) return g.stroke(); g.fillStyle = "#1e293b"; g.fill(); g.strokeStyle = "#f87171"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.arc(0, 8, 56, -Math.PI * .3, Math.PI * 1.3); g.stroke(); g.beginPath(); g.moveTo(0, -60); g.lineTo(0, 4); g.stroke(); },
  urna(f) { rr(-200, -130, 400, 260, 24); if (f) return g.stroke(); g.fillStyle = "#d6d3d1"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; g.stroke(); g.fillStyle = "#0f172a"; rr(-180, -110, 200, 150, 10); g.fill();
    for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { g.fillStyle = "#1e293b"; rr(50 + q * 46, -104 + r * 46, 36, 36, 6); g.fill(); } g.fillStyle = "#22c55e"; rr(50, 80, 128, 34, 8); g.fill(); g.fillStyle = "#f8fafc"; rr(-170, 60, 90, 40, 6); g.fill(); }
};
/** um adesivo de peça com o nome embaixo (o nome é parte do adesivo) */
function pecaAdesivo(nome, des, x, y, s, rot, k, cor) {
  const m = g.getTransform(); g.font = `800 40px ${F}`; const lw = g.measureText(nome).width + 56;
  const kz = zonaLivre(m.a * x + m.e, m.d * (y + 195 * s) + m.f, lw / 2 * s * m.a, 40 * s * m.a);
  adesivo(fora => { if (fora) { DES[des](true); if (kz > .02) { g.save(); g.globalAlpha = kz; rr(-lw / 2, 160, lw, 68, 34); g.stroke(); g.restore(); } return; }
    DES[des](false); if (kz <= .02) return; g.save(); g.globalAlpha = kz; g.fillStyle = cor || NAVY; rr(-lw / 2, 160, lw, 68, 34); g.fill(); txt(nome, 0, 195, 40, 800, "#fff"); g.restore(); }, x, y, s, rot, k);
}
/** chip de etapa "E", "P" ou "S" que acende */
function chipEtapa(letra, x, y, on, cor) { g.save(); g.translate(x, y); const z = 1 + .25 * Math.sin(Math.PI * cl(on * 2.5)) * (on < .4 ? 1 : 0); g.scale(z, z);
  g.fillStyle = on > 0 ? cor : "#cbd5e1"; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 6; g.stroke(); txt(letra, 0, 2, 40, 900, on > 0 ? "#fff" : "#64748b"); g.restore(); }
const COR_E = "#2563eb", COR_P = "#7c3aed", COR_S = "#16a34a";

/* ============================================================================
   CENA 0 — ABERTURA de Oscar: a cidade acende no escuro, o trem do 2 + 3 cruza a rota
   ============================================================================ */
CENAS[0] = { chip: "",
  sons() { return [[.02, "whoosh"], [wt(0, "entrada"), "pop"], [wt(0, "processamento"), "pop"], [wt(0, "saida"), "pop"], [wt(0, "viagem"), "festa"]]; },
  draw(t) {
    const [cx, cy, z] = camAt(t, [[0, 256, 160, 1.7], [3.2, 230, 190, 1.0], [FIMC[0], 230, 200, .9, "out"]]);
    g.setTransform(1, 0, 0, 1, 0, 0); aplicaCam(cx, cy, z, t);
    const P = pose(t, [[0, "maravilhada"]]);
    cidade(t, (n, p) => cresce(t, .1, Math.hypot(p.ci - 4.5, p.cj - .5) * 2.2),
      [[7.8, () => tremI(seg(t, .4, 6.6) * 1.0, t, ["2", "+", "3"])], [10.6, () => laraCidade(5.2, 5.4, P, t)]]);
    // escurecido no começo: a cidade "acende"
    g.setTransform(1, 0, 0, 1, 0, 0); const esc = 1 - seg(t, 0, 1.2); if (esc > 0) { g.fillStyle = `rgba(5,10,30,${esc * .8})`; g.fillRect(0, 0, W, H); }
    // título em três adesivos, um em cada palavra
    g.font = `900 64px ${F}`; const TIT = [["ENTRADA", COR_E, "entrada"], ["PROCESSAMENTO", COR_P, "processamento"], ["SAÍDA", COR_S, "saida"]], LW = TIT.map(([s]) => g.measureText(s).width + 70), TOT = LW.reduce((a, b) => a + b) + 2 * 60; let xx = 960 - TOT / 2;
    TIT.map((d, n) => { const x = xx + LW[n] / 2; xx += LW[n] + 60; return d.concat([x]); }).forEach(([s, cor, w, x], n) => {
      adesivo(fora => { g.font = `900 64px ${F}`; const ww = g.measureText(s).width + 70; rr(-ww / 2, -50, ww, 100, 50); if (fora) return g.stroke(); g.fillStyle = cor; g.fill(); txt(s, 0, 4, 64, 900, "#fff"); }, x, 240 + Math.sin(t * 2 + n) * 6, 1, [-.04, .02, -.02][n], seg(t, wt(0, w) - .05, wt(0, w) + .35)); });
    palavra("A VIAGEM DO 2 + 3!", 960, 720 + Math.sin(t * 3) * 4, seg(t, wt(0, "viagem") - .1, wt(0, "viagem") + .35), 118);
    // faixa com o nome do professor
    const kf = eout(seg(t, .6, 1.2)); g.save(); g.globalAlpha = kf; g.translate(0, (1 - kf) * 40); g.fillStyle = "rgba(0,0,0,.3)"; rr(566, 838, 800, 82, 41); g.fill(); g.fillStyle = YEL; rr(560, 830, 800, 82, 41); g.fill();
    txt("Prof. Welington Laignier", 960, 872, 46, 900, NAVY); g.restore();
  } };
/* entrada suave da cena 1 (clarão saindo da abertura) */
{ const d1 = CENAS[1].draw; CENAS[1].draw = t => { d1(t); clarao(t, INI[1], .5); }; }

/* ============================================================================
   CENA 3 — ESTAÇÃO ENTRADA: as teclas afundam e o 2, o + e o 3 embarcam (✓ 1)
   ============================================================================ */
const T3 = { dois: wt(3, "dois"), mais: wt(3, "mais"), tres: wt(3, "tres"), emb: wt(3, "embarcaram"), trem: wt(3, "trem"), fora: wt(3, "fora"), teclas: wt(3, "teclas") };
CENAS[3] = { chip: "1 · ESTAÇÃO ENTRADA",
  sons() { return [[INI[3] + .02, "whoosh"], [wt(3, "estacao"), "ding"], [T3.fora - .3, "voa"], [T3.dois, "click"], [T3.mais, "click"], [T3.tres, "click"], [T3.emb, "festa"], [T3.trem, "sino"]]; },
  draw(t) {
    const [cx, cy, z] = camAt(t, [[INI[3], 120, 160, .7], [wt(3, "estacao") - .3, -150, 120, 1.25], [T3.fora, -260, 130, 1.1], [T3.teclas, -170, 90, 1.45], [T3.emb + .2, -120, 130, 1.3], [FIMC[3], -60, 140, 1.15]]);
    g.setTransform(1, 0, 0, 1, 0, 0); aplicaCam(cx, cy, z, t);
    const P = pose(t, [[INI[3], "maravilhada"], [T3.teclas - .05, "curiosa"], [T3.emb - .05, "animada"]]);
    const pulo = (t0) => { const k = seg(t, t0, t0 + .9); return k; };
    cidade(t, todosEmPe, [
      [7.8, () => { tremI(.1 + seg(t, T3.trem, FIMC[3] + 1) * .3, t, t >= T3.emb ? ["2", "+", "3"] : null); }],
      [7.2, () => laraCidade(.2, 6.6, P, t, .26)],
      [9, () => { // os passageiros pulando do telhado (teclas) para o vagão
        [["2", T3.dois], ["+", T3.mais], ["3", T3.tres]].forEach(([s, t0], n) => { const k = pulo(t0); if (k <= 0 || t >= T3.emb + .1) return;
          const [x0, y0] = IP(.4 + n * .9, 3.2, 70), [ci, cj] = noCaminho(ROTA, .03), [x1, y1] = IP(ci, cj, 46), e = eio(k), x = lerp(x0, x1, e) - 30 + n * 30, y = lerp(y0, y1, e) - Math.sin(e * Math.PI) * 120;
          g.fillStyle = YEL; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); g.stroke(); txt(s, x, y + 1, 28, 900, NAVY); }); }]]);
    // teclas apertadas no telhado da Estação Entrada
    [T3.dois, T3.mais, T3.tres].forEach((t0, n) => { const k = seg(t, t0 - .05, t0 + .25); if (k <= 0 || k >= 1) return; const [x, y] = IP(.4 + n * .9, 3.2, 66); g.fillStyle = `rgba(255,210,63,${1 - k})`; g.beginPath(); g.ellipse(x, y, 40 + k * 40, 20 + k * 20, 0, 0, 7); g.fill(); });
    // "a informação chega de fora": setas entrando na estação
    for (let n = 0; n < 3; n++) { const k = seg(t, T3.fora - .4 + n * .15, T3.fora + .6 + n * .15) * (1 - seg(t, T3.teclas - .3, T3.teclas)); if (k <= 0) continue; const [x1, y1] = IP(-.6, 3.4 + n * .5, 30); g.save(); g.globalAlpha = cl(k * 2) * (1 - seg(k, .85, 1)); setaTracejada(x1 - 380, y1 - 40, x1 - 20, y1, k, t); g.restore(); }
    etiqueta("CHEGA DE FORA", IP(-.6, 4, 0)[0] - 300, IP(-.6, 4, 0)[1] - 170, IP(-.6, 4, 0)[0] - 40, IP(-.6, 4, 0)[1] - 40, seg(t, T3.fora - .2, T3.fora + .3) * (1 - seg(t, T3.teclas - .3, T3.teclas)));
    PREDIOS.forEach(p => rotulo(p, 1));
    hudViagem(t, seg(t, INI[3] + .3, INI[3] + .8));
    // passagem da tela grande (cena 2) para a cidade: íris
    if (t < INI[3] + .6) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(0, 0, W, H); g.arc(960, 540, Math.hypot(W, H) * eio(seg(t, INI[3], INI[3] + .6)), 0, 7, true); g.clip("evenodd");
      telaGrande(t, [1100, 40, .57], [0, 0, 0], null); g.restore(); }
  } };

/* ============================================================================
   CENA 4 — AS PORTAS DE ENTRADA (adesivos na tela grande, setas entrando no computador)
   ============================================================================ */
const T4 = { tecl: wt(4, "teclado"), mouse: wt(4, "mouse"), mic: wt(4, "microfone"), cam: wt(4, "camera"), leitor: wt(4, "leitor"), pecas: wt(4, "pecas") };
CENAS[4] = { chip: "PORTAS DE ENTRADA",
  sons() { return [[INI[4], "whoosh"], [T4.tecl, "pop"], [T4.mouse, "pop"], [T4.mic, "pop"], [T4.cam, "pop"], [T4.leitor, "pop"], [T4.pecas, "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[4], -300, -60, .62], [T4.tecl - .2, -760, -300, .95], [T4.mouse - .2, -820, 300, .95], [T4.mic - .2, -300, -380, .9], [T4.cam - .2, -300, 480, .9], [T4.leitor - .3, 560, -260, .85], [T4.pecas - .4, -80, -40, .5]]);
    telaGrandeFundo(t, cam);
    const IT = [["TECLADO", null, -980, -330, T4.tecl], ["MOUSE", "mouse", -1000, 330, T4.mouse], ["MICROFONE", "microfone", -380, -640, T4.mic], ["CÂMERA", "camera", -380, 600, T4.cam], ["LEITOR DE CÓDIGO DE BARRAS", "leitor", 820, -420, T4.leitor]];
    IT.forEach(([nome, d, x, y, t0]) => { const k = seg(t, t0 - .05, t0 + .4); if (k <= 0) return;
      setaTracejada(x * .7, y * .7, x * .4, y * .4, seg(t, t0 + .2, t0 + .7), t);
      pecaAdesivo(nome, d || "teclado", x, y, d ? 1.35 : 1.45, hash(x) * .2 - .1, k, COR_E); });
    pecaAdesivo("COMPUTADOR", "computador", 0, -20, 1.4, 0, seg(t, INI[4] + .1, INI[4] + .5), NAVY);
    palavra("PEÇAS DE ENTRADA", 760, 420, seg(t, T4.pecas - .05, T4.pecas + .35), 130, -.05);
    // passagem da cidade para a tela grande
    if (t < INI[4] + .55) { cortinaDiagonal(1 - seg(t, INI[4], INI[4] + .55), () => { g.setTransform(1, 0, 0, 1, 0, 0); aplicaCam(-60, 140, 1.15, t); cidade(t, todosEmPe, [[7.8, () => tremI(.4, t, ["2", "+", "3"])]]); }); }
  } };

/* ============================================================================
   CENA 5 — FÁBRICA CPU: entra 2 + 3, sai 5 (placa da sigla CPU, ✓ 2)
   ============================================================================ */
const T5 = { chegou: wt(5, "chegou"), fab: wt(5, "fabrica"), cer: wt(5, "cerebro"), proc: wt(5, "processador"), cpu: wt(5, "pe") - .12, quer: wt(5, "quer"), uni: wt(5, "unidade"), port: wt(5, "portugues"), gab: wt(5, "gabinete"), contas: wt(5, "contas"), dois: wt(5, "dois"), entra: wt(5, "entra"), sai: wt(5, "sai"), cinco: wt(5, "cinco") };
CENAS[5] = { chip: "2 · FÁBRICA CPU",
  sons() { return [[INI[5] + .02, "whoosh"], [T5.chegou, "sino"], [T5.cer, "ding"], [T5.cpu, "pop"], [T5.gab, "pop"], [T5.contas, "zum"], [T5.entra, "voa"], [T5.sai, "tec"], [T5.cinco, "festa"]]; },
  draw(t) {
    const u = .1 + .4 * eio(seg(t, INI[5] + .1, T5.fab + .3));
    const [pi, pj] = noCaminho(ROTA, Math.min(u, .45)), [tx, ty] = IP(pi, pj);
    const [cx, cy, z] = camAt(t, [[INI[5], -40, 150, 1.1], [T5.fab, 230, 110, 1.35], [T5.cpu - .3, 230, 110, 1.35], [T5.gab, 160, 110, 1.15], [T5.contas, 256, 90, 1.5], [T5.dois - .3, 260, 110, 1.55], [FIMC[5], 280, 120, 1.35]]);
    g.setTransform(1, 0, 0, 1, 0, 0); aplicaCam(t < T5.fab ? lerp(cx, tx, .3) : cx, cy, z, t);
    const P = pose(t, [[INI[5], "maravilhada"], [T5.cer - .05, "pensando"], [T5.dois - .05, "curiosa"], [T5.cinco - .05, "animada"]]);
    const vel = 2.2 + 6 * seg(t, T5.contas - .3, T5.contas + .3) * (1 - seg(t, T5.cinco + .5, T5.cinco + 1.2));
    cidade(t * (t > T5.contas - .3 && t < T5.cinco + 1 ? 1 : 1), todosEmPe, [
      [7.8, () => tremI(u, t, ["2", "+", "3"])],
      [7.4, () => laraCidade(3.1, 3.6, P, t, .24)],
      [9, () => { // entra 2 + 3 … sai 5
        const ke = seg(t, T5.entra - .2, T5.entra + .6); if (ke > 0 && ke < 1) { const [x0, y0] = IP(3.4, 1.2, 40), [x1, y1] = IP(4.5, .5, 90); const x = lerp(x0, x1, eio(ke)), y = lerp(y0, y1, eio(ke)) - Math.sin(ke * Math.PI) * 80; g.save(); g.translate(x, y); g.scale(1 - ke * .6, 1 - ke * .6); bilhete(0, 0, t, .45, "2 + 3"); g.restore(); }
        const ks = seg(t, T5.sai - .1, T5.cinco + .2); if (ks > 0) { const [x0, y0] = IP(4.5, .5, 90), [x1, y1] = IP(6.2, -1.2, 50); const k2 = eio(ks), x = lerp(x0, x1, k2), y = lerp(y0, y1, k2) - Math.sin(k2 * Math.PI) * 140;
          g.save(); g.translate(x, y); const zz = .4 + .6 * back(seg(t, T5.sai, T5.cinco)); g.scale(zz, zz); g.fillStyle = "#22c55e"; g.strokeStyle = NAVY; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 54, 0, 7); g.fill(); g.stroke(); txt("5", 0, 3, 70, 900, "#fff"); g.restore(); } }]]);
    // engrenagens aceleradas ("faz as contas")
    if (vel > 2.3) { const [x, y] = IP(4.5, .5, 120); for (let n = 0; n < 6; n++) { const a = t * vel + n; g.fillStyle = `rgba(253,224,71,${.5 + .3 * Math.sin(t * 9 + n)})`; txt(["+", "−", "×", "=", "2", "3"][n], x + Math.cos(a) * 110, y - 40 + Math.sin(a) * 40, 30, 900, `rgba(253,224,71,.9)`); } }
    etiqueta("O CÉREBRO", 230 - 260, 110 - 330, 230 - 40, 110 - 150, seg(t, T5.cer - .1, T5.cer + .3) * (1 - seg(t, T5.cpu - .4, T5.cpu - .1)));
    PREDIOS.forEach(p => rotulo(p, 1));
    hudViagem(t, 1);
    // placa da sigla (a voz diz "cê pê u … unidade central de processamento")
    g.setTransform(1, 0, 0, 1, 0, 0);
    palavra("CPU", 960, 400, seg(t, T5.cpu - .05, T5.cpu + .35) * (1 - seg(t, T5.quer - .25, T5.quer)), 160);
    const kp = seg(t, T5.quer - .05, T5.quer + .4) * (1 - seg(t, T5.gab + .2, T5.gab + .6));
    if (kp > 0) { g.fillStyle = `rgba(5,10,30,${.45 * kp})`; g.fillRect(0, 0, W, H); termoIngles("CPU", "Unidade Central de Processamento", seg(t, T5.uni, T5.uni + .3) > 0 ? "em inglês: Central Processing Unit" : "", 960, 470, kp, 1.05); }
    // "dentro do gabinete, a caixa do computador"
    pecaAdesivo("GABINETE", "gabinete", 1560, 470, .95, .05, seg(t, T5.gab + .4, T5.gab + .8) * (1 - seg(t, T5.contas + .4, T5.contas + .8)), "#334155");
    etiqueta("a CPU mora aqui", 1240, 330, 1530, 400, seg(t, T5.gab + .8, T5.gab + 1.2) * (1 - seg(t, T5.contas + .4, T5.contas + .8)));
  } };

/* ============================================================================
   CENA 6 — TELÃO SAÍDA: o 5 aparece (✓ 3) e as peças de saída
   ============================================================================ */
const T6 = { ult: wt(6, "ultima"), telao: wt(6, "telao"), res: wt(6, "resultado"), cinco: wt(6, "cinco"), mon: wt(6, "monitor"), cx: wt(6, "caixa"), imp: wt(6, "impressora"), fone: wt(6, "fone"), pecas: wt(6, "pecas"), most: wt(6, "mostram"), entr: wt(6, "entregam") };
CENAS[6] = { chip: "3 · TELÃO SAÍDA",
  sons() { return [[INI[6] + .02, "whoosh"], [T6.telao, "sino"], [T6.cinco, "festa"], [T6.mon - .3, "whoosh"], [T6.mon, "pop"], [T6.cx, "pop"], [T6.imp, "pop"], [T6.fone, "pop"], [T6.pecas, "ding"], [T6.most, "som"], [T6.entr, "impressora"]]; },
  draw(t) {
    const wipe = seg(t, T6.mon - .4, T6.mon + .1);
    if (wipe < 1) {
      const u = .5 + .5 * eio(seg(t, INI[6] + .1, T6.telao + .2));
      const [cx, cy, z] = camAt(t, [[INI[6], 300, 120, 1.2], [T6.telao, 640, 20, 1.3], [T6.cinco, 660, 10, 1.55], [T6.mon, 600, 40, 1.4]]);
      g.setTransform(1, 0, 0, 1, 0, 0); aplicaCam(cx, cy, z, t);
      const P = pose(t, [[INI[6], "maravilhada"], [T6.cinco - .05, "animada"]]);
      cidade(t, todosEmPe, [[7.8, () => tremI(u, t, ["5"])], [6.4, () => laraCidade(7.2, 1.2, P, t, .24)]]);
      PREDIOS.forEach(p => rotulo(p, 1)); hudViagem(t, 1);
      g.setTransform(1, 0, 0, 1, 0, 0); marca("brilho", 1180, 330, seg(t, T6.cinco, T6.cinco + .3), t);
    }
    if (wipe > 0) cortinaDiagonal(wipe, () => {
      const cam = camAt(t, [[T6.mon - .4, 500, -40, .62], [T6.mon + .1, 900, -320, .9], [T6.cx - .2, 940, 380, .9], [T6.imp - .2, 380, 640, .85], [T6.fone - .2, 380, -560, .85], [T6.pecas - .4, 120, -20, .5]]);
      telaGrandeFundo(t, cam);
      const IT = [["MONITOR", "computador", 1000, -340, T6.mon], ["CAIXA DE SOM", "caixaSom", 1040, 380, T6.cx], ["IMPRESSORA", "impressora", 380, 640, T6.imp], ["FONE DE OUVIDO", "fone", 380, -640, T6.fone]];
      IT.forEach(([nome, d, x, y, t0]) => { const k = seg(t, t0 - .05, t0 + .4); if (k <= 0) return; setaTracejada(x * .3, y * .3, x * .62, y * .62, seg(t, t0 + .2, t0 + .7), t); pecaAdesivo(nome, d, x, y, 1.3, hash(y) * .2 - .1, k, COR_S); });
      pecaAdesivo("COMPUTADOR", "gabinete", -60, -60, 1.25, 0, 1, NAVY);
      // "mostram ou entregam o resultado": o 5 aparece em cada peça
      const km = seg(t, T6.most, T6.most + .4); if (km > 0) { txt("5", 1000, -366, 150 * back(km), 900, "#fff"); for (let n = 0; n < 3; n++) { const f = (t * 1.2 + n / 3) % 1; g.strokeStyle = `rgba(22,163,74,${1 - f})`; g.lineWidth = 10; g.beginPath(); g.arc(1180, 380, 80 + f * 140, -.6, .6); g.stroke(); } }
      const ki = seg(t, T6.entr, T6.entr + 1.2); if (ki > 0) { g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(380 - 90, 640 + 60, 180, 170 * ki, 8); g.fill(); g.stroke(); if (ki > .6) txt("5", 380, 640 + 60 + 85, 90, 900, NAVY); }
      palavra("PEÇAS DE SAÍDA", -820, -380, seg(t, T6.pecas - .05, T6.pecas + .35), 130, -.05);
    });
  } };

/* ============================================================================
   CENA 7 — A VIAGEM COMPLETA: os 3 cartões carimbados e o bilhete percorrendo
   ============================================================================ */
const T7 = { tecl: wt(7, "teclado"), proc: wt(7, "processado"), mon: wt(7, "monitor"), e: wt(7, "entrada"), p: wt(7, "processamento"), s: wt(7, "saida"), comp: wt(7, "completa") };
CENAS[7] = { chip: "A VIAGEM COMPLETA",
  sons() { return [[INI[7], "whoosh"], [T7.tecl, "pop"], [T7.proc, "pop"], [T7.mon, "pop"], [T7.e, "toque"], [T7.p, "toque"], [T7.s, "toque"], [T7.comp, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[7], 1100, 40, .5], [T7.tecl, 300, 40, .62], [T7.proc, 1150, 40, .62], [T7.mon, 1950, 40, .62], [T7.e - .2, 1100, 60, .55], [FIMC[7], 1100, 60, .52]]);
    telaGrande(t, cam, [0, 0, 0], [1, 1, 1], true);
    const pulso = (t0) => .06 * Math.sin(Math.PI * seg(t, t0, t0 + .5));
    [T7.e, T7.p, T7.s].forEach((t0, n) => { const k = pulso(t0); if (k > 0) { g.save(); g.strokeStyle = YEL; g.lineWidth = 20; g.globalAlpha = k * 12; rr(CART[n].x - 430, -320, 860, 640, 56); g.stroke(); g.restore(); } });
    // o bilhete percorre: teclado → CPU → monitor (vira 5 na fábrica)
    const pos = [[-640, -40], [-640, -400], [1150, -400], [2300, -400]];
    const ku = seg(t, T7.tecl - .3, T7.mon + .3), xs = ku < .5 ? lerp(-640, 1150, eio(ku * 2)) : lerp(1150, 2300, eio((ku - .5) * 2)), ys = -440 + Math.abs(Math.sin(ku * Math.PI * 2)) * -60;
    bilhete(xs, ys, t, .8, t < T7.proc + .3 ? "2 + 3" : "5");
    const P = pose(t, [[INI[7], "explicando"], [T7.comp - .05, "orgulhosa"]]);
    lara(575, 600, .45, P, t, null, { passo: 0 });
    confete(t, T7.comp, 1150, -200);
  } };

/* ============================================================================
   CENA 8 — ENTRADA E SAÍDA AO MESMO TEMPO: touchscreen e fone com microfone
   ============================================================================ */
const T8 = { ent: wt(8, "entrada"), sai: wt(8, "saida"), tela: wt(8, "tela"), touch: wt(8, "touchscreen"), dedo: wt(8, "dedo"), e2: wt(8, "entrada", 1), img: wt(8, "imagens"), s2: wt(8, "saida", 1), fone: wt(8, "fone"), ouve: wt(8, "ouve"), toca: wt(8, "toca") };
CENAS[8] = { chip: "ENTRADA E SAÍDA JUNTAS",
  sons() { return [[INI[8], "whoosh"], [T8.ent, "pop"], [T8.sai, "pop"], [T8.touch, "ding"], [T8.dedo, "toque"], [T8.img, "som"], [T8.fone, "whoosh"], [T8.ouve, "pop"], [T8.toca, "som"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[8], 0, -40, .85], [T8.tela, 0, -20, .95], [T8.dedo - .2, 40, 20, 1.05], [T8.s2, 0, -20, .92], [T8.fone - .2, 1300, -20, .95], [FIMC[8], 1320, 0, .92]]);
    telaGrandeFundo(t, cam);
    adesivo(f => { g.save(); g.scale(2.3, 2.3); celularDes(f); g.restore(); }, 0, 0, 1, -.03, seg(t, INI[8] + .1, INI[8] + .5));
    // a tela mostra a imagem (saída)
    const ki = seg(t, T8.img - .05, T8.img + .4); if (ki > 0) { g.save(); g.translate(0, -30); g.globalAlpha = ki; g.fillStyle = "#7dd3fc"; rr(-128, -230, 256, 420, 26); g.fill(); g.fillStyle = YEL; g.beginPath(); g.arc(50, -130, 40, 0, 7); g.fill(); g.fillStyle = "#22c55e"; g.beginPath(); g.moveTo(-128, 190); g.lineTo(-40, 20); g.lineTo(40, 120); g.lineTo(128, 0); g.lineTo(128, 190); g.fill(); g.restore(); }
    // o dedo toca (entrada)
    const kd = seg(t, T8.dedo - .5, T8.dedo); if (kd > 0) { const y = lerp(520, 40, eout(kd)); g.save(); g.translate(150, y); g.rotate(-.3); g.fillStyle = PELE; g.strokeStyle = NAVY; g.lineWidth = 6; rr(-40, 0, 80, 320, 40); g.fill(); g.stroke(); g.fillStyle = "#fde2e4"; rr(-24, 12, 48, 50, 18); g.fill(); g.restore();
      const kr = seg(t, T8.dedo, T8.dedo + .6); if (kr > 0 && kr < 1) { g.strokeStyle = `rgba(37,99,235,${1 - kr})`; g.lineWidth = 8; g.beginPath(); g.arc(150, 40, 30 + 90 * kr, 0, 7); g.stroke(); } }
    // setas: entrada (para dentro) e saída (para fora)
    const kE = seg(t, T8.ent - .05, T8.ent + .35), kS = seg(t, T8.sai - .05, T8.sai + .35);
    if (kE > 0) { setaTracejada(-720, -120, -330, -120, kE, t); etiqueta("ENTRADA", -560, -250, -400, -130, kE); }
    if (kS > 0) { setaTracejada(330, 120, 720, 120, kS, t); etiqueta("SAÍDA", 560, 250, 690, 130, kS); }
    g.save(); g.translate(-260, -390); g.scale(1.4, 1.4); chipEtapa("E", 0, 0, seg(t, T8.e2 - .05, T8.e2 + .3), COR_E); g.restore(); g.save(); g.translate(260, -390); g.scale(1.4, 1.4); chipEtapa("S", 0, 0, seg(t, T8.s2 - .05, T8.s2 + .3), COR_S); g.restore(); txt("E = entrada", -260, -310, 30, 800, COR_E); txt("S = saída", 260, -310, 30, 800, COR_S);
    // fone com microfone
    const kf = seg(t, T8.fone - .05, T8.fone + .4); if (kf > 0) { adesivo(f => { DES.fone(f); if (f) { g.beginPath(); g.moveTo(-130, 110); g.quadraticCurveTo(-120, 220, -20, 230); g.stroke(); return; } g.strokeStyle = NAVY; g.lineWidth = 10; g.beginPath(); g.moveTo(-130, 110); g.quadraticCurveTo(-120, 220, -20, 230); g.stroke(); g.fillStyle = "#1e293b"; g.beginPath(); g.arc(-10, 232, 20, 0, 7); g.fill(); }, 1300, 0, 1.3, .03, kf);
      const ko = seg(t, T8.ouve, T8.ouve + .4); if (ko > 0) { setaTracejada(960, 330, 1250, 300, ko, t); chipEtapa("E", 900, 330, ko, COR_E); for (let n = 0; n < 3; n++) { const f = (t * 1.5 + n / 3) % 1; g.strokeStyle = `rgba(37,99,235,${1 - f})`; g.lineWidth = 6; g.beginPath(); g.arc(1270, 300, 30 + f * 70, Math.PI * .6, Math.PI * 1.2); g.stroke(); } }
      const kt = seg(t, T8.toca, T8.toca + .4); if (kt > 0) { chipEtapa("S", 1680, -200, kt, COR_S); for (let n = 0; n < 3; n++) { const f = (t * 1.5 + n / 3) % 1; g.strokeStyle = `rgba(22,163,74,${1 - f})`; g.lineWidth = 8; g.beginPath(); g.arc(1560, 80, 40 + f * 90, -.7, .7); g.stroke(); } } }
    // placa do termo em inglês
    g.setTransform(1, 0, 0, 1, 0, 0);
    termoIngles("touchscreen", "tela de toque", "recebe o toque e mostra a imagem", 960, 300, seg(t, T8.touch - .05, T8.touch + .35) * (1 - seg(t, T8.dedo - .7, T8.dedo - .35)), .9);
  } };

/* ============================================================================
   CENA 9 — O DEPÓSITO (armazenamento): HD, SSD, pen drive, cartão — guardado mesmo desligado
   ============================================================================ */
const T9 = { guard: wt(9, "guardar"), dep: wt(9, "deposito"), arm: wt(9, "armazenamento"), hd: wt(9, "aga"), ssd: wt(9, "esse"), pen: wt(9, "pen"), cart: wt(9, "cartao"), arq: wt(9, "arquivos"), mesmo: wt(9, "mesmo"), desl: wt(9, "desligado") };
CENAS[9] = { chip: "O DEPÓSITO",
  sons() { return [[INI[9] + .02, "whoosh"], [T9.dep, "pop"], [T9.arm, "ding"], [T9.hd - .3, "whoosh"], [T9.hd, "pop"], [T9.ssd, "pop"], [T9.pen, "pop"], [T9.cart, "pop"], [T9.arq, "voa"], [T9.mesmo, "desliga"], [T9.desl, "ding"]]; },
  draw(t) {
    const wipe = seg(t, T9.hd - .45, T9.hd - .05);
    if (wipe < 1) {
      const [cx, cy, z] = camAt(t, [[INI[9], 240, 160, .95], [T9.dep - .3, 250, 300, 1.4], [T9.arm, 230, 290, 1.5]]);
      g.setTransform(1, 0, 0, 1, 0, 0); aplicaCam(cx, cy, z, t);
      const P = pose(t, [[INI[9], "pensando"], [T9.dep - .05, "maravilhada"]]);
      cidade(t, todosEmPe, [[12, () => laraCidade(6, 7.2, P, t, .26)], [14, () => { // caixas entrando no depósito
        for (let n = 0; n < 3; n++) { const k = seg(t, T9.dep + n * .35, T9.dep + .8 + n * .35); if (k <= 0 || k >= 1) continue; const [x0, y0] = IP(4.6, 2, 80), [x1, y1] = IP(7.6, 4, 90); const x = lerp(x0, x1, eio(k)), y = lerp(y0, y1, eio(k)) - Math.sin(k * Math.PI) * 120; g.fillStyle = "#d6a36a"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(x - 16, y - 16, 32, 32, 4); g.fill(); g.stroke(); } }]]);
      PREDIOS.forEach(p => rotulo(p, 1));
      g.setTransform(1, 0, 0, 1, 0, 0); palavra("ARMAZENAMENTO", 960, 260, seg(t, T9.arm - .05, T9.arm + .35), 110);
    }
    if (wipe > 0) cortinaDiagonal(wipe, () => {
      const cam = camAt(t, [[T9.hd - .45, -500, 40, .7], [T9.hd, -820, 40, .9], [T9.ssd - .1, -280, 40, .9], [T9.pen - .1, 280, 40, .9], [T9.cart - .1, 820, 40, .9], [T9.arq - .2, 0, -40, .52]]);
      telaGrandeFundo(t, cam);
      const desl = seg(t, T9.mesmo - .1, T9.mesmo + .4);
      const IT = [["HD", "hd", -820, T9.hd, ["disco rígido", "(Hard Disk)"]], ["SSD", "ssd", -280, T9.ssd, ["unidade de estado sólido", "(Solid State Drive)"]], ["PEN DRIVE", "pendrive", 280, T9.pen, ["cabe no bolso", ""]], ["CARTÃO DE MEMÓRIA", "cartao", 820, T9.cart, ["do celular", "e da câmera"]]];
      IT.forEach(([nome, d, x, t0, nota], n) => { const k = seg(t, t0 - .05, t0 + .4); if (k <= 0) return; pecaAdesivo(nome, d, x, -60, 1.2, [-.06, .04, -.03, .05][n], k, "#b45309");
        const kn = seg(t, t0 + .3, t0 + .7) * (1 - seg(t, T9.arq - .4, T9.arq)); if (kn > 0) { g.save(); g.globalAlpha = kn; g.font = `800 34px ${F}`; const w = Math.max(...nota.map(z => g.measureText(z).width)) + 40; g.fillStyle = "#fff"; g.strokeStyle = "#b45309"; g.lineWidth = 4; rr(x - w / 2, 250, w, nota[1] ? 100 : 60, 18); g.fill(); g.stroke(); txt(nota[0], x, 281, 34, 800, NAVY); if (nota[1]) txt(nota[1], x, 322, 30, 700, "#475569"); g.restore(); } });
      // os arquivos voando para dentro
      for (let n = 0; n < 4; n++) { const k = seg(t, T9.arq + n * .15, T9.arq + .7 + n * .15); if (k <= 0 || k >= 1) continue; const x = lerp(0, IT[n][2], eio(k)), y = lerp(-700, -80, eio(k)) - Math.sin(k * Math.PI) * 60; adesivo(DES.papel, x, y, .6, 0, 1); }
      // mesmo desligado: tudo escurece, mas os arquivos continuam guardados (cadeado ✓)
      if (desl > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(5,10,30,${.55 * desl})`; g.fillRect(0, 0, W, H); g.restore(); adesivo(DES.energia, 0, -520, .8, 0, desl);
        IT.forEach(([, , x], n) => { const k = seg(t, T9.desl - .3 + n * .1, T9.desl + .1 + n * .1); if (k > 0) { g.save(); g.translate(x + 140, -260); g.scale(back(cl(k)), back(cl(k))); g.fillStyle = "#16a34a"; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(-16, 0); g.lineTo(-4, 13); g.lineTo(18, -14); g.stroke(); g.restore(); } }); }
    });
  } };

/* ============================================================================
   CENA 10 — A MESA RAM: o computador desliga e a mesa fica vazia (a Lara atua)
   ============================================================================ */
const T10 = { ram: wt(10, "ram"), mesa: wt(10, "mesa"), aberto: wt(10, "aberto"), quando: wt(10, "quando"), desl: wt(10, "desliga"), vazia: wt(10, "vazia"), quem: wt(10, "quem"), perdeu: wt(10, "perdeu") };
function mesaRam(t, vazio) { // a mesa de trabalho em forma de pente de memória
  g.fillStyle = "#0f766e"; g.strokeStyle = NAVY; g.lineWidth = 6; rr(420, 640, 1080, 70, 14); g.fill(); g.stroke();
  for (let n = 0; n < 6; n++) { g.fillStyle = "#111827"; rr(470 + n * 170, 600, 120, 48, 8); g.fill(); }
  for (let n = 0; n < 40; n++) { g.fillStyle = "#facc15"; g.fillRect(440 + n * 26, 710, 14, 22); }
  g.fillStyle = "#115e59"; g.fillRect(470, 732, 30, 180); g.fillRect(1420, 732, 30, 180);
}
CENAS[10] = { chip: "A MESA RAM",
  sons() { return [[INI[10] + .02, "whoosh"], [T10.ram, "ding"], [T10.mesa, "pop"], [T10.aberto, "pop"], [T10.desl, "desliga"], [T10.vazia, "sumiu"], [T10.quem, "misterio"], [T10.perdeu, "alerta"]]; },
  draw(t) {
    const [cx, cy, z] = camAt(t, [[INI[10], 960, 520, .9], [T10.mesa, 960, 560, 1.05], [T10.desl - .2, 960, 540, 1], [T10.vazia + .2, 1180, 420, 1.45], [FIMC[10], 1200, 430, 1.5]]);
    aplicaCam(cx, cy, z, t);
    const luz = 1 - seg(t, T10.desl - .1, T10.desl + .35) + .55 * seg(t, T10.vazia - .4, T10.vazia);
    g.fillStyle = "#0b1a3a"; g.fillRect(-2000, -2000, 6000, 6000);
    g.strokeStyle = `rgba(56,189,248,${.25 * luz})`; g.lineWidth = 3; for (let i = 0; i < 26; i++) { g.beginPath(); g.moveTo(-400 + i * 120, -300); g.lineTo(-400 + i * 120, 1400); g.stroke(); }
    const P = pose(t, [[INI[10], "explicando"], [T10.quando - .05, "preocupada"], [T10.vazia - .05, "assustada"], [T10.quem - .05, "triste"]]);
    lara(1210, 640, .95, P, t, "corpo");
    mesaRam(t);
    // os papéis abertos na mesa (o que está aberto agora)
    const docs = [["TRABALHO", 620, 560, -.08], ["DESENHO", 860, 548, .06], ["PESQUISA", 1450, 560, -.05]];
    const somem = seg(t, T10.vazia - .15, T10.vazia + .25);
    docs.forEach(([nome, x, y, r], n) => { const k = seg(t, T10.mesa + n * .2, T10.mesa + .4 + n * .2) * (1 - somem); if (k <= 0) return;
      adesivo(f => { DES.papel(f); if (!f) txt(nome, 0, 110, 24, 800, "#fff"); }, x, y - 40, .9, r, k);
      if (t > T10.aberto && t < T10.desl) { g.save(); g.globalAlpha = .4 + .3 * Math.sin(t * 6 + n); g.strokeStyle = YEL; g.lineWidth = 8; rr(x - 76, y - 140, 152, 200, 16); g.stroke(); g.restore(); } });
    for (let n = 0; n < 12; n++) { const k = seg(t, T10.vazia - .15, T10.vazia + .5); if (k <= 0 || k >= 1) break; const a = n * .52, d = k * 140; g.fillStyle = `rgba(255,255,255,${1 - k})`; g.beginPath(); g.arc(860 + Math.cos(a) * d * 3, 500 + Math.sin(a) * d, 14 * (1 - k), 0, 7); g.fill(); }
    lara(1210, 640, .95, P, t, "bracos");
    // escuro quando o computador desliga
    g.setTransform(1, 0, 0, 1, 0, 0); if (luz < 1) { g.fillStyle = `rgba(0,0,0,${.75 * (1 - luz)})`; g.fillRect(0, 0, W, H); }
    termoIngles("RAM", "memória de acesso aleatório", "em inglês: Random Access Memory", 760, 300, seg(t, T10.ram - .05, T10.ram + .35) * (1 - seg(t, T10.aberto - .2, T10.aberto + .2)), .82);
    palavra("MESA DE TRABALHO", 700, 220, seg(t, T10.aberto + .3, T10.aberto + .7) * (1 - seg(t, T10.quando - .3, T10.quando)), 90);
    const hx = (1210 - cx) * z + 960, hy = (640 - 292 * .95 - cy) * z + 540;
    marca("!", hx + 170, hy - 120, seg(t, T10.vazia, T10.vazia + .3) * (1 - seg(t, T10.quem - .2, T10.quem)), t);
    marca("gota", hx - 130, hy - 40, seg(t, T10.quem + .1, T10.quem + .4), t);
    palavra("PERDEU!", 560, 300, seg(t, T10.perdeu - .05, T10.perdeu + .35), 120, -.06);
  } };

/* ============================================================================
   CENA 11 — REGRA DE OURO: SALVE SEMPRE! (Ctrl + S leva o trabalho da mesa para o depósito)
   ============================================================================ */
const T11 = { regra: wt(11, "regra"), salve: wt(11, "salve"), ctrl: wt(11, "contr"), esse: wt(11, "esse"), trab: wt(11, "trabalho"), dep: wt(11, "deposito"), ai: wt(11, "ai"), desl: wt(11, "desligar"), medo: wt(11, "medo") };
function teclaGrande(rotulo, x, y, k, apertada, s) { adesivo(f => { const w = rotulo.length > 2 ? 330 : 220; rr(-w / 2, -110, w, 220, 30); if (f) return g.stroke(); g.fillStyle = "#cbd5e1"; g.fill(); g.strokeStyle = NAVY; g.lineWidth = 7; g.stroke();
  g.fillStyle = apertada ? YEL : "#f8fafc"; rr(-w / 2 + 16, -96 + (apertada ? 16 : 0), w - 32, 160, 22); g.fill(); g.stroke(); txt(rotulo, 0, -16 + (apertada ? 16 : 0), 90, 900, NAVY); }, x, y, s || 1, 0, k); }
CENAS[11] = { chip: "SALVE SEMPRE!",
  sons() { return [[INI[11] + .02, "whoosh"], [T11.regra, "sino"], [T11.salve, "festa"], [T11.ctrl, "click"], [T11.esse, "click"], [T11.trab, "voa"], [T11.dep, "ding"], [T11.desl, "desliga"], [T11.medo, "festa"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[11], 0, -380, 1.05], [T11.salve + .3, 0, -300, 1.0], [T11.ctrl - .4, 0, -40, 1.15], [T11.trab - .3, 0, 160, .72], [T11.ai, 0, 150, .66], [FIMC[11], 0, 140, .64]]);
    telaGrandeFundo(t, cam, "#fff7ed");
    adesivo(f => { rr(-560, -120, 1120, 240, 60); if (f) return g.stroke(); g.fillStyle = "#dc2626"; g.fill(); txt("⭐ REGRA DE OURO ⭐", 0, -40, 56, 900, "#fff"); g.save(); g.translate(0, 44); g.font = `900 96px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 18; g.strokeStyle = NAVY; g.strokeText("SALVE SEMPRE!", 0, 0); g.fillStyle = seg(t, T11.salve - .05, T11.salve + .1) > 0 ? YEL : "rgba(255,255,255,.25)"; g.fillText("SALVE SEMPRE!", 0, 0); g.restore(); },
      0, -420, 1, -.02, seg(t, INI[11] + .15, INI[11] + .55));
    teclaGrande("Ctrl", -260, -30, seg(t, T11.ctrl - .3, T11.ctrl), t > T11.ctrl && t < T11.dep + .3);
    g.save(); g.globalAlpha = seg(t, T11.ctrl - .3, T11.ctrl); txt("+", 0, -30, 110, 900, NAVY); g.restore();
    teclaGrande("S", 240, -30, seg(t, T11.esse - .3, T11.esse), t > T11.esse && t < T11.dep + .3);
    // da mesa (RAM) para o depósito
    adesivo(f => { g.save(); g.scale(.7, .7); rr(-260, -60, 520, 120, 20); if (f) { g.stroke(); g.restore(); return; } g.fillStyle = "#0f766e"; g.fill(); for (let n = 0; n < 4; n++) { g.fillStyle = "#111827"; rr(-220 + n * 115, -40, 80, 50, 6); g.fill(); } g.restore(); if (!f) txt("MESA RAM", 0, 80, 40, 900, "#0f766e"); }, -700, 380, 1.5, -.03, seg(t, T11.trab - .5, T11.trab - .1));
    adesivo(f => { g.save(); g.scale(.9, .9); rr(-170, -130, 340, 260, 24); if (f) { g.stroke(); g.restore(); return; } g.fillStyle = "#f59e0b"; g.fill(); g.fillStyle = "#78350f"; rr(-60, 10, 120, 120, 8); g.fill(); g.restore(); if (!f) txt("DEPÓSITO", 0, 160, 40, 900, "#b45309"); }, 700, 360, 1.4, .03, seg(t, T11.trab - .3, T11.trab + .1));
    const kv = seg(t, T11.trab, T11.dep + .2); if (kv > 0) { const x = lerp(-700, 700, eio(kv)), y = lerp(280, 300, eio(kv)) + Math.sin(kv * Math.PI) * 90; adesivo(DES.papel, x, y, 1.1, kv * .5, 1); }
    // "pode desligar sem medo": o botão desliga e o trabalho continua guardado
    const kd = seg(t, T11.desl - .1, T11.desl + .4); if (kd > 0) { adesivo(DES.energia, 0, 420, .8, 0, kd); g.save(); g.translate(900, 160); const z = back(cl(seg(t, T11.medo - .3, T11.medo))); g.scale(z, z); g.fillStyle = "#16a34a"; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 11; g.lineCap = "round"; g.beginPath(); g.moveTo(-20, 0); g.lineTo(-5, 16); g.lineTo(22, -18); g.stroke(); g.restore(); }
    const P = pose(t, [[INI[11], "explicando"], [T11.esse + .3, "orgulhosa"], [T11.medo - .05, "feliz"]]);
    lara(-1080, 330, .62, P, t, null, { passo: 0 });
  } };

/* ============================================================================
   CENA 12 — A LARA SAI DO COMPUTADOR: 4 + 4 = 8, missão cumprida!
   ============================================================================ */
const T12 = { saiu: wt(12, "saiu"), testou: wt(12, "testou"), q1: wt(12, "quatro"), mais: wt(12, "mais"), q2: wt(12, "quatro", 1), e: wt(12, "entrada"), p: wt(12, "processamento"), s: wt(12, "saida"), oito: wt(12, "oito"), missao: wt(12, "missao") };
function calcSimples(t, x0, y0, w, h) {
  g.fillStyle = "#f1f5f9"; g.fillRect(x0, y0, w, h); g.fillStyle = "#cbd5e1"; g.fillRect(x0, y0, w, 40); txt("Calculadora", x0 + 22, y0 + 21, 22, 700, NAVY, "left");
  g.fillStyle = "#0f172a"; rr(x0 + 24, y0 + 56, w - 48, 84, 12); g.fill();
  if (t >= T12.oito) { const k = back(seg(t, T12.oito, T12.oito + .4)); g.save(); g.translate(x0 + w - 60, y0 + 100); g.scale(k, k); txt("8", 0, 0, 66, 900, "#86efac", "right"); g.restore(); txt("4 + 4 =", x0 + 48, y0 + 100, 30, 700, "#94a3b8", "left"); }
  else { let s = "0"; if (t >= T12.q1) s = "4"; if (t >= T12.mais) s = "4 +"; if (t >= T12.q2) s = "4 + 4"; if (t >= T12.e) s = "4 + 4 ="; txt(s, x0 + w - 60, y0 + 100, 52, 800, "#e2e8f0", "right"); }
  const lab = [["7", "8", "9", "+"], ["4", "5", "6", "−"], ["1", "2", "3", "="], ["0", ",", "C", "×"]], hits = { "4": [T12.q1, T12.q2], "+": [T12.mais], "=": [T12.e] };
  lab.forEach((row, r) => row.forEach((L, q) => { const bx = x0 + 36 + q * 134, by = y0 + 160 + r * 46, on = (hits[L] || []).some(th => t >= th && t < th + .3);
    g.fillStyle = on ? YEL : L === "=" ? "#3b82f6" : "#e2e8f0"; rr(bx, by + (on ? 3 : 0), 118, 38, 8); g.fill(); txt(L, bx + 59, by + 20 + (on ? 3 : 0), 24, 800, L === "=" && !on ? "#fff" : NAVY); }));
}
CENAS[12] = { chip: "MISSÃO CUMPRIDA",
  sons() { return [[INI[12] + .02, "voa"], [T12.q1, "click"], [T12.mais, "click"], [T12.q2, "click"], [T12.e, "pop"], [T12.p, "pop"], [T12.s, "pop"], [T12.oito, "ding"], [T12.missao, "festa"]]; },
  draw(t) {
    const [cx, cy, z] = camAt(t, [[INI[12], 700, 425, 8], [T12.saiu + .9, 960, 520, 1.05, "out"], [T12.q1, 830, 500, 1.2], [T12.e - .2, 760, 430, 1.3], [T12.oito, 900, 470, 1.15], [T12.missao, 960, 520, 1]]);
    aplicaCam(cx, cy, z, t, t < T12.saiu + .9 ? 0 : 1); sala(t, cx, cy);
    const P = pose(t, [[INI[12], "maravilhada"], [T12.testou - .05, "foco"], [T12.oito - .05, "feliz"]]);
    P.tecla = P.emo === "foco" && t > T12.q1 - .2 && t < T12.q2 + .4 ? 1 : 0;
    const kl = seg(t, INI[12] + .35, INI[12] + .75); g.save(); g.globalAlpha = kl; if (kl > 0) lara(1290, 668, 1.05, P, t, "corpo"); g.restore(); mesa(t);
    const kp = 1 - seg(t, INI[12] + .1, INI[12] + .9);
    monitor(t, (x0, y0, w, h) => { if (kp < .62) { g.globalAlpha = cl(1 - kp * 1.6); calcSimples(t, x0, y0, w, h); g.globalAlpha = 1; } if (kp > 0) { g.globalAlpha = kp; portal(t, x0, y0, w, h, kp); g.globalAlpha = 1; } });
    teclas(1290, 698, 420, 56, t, (r, q) => P.tecla > 0 && hash(r * 13 + q + Math.floor(t * 9)) > .9);
    g.fillStyle = "#e2e8f0"; g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath(); g.ellipse(1560, 700, 34, 22, 0, 0, 7); g.fill(); g.stroke();
    g.save(); g.globalAlpha = kl; if (kl > 0) lara(1290, 668, 1.05, P, t, "bracos"); g.restore();
    // a viagem relâmpago: os 3 carimbos de novo, em cima do monitor
    g.save(); g.globalAlpha = 1 - seg(t, T12.missao - .3, T12.missao); [[T12.e, COR_E, "E"], [T12.p, COR_P, "P"], [T12.s, COR_S, "S"]].forEach(([t0, cor, l], n) => chipEtapa(l, 560 + n * 140, 180, seg(t, t0 - .05, t0 + .3), cor));
    for (let n = 0; n < 2; n++) if (t > [T12.p, T12.s][n]) { g.fillStyle = NAVY; g.beginPath(); g.moveTo(618 + n * 140, 170); g.lineTo(636 + n * 140, 180); g.lineTo(618 + n * 140, 190); g.fill(); } g.restore();
    palavra("MISSÃO CUMPRIDA!", 900, 240, seg(t, T12.missao - .05, T12.missao + .35), 120);
    confete(t, T12.missao, 960, 220);
    g.setTransform(1, 0, 0, 1, 0, 0); clarao(t, INI[12], .5);
  } };

/* ============================================================================
   CENA 13 — ONDE EU USO ISSO? mercado, celular, urna (E → P → S em cada um)
   ============================================================================ */
const T13 = { onde: wt(13, "onde"), merc: wt(13, "mercado"), leitor: wt(13, "leitor"), e1: wt(13, "entrada"), comp: wt(13, "processa"), s1: wt(13, "saida"), cel: wt(13, "celular"), mic: wt(13, "microfone"), proc: wt(13, "entende"), resp: wt(13, "aparece"), urna: wt(13, "urna"), dig: wt(13, "digita"), conf: wt(13, "confere"), foto: wt(13, "foto"), cupom: wt(13, "cupom") };
const ONDE = [
  { x: -1000, cor: "#0e7490", tit: "NO MERCADO", t: wt(13, "caixa"), E: T13.e1, P: T13.comp, S: T13.s1,
    ic(t) { // leitor passando no produto, preço na tela e cupom
      g.fillStyle = "#fef3c7"; g.strokeStyle = NAVY; g.lineWidth = 5; rr(-200, -40, 150, 110, 10); g.fill(); g.stroke(); for (let n = 0; n < 12; n++) { g.fillStyle = NAVY; g.fillRect(-185 + n * 11, -20, n % 3 ? 4 : 7, 60); }
      if (t > T13.leitor) { const y = -30 + ((t * 2) % 1) * 90; g.strokeStyle = "rgba(239,68,68,.9)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-210, y); g.lineTo(-40, y); g.stroke(); }
      g.save(); g.translate(30, -40); g.scale(.55, .55); DES.leitor(false); g.restore();
      g.fillStyle = "#0f172a"; rr(80, -110, 170, 100, 10); g.fill(); if (t > T13.comp) txt("R$ 5,00", 165, -60, 30, 800, "#86efac");
      if (t > T13.cupom) { const k = seg(t, T13.cupom, T13.cupom + .8); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 3; rr(120, 0, 100, 120 * k, 4); g.fill(); g.stroke(); } } },
  { x: 0, cor: "#7c3aed", tit: "NO CELULAR", t: T13.cel, E: T13.mic + .4, P: T13.proc, S: T13.resp,
    ic(t) { g.save(); g.scale(.95, .95); celularDes(false); g.restore(); for (let n = 0; n < 3; n++) { if (t < T13.mic) break; const f = (t * 1.5 + n / 3) % 1; g.strokeStyle = `rgba(37,99,235,${1 - f})`; g.lineWidth = 5; g.beginPath(); g.arc(-120, 60, 20 + f * 60, Math.PI * .7, Math.PI * 1.3); g.stroke(); }
      if (t > T13.resp) { const k = back(seg(t, T13.resp, T13.resp + .4)); g.save(); g.translate(150, -60); g.scale(k, k); g.fillStyle = "#fff"; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-70, -40, 140, 70, 20); g.fill(); g.stroke(); txt("☀️ 30 °C", 0, -6, 26, 800, NAVY); g.restore(); } } },
  { x: 1000, cor: "#b45309", tit: "NA URNA ELETRÔNICA", t: T13.urna, E: T13.dig, P: T13.conf, S: T13.foto,
    ic(t) { g.save(); g.scale(.75, .75); DES.urna(false); if (t > T13.dig) { const n = Math.min(2, Math.floor((t - T13.dig) * 4)); txt("1 2".slice(0, n * 2 - 1 > 0 ? n * 2 - 1 : 1), -80, 70, 40, 900, NAVY); }
      if (t > T13.foto) { g.fillStyle = "#cbd5e1"; rr(-160, -96, 90, 110, 8); g.fill(); g.fillStyle = "#64748b"; g.beginPath(); g.arc(-115, -60, 22, 0, 7); g.fill(); rr(-145, -30, 60, 40, 16); g.fill(); }
      if (t > T13.conf && t < T13.foto) { g.fillStyle = YEL; txt("conferindo…", -80, -20, 26, 800, YEL); } g.restore(); } }];
CENAS[13] = { chip: "ONDE EU USO ISSO?",
  sons() { const s = [[INI[13] + .02, "whoosh"], [T13.onde, "festa"]]; ONDE.forEach(O => { s.push([O.t, "pop"], [O.E, "toque"], [O.P, "toque"], [O.S, "ding"]); }); return s; },
  draw(t) {
    const cam = camAt(t, [[INI[13], 0, -200, .6], [T13.onde + 1.2, 0, -200, .6], [T13.merc - .3, -1000, 0, .9], [T13.s1 + .3, -1000, 0, .9], [T13.cel - .3, 0, 0, .9], [T13.resp + .3, 0, 0, .9], [T13.urna - .3, 1000, 0, .9], [T13.foto + .4, 1000, 0, .9], [FIMC[13], 0, -60, .55]]);
    telaGrandeFundo(t, cam, "#ecfeff");
    { const ka = 1 - seg(t, T13.onde + .9, T13.onde + 1.2) * (1 - seg(t, FIMC[13] - .5, FIMC[13] - .2)); g.save(); g.globalAlpha = ka; palavra("ONDE EU USO ISSO?", 0, -470, seg(t, T13.onde - .05, T13.onde + .35), 120); g.restore(); }
    ONDE.forEach((O, n) => { adesivo(f => { cartaoAdesivo({ cor: O.cor, tit: O.tit, ic: tt => { g.scale(1.45, 1.45); g.translate(0, -12); O.ic(tt); }, x: O.x }, t, f, null, 860, 640); if (f) return;
        [["E", O.E, COR_E], ["P", O.P, COR_P], ["S", O.S, COR_S]].forEach(([l, t0, cor], m) => { chipEtapa(l, -150 + m * 150, 230, seg(t, t0 - .05, t0 + .3), cor); if (m < 2) { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-92 + m * 150, 220); g.lineTo(-74 + m * 150, 230); g.lineTo(-92 + m * 150, 240); g.fill(); } }); },
      O.x, 60, 1, [-.02, .015, -.015][n], seg(t, O.t - .1, O.t + .35)); });
    if (t < INI[13] + .55) cortinaDiagonal(1 - seg(t, INI[13], INI[13] + .55), () => CENAS[12].draw(Math.min(t, FIMC[12] - .01)));
  } };

/* ============================================================================
   CENA 14 — FINAL: agora é com vocês!
   ============================================================================ */
const T14 = { agora: wt(14, "agora"), abram: wt(14, "abram"), missao: wt(14, "missao") };
CENAS[14] = { chip: "",
  sons() { return [[INI[14] + .02, "whoosh"], [T14.agora, "festa"], [T14.missao, "ding"]]; },
  draw(t) {
    const cam = camAt(t, [[INI[14], 0, 0, .85], [FIM, 0, 0, .95]]);
    telaGrandeFundo(t, cam, "#eef2ff");
    const P = pose(t, [[INI[14], "feliz"]]); P.bd = [2.6 + Math.sin(t * 9) * .3, .3]; P.be = [.4, .2];
    lara(-560, 250, .8, P, t, null, { passo: 0 });
    confete(t, T14.agora, 260, -200);
    palavra("AGORA É COM VOCÊS!", 260, -200, seg(t, INI[14] + .05, INI[14] + .45), 110);
    adesivo(f => { rr(-330, -60, 660, 120, 60); if (f) return g.stroke(); g.fillStyle = COR_P; g.fill(); txt("Missão 2 no portal", 0, 4, 52, 900, "#fff"); }, 260, 20, 1, -.02, seg(t, T14.missao - .05, T14.missao + .35));
    const kf = eout(seg(t, INI[14] + .2, INI[14] + .7)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; rr(-140, 140, 800, 82, 41); g.fill(); txt("Prof. Welington Laignier", 260, 182, 46, 900, NAVY); g.restore();
  } };

[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].forEach(k => { const d = CENAS[k].draw; CENAS[k].draw = t => { window.HUD_ON = [3, 5, 6].includes(k); d(t); }; });
iniciarVideo(CENAS);

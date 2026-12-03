function emo(e, x, y, tam) { g.save(); g.fillStyle = "#fff"; g.font = `${tam || 60}px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(e, x, y); g.restore(); }
const CONT = "#14213d";

/* ---------- 🤖 Cronobô ---------- */
// o: { olhos: "normal"|"feliz"|"susto"|"triste"|"desligado", pecas: 0..8, brilho: [idx, k], bracoD, bracoE, frio: 0..1, pisca, fala: bool, rodas }
const PECAS = [["PROGRAMA", "#f59e0b", "🗂️"], ["NEURÔNIO", "#22c55e", "⚡"], ["PERGUNTA", "#3b82f6", "💬"], ["NOME: IA", "#a855f7", "🏷️"],
  ["EXEMPLOS", "#ec4899", "🔁"], ["ESTRATÉGIA", "#ef4444", "♞"], ["OLHOS", "#06b6d4", "👁️"], ["ATENÇÃO", "#eab308", "🔦"]];
function cronobo(x, y, s, t, o) { o = o || {}; g.save(); g.translate(x, y); g.scale(s, s); const b = o.parado ? 0 : Math.sin(t * 3) * 3, frio = o.frio || 0;
  g.lineJoin = "round"; g.lineWidth = 6; g.strokeStyle = CONT;
  // sombra no chão
  g.fillStyle = "rgba(0,0,0,.28)"; g.beginPath(); g.ellipse(0, 6, 92, 16, 0, 0, 7); g.fill();
  // rodas/pés
  g.fillStyle = "#334155"; rr(-70, -34, 52, 36, 16); g.fill(); g.stroke(); rr(18, -34, 52, 36, 16); g.fill(); g.stroke();
  // braços (antes do corpo)
  const braco = (lado, ang) => { g.save(); g.translate(lado * 82, -186 + b); g.rotate(ang); g.fillStyle = "#0e7490"; rr(-13, 0, 26, 86, 13); g.fill(); g.stroke();
    g.fillStyle = "#facc15"; g.beginPath(); g.arc(0, 96, 18, 0, 7); g.fill(); g.stroke(); g.restore(); };
  braco(-1, o.bracoE != null ? o.bracoE : .25); braco(1, o.bracoD != null ? o.bracoD : -.25);
  // corpo
  g.fillStyle = frio > .5 ? "#94a3b8" : "#14b8a6"; rr(-86, -232 + b, 172, 200, 30); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,.22)"; rr(-72, -220 + b, 30, 160, 14); g.fill(); // reflexo
  // painel de peças (2 × 4)
  g.fillStyle = "#0f172a"; rr(-66, -214 + b, 132, 150, 16); g.fill(); g.stroke();
  for (let i = 0; i < 8; i++) { const cx = -36 + (i % 2) * 72, cy = -190 + b + Math.floor(i / 2) * 35, tem = i < (o.pecas || 0);
    g.lineWidth = 3; g.fillStyle = tem ? PECAS[i][1] : "#1e293b"; rr(cx - 28, cy - 14, 56, 28, 8); g.fill(); g.strokeStyle = tem ? "#fff" : "#475569"; g.stroke();
    if (o.brilho && o.brilho[0] === i && o.brilho[1] > 0) { g.save(); g.globalAlpha = 1 - o.brilho[1]; g.strokeStyle = "#fef08a"; g.lineWidth = 6; rr(cx - 28 - 20 * o.brilho[1], cy - 14 - 20 * o.brilho[1], 56 + 40 * o.brilho[1], 28 + 40 * o.brilho[1], 10); g.stroke(); g.restore(); }
    if (tem) emo(PECAS[i][2], cx, cy + 1, 18); }
  g.strokeStyle = CONT; g.lineWidth = 6;
  // pescoço
  g.fillStyle = "#475569"; rr(-20, -252 + b, 40, 24, 6); g.fill(); g.stroke();
  // cabeça (tela)
  g.fillStyle = frio > .5 ? "#cbd5e1" : "#e2e8f0"; rr(-78, -372 + b, 156, 124, 34); g.fill(); g.stroke();
  g.fillStyle = "#0b1226"; rr(-62, -356 + b, 124, 92, 24); g.fill();
  // antena com ampulheta (o "tempo")
  g.fillStyle = "#64748b"; rr(-5, -404 + b, 10, 34, 4); g.fill(); g.stroke();
  g.save(); g.translate(0, -424 + b); g.rotate(Math.sin(t * 1.5) * .12); g.fillStyle = "#facc15"; rr(-22, -30, 44, 8, 3); g.fill(); g.stroke(); rr(-22, 16, 44, 8, 3); g.fill(); g.stroke();
  g.fillStyle = "#e0f2fe"; g.beginPath(); g.moveTo(-16, -22); g.lineTo(16, -22); g.lineTo(3, -2); g.lineTo(16, 16); g.lineTo(-16, 16); g.lineTo(-3, -2); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke();
  const areia = (t * .08) % 1; g.fillStyle = "#f59e0b"; g.beginPath(); g.moveTo(-12 + 9 * areia, -18 + 14 * areia); g.lineTo(12 - 9 * areia, -18 + 14 * areia); g.lineTo(2, -3); g.lineTo(-2, -3); g.fill();
  g.beginPath(); g.moveTo(-12 * areia, 16 - 10 * areia); g.lineTo(12 * areia, 16 - 10 * areia); g.lineTo(14, 15); g.lineTo(-14, 15); g.fill(); g.restore();
  // rosto
  const olhos = o.olhos || "normal", py = -318 + b, pis = o.pisca ? .12 : 1;
  g.fillStyle = olhos === "desligado" ? "#1e293b" : "#67e8f9"; g.strokeStyle = "#67e8f9"; g.lineWidth = 7; g.lineCap = "round";
  if (olhos === "desligado") { g.strokeStyle = "#334155"; g.beginPath(); g.moveTo(-36, py); g.lineTo(-14, py); g.moveTo(14, py); g.lineTo(36, py); g.stroke(); }
  else if (olhos === "feliz") { g.beginPath(); g.arc(-25, py + 6, 13, Math.PI, 0); g.stroke(); g.beginPath(); g.arc(25, py + 6, 13, Math.PI, 0); g.stroke(); }
  else if (olhos === "susto") { g.beginPath(); g.arc(-25, py, 15, 0, 7); g.arc(25, py, 15, 0, 7); g.fill(); g.fillStyle = "#0b1226"; g.beginPath(); g.arc(-25, py, 5, 0, 7); g.arc(25, py, 5, 0, 7); g.fill(); }
  else if (olhos === "triste") { g.beginPath(); g.ellipse(-25, py + 4, 11, 9 * pis, 0, 0, 7); g.ellipse(25, py + 4, 11, 9 * pis, 0, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(-40, py - 16); g.lineTo(-14, py - 10); g.moveTo(40, py - 16); g.lineTo(14, py - 10); g.stroke(); }
  else { g.beginPath(); g.ellipse(-25, py, 12, 15 * pis, 0, 0, 7); g.ellipse(25, py, 12, 15 * pis, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(-21, py - 5, 4, 0, 7); g.arc(29, py - 5, 4, 0, 7); g.fill(); }
  // boca
  g.strokeStyle = "#67e8f9"; g.lineWidth = 5; const by = py + 34;
  if (olhos === "susto") { g.fillStyle = "#67e8f9"; g.beginPath(); g.ellipse(0, by, 9, 11, 0, 0, 7); g.fill(); }
  else if (o.fala) { const a = Math.abs(Math.sin(t * 14)); g.fillStyle = "#67e8f9"; rr(-14, by - 4, 28, 4 + a * 12, 4); g.fill(); }
  else if (olhos === "triste") { g.beginPath(); g.arc(0, by + 10, 12, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke(); }
  else if (olhos !== "desligado") { g.beginPath(); g.arc(0, by - 8, 14, .2 * Math.PI, .8 * Math.PI); g.stroke(); }
  // gelo
  if (frio > 0) { g.globalAlpha = frio * .75; g.fillStyle = "#e0f2fe"; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-78 + i * 19, -372 + b); g.lineTo(-70 + i * 19, -350 + b + (i % 3) * 8); g.lineTo(-62 + i * 19, -372 + b); g.fill(); } g.globalAlpha = 1; }
  g.restore(); }


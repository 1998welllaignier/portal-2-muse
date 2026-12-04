/* ============================================================================
   🏙️ ISOMÉTRICO 2.5D — projeção 2:1 feita à mão (sem 3D de verdade, sem perspectiva)
   Use para LUGARES, SISTEMAS e CAMINHOS: o "dentro" de uma coisa vira uma cidadezinha,
   ilha ou maquete, e a informação viaja pelas trilhas (pulsos que nunca param).
   Coordenadas: célula (i, j) do chão e altura h em pixels. IP(i, j, h) → ponto do mundo.
     · i cresce para a direita-baixo, j para a esquerda-baixo; i − j constante = mesma coluna da tela;
       i + j constante = mesma linha da tela (bom para pôr paradas lado a lado).
     · desenhe do fundo para a frente: ordene os objetos por (i + j).
   ============================================================================ */
const TW = 128, TH = 64;
const IP = (i, j, h = 0) => [(i - j) * TW / 2, (i + j) * TH / 2 - h];
/** caixa: canto (i, j), tamanho a × b células, altura h, cores [topo, esquerda, direita], base z0 */
function caixaI(i, j, a, b, h, cor, z0 = 0, contorno) {
  const A = IP(i, j + b, z0), B = IP(i + a, j + b, z0), C = IP(i + a, j, z0);
  const At = IP(i, j + b, z0 + h), Bt = IP(i + a, j + b, z0 + h), Ct = IP(i + a, j, z0 + h), Dt = IP(i, j, z0 + h);
  const st = contorno === false ? null : "rgba(30,42,74,.55)";
  poly([A, B, Bt, At], cor[1], st, 2); poly([B, C, Ct, Bt], cor[2], st, 2); poly([Dt, Ct, Bt, At], cor[0], st, 2);
}
/** texto "deitado" no chão (ou no telhado, com h) */
function noChao(i, j, h, s, size, peso, cor) { const [x, y] = IP(i, j, h); g.save(); g.translate(x, y); g.transform(1, .5, -1, .5, 0, 0);
  g.font = `${peso} ${size}px ${F}`; g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 0, 0); g.restore(); }
/** texto pintado na parede que olha para a esquerda-baixo */
function naParedeE(i, j, h, s, size, peso, cor) { const [x, y] = IP(i, j, h); g.save(); g.translate(x, y); g.transform(1, .5, 0, 1, 0, 0);
  g.font = `${peso} ${size}px ${F}`; g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 0, 0); g.restore(); }
/** ilha flutuante (placa) com grade fina no chão */
function ilhaI(i0, j0, a, b, cores, grade) { caixaI(i0, j0, a, b, 34, cores || ["#2f9e6b", "#1f7a52", "#16613f"], -34);
  if (grade === false) return; g.save(); g.globalAlpha = .22; for (let i = i0; i <= i0 + a; i++) trilhaI([[i, j0], [i, j0 + b]], "#d1fae5", 1.5); for (let j = j0; j <= j0 + b; j++) trilhaI([[i0, j], [i0 + a, j]], "#d1fae5", 1.5); g.restore(); }
/** linha no chão passando por pontos [[i, j], ...] */
function trilhaI(pts, cor, lw) { g.strokeStyle = cor; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); pts.forEach(([i, j], k) => { const [x, y] = IP(i, j); k ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); }
/** estrada dourada com tracejado andando (a rota da informação) */
function rotaI(pts, t) { trilhaI(pts, "#a16207", 26); trilhaI(pts, "#fbbf24", 16); g.save(); g.setLineDash([10, 14]); g.lineDashOffset = -t * 40; trilhaI(pts, "#fff7cc", 3); g.restore(); }
/** posição (i, j) a uma fração u (0..1) do caminho */
function noCaminho(pts, u) { const L = []; let tot = 0; for (let k = 0; k < pts.length - 1; k++) { const d = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]); L.push(d); tot += d; }
  let f = cl(u) * tot, k = 0; while (k < L.length - 1 && f > L[k]) { f -= L[k]; k++; } const v = L[k] ? f / L[k] : 0; return [lerp(pts[k][0], pts[k + 1][0], v), lerp(pts[k][1], pts[k + 1][1], v)]; }
/** dados viajando pelas trilhas: n bolinhas de luz, sempre em movimento */
function pulsos(pts, t, vel, cor, n) {
  for (let m = 0; m < n; m++) { const [i, j] = noCaminho(pts, (t * vel + m / n) % 1), [x, y] = IP(i, j);
    const rg = g.createRadialGradient(x, y, 0, x, y, 18); rg.addColorStop(0, cor); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 18, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
}
/** capacitor (a "árvore" da placa-mãe) */
function capacitor(i, j, t, n) { const [x, y] = IP(i, j); g.fillStyle = "rgba(0,0,0,.18)"; g.beginPath(); g.ellipse(x + 6, y + 3, 22, 11, 0, 0, 7); g.fill();
  const cor = n % 2 ? "#2563eb" : "#111827"; g.fillStyle = cor; g.fillRect(x - 18, y - 52, 36, 52); g.beginPath(); g.ellipse(x, y, 18, 9, 0, 0, Math.PI); g.fill();
  g.fillStyle = n % 2 ? "#93c5fd" : "#6b7280"; g.beginPath(); g.ellipse(x, y - 52, 18, 9, 0, 0, 7); g.fill(); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 7, y - 54); g.lineTo(x + 7, y - 50); g.stroke();
  g.fillStyle = n % 2 ? "#bfdbfe" : "#9ca3af"; g.fillRect(x + 8, y - 46, 5, 40); }
/** engrenagem achatada (gira no telhado) */
function engrI(x, y, r, a, cor) { g.save(); g.translate(x, y); g.scale(1, .5); g.rotate(a); g.fillStyle = cor; for (let i = 0; i < 10; i++) { g.save(); g.rotate(i * Math.PI / 5); g.fillRect(-r * .14, -r * 1.2, r * .28, r * .4); g.restore(); } g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.arc(0, 0, r * .35, 0, 7); g.fill(); g.restore(); }
/** LEDs piscando espalhados no chão */
function ledsI(t, i0, j0, a, b, n) { for (let k = 0; k < n; k++) { const [x, y] = IP(i0 + hash(k + 9) * a, j0 + hash(k + 19) * b); g.fillStyle = (Math.floor(t * 3 + k) % 3) ? "rgba(134,239,172,.9)" : "rgba(34,197,94,.35)"; g.beginPath(); g.ellipse(x, y, 6, 3, 0, 0, 7); g.fill(); } }
/** céu escuro "dentro do gabinete", com brilhos */
function ceuDentro(t) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#0b1a3a"); gr.addColorStop(1, "#122a5c"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const x = hash(i) * W, y = hash(i + 50) * H * .8, a = .3 + .3 * Math.sin(t * 2 + i); g.fillStyle = `rgba(147,197,253,${a})`; g.fillRect(x, y, 3, 3); } g.restore(); }
/** prédio que "cresce" (h × back), para o efeito de a cidade nascer em onda */
const cresce = (t, t0, d) => back(seg(t, t0 + d * .08, t0 + .55 + d * .08));

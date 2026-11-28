/* ===== Peças da "Revisão relâmpago" (28/11/2026) — colar no começo do cenas.js de cada parte =====
   Regra: nada de ano, bimestre, turma ou data dentro do vídeo (o portal mostra isso por cima). */
const em = (f, w, n) => { const p = f.split(/\s+/); let c = 0; const i = p.findIndex(x => x.toLowerCase().replace(/[^\wà-úç]/g, "").startsWith(w.toLowerCase()) && c++ === (n || 0)); return Math.max(0, i) / 2.55 + .35; };
const emE = (f, w, n) => { const p = f.split(/\s+/); let c = 0; const i = p.findIndex(x => x.toLowerCase().replace(/[^\wà-úç]/g, "") === w.toLowerCase() && c++ === (n || 0)); return Math.max(0, i) / 2.55 + .35; };
const io2 = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
function emo(e, x, y, tam) { g.save(); g.fillStyle = "#fff"; g.font = `${tam || 60}px ${F}`; g.textAlign = "center"; g.fillText(e, x, y); g.restore(); }
function camera(t, kf) { let a = kf[0], b = kf[kf.length - 1]; for (let i = 0; i < kf.length - 1; i++) if (t >= kf[i][0] && t <= kf[i + 1][0]) { a = kf[i]; b = kf[i + 1]; break; }
  const k = io2(cl((t - a[0]) / Math.max(.01, b[0] - a[0]))), x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), z = lerp(a[3], b[3], k);
  g.translate(640, 360); g.scale(z, z); g.translate(-x, -y); }
function etq(txt, x, y, cor, k) { if (k <= 0) return; g.save(); g.globalAlpha = cl(k); g.font = `800 20px ${F}`; const w = g.measureText(txt).width + 24; g.fillStyle = cor || "#fff"; rr(x - w / 2, y - 18, w, 36, 10); g.fill(); g.fillStyle = NAVY; g.textAlign = "center"; g.fillText(txt, x, y + 7); g.restore(); }
function cartaoC(txt, x, y, w, cor, k, sub) { if (k <= 0) return; const s = back(cl(k)); g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = cor; g.shadowColor = "rgba(0,0,0,.25)"; g.shadowBlur = 14; rr(-w / 2, -50, w, 100, 22); g.fill(); g.shadowBlur = 0;
  let tam = 34; g.font = `800 ${tam}px ${F}`; while (g.measureText(txt).width > w - 40 && tam > 18) { tam -= 2; g.font = `800 ${tam}px ${F}`; }
  g.fillStyle = NAVY; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, sub ? -14 : 0); if (sub) { g.font = `600 21px ${F}`; g.fillStyle = "#334155"; g.fillText(sub, 0, 24); } g.restore(); g.textBaseline = "alphabetic"; }
function placaShow(txt, x, y, k, cor) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.font = `900 30px ${F}`; const w = g.measureText(txt).width + 50;
  g.fillStyle = "#0f172a"; rr(-w / 2 - 6, -36, w + 12, 72, 18); g.fill(); g.fillStyle = cor || "#facc15"; rr(-w / 2, -30, w, 60, 14); g.fill(); g.fillStyle = NAVY; g.textAlign = "center"; g.fillText(txt, 0, 11); g.restore(); }
function ondeUso(t, F_, itens) { fundoEscuro(t, "#0e7490"); palavra("ONDE EU USO ISSO?", 640, 100, seg(t, 0, .4), 50);
  itens.forEach(([w, e, a, b], i) => { const t0 = em(F_, w), k = seg(t, t0, t0 + .4); if (k <= 0) return; const z = back(cl(k)), x = 640 + (i - (itens.length - 1) / 2) * 390; g.save(); g.translate(x, 340); g.scale(z, z);
    g.fillStyle = "#fff"; rr(-180, -150, 360, 300, 22); g.fill(); g.restore(); emo(e, x, 310, 90 * z); g.fillStyle = NAVY; g.font = `800 22px ${F}`; g.textAlign = "center"; g.fillText(a, x, 390); g.font = `600 18px ${F}`; g.fillStyle = "#475569"; g.fillText(b, x, 428); }); }

/* Faixa fixa "REVISÃO RELÂMPAGO · MISSÃO X" no alto de todas as cenas (exceto a abertura e o fim) */
function faixaRev(t, missao) { g.save(); g.fillStyle = "rgba(10,16,36,.72)"; rr(16, 14, 330, 40, 20); g.fill(); g.fillStyle = "#facc15"; g.font = `800 18px ${F}`; g.textAlign = "left"; g.fillText("⚡ REVISÃO · " + missao, 34, 41); g.restore(); }
/* Raio animado (marca visual da revisão) */
function raio(x, y, s, t, k) { if (k <= 0) return; const z = back(cl(k)) * s * (1 + Math.sin(t * 9) * .04); g.save(); g.translate(x, y); g.scale(z, z); g.rotate(.12); g.shadowColor = "#fde047"; g.shadowBlur = 30; g.fillStyle = "#facc15"; g.strokeStyle = "#a16207"; g.lineWidth = 5;
  g.beginPath(); g.moveTo(20, -110); g.lineTo(-48, 10); g.lineTo(0, 10); g.lineTo(-26, 110); g.lineTo(52, -20); g.lineTo(4, -20); g.closePath(); g.fill(); g.stroke(); g.restore(); }
/* Abertura da revisão: raio + "REVISÃO RELÂMPAGO" + nome da missão + mini cena (desenhada antes) + nome do professor */
function aberturaRev(t, missao, titulo) { const k1 = seg(t, .05, .45), k2 = seg(t, .4, .8), k3 = seg(t, .9, 1.3);
  g.save(); g.fillStyle = "rgba(10,16,36,.6)"; g.fillRect(0, 60, 1280, 170); g.restore();
  raio(110, 145, .55, t, k1); raio(1170, 145, .55, t + .4, k1);
  palavra("REVISÃO RELÂMPAGO", 640, 135, k1, 64);
  if (k2 > 0) { g.save(); g.globalAlpha = cl(k2); g.textAlign = "center"; g.lineJoin = "round"; g.strokeStyle = "rgba(20,30,60,.9)"; g.lineWidth = 9; g.fillStyle = "#fff"; g.font = `800 40px ${F}`; g.strokeText(missao + ": " + titulo, 640, 198); g.fillText(missao + ": " + titulo, 640, 198); g.restore(); }
  const kp = back(k3); if (kp > 0) { g.save(); g.translate(640, 662); g.scale(kp, kp); g.fillStyle = AMAR; rr(-250, -30, 500, 60, 30); g.fill(); g.fillStyle = NAVY; g.font = `800 28px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("Prof. Welington Laignier", 0, 1); g.restore(); g.textBaseline = "alphabetic"; } }
/* Cena "PEGADINHA!": placa vermelha que pisca, a afirmação errada riscada (❌) e a certa (✅) */
function pegadinha(t, F_, errada, certa, wErr, wCerto, desenho) { fundoEscuro(t, "#7f1d1d");
  const pis = Math.floor(t * 3) % 2 === 0; g.save(); const kk = back(seg(t, 0, .4)); g.translate(640, 92); g.scale(kk, kk); g.rotate(-.03); g.fillStyle = pis ? "#facc15" : "#fde68a"; rr(-250, -48, 500, 96, 20); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 6; rr(-250, -48, 500, 96, 20); g.stroke();
  g.fillStyle = "#b91c1c"; g.font = `900 52px ${F}`; g.textAlign = "center"; g.fillText("🚨 PEGADINHA!", 0, 18); g.restore();
  const te = em(F_, wErr), tc = em(F_, wCerto);
  if (desenho) desenho(t, te, tc);
  cartaoC(errada, 640, 300, 900, "#fecaca", seg(t, .6, 1.0)); if (t > te) { xVermelho(1140, 300, 34, seg(t, te, te + .3)); if (t > te + .2) { g.save(); g.strokeStyle = "#dc2626"; g.lineWidth = 8; g.globalAlpha = cl(seg(t, te + .1, te + .4)); g.beginPath(); g.moveTo(230, 300); g.lineTo(lerp(230, 1050, cl(seg(t, te + .1, te + .5))), 300); g.stroke(); g.restore(); } }
  if (t > tc) { cartaoC(certa, 640, 450, 900, "#bbf7d0", seg(t, tc, tc + .4)); visto(1140, 450, 32, seg(t, tc + .2, tc + .5)); } }
/* Cena "DESAFIO RELÂMPAGO": pergunta, opções, relógio 3-2-1 sincronizado com a fala e a resposta que acende */
function desafio(t, F_, pergunta, opcoes, certa, wConta, wResp, desenho, nResp) { fundoEscuro(t, "#312e81"); raio(120, 100, .45, t, seg(t, 0, .3)); palavra("DESAFIO RELÂMPAGO", 640, 90, seg(t, 0, .4), 50);
  cartaoC(pergunta, 640, 200, 1040, "#fff", seg(t, .3, .7));
  const tc = em(F_, wConta), tr = em(F_, wResp, nResp || 0), resp = t > tr;
  if (desenho) desenho(t, tc, tr);
  opcoes.forEach((o, i) => { const x = 640 + (i - (opcoes.length - 1) / 2) * 380, k = seg(t, .8 + i * .2, 1.2 + i * .2); const cor = resp ? (i === certa ? "#86efac" : "#cbd5e1") : "#fde68a"; cartaoC(o, x, 360, 340, cor, k); if (resp && i === certa) visto(x + 150, 320, 26, seg(t, tr, tr + .3)); });
  if (t > tc && !resp) { const fr = cl((t - tc) / Math.max(.6, tr - tc)), n = 3 - Math.min(2, Math.floor(fr * 3)); g.save(); g.translate(640, 540); g.fillStyle = "#0f172a"; g.beginPath(); g.arc(0, 0, 74, 0, 7); g.fill();
    g.strokeStyle = "#facc15"; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 62, -Math.PI / 2, -Math.PI / 2 + (1 - fr) * 6.283); g.stroke(); g.fillStyle = "#fff"; g.font = `900 72px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 0, 4); g.restore(); g.textBaseline = "alphabetic"; }
  if (resp) placaShow("RESPOSTA: " + opcoes[certa].toUpperCase() + "!", 640, 540, seg(t, tr, tr + .4), "#86efac"); if (resp) confete(t, tr); }
/* Fim da parte: "MISSÃO X REVISADA!" com o professor em destaque */
function fimRev(t, missao, pessoas) { fundoEscuro(t); g.textAlign = "center"; palavra(missao.toUpperCase() + " REVISADA!", 640, 210, seg(t, 0, .4), 70); g.globalAlpha = out(seg(t, .3, .9)); g.fillStyle = AMAR; g.font = `800 56px ${F}`; g.fillText("Prof. Welington Laignier", 640, 330); g.globalAlpha = 1;
  raio(170, 420, .7, t, seg(t, .2, .6)); raio(1110, 420, .7, t + .5, seg(t, .2, .6));
  (pessoas || []).forEach((p, i) => boneco(Object.assign({ x: i ? 1000 : 280, y: 700, s: .85, braco: -2.8 + Math.sin(t * 10 + i) * .25, bracoE: 2.8, pisca: pisca(t + i * .7) }, p))); confete(t, .4); }

/* ===== 🚂 TREM DA REVISÃO (decidido pelo professor em 28/11/2026): cada parte é uma estação ===== */
const COR_TREM = ["#dc2626", "#2563eb", "#16a34a", "#9333ea"]; // cor do vagão por missão (M1…M4)
/* Cenário da estação: céu, montanhas ao fundo, plataforma, trilhos e a placa "ESTAÇÃO MISSÃO N" */
function estacao(t, nome, cor) { const gr = g.createLinearGradient(0, 0, 0, 720); gr.addColorStop(0, "#38bdf8"); gr.addColorStop(1, "#bae6fd"); g.fillStyle = gr; g.fillRect(-400, -300, 2080, 1320);
  for (let i = 0; i < 4; i++) { const x = ((i * 520 - t * 6) % 2080 + 2080) % 2080 - 400; g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(x, 90 + i % 2 * 40, 34, 0, 7); g.arc(x + 40, 80 + i % 2 * 40, 44, 0, 7); g.arc(x + 84, 92 + i % 2 * 40, 30, 0, 7); g.fill(); }
  g.fillStyle = "#86c06c"; g.beginPath(); g.moveTo(-400, 380); for (let x = -400; x <= 1680; x += 160) g.lineTo(x, 300 + Math.sin(x * .013) * 40); g.lineTo(1680, 400); g.lineTo(-400, 400); g.fill();
  g.fillStyle = "#4d7c3f"; g.fillRect(-400, 380, 2080, 40);
  g.fillStyle = "#a16207"; g.fillRect(-400, 545, 2080, 14); for (let x = -400; x < 1680; x += 46) { g.fillStyle = "#78350f"; g.fillRect(x, 540, 26, 26); } g.fillStyle = "#94a3b8"; g.fillRect(-400, 536, 2080, 6); g.fillRect(-400, 560, 2080, 6); // trilhos
  g.fillStyle = "#cbd5e1"; g.fillRect(-400, 566, 2080, 160); g.fillStyle = "#facc15"; g.fillRect(-400, 568, 2080, 8); // plataforma com a faixa amarela
  if (nome) { g.fillStyle = "#475569"; g.fillRect(1086, 300, 10, 240); g.fillRect(1264, 300, 10, 240); g.fillStyle = cor || "#1e3a8a"; rr(1040, 250, 280, 80, 14); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 4; rr(1048, 258, 264, 64, 10); g.stroke();
    g.fillStyle = "#fff"; g.textAlign = "center"; g.font = `800 17px ${F}`; g.fillText("ESTAÇÃO", 1180, 282); g.font = `900 28px ${F}`; g.fillText(nome, 1180, 312); } }
/* Trem: locomotiva + vagões; x = frente da locomotiva; fumaça sobe enquanto anda */
function trem(x, y, s, t, cor, andando) { g.save(); g.translate(x, y); g.scale(s, s);
  const vag = (dx, c) => { g.fillStyle = c; rr(dx - 230, -150, 220, 120, 14); g.fill(); g.strokeStyle = "#0f172a"; g.lineWidth = 5; rr(dx - 230, -150, 220, 120, 14); g.stroke(); g.fillStyle = "#e0f2fe"; for (let j = 0; j < 3; j++) { rr(dx - 214 + j * 70, -134, 52, 44, 8); g.fill(); g.stroke(); }
    [dx - 190, dx - 50].forEach(r => { g.fillStyle = "#1e293b"; g.beginPath(); g.arc(r, -22, 22, 0, 7); g.fill(); g.fillStyle = "#94a3b8"; g.beginPath(); g.arc(r, -22, 8, 0, 7); g.fill(); }); g.fillStyle = "#334155"; g.fillRect(dx - 10, -60, 14, 8); };
  vag(-250, "#f59e0b"); vag(-10, cor || "#dc2626");
  g.fillStyle = "#1e293b"; rr(0, -170, 170, 140, 14); g.fill(); g.fillStyle = cor || "#dc2626"; rr(10, -160, 90, 70, 10); g.fill(); g.fillStyle = "#e0f2fe"; rr(22, -150, 64, 44, 8); g.fill();
  g.fillStyle = "#334155"; rr(100, -110, 110, 80, 12); g.fill(); g.fillStyle = "#facc15"; g.beginPath(); g.arc(214, -76, 14, 0, 7); g.fill(); g.fillStyle = "#0f172a"; g.fillRect(130, -170, 34, 60); g.fillRect(124, -176, 46, 12);
  g.fillStyle = "#475569"; g.beginPath(); g.moveTo(210, -30); g.lineTo(250, -4); g.lineTo(210, -4); g.fill(); // limpa-trilhos
  [40, 110, 170].forEach((r, i) => { g.fillStyle = "#1e293b"; g.beginPath(); g.arc(r, -18, i === 0 ? 28 : 22, 0, 7); g.fill(); g.save(); g.translate(r, -18); g.rotate(andando ? t * 8 : 0); g.strokeStyle = "#cbd5e1"; g.lineWidth = 4; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.moveTo(0, -14); g.lineTo(0, 14); g.stroke(); g.restore(); });
  for (let i = 0; i < 5; i++) { const p = ((t * (andando ? 1.2 : .5) + i * .2) % 1); g.fillStyle = `rgba(241,245,249,${.8 * (1 - p)})`; g.beginPath(); g.arc(147 - p * (andando ? 120 : 30), -184 - p * 120, 14 + p * 26, 0, 7); g.fill(); }
  g.restore(); }
/* Fiscal da estação: boneco com quepe e apito */
const FISCAL = { camisa: "#1e3a8a", calca: "#1e293b", pele: "#c68a5b" };
function fiscal(o) { boneco(Object.assign({}, FISCAL, o)); const s = o.s || 1; g.save(); g.translate(o.x, o.y); g.scale(s, s); g.fillStyle = "#1e3a8a"; rr(-46, -222, 92, 30, 10); g.fill(); g.fillStyle = "#0f172a"; rr(-52, -198, 104, 10, 5); g.fill();
  g.fillStyle = "#facc15"; g.beginPath(); g.arc(0, -207, 8, 0, 7); g.fill(); g.restore(); }
/* Passaporte com o carimbo da estação (liga com o "Meu Passaporte de Missões" do portal) */
function passaporte(x, y, s, k, kc, missao, cor) { if (k <= 0) return; const z = back(cl(k)) * s; g.save(); g.translate(x, y); g.scale(z, z); g.rotate(-.04);
  g.fillStyle = "#1e3a8a"; rr(-170, -120, 340, 240, 18); g.fill(); g.fillStyle = "#fef3c7"; rr(-160, -110, 320, 220, 12); g.fill(); g.strokeStyle = "#cbd5e1"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -104); g.lineTo(0, 104); g.stroke();
  g.fillStyle = NAVY; g.font = `800 18px ${F}`; g.textAlign = "center"; g.fillText("🎫 PASSAPORTE", -80, -76); g.font = `600 15px ${F}`; g.fillText("de Missões", -80, -54);
  if (kc > 0) { const zc = 1 + (1 - cl(kc)) * 1.6; g.save(); g.translate(80, 4); g.scale(zc, zc); g.rotate(-.2); g.globalAlpha = cl(kc); g.strokeStyle = cor || "#dc2626"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 66, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 54, 0, 7); g.stroke();
    g.fillStyle = cor || "#dc2626"; g.font = `900 18px ${F}`; g.fillText(missao, 0, -10); g.font = `800 13px ${F}`; g.fillText("REVISADA ✔", 0, 22); g.restore(); }
  g.restore(); }
/* Abertura do trem: "TREM DA REVISÃO" + "Estação Missão N: título" + professor em destaque */
function aberturaTrem(t, missao, titulo) { const k1 = seg(t, .05, .45), k2 = seg(t, .4, .8), k3 = seg(t, .9, 1.3);
  g.save(); g.fillStyle = "rgba(10,16,36,.62)"; rr(110, 60, 1060, 160, 26); g.fill(); g.restore();
  palavra("🚂 TREM DA REVISÃO", 640, 130, k1, 62);
  if (k2 > 0) { g.save(); g.globalAlpha = cl(k2); g.textAlign = "center"; g.lineJoin = "round"; g.strokeStyle = "rgba(20,30,60,.9)"; g.lineWidth = 9; g.fillStyle = "#fff"; g.font = `800 36px ${F}`; const tx = "Estação " + missao + ": " + titulo; g.strokeText(tx, 640, 192); g.fillText(tx, 640, 192); g.restore(); }
  const kp = back(k3); if (kp > 0) { g.save(); g.translate(640, 662); g.scale(kp, kp); g.fillStyle = AMAR; rr(-250, -30, 500, 60, 30); g.fill(); g.fillStyle = NAVY; g.font = `800 28px ${F}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("Prof. Welington Laignier", 0, 1); g.restore(); g.textBaseline = "alphabetic"; } }
/* Fim da estação: o trem parte ("todos a bordo") */
function fimTrem(t, missao, cor, pessoas) { const sai = cl((t - 1.2) / 3); g.save(); camera(t, [[0, 640, 360, 1], [4, 700, 360, 1]]); estacao(t, missao.toUpperCase(), cor);
  (pessoas || []).forEach((p, i) => { if (sai < .15) boneco(Object.assign({ x: 300 + i * 180, y: 700, s: .7, braco: -2.8 + Math.sin(t * 10 + i) * .25, bracoE: .3, pisca: pisca(t + i * .7) }, p)); });
  trem(560 + io2(sai) * 1400, 560, .95, t, cor, sai > 0); fiscal({ x: 1000, y: 700, s: .7, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t + .3) }); g.restore();
  palavra(missao.toUpperCase() + " REVISADA!", 640, 120, seg(t, 0, .4), 62); g.globalAlpha = out(seg(t, .3, .9)); g.fillStyle = AMAR; g.strokeStyle = "rgba(20,30,60,.9)"; g.lineWidth = 8; g.font = `800 44px ${F}`; g.textAlign = "center"; g.strokeText("Prof. Welington Laignier", 640, 190); g.fillText("Prof. Welington Laignier", 640, 190); g.globalAlpha = 1;
  if (sai > 0 && sai < .9) emo("💨 PIUÍ!", 300 + io2(sai) * 900, 330, 44); confete(t, .4); }

/* Painel da estação: o cenário da estação ao fundo, escurecido, com a moldura do painel de embarque (as cenas de conteúdo acontecem "dentro" da estação) */
function painelEstacao(t, cor) { estacao(t, null, cor); g.fillStyle = "rgba(15,23,42,.72)"; g.fillRect(-400, -300, 2080, 1320);
  g.strokeStyle = "#475569"; g.lineWidth = 14; rr(30, 92, 1220, 540, 26); g.stroke(); g.fillStyle = "#facc15"; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(90 + i * 100, 92, 6, 0, 7); g.fill(); } }
/* ================= 9º ano · 🚂 Trem da Revisão · Estação Missão 1 · Grafos e árvores ================= */
const DAVI = { camisa: "#16a34a" };
const davi = o => boneco(Object.assign({}, DAVI, o));
const VG = { A: [300, 400], B: [640, 260], C: [640, 540], D: [980, 400] };
const AG = [["A", "B", 4], ["B", "D", 5], ["A", "C", 3], ["C", "D", 3]];
// grafo: o = {k, pesos, hl:[["A","B"],...], cor:{A:"#..."}, rot:true}
function grafo(o) { o = o || {}; const k = o.k == null ? 1 : o.k, on = (a, b) => (o.hl || []).some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  AG.forEach(([a, b, p], i) => { const kk = seg(k, .2 + i * .1, .5 + i * .1); if (kk <= 0) return; const [x1, y1] = VG[a], [x2, y2] = VG[b]; g.save(); g.globalAlpha = cl(kk); g.strokeStyle = on(a, b) ? (o.corHl || "#facc15") : "#94a3b8"; g.lineWidth = on(a, b) ? 12 : 7; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(lerp(x1, x2, cl(kk)), lerp(y1, y2, cl(kk))); g.stroke(); g.restore();
    if (o.pesos && kk >= 1) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; g.fillStyle = "#fff"; g.beginPath(); g.arc(mx, my, 24, 0, 7); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 3; g.stroke(); g.fillStyle = NAVY; g.font = `900 24px ${F}`; g.textAlign = "center"; g.fillText(String(p), mx, my + 8); } });
  Object.entries(VG).forEach(([n, [x, y]], i) => { const kk = seg(k, i * .08, .3 + i * .08); if (kk <= 0) return; const z = back(cl(kk)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = (o.cor && o.cor[n]) || "#fff"; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = NAVY; g.lineWidth = 5; g.stroke(); g.fillStyle = NAVY; g.font = `900 34px ${F}`; g.textAlign = "center"; g.fillText(n, 0, 12); g.restore(); }); }
const F0 = "Trem da Revisão! Estação Missão 1: grafos e árvores.",
  F1 = "Lembra da corrida do Davi até a praça? Ele desceu nesta estação para relembrar como o computador acha o melhor caminho.",
  F2 = "Um grafo tem pontos, chamados vértices, ligados por linhas, chamadas arestas. Cada esquina é um vértice, e cada rua é uma aresta.",
  F3 = "Cada aresta pode ter um peso: a distância, o tempo ou o custo. E o comprimento de um caminho é a soma dos pesos.",
  F4 = "Veja este exemplo. O caminho á, bê, dê soma quatro mais cinco: nove. O caminho á, cê, dê soma três mais três: seis. O mais curto é á, cê, dê.",
  F5 = "Uma árvore é um grafo sem ciclos, que começa na raiz e se divide até as folhas. As pastas do computador formam uma árvore. E, numa árvore de decisão, cada pergunta é de sim ou não, e cada folha é uma resposta.",
  F6 = "Opa, pegadinha! O Davi disse que o caminho com menos paradas é sempre o mais curto. Não! O mais curto é o que tem a menor soma dos pesos.",
  F7 = "Desafio relâmpago do fiscal! Um caminho tem os pesos cinco e cinco. O outro tem os pesos dois, dois e dois. Qual é o mais curto? Pense bem... O de três paradas, que soma seis!",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? No aplicativo de mapas, nas sugestões de amizade nas redes sociais e nas pastas do celular.",
  F10 = "Estação Missão 1 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 1", COR = COR_TREM[0];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); emo("🗺️", 990, 640, 60); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 1", "grafos e árvores"); } },
 { chip: "LEMBRA DO DAVI?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "praça"), "pop"], [em(F1, "desceu"), "pop"], [em(F1, "melhor"), "ding"]],
   draw(t, D) { const pr = em(F1, "praça"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [pr, 760, 340, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) davi({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > pr && t < de) { placaShow("🏫 escola ➜ 🌳 praça: qual caminho?", 640, 200, seg(t, pr, pr + .4)); } if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "GRAFO", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "vértices"), "pop"], [em(F2, "arestas"), "pop"], [em(F2, "esquina"), "ding"]],
   draw(t, D) { const ve = em(F2, "vértices"), ar = em(F2, "arestas"), es = em(F2, "esquina"); g.save(); camera(t, [[0, 640, 380, 1], [ve, 600, 400, 1.04], [es, 640, 400, .98]]); painelEstacao(t, COR); grafo({ k: seg(t, .3, 2.2) }); g.restore(); palavra("GRAFO", 640, 150, seg(t, 0, .4), 60);
     if (t > ve) etiqueta("vértice (ponto)", 230, 250, 290, 360, seg(t, ve, ve + .4)); if (t > ar) etiqueta("aresta (linha)", 470, 230, 470, 330, seg(t, ar, ar + .4)); if (t > es) { etq("🏠 esquina = vértice", 330, 600, "#fde68a", seg(t, es, es + .4)); etq("🛣️ rua = aresta", 950, 600, "#fde68a", seg(t, es + .6, es + 1)); } } },
 { chip: "PESO E CAMINHO", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "peso"), "pop"], [em(F3, "soma"), "ding"]],
   draw(t, D) { const pe = em(F3, "peso"), so = em(F3, "soma"); g.save(); camera(t, [[0, 640, 430, .9], [pe, 640, 440, .92]]); painelEstacao(t, COR); grafo({ pesos: t > pe, hl: t > so ? [["A", "B"], ["B", "D"]] : [] }); g.restore(); palavra("PESO", 640, 150, seg(t, pe, pe + .4), 60);
     if (t > pe) ["📏 distância", "⏱️ tempo", "💰 custo"].forEach((s, i) => etq(s, 1130, 240 + i * 50, "#fde68a", seg(t, em(F3, ["distância", "tempo", "custo"][i]), em(F3, ["distância", "tempo", "custo"][i]) + .4)));
     if (t > so) cartaoC("comprimento do caminho = soma dos pesos", 640, 582, 760, "#bbf7d0", seg(t, so, so + .4)); } },
 { chip: "O MAIS CURTO", fala: F4, legenda: "Veja este exemplo. O caminho A → B → D soma 4 + 5 = 9. O caminho A → C → D soma 3 + 3 = 6. O mais curto é A → C → D.", sfx: [[.1, "whoosh"], [em(F4, "nove"), "pop"], [em(F4, "seis"), "pop"], [em(F4, "curto"), "festa"]],
   draw(t, D) { const c1 = em(F4, "caminho"), no = em(F4, "nove"), c2 = em(F4, "caminho", 1), se = em(F4, "seis"), cu = em(F4, "curto"); g.save(); camera(t, [[0, 640, 400, 1], [c1, 640, 330, 1.06], [c2, 640, 470, 1.06], [cu, 640, 400, 1]]); painelEstacao(t, COR);
     grafo({ pesos: true, hl: t > cu ? [["A", "C"], ["C", "D"]] : t > c2 ? [["A", "C"], ["C", "D"]] : t > c1 ? [["A", "B"], ["B", "D"]] : [], corHl: t > cu ? "#22c55e" : "#facc15" }); g.restore();
     if (t > no) etq("A → B → D = 4 + 5 = 9", 1080, 230, "#fecaca", seg(t, no, no + .4)); if (t > se) etq("A → C → D = 3 + 3 = 6", 1080, 590, "#bbf7d0", seg(t, se, se + .4)); if (t > cu) placaShow("O MAIS CURTO: A → C → D ✅", 640, 150, seg(t, cu, cu + .4), "#86efac"); } },
 { chip: "ÁRVORE", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "raiz"), "pop"], [em(F5, "pastas"), "pop"], [em(F5, "decisão"), "ding"], [em(F5, "resposta"), "festa"]],
   draw(t, D) { const ra = em(F5, "raiz"), pa = em(F5, "pastas"), dc = em(F5, "decisão"); g.save(); camera(t, [[0, 640, 380, 1], [pa, 640, 390, 1.04], [dc, 640, 380, 1]]); painelEstacao(t, COR); g.restore(); palavra(t > dc ? "ÁRVORE DE DECISÃO" : "ÁRVORE", 640, 150, seg(t, t > dc ? dc : 0, (t > dc ? dc : 0) + .4), 54);
     if (t < dc) { const T = { "C:": [640, 250, "💾"], "Escola": [420, 380, "📁", "C:"], "Fotos": [860, 380, "📁", "C:"], "trabalho.docx": [300, 510, "📄", "Escola"], "prova.pdf": [540, 510, "📄", "Escola"], "praia.jpg": [860, 510, "🖼️", "Fotos"] };
       Object.entries(T).forEach(([n, [x, y, e, p]], i) => { const k = seg(t, ra + i * .2, ra + .4 + i * .2); if (k <= 0) return; if (p) { g.save(); g.globalAlpha = cl(k); g.strokeStyle = "#94a3b8"; g.lineWidth = 5; g.beginPath(); g.moveTo(T[p][0], T[p][1] + 26); g.lineTo(x, y - 26); g.stroke(); g.restore(); } cartaoC(e + " " + n, x, y, 220, i === 0 ? "#fde68a" : "#fff", k); });
       if (t > ra) etiqueta("raiz", 900, 240, 760, 250, seg(t, ra, ra + .4)); if (t > pa) etq("sem ciclos: nenhum caminho volta", 640, 600, "#bbf7d0", seg(t, pa, pa + .4)); }
     else { cartaoC("🐾 Tem quatro patas?", 640, 260, 400, "#fde68a", seg(t, dc, dc + .4)); seta(560, 310, 420, 400, seg(t, dc + .3, dc + .7), "#22c55e"); seta(720, 310, 860, 400, seg(t, dc + .3, dc + .7), "#ef4444"); etq("sim", 470, 345, "#bbf7d0", seg(t, dc + .5, dc + .8)); etq("não", 810, 345, "#fecaca", seg(t, dc + .5, dc + .8));
       cartaoC("🐶 cachorro", 400, 460, 260, "#bbf7d0", seg(t, dc + .8, 1.2 + dc)); cartaoC("🐦 passarinho", 880, 460, 260, "#bbf7d0", seg(t, dc + .9, 1.3 + dc)); const re = em(F5, "resposta"); if (t > re) etiqueta("folha = resposta", 640, 600, 520, 500, seg(t, re, re + .4)); } } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "menor"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🚏 Menos paradas = sempre o mais curto", "✅ O mais curto é o de MENOR SOMA dos pesos", "Não", "menor", (t, te, tc) => { davi({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: "Desafio relâmpago do fiscal! Um caminho tem os pesos 5 e 5. O outro tem os pesos 2, 2 e 2. Qual é o mais curto? Pense bem... O de 3 paradas, que soma 6!", sfx: [[.05, "whoosh"], [em(F7, "Pense"), "pop"], [em(F7, "paradas"), "festa"]],
   draw(t, D) { desafio(t, F7, "Qual caminho é o mais curto?", ["5 + 5 = 10", "2 + 2 + 2 = 6"], 1, "Pense", "paradas", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "mapas"), "pop"], [em(F9, "amizade"), "pop"], [em(F9, "pastas"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["mapas", "🗺️", "Aplicativo de mapas:", "o caminho mais curto"], ["amizade", "🤝", "Redes sociais:", "amizades são arestas"], ["pastas", "📁", "Pastas do celular:", "formam uma árvore"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 1", COR, [DAVI]); } }
];

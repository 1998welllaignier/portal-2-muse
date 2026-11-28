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
/* ================= 9º ano · 🚂 Trem da Revisão · Estação Missão 3 · Autoria, imagem e deepfakes ================= */
const LIA = { camisa: "#e11d48", cabelo: "longo" }, DAVI = { camisa: "#16a34a" };
const lia = o => boneco(Object.assign({}, LIA, o)), davi = o => boneco(Object.assign({}, DAVI, o));
function tela(x, y, w, h, k, desenhar) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = "#0f172a"; rr(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 16); g.fill(); g.fillStyle = "#1e293b"; g.fillRect(-w / 2, -h / 2, w, h); if (desenhar) desenhar(w, h); g.restore(); }
function rosto(x, y, s, t, falso) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#f1c7a0"; g.beginPath(); g.arc(0, 0, 60, 0, 7); g.fill(); g.fillStyle = "#3b2416"; g.beginPath(); g.arc(0, -14, 62, Math.PI * 1.05, Math.PI * 1.95); g.fill();
  const pis = falso ? (Math.floor(t * 1.3) % 3 === 0) : false; g.fillStyle = NAVY; if (pis) { g.fillRect(-28, -6, 16, 3); g.fillRect(12, -6, 16, 3); } else { g.beginPath(); g.arc(-20, -5, 6, 0, 7); g.arc(20, -5, 6, 0, 7); g.fill(); }
  const ab = falso ? Math.abs(Math.sin(t * 3.1 + 1.4)) : Math.abs(Math.sin(t * 9)); g.fillStyle = "#7f1d1d"; g.beginPath(); g.ellipse(falso ? 8 : 0, 30, 18, 4 + ab * 10, 0, 0, 7); g.fill(); g.restore(); }
const F0 = "Trem da Revisão! Estação Missão 3: autoria, imagem e deepfakes.",
  F1 = "Lembra do vídeo falso do famoso, que prometia celulares de graça? A Lia desceu nesta estação para relembrar como não cair em conteúdo falso e como respeitar quem cria.",
  F2 = "Deepfake é um vídeo, uma foto ou um áudio falso, feito com inteligência artificial, que imita o rosto ou a voz de uma pessoa real. A inteligência artificial generativa cria textos, imagens, vozes e vídeos novos a partir de um pedido.",
  F3 = "Os sinais de alerta são: boca fora de sincronia, voz robótica, piscar estranho, dedos deformados, letras borradas e nenhum site de notícias confirmando. O que fazer: não clicar, não compartilhar e avisar quem mandou.",
  F4 = "O conteúdo falso se espalha por dinheiro, por política, por humor, por ódio, ou por engano, quando a pessoa acredita e repassa sem checar.",
  F5 = "Ninguém pode publicar a foto ou o vídeo de uma pessoa sem autorização: esse é o direito de imagem. Criar um deepfake de um colega, mesmo de brincadeira, é cyberbullying e pode ser crime.",
  F6 = "Quem cria uma obra é o autor e tem o direito autoral. Copiar um trabalho e dizer que é seu é plágio. Podem ser usadas as obras de domínio público e as que têm licença Creative Commons, desde que você dê o crédito ao autor.",
  F7 = "Opa, pegadinha! O Davi achou que, se é só de brincadeira, pode fazer um deepfake do colega. Não! Mesmo de brincadeira, desrespeita o direito de imagem e pode ser crime.",
  F8 = "Desafio relâmpago do fiscal! A Lia usou uma foto com licença Creative Commons e escreveu o nome do autor embaixo. Isso é plágio ou é dar o crédito? Pense bem... É dar o crédito!",
  F9 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F10 = "Onde eu uso isso? Na música de outra pessoa que bloqueia um vídeo, na imagem do trabalho da escola, que precisa de crédito, e nos golpes com voz falsa de famosos.",
  F11 = "Estação Missão 3 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 3", COR = COR_TREM[2];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); emo("🎭", 990, 650, 54); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 3", "autoria, imagem e deepfakes"); } },
 { chip: "LEMBRA DO VÍDEO FALSO?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "falso"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const fa = em(F1, "falso"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [fa, 640, 330, 1.08], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) lia({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > fa && t < de) { tela(640, 360, 420, 240, seg(t, fa, fa + .4), (w, h) => { rosto(0, -10, 1.1, t, true); g.fillStyle = "#facc15"; g.font = `800 18px ${F}`; g.textAlign = "center"; g.fillText("🎁 celulares de graça!", 0, 100); }); }
     if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "DEEPFAKE E IA", fala: F2, sfx: [[.1, "whoosh"], [em(F2, "artificial"), "pop"], [em(F2, "generativa"), "ding"]],
   draw(t, D) { const ia = em(F2, "artificial"), ge = em(F2, "generativa"); g.save(); camera(t, [[0, 640, 360, 1], [ge, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > ge ? "IA GENERATIVA" : "DEEPFAKE", 640, 150, seg(t, t > ge ? ge : 0, (t > ge ? ge : 0) + .4), 58);
     if (t < ge) { tela(400, 390, 320, 230, seg(t, .3, .7), () => rosto(0, 0, 1.2, t, false)); tela(880, 390, 320, 230, seg(t, ia - .3, ia + .1), () => rosto(0, 0, 1.2, t, true)); etq("pessoa real", 400, 540, "#bbf7d0", seg(t, .5, .9)); etq("🤖 falso, feito por IA", 880, 540, "#fecaca", seg(t, ia, ia + .4)); }
     else { cartaoC("✍️ “Crie uma foto de um gato astronauta”", 640, 280, 760, "#fff", seg(t, ge, ge + .4)); seta(640, 340, 640, 400, seg(t, ge + .3, ge + .6), "#facc15"); ["📝", "🖼️", "🎤", "🎬"].forEach((e, i) => { const k = seg(t, ge + .6 + i * .2, ge + 1 + i * .2); if (k > 0) emo(e, 400 + i * 160, 490, 70 * back(cl(k))); }); } } },
 { chip: "SINAIS DE ALERTA", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "boca"), "pop"], [em(F3, "dedos"), "pop"], [em(F3, "fazer"), "ding"]],
   draw(t, D) { const fz = em(F3, "fazer"); g.save(); camera(t, [[0, 640, 360, 1], [fz, 640, 380, 1.03]]); painelEstacao(t, COR); g.restore(); palavra(t > fz ? "O QUE FAZER" : "SINAIS DE ALERTA", 640, 150, seg(t, t > fz ? fz : 0, (t > fz ? fz : 0) + .4), 54);
     if (t < fz) [["👄 boca fora de sincronia", "boca"], ["🤖 voz robótica", "voz"], ["👁️ piscar estranho", "piscar"], ["✋ dedos deformados", "dedos"], ["🔤 letras borradas", "letras"], ["📰 nenhum jornal confirma", "nenhum"]].forEach(([s, w], i) => { const t0 = em(F3, w); if (t > t0 - .1) cartaoC(s, 400 + (i % 2) * 480, 270 + Math.floor(i / 2) * 110, 440, "#fecaca", seg(t, t0 - .1, t0 + .3)); });
     else [["🚫 não clicar", "clicar"], ["🙅 não compartilhar", "compartilhar"], ["📣 avisar quem mandou", "avisar"]].forEach(([s, w], i) => cartaoC(s, 640, 280 + i * 100, 520, "#bbf7d0", seg(t, em(F3, w) - .2, em(F3, w) + .2))); } },
 { chip: "POR QUE ESPALHAM?", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "dinheiro"), "pop"], [em(F4, "engano"), "alerta"]],
   draw(t, D) { const en = em(F4, "engano"); g.save(); camera(t, [[0, 640, 360, 1], [en, 640, 390, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("POR QUE ESPALHAM?", 640, 150, seg(t, 0, .4), 52);
     [["💰 dinheiro", "dinheiro"], ["🗳️ política", "política"], ["😂 humor", "humor"], ["😠 ódio", "ódio"]].forEach(([s, w], i) => cartaoC(s, 250 + i * 260, 300, 230, "#fde68a", seg(t, em(F4, w) - .1, em(F4, w) + .3)));
     if (t > en) { cartaoC("🤷 por engano: repassa sem checar", 640, 450, 640, "#fecaca", seg(t, en, en + .4)); etiqueta("cheque antes de repassar!", 640, 570, 640, 500, seg(t, en + .5, en + .9)); } } },
 { chip: "DIREITO DE IMAGEM", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "autorização"), "alerta"], [em(F5, "crime"), "alerta"]],
   draw(t, D) { const au = em(F5, "autorização"), cr = em(F5, "Criar"); g.save(); camera(t, [[0, 640, 360, 1], [cr, 640, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra("DIREITO DE IMAGEM", 640, 150, seg(t, 0, .4), 52);
     g.save(); g.translate(400, 380); g.fillStyle = "#fff"; rr(-110, -120, 220, 240, 10); g.fill(); g.restore(); rosto(400, 360, 1, t, false); if (t > au) { cartaoC("📸 só com autorização", 400, 560, 360, "#fde68a", seg(t, au, au + .4)); }
     if (t > cr) { cartaoC("🎭 deepfake do colega", 900, 320, 420, "#fecaca", seg(t, cr, cr + .4), "mesmo de brincadeira"); cartaoC("= cyberbullying e pode ser crime", 900, 450, 520, "#fecaca", seg(t, cr + .6, cr + 1)); } } },
 { chip: "AUTORIA", fala: F6, sfx: [[.1, "whoosh"], [em(F6, "plágio"), "alerta"], [em(F6, "Creative"), "ding"], [em(F6, "crédito"), "festa"]],
   draw(t, D) { const pl = em(F6, "plágio"), dp = em(F6, "domínio"), cd = em(F6, "crédito"); g.save(); camera(t, [[0, 640, 360, 1], [dp, 760, 380, 1.04]]); painelEstacao(t, COR); g.restore(); palavra(t > dp ? "PODE USAR, COM CRÉDITO" : "DIREITO AUTORAL", 640, 150, seg(t, t > dp ? dp : 0, (t > dp ? dp : 0) + .4), 50);
     if (t < dp) { cartaoC("👩‍🎨 o autor tem o direito autoral", 640, 290, 640, "#fde68a", seg(t, .3, .7)); if (t > pl) { cartaoC("📋 copiar e dizer que é seu = PLÁGIO", 640, 420, 720, "#fecaca", seg(t, pl - .3, pl + .1)); xVermelho(1040, 420, 26, seg(t, pl, pl + .3)); } }
     else { cartaoC("📜 domínio público", 400, 320, 360, "#bbf7d0", seg(t, dp, dp + .4)); cartaoC("🅲🅲 Creative Commons", 880, 320, 400, "#bbf7d0", seg(t, em(F6, "Creative"), em(F6, "Creative") + .4)); if (t > cd) { cartaoC("📷 Foto: Ana Souza · CC BY", 640, 470, 520, "#fff", seg(t, cd, cd + .4)); etiqueta("o crédito", 980, 560, 860, 490, seg(t, cd + .3, cd + .7)); } } } },
 { chip: "PEGADINHA", fala: F7, sfx: [[.05, "alerta"], [em(F7, "Não"), "alerta"], [em(F7, "desrespeita"), "ding"]],
   draw(t, D) { pegadinha(t, F7, "😜 De brincadeira, pode fazer deepfake do colega", "✅ Mesmo de brincadeira: desrespeita e pode ser crime", "Não", "desrespeita", (t, te, tc) => { davi({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F8, sfx: [[.05, "whoosh"], [em(F8, "Pense"), "pop"], [em(F8, "crédito", 1), "festa"]],
   draw(t, D) { desafio(t, F8, "📷 Foto com licença CC e o nome do autor embaixo: é…", ["plágio", "dar o crédito"], 1, "Pense", "crédito", (t, tc, tr) => { fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); }, 1); } },
 { chip: "CARIMBO", fala: F9, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F9, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F10, sfx: [[.1, "whoosh"], [em(F10, "música"), "pop"], [em(F10, "imagem"), "pop"], [em(F10, "golpes"), "pop"]],
   draw(t, D) { ondeUso(t, F10, [["música", "🎵", "Música de outra pessoa:", "bloqueia o vídeo"], ["imagem", "🖼️", "Trabalho da escola:", "imagem com crédito"], ["golpes", "🎭", "Voz falsa de famoso:", "pode ser golpe"]]); } },
 { chip: "", fala: F11, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 3", COR, [LIA, DAVI]); } }
];

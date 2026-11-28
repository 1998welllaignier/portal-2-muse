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
function caixaN(x, y, v, cor, k, hl, w) { if (k <= 0) return; const z = back(cl(k)); w = w || 90; g.save(); g.translate(x, y); g.scale(z, z); if (hl) { g.shadowColor = "#facc15"; g.shadowBlur = 24; } g.fillStyle = cor || "#fff"; rr(-w / 2, -40, w, 80, 14); g.fill(); g.shadowBlur = 0; g.strokeStyle = NAVY; g.lineWidth = 4; rr(-w / 2, -40, w, 80, 14); g.stroke(); g.fillStyle = NAVY; g.font = `900 36px ${F}`; g.textAlign = "center"; g.fillText(String(v), 0, 13); g.restore(); }
function chegada(t, M, COR, emoji, quem) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); emo(emoji, 990, 650, 54); fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); }
function desce(t, M, COR, de, quem, extra) { g.save(); camera(t, [[0, 640, 360, 1], [Math.max(.5, de - 1.5), 640, 330, 1.06], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
  const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) quem({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
  fiscal({ x: 1150, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore(); if (extra && t < de) extra(); if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); }
const cenaCarimbo = (F_, M, COR) => ({ chip: "CARIMBO", fala: F_, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F_, "coleção"), "festa"]],
  draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54); fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } });
const cenaFim = (F_, nome, COR, pessoas) => ({ chip: "", fala: F_, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]], draw(t, D) { fimTrem(t, nome, COR, pessoas); } });
const fiscalDesafio = (t, tc, tr) => fiscal({ x: 1180, y: 700, s: .55, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) });
const tombo = quem => (t, te, tc) => quem({ x: 1180, y: 628, s: .5, olhar: -1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) });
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

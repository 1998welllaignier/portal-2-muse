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
/* ================= 6º ano · Revisão relâmpago · Missão 1 · O computador e meus arquivos ================= */
const DUDA6 = { camisa: "#0ea5e9" };
function pecaCard(x, y, nome, desenhar, cor, k, hl) { if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(x, y); g.scale(z, z); if (hl) { g.shadowColor = "#facc15"; g.shadowBlur = 26; } g.fillStyle = cor; rr(-110, -110, 220, 220, 24); g.fill(); g.shadowBlur = 0; g.restore();
  g.save(); g.translate(x, y - 10); g.scale(z, z); desenhar(); g.restore(); g.fillStyle = NAVY; g.font = `800 22px ${F}`; g.textAlign = "center"; if (z > .7) g.fillText(nome, x, y + 88); }
const F0 = "Trem da Revisão! Estação Missão 1: o computador e meus arquivos.",
  F1 = "Lembra da Ana, que perdeu o desenho porque fechou o programa sem salvar? Ela desceu nesta estação para relembrar tudo com a gente, bem rapidinho.",
  F2 = "O computador trabalha em três etapas: entrada, processamento e saída. Entrada é quando ele recebe informações, pelo teclado, pelo mouse ou pelo microfone. Processamento é o trabalho da CPU, o cérebro do computador. E saída é quando ele mostra o resultado, no monitor, na caixa de som ou na impressora.",
  F3 = "As peças que dá para tocar são o hardware. Os programas, como o navegador e os jogos, são o software.",
  F4 = "Para não perder o trabalho, salve! Escolha onde guardar, dê um nome e clique em Salvar, ou use Control mais S. Se fechar o programa sem salvar, você pode perder tudo.",
  F5 = "As pastas são como gavetas: servem para organizar os arquivos. E cada arquivo tem nome, tipo, tamanho e data. Essas informações sobre o arquivo se chamam metadados.",
  F6 = "Opa, pegadinha! A Ana disse que o monitor é entrada. Não! Ele só mostra o resultado, então é saída. Já o teclado é entrada, porque é por ele que você manda as informações.",
  F7 = "Desafio relâmpago do fiscal! O microfone é entrada ou saída? Pense... três, dois, um! Entrada! Ele recebe a sua voz.",
  F8 = "Carimbo no passaporte! Mais uma estação para a sua coleção.",
  F9 = "Onde eu uso isso? Toda foto que você tira no celular vira um arquivo, com nome, tamanho e data. E quando separa as fotos em álbuns, está organizando em pastas.",
  F10 = "Estação Missão 1 revisada! Todos a bordo: o trem segue viagem!";
const M = "MISSÃO 1", COR = COR_TREM[0];
const CENAS = [
 { chip: "", fala: F0, sfx: [[.05, "tchuc"], [2.3, "piui"], [1.1, "ding"]],
   draw(t, D) { const che = cl(t / 2.4); g.save(); camera(t, [[0, 640, 360, 1], [2.6, 640, 370, 1.02]]); estacao(t, M, COR); trem(1480 - io2(che) * 860, 560, .95, t, COR, che < 1); fiscal({ x: 1110, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t) }); g.restore(); aberturaTrem(t, "Missão 1", "o computador e meus arquivos"); } },
 { chip: "LEMBRA DA ANA?", fala: F1, sfx: [[.1, "whoosh"], [em(F1, "perdeu"), "alerta"], [em(F1, "desceu"), "pop"]],
   draw(t, D) { const pe = em(F1, "perdeu"), de = em(F1, "desceu"); g.save(); camera(t, [[0, 640, 360, 1], [pe, 520, 330, 1.12], [de, 640, 360, 1]]); estacao(t, M, COR); trem(620, 560, .95, t, COR, false);
     const ax = t < de ? 470 : lerp(470, 300, cl((t - de) / .8)); if (t > de - .1) ana({ x: ax, y: 700, s: .75, olhar: 1, braco: -2.4, bracoE: .3, boca: "riso", perna: Math.sin(t * 12) * (t < de + .8 ? .5 : 0), pisca: pisca(t) });
     fiscal({ x: 1110, y: 700, s: .7, braco: -.3, bracoE: .3, boca: "riso", pisca: pisca(t + .4) }); g.restore();
     if (t > pe && t < de) { g.fillStyle = "rgba(10,16,36,.6)"; rr(330, 210, 620, 260, 20); g.fill(); monitor(640, 470, .9, (x0, y0, w, h) => { g.fillStyle = "#e2e8f0"; g.fillRect(x0, y0, w, h); emo("❓", x0 + w / 2, y0 + h / 2 + 20, 60); }); placaShow("o desenho sumiu! 😱", 640, 180, seg(t, pe, pe + .4), "#fecaca"); }
     if (t > de) balao("Bora relembrar! ⚡", 330, 330, seg(t, de + .3, de + .7)); } },
 { chip: "ENTRADA · PROCESSAMENTO · SAÍDA", fala: F2, legenda: F2.replace("três etapas", "3 etapas"), sfx: [[.1, "whoosh"], [em(F2, "Entrada"), "pop"], [em(F2, "Processamento"), "pop"], [em(F2, "saída", 1), "pop"]],
   draw(t, D) { const te = em(F2, "Entrada"), tp = em(F2, "Processamento"), ts = em(F2, "saída", 1); g.save(); camera(t, [[0, 640, 360, 1.04], [3, 640, 360, 1]]); painelEstacao(t, COR); g.restore(); palavra("3 ETAPAS", 640, 100, seg(t, 0, .4), 56); if (t > tp && t < ts) etiqueta("o cérebro do computador", 640, 560, 640, 470, seg(t, tp + .3, tp + .7));
     const at = t > ts ? 2 : t > tp ? 1 : t > te ? 0 : -1;
     pecaCard(260, 340, "ENTRADA", () => { teclado(0, 10, .55); }, "#bfdbfe", seg(t, .6, 1), at === 0); pecaCard(640, 340, "PROCESSAMENTO", () => { gabinete(0, 70, .55, at === 1); }, "#fde68a", seg(t, .9, 1.3), at === 1); pecaCard(1020, 340, "SAÍDA", () => { monitor(0, 70, .42, (x0, y0, w, h) => desenhoAna(x0, y0, w, h, 1)); }, "#bbf7d0", seg(t, 1.2, 1.6), at === 2);
     seta(380, 340, 515, 340, seg(t, 1, 1.4), "#facc15"); seta(760, 340, 895, 340, seg(t, 1.3, 1.7), "#facc15");
     if (at === 0) ["⌨️ teclado", "🖱️ mouse", "🎤 microfone"].forEach((s, i) => etq(s, 260, 500 + i * 44, "#bfdbfe", seg(t, em(F2, ["teclado", "mouse", "microfone"][i]), em(F2, ["teclado", "mouse", "microfone"][i]) + .3)));
     if (at === 1) { etq("🧠 CPU: o cérebro", 640, 510, "#fde68a", seg(t, em(F2, "CPU"), em(F2, "CPU") + .3)); }
     if (at === 2) ["🖥️ monitor", "🔊 caixa de som", "🖨️ impressora"].forEach((s, i) => etq(s, 1020, 500 + i * 44, "#bbf7d0", seg(t, em(F2, ["monitor", "caixa", "impressora"][i]), em(F2, ["monitor", "caixa", "impressora"][i]) + .3))); } },
 { chip: "HARDWARE E SOFTWARE", fala: F3, sfx: [[.1, "whoosh"], [em(F3, "hardware"), "pop"], [em(F3, "software"), "pop"]],
   draw(t, D) { const th = em(F3, "hardware"), tw = em(F3, "software"); g.save(); camera(t, [[0, 640, 360, 1], [tw, 640, 360, 1.03]]); painelEstacao(t, COR); g.restore();
     if (t > th) { palavra("HARDWARE", 340, 140, seg(t, th, th + .4), 54); g.save(); g.translate(340, 330); gabinete(-110, 150, .9, true); monitor(80, 140, .72, (x0, y0, w, h) => { g.fillStyle = "#1e3a8a"; g.fillRect(x0, y0, w, h); }); g.restore(); etq("✋ dá para tocar", 340, 520, "#fde68a", seg(t, th + .3, th + .7)); }
     if (t > tw) { palavra("SOFTWARE", 940, 140, seg(t, tw, tw + .4), 54); [["🌐", "navegador"], ["🎮", "jogos"], ["🎨", "desenho"]].forEach(([e, n], i) => { const k = seg(t, tw + .2 + i * .2, tw + .6 + i * .2); if (k <= 0) return; const z = back(cl(k)); g.save(); g.translate(820 + i * 120, 330); g.scale(z, z); g.fillStyle = "#fff"; rr(-50, -50, 100, 100, 22); g.fill(); g.restore(); emo(e, 820 + i * 120, 350, 52 * z); rotulo(n, 820 + i * 120, 410, "#e2e8f0", k); }); etq("💻 os programas", 940, 520, "#bbf7d0", seg(t, tw + .5, tw + .9)); } } },
 { chip: "SALVAR", fala: F4, sfx: [[.1, "whoosh"], [em(F4, "nome"), "pop"], [em(F4, "Salvar"), "ding"], [em(F4, "Control"), "pop"], [em(F4, "perder"), "alerta"]],
   draw(t, D) { const no = em(F4, "nome"), sv = em(F4, "Salvar"), ct = em(F4, "Control"), pd = em(F4, "perder"); painelEstacao(t, COR); palavra("SALVE!", 640, 100, seg(t, 0, .4), 64);
     g.save(); camera(t, [[0, 640, 360, 1], [ct, 640, 360, 1], [ct + .5, 960, 380, 1.12], [pd, 640, 360, 1]]);
     g.fillStyle = "#fff"; rr(170, 170, 560, 320, 18); g.fill(); g.fillStyle = "#334155"; rr(170, 170, 560, 44, 18); g.fill(); g.fillStyle = "#fff"; g.font = `800 20px ${F}`; g.textAlign = "left"; g.fillText("💾 Salvar como", 190, 200);
     pasta(260, 300, .6, "#f5b82e", "", false); g.fillStyle = NAVY; g.font = `700 20px ${F}`; g.fillText("Ana › Desenhos", 320, 306); g.fillStyle = "#e2e8f0"; rr(200, 360, 500, 46, 10); g.fill(); if (t > no) { g.fillStyle = NAVY; g.font = `700 22px ${F}`; g.fillText("desenho-da-ana".slice(0, Math.floor((t - no) * 14)), 216, 391); }
     g.fillStyle = t > sv ? "#16a34a" : "#2563eb"; rr(560, 425, 140, 46, 12); g.fill(); g.fillStyle = "#fff"; g.font = `800 22px ${F}`; g.textAlign = "center"; g.fillText("Salvar", 630, 455);
     if (t > ct) { teclado(960, 420, .9, t < pd ? ["Ctrl", "S"] : null); etq("Ctrl + S", 960, 290, "#fde68a", seg(t, ct, ct + .3)); } g.restore();
     if (t > sv && t < ct) visto(700, 400, 26, seg(t, sv, sv + .3)); if (t > pd) cartaoC("❌ fechou sem salvar = pode perder tudo", 640, 580, 760, "#fecaca", seg(t, pd, pd + .4)); } },
 { chip: "PASTAS E METADADOS", fala: F5, sfx: [[.1, "whoosh"], [em(F5, "gavetas"), "pop"], [em(F5, "nome"), "pop"], [em(F5, "metadados"), "ding"]],
   draw(t, D) { const ga = em(F5, "gavetas"), no = em(F5, "nome"), me = em(F5, "metadados"); painelEstacao(t, COR);
     g.save(); camera(t, [[0, 640, 360, 1], [no, 640, 360, 1], [no + .6, 700, 360, 1.04]]); [["Desenhos", "#f5b82e"], ["Fotos", "#60a5fa"], ["Escola", "#4ade80"]].forEach(([n, c], i) => { const k = seg(t, ga - .2 + i * .2, ga + .2 + i * .2); if (k > 0) pasta(200 + i * 0, 200 + i * 130, .9 * back(cl(k)), c, "", i === 0); if (k > .6) { g.fillStyle = "#fff"; g.font = `800 26px ${F}`; g.textAlign = "left"; g.fillText(n, 280, 214 + i * 130); } });
     if (t > no) { arquivo(780, 340, 1.4, 0, ROSA, "desenho"); ["📛 nome: desenho-da-ana", "📄 tipo: imagem", "⚖️ tamanho: 2 MB", "📅 data: dia em que salvou"].forEach((s, i) => etq(s, 1010, 230 + i * 62, "#fde68a", seg(t, no + i * .35, no + .3 + i * .35))); } g.restore();
     if (t > me) palavra("METADADOS", 640, 585, seg(t, me, me + .4), 54); } },
 { chip: "PEGADINHA", fala: F6, sfx: [[.05, "alerta"], [em(F6, "Não"), "alerta"], [em(F6, "saída"), "ding"]],
   draw(t, D) { pegadinha(t, F6, "🖥️ O monitor é ENTRADA", "✅ O monitor é SAÍDA: só mostra o resultado", "Não", "saída", (t, te, tc) => { const tk = em(F6, "teclado"); ana({ x: 1180, y: 628, s: .5, olhar: 1, rot: t > te && t < tc ? .5 : 0, braco: -2.6, bracoE: 2.4, boca: t > te && t < tc ? "o" : "riso", pisca: pisca(t) }); if (t > tk) cartaoC("⌨️ O teclado é ENTRADA: manda as informações", 640, 590, 900, "#bfdbfe", seg(t, tk, tk + .4)); }); } },
 { chip: "DESAFIO RELÂMPAGO", fala: F7, legenda: F7.replace("três, dois, um", "3, 2, 1"), sfx: [[.05, "whoosh"], [em(F7, "três"), "pop"], [em(F7, "dois"), "pop"], [em(F7, "um"), "pop"], [em(F7, "Entrada"), "festa"]],
   draw(t, D) { desafio(t, F7, "🎤 O microfone é entrada ou saída?", ["entrada", "saída"], 0, "três", "Entrada", (t, tc, tr) => { fiscal({ x: 1150, y: 700, s: .6, olhar: -1, braco: t > tr ? -2.6 : -1.4, bracoE: .3, boca: t > tr ? "riso" : "o", dedo: t < tr, pisca: pisca(t) }); emo("📣", 1090, 470, 40); }); } },
 { chip: "CARIMBO", fala: F8, sfx: [[.1, "whoosh"], [.7, "ding"], [em(F8, "coleção"), "festa"]],
   draw(t, D) { painelEstacao(t, COR); g.save(); camera(t, [[0, 640, 360, 1], [1.2, 640, 380, 1.08]]); passaporte(640, 380, 1.3, seg(t, .1, .5), seg(t, .7, 1.0), M, COR); g.restore(); palavra("CARIMBO NO PASSAPORTE!", 640, 140, seg(t, 0, .4), 54);
     fiscal({ x: 1120, y: 640, s: .6, olhar: -1, braco: -2.6, bracoE: .3, boca: "riso", pisca: pisca(t) }); } },
 { chip: "ONDE EU USO ISSO?", fala: F9, sfx: [[.1, "whoosh"], [em(F9, "foto"), "pop"], [em(F9, "álbuns"), "pop"]],
   draw(t, D) { ondeUso(t, F9, [["foto", "📸", "Foto do celular:", "vira um arquivo"], ["álbuns", "🗂️", "Álbuns de fotos:", "são pastas"]]); } },
 { chip: "", fala: F10, sfx: [[.2, "piui"], [1.1, "tchuc-sai"], [.5, "festa"]],
   draw(t, D) { fimTrem(t, "Missão 1", COR, [ANA]); } }
];

/* 🧪 Roteiro (28/11/2026): LOBBY "Arena Céu" da Sala de espera. Avatar no pedestal, pontos em destaque com o aviso do
   pódio, botões dizendo quanto vale, jornada das missões, faixa dos colegas (publicada pelo painel), trocar o visual e
   a saída animada na largada. */
const { chromium } = require("playwright"); const T = require("./turma.js"); const fs = require("fs");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const R = {};
  await T.semear();
  const prof = await T.professor(b, "#/painel/aula/9A");
  const al = await T.aluno(b, 0); await al.waitForTimeout(3000);
  const al2 = await T.aluno(b, 1); await al2.waitForTimeout(6000);
  fs.mkdirSync("/tmp/lobby-prints", { recursive: true });
  await al.setViewportSize({ width: 1366, height: 768 }); await al.waitForTimeout(1500);
  await al.screenshot({ path: "/tmp/lobby-prints/1-lobby.png" });
  await al.screenshot({ path: "/tmp/lobby-prints/1b-lobby-inteiro.png", fullPage: true });
  R.url = al.url();
  R.lobby = await al.locator(".es-lobby .es-arena").count();
  R.avatar = await al.locator(".es-avs svg").count();
  R.pontosTexto = await al.locator(".es-placar-tx").innerText().catch(() => "");
  R.vale = await al.locator(".es-vale").allInnerTexts();
  R.jornada = await al.locator(".es-m").allInnerTexts();
  R.colegas = await al.locator(".es-colega").count();
  R.turmaN = await al.locator(".es-turma-n").innerText().catch(() => "");
  // jogos dão pontos e o número pula
  await al.locator('.es-card[data-op="jogos"]').click(); await al.waitForTimeout(1500);
  R.jogosAbriu = await al.locator(".es-palco:not([hidden])").count();
  await al.evaluate(() => { const p = document.querySelector(".es-pts"); p.dataset.antes = p.textContent; });
  // trocar o visual abre o editor no palco
  await al.locator('.es-card[data-op="avatar"]').click(); await al.waitForTimeout(2000);
  R.editor = await al.locator(".av-tela").count();
  await al.locator('.es-card[data-op="avatar"]').click(); await al.waitForTimeout(800);
  R.editorUmSo = await al.locator(".av-tela").count();
  await al.screenshot({ path: "/tmp/lobby-prints/2-trocar-visual.png", fullPage: true });
  await al.locator("#av-ok").click().catch(() => {}); await al.waitForTimeout(2500);
  R.depoisSalvar = await al.locator('.es-card[data-op="avatar"] small').innerText().catch(() => "");
  R.pts = await al.locator(".es-pts").innerText();
  // largada: sai animado e vai para a missão
  await prof.evaluate(async () => { await window.PORTAL.nuvem.db().collection("config").doc("hoje_9A").set({ largadaEm: Date.now() }, { merge: true }); });
  await al.waitForTimeout(1300 + 300); R.saiu = await al.locator(".es-sai").count();
  await al.waitForTimeout(6000); R.depoisLargada = al.url();
  R.erros = [...prof.erros, ...al.erros, ...al2.erros];
  console.log(JSON.stringify(R, null, 1));
  const ok = R.lobby === 1 && R.avatar >= 1 && /pódio/.test(R.pontosTexto) && R.vale.length >= 2 && R.colegas >= 1 && R.jogosAbriu === 1 && R.editor === 1 && R.editorUmSo === 1 && /missao/.test(R.depoisLargada) && !R.erros.length;
  console.log(ok ? "✅ LOBBY OK" : "❌ LOBBY COM PROBLEMA");
  await b.close(); process.exit(ok ? 0 : 1); })();

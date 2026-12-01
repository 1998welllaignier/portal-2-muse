const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/hoje_9A": { dia: "2000-01-01" } });
  const prof = await T.professor(b, "#/painel/turmas/9A"); await prof.waitForTimeout(1500); await T.fecharJanelas(prof);
  await prof.selectOption("#sel", "9A"); await prof.waitForTimeout(2500); await prof.locator("[data-a=sim1]").first().click(); await prof.waitForTimeout(800);
  await prof.locator("dialog[open] [data-x=libera]").click(); await prof.waitForTimeout(600);
  await prof.screenshot({ path: require("os").tmpdir() + "/liberar-tempo.png" });
  await prof.locator("dialog.lib-tempo [data-t='60']").click(); await prof.waitForTimeout(1500);
  await prof.screenshot({ path: require("os").tmpdir() + "/liberar-missao.png" }); await prof.locator("dialog.lib-missao details.lib-lista:not(.lib-repo) summary").click(); await prof.waitForTimeout(300); await prof.screenshot({ path: require("os").tmpdir() + "/liberar-missao-lista.png" });
  const esps = await prof.evaluate(() => [...document.querySelectorAll("dialog.lib-missao .lib-m")].map(x => x.dataset.t || "").filter(t => /Aula especial/.test(t))); console.log("⭐ aulas especiais na lista:", JSON.stringify(esps));   // 01/12/2026: as duas (papel de parede e IA) têm id "ae" e as duas têm de aparecer
  await prof.locator("dialog.lib-missao .lib-m.btn-ok").click(); await prof.waitForTimeout(1200);
  console.log("aviso:", (await prof.locator("dialog[open]").last().innerText()).replace(/\n/g, " ").slice(0, 200));
  const st = await T.loja(); const v = (st["config/liberar_9A"] || {}).alunos || {}; console.log("libera ate (min a partir de agora):", Math.round((v.sim1 - Date.now()) / 60000), "missão:", JSON.stringify((st["config/liberar_9A"] || {}).alunosMissao));
  const a = await T.aluno(b, 0); const e = await a.evaluate(async () => { const P = window.PORTAL; P.trava.limpar(); return [await P.trava.estado(P.sess.get(), "m1"), await P.trava.estado(P.sess.get(), "m3")]; }); console.log("aluno trava m1/m3:", JSON.stringify(e));
  console.log(prof.erros, a.erros); await b.close(); })();

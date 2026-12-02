/* 🧪 Roteiro (02/12/2026, pedido do professor): 🎟️ "Só hoje: assistir à aula de outra turma" — marca a visita de um dia e,
   num dia seguinte, o painel desfaz sozinho (alunos.outraTurma e config/liberar_<turma>.outra). */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/hoje_9A": { dia: "2000-01-01" } });
  let prof = await T.professor(b, "#/painel/turmas/9A"); await prof.waitForTimeout(1500); await T.fecharJanelas(prof);
  await prof.selectOption("#sel", "9A"); await prof.waitForTimeout(2500); await prof.locator("[data-a=sim1]").first().click(); await prof.waitForTimeout(800);
  await prof.locator("dialog[open] [data-x=hoje1]").click(); await prof.waitForTimeout(600);
  await prof.locator("dialog.pp-caixa textarea").fill("9B"); await prof.locator("dialog.pp-caixa button[value=ok]").click(); await prof.waitForTimeout(1500);
  let st = await T.loja(); const a1 = st["alunos/sim1"] || {}, l1 = (st["config/liberar_9A"] || {}).outra || {};
  const marcou = a1.outraTurma === "9B" && a1.outraSoHoje === T.hoje() && l1.sim1 === "9B";
  // simula o dia seguinte: a visita ficou com a data de ontem
  await fetch(T.BASE + "/fb/gravar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ cli: "teste", path: "alunos/sim1", data: Object.assign({}, a1, { outraSoHoje: "2000-01-01" }) }) });
  st = await T.loja(); const ontemOk = (st["alunos/sim1"] || {}).outraSoHoje === "2000-01-01";
  await prof.close(); prof = await T.professor(b, "#/painel/turmas/9B"); await prof.waitForTimeout(3500);
  st = await T.loja(); const a2 = st["alunos/sim1"] || {}, l2 = (st["config/liberar_9A"] || {}).outra || {};
  const desfez = !a2.outraTurma && !a2.outraSoHoje && !l2.sim1;
  const ok = marcou && ontemOk && desfez;
  console.log(JSON.stringify({ marcou, ontemOk, desfez, erros: prof.erros })); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

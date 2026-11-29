/* 🧪 Roteiro (28/11/2026): turma que perdeu a Revisão (feriado de 30/11) → 🚂 revisão rápida no dia da prova;
   e o login do painel com "💻 Manter conectado neste computador". */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const ex = {};
  [["9B", "2026-11-23"], ["9C", "2026-11-24"]].forEach(([t, d]) => { ex["alunos/x" + t] = { nome: "Teste " + t, turma: t, ativo: true };
    ex["prof/diario/turmas/" + t + "/aulas/" + d] = { presencas: { ["x" + t]: "P" }, missaoHoje: { mid: "m1" }, encontro: "Missão 1" }; });
  await T.semear(ex);
  const R = {};
  const anon = await T.pagina(b, "anon"); await anon.goto(T.BASE + "/#/painel"); await anon.waitForTimeout(2500);
  R.loginTemManter = await anon.locator("#pp-manter").count(); R.manterDesmarcado = !(await anon.locator("#pp-manter").isChecked().catch(() => true));
  const pr = await T.professor(b, "#/painel"); await pr.waitForTimeout(2000);
  for (const t of ["9B", "6C", "9C"]) {
    await pr.goto(T.BASE + "/#/painel/prova/" + t); await pr.waitForTimeout(3500);
    R["box_" + t] = await pr.locator(".pp-revjunto").count();
  }
  await pr.goto(T.BASE + "/#/painel/prova/9B"); await pr.waitForTimeout(3500);
  R.botao = (await pr.locator("#pv-rr").textContent().catch(() => "")).trim();
  await pr.locator("#pv-rr").click().catch(() => {}); await pr.waitForTimeout(2500);
  R.botaoDepois = (await pr.locator("#pv-rr").textContent().catch(() => "")).trim();
  await pr.locator("#pv-rr").click().catch(() => {}); await pr.waitForTimeout(2500);
  R.botaoVolta = (await pr.locator("#pv-rr").textContent().catch(() => "")).trim();
  await pr.goto(T.BASE + "/#/painel/panorama"); await pr.waitForTimeout(4000);
  await pr.getByText("Mostrar também as próximas aulas").click().catch(() => {}); await pr.waitForTimeout(2500);
  R.panorama = await pr.evaluate(() => document.body.innerText.includes("Revisão rápida + 📝"));
  await pr.screenshot({ path: "/tmp/revjunto-panorama.png" });
  await pr.goto(T.BASE + "/#/painel/prova/9B"); await pr.waitForTimeout(3500);
  await pr.locator(".pp-revjunto").screenshot({ path: "/tmp/revjunto.png" }).catch(() => {});
  await anon.locator(".pp-login").screenshot({ path: "/tmp/login-manter.png" }).catch(() => {});
  console.log(R); console.log("CONFERE", { loginComManter: R.loginTemManter === 1 && R.manterDesmarcado, aviso9B: R.box_9B === 1, sem9C: R.box_9C === 0,
    liga: /LIGADA/.test(R.botao), desliga: /DESLIGADA/.test(R.botaoDepois), religa: /: LIGADA/.test(R.botaoVolta), panorama: R.panorama });
  console.log("erros", anon.erros, pr.erros); await b.close(); })();

/* 🧪 Roteiro (28/11/2026): 📆 o professor muda o dia da prova (de uma turma ou de todas na mesma semana) e volta ao calendário da rede. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const ex = {};
  [["9B", "2026-11-23"], ["9C", "2026-11-24"]].forEach(([t, d]) => { ex["alunos/x" + t] = { nome: "Teste " + t, turma: t, ativo: true };
    ex["prof/diario/turmas/" + t + "/aulas/" + d] = { presencas: { ["x" + t]: "P" }, missaoHoje: { mid: "m1" }, encontro: "Missão 1" }; });
  await T.semear(ex);
  const R = {};
  const pr = await T.professor(b, "#/painel"); await pr.waitForTimeout(2000);
  const abrir = async t => { await pr.goto(T.BASE + "/#/painel/prova/" + t); await pr.waitForTimeout(3500); };
  const dia = () => pr.locator(".pp-dia-prova").innerText().catch(() => "");
  const mudar = async (v, todas, botao) => { await pr.locator(".pp-mudar-prova").evaluate(e => e.open = true); await pr.locator("#pv-dia").fill(v);
    if (todas) await pr.locator("#pv-dia-todas").check(); await pr.locator(botao || "#pv-dia-ok").click(); await pr.waitForTimeout(4000); };
  await abrir("9B"); R.inicio = await dia(); R.avisoAntes = await pr.locator(".pp-revjunto").count();
  await mudar("2026-11-30"); R.feriadoRecusado = (await dia()) === R.inicio;
  await mudar("2026-12-08"); R.diaErradoRecusado = (await dia()) === R.inicio;
  await mudar("2026-12-14"); R.depois = await dia(); R.avisoDepois = await pr.locator(".pp-revjunto").count();
  await mudar("2026-12-07", true); R.todas9B = await dia(); await abrir("9C"); R.todas9C = await dia();
  await pr.locator(".pp-mudar-prova").evaluate(e => e.open = true); await pr.locator("#pv-dia-todas").check(); await pr.locator("#pv-dia-rede").click(); await pr.waitForTimeout(4000);
  R.voltou9C = await dia(); await abrir("9B"); R.voltou9B = await dia();
  await pr.locator(".pp-mudar-prova").evaluate(e => e.open = true); await pr.locator(".pp-mudar-prova").screenshot({ path: "/tmp/mudar-prova.png" });
  console.log(R);
  console.log("CONFERE", { rede: /calendário da rede/.test(R.inicio) && /07\/12/.test(R.inicio), avisoAntes: R.avisoAntes === 1, feriado: R.feriadoRecusado, diaErrado: R.diaErradoRecusado,
    mudou: /escolhido por você/.test(R.depois) && /14\/12/.test(R.depois), semAvisoComAulaAntes: R.avisoDepois === 0,
    todas: /07\/12/.test(R.todas9B) && /08\/12/.test(R.todas9C) && /escolhido/.test(R.todas9C), voltou: /calendário da rede/.test(R.voltou9C) && /calendário da rede/.test(R.voltou9B) });
  console.log("erros", pr.erros); await b.close(); })();

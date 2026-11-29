/* 🧪 Roteiro (28/11/2026): ETAPA 0 do lobby multijogador. As telas dos alunos conversam pelo painel do professor:
   aluno manda → painel confere e publica → colega recebe. Confere os limites (1 figurinha a cada 5 s, 1 "toca aqui" por dupla)
   e o botão do professor que desliga as interações. */
const { chromium } = require("playwright"); const T = require("./turma.js");
const espera = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const R = {};
  await T.semear();
  const prof = await T.professor(b, "#/painel/aula/9A");
  const al = []; for (let i = 0; i < 3; i++) { al.push(await T.aluno(b, i)); } await espera(4000);
  // cada aluno entra na sala ao vivo e guarda o que recebe
  for (const [i, pg] of al.entries()) await pg.evaluate(({ id, nome }) => { window.__evs = []; window.__est = null;
    window.__sala = window.PORTAL.juntos.entrar({ turma: "9A", ids: [id], nomes: [nome], onEvento: (e, meu) => window.__evs.push(Object.assign({ meu }, e)), onEstado: x => { window.__est = x; } }); }, al[i].aluno);
  await espera(2500);
  const A = al.map(p => p.aluno.id);
  const evs = i => al[i].evaluate(() => window.__evs);
  // 1) figurinha da Ana para o 2º aluno: chega para todos (e marcada como "minha" para quem recebeu)
  await al[0].evaluate(p => window.__sala.enviar("fig", { para: p, fig: "🔥" }), A[1]); await espera(5000);
  const e1 = await evs(1), e2 = await evs(2);
  R.figChegou = e1.some(e => e.ac === "fig" && e.fig === "🔥" && e.de === A[0] && e.meu);
  R.figTodosVeem = e2.some(e => e.ac === "fig" && e.fig === "🔥");
  // 2) duas figurinhas seguidas: só a 1ª passa (limite de 5 s)
  await al[0].evaluate(p => { window.__sala.enviar("fig", { para: p, fig: "⭐" }); window.__sala.enviar("fig", { para: p, fig: "😂" }); }, A[2]); await espera(5000);
  const e3 = await evs(2);
  R.limiteFig = e3.filter(e => e.ac === "fig" && e.de === A[0] && (e.fig === "⭐" || e.fig === "😂")).map(e => e.fig).join("");   // só a ⭐ passa (a 😂 veio colada nela)
  // 3) figurinha inventada (fora da lista) não passa
  await espera(5200); await al[1].evaluate(p => window.__sala.enviar("fig", { para: p, fig: "💩" }), A[0]); await espera(4000);
  R.figInventadaBarrada = !(await evs(0)).some(e => e.fig === "💩");
  // 4) toca aqui: 2 pedidos da mesma dupla viram 1
  await al[1].evaluate(p => window.__sala.enviar("toca", { para: p }), A[2]); await espera(2500);
  await al[2].evaluate(p => window.__sala.enviar("toca", { para: p }), A[1]); await espera(4500);
  R.tocaUmaVez = (await evs(0)).filter(e => e.ac === "toca").length;
  // 5) professor desliga as interações: nada passa; liga de novo: volta a passar
  await prof.evaluate(() => document.querySelectorAll(".es-gav").forEach(d => { d.open = true; })); await espera(300); // 🗄️ 29/11/2026: os controles ficam em gavetas
  R.botaoNoPainel = await prof.locator(".es-sala-liga").count();
  await prof.locator(".es-sala-liga").click(); await espera(3500);
  R.alunoSabeDesligado = await al[0].evaluate(() => window.__est && window.__est.liga === false);
  await al[2].evaluate(p => window.__sala.enviar("fig", { para: p, fig: "👏" }), A[0]); await espera(4500);
  R.desligadoNaoPassa = !(await evs(0)).some(e => e.fig === "👏");
  await prof.locator(".es-sala-liga").click(); await espera(3000);
  await espera(2000); await al[2].evaluate(p => window.__sala.enviar("fig", { para: p, fig: "🎉" }), A[0]); await espera(4500);
  R.religadoPassa = (await evs(0)).some(e => e.fig === "🎉");
  R.erros = [...prof.erros, ...al.flatMap(p => p.erros)];
  const ok = R.figChegou && R.figTodosVeem && R.limiteFig === "⭐" && R.figInventadaBarrada && R.tocaUmaVez === 1 && R.botaoNoPainel === 1 && R.alunoSabeDesligado && R.desligadoNaoPassa && R.religadoPassa && !R.erros.length;
  console.log("CONFERE", JSON.stringify(R, null, 1).replace(/^{/, "{"));
  console.log(ok ? "✅ JUNTOS (ETAPA 0) OK" : "❌ JUNTOS (ETAPA 0) COM PROBLEMA");
  await b.close(); process.exit(ok ? 0 : 1); })();

/* 🧪 Roteiro (02/12/2026, relato do professor): o 🎒 agregado incluído na aula de uma turma obedece à 🖥️ tela cheia ligada nela. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const hj = T.hoje(), ag = { "alunos/q1": { id: "q1", nome: "Pedro Quinto Teste", turma: "AG", codigo: "2001", ativo: true, serie: "5" }, "progresso/q1_avatar": { alunoId: "q1", turma: "AG", avatar: { tipo: "m" } } };
  await T.semear(Object.assign({}, ag, { "config/tela_9A": { cheia: true, dia: hj, em: Date.now() } }));
  const pg = await T.pagina(b, "aluno"); await pg.addInitScript(() => { Object.defineProperty(screen, "height", { get: () => 2000 }); Object.defineProperty(screen, "width", { get: () => 3000 }); });
  await pg.goto(T.BASE + "/");
  await pg.evaluate(() => sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "5", turma: "AG", modo: "sozinho", nuvem: true, alunoIds: ["q1"], nomes: ["Pedro"], apelidos: [""], avatares: [{ tipo: "m" }], entrou: Date.now() })));
  await pg.evaluate(async () => { const app = window.PORTAL.nuvem.app(0); await app.pronto; if (!app.auth.currentUser) await app.auth.signInAnonymously(); });
  await pg.goto(T.BASE + "/#/apostilas"); await pg.reload(); await pg.waitForTimeout(4000);
  const antes = await pg.evaluate(() => !!(document.querySelector(".tela-cheia-dlg") || {}).open);
  await T.semear(Object.assign({}, ag, { "config/tela_9A": { cheia: true, dia: hj, em: Date.now() }, "config/hoje_9A": { dia: hj, iniciadaDia: hj, iniciadaEm: Date.now(), agregados: ["q1"], espera: true } }));
  await pg.waitForTimeout(20000);
  const r = await pg.evaluate(() => ({ ag: window.PORTAL.agAula, tela: !!(document.querySelector(".tela-cheia-dlg") || {}).open }));
  const ok = antes === false && r.ag === "9A" && r.tela === true;
  console.log(JSON.stringify({ antes, ...r, erros: pg.erros })); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

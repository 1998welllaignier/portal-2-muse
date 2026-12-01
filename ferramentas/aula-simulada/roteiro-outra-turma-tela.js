/* 🧪 Roteiro (01/12/2026, relato do professor): aluno do 9B que frequenta a aula do 9A recebe a 🖥️ tela cheia obrigatória ligada no 9A.
   Controle: com a "outra turma" desfeita, a tela cheia do 9A não vale mais para ele. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const pg = await T.pagina(b, "aluno"); await pg.addInitScript(() => { Object.defineProperty(screen, "height", { get: () => 2000 }); Object.defineProperty(screen, "width", { get: () => 3000 }); });   // headless: a janela tem o tamanho da tela e contaria como tela cheia
  await pg.goto(T.BASE + "/");
  await pg.evaluate(() => sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "9", turma: "9B", modo: "sozinho", nuvem: true, alunoIds: ["sim1"], nomes: ["Ana"], apelidos: [""], avatares: [{ tipo: "m" }], entrou: Date.now() })));
  await pg.evaluate(async () => { const app = window.PORTAL.nuvem.app(0); await app.pronto; if (!app.auth.currentUser) await app.auth.signInAnonymously(); });
  const hoje = await pg.evaluate(() => window.PORTAL.nuvem.hoje());
  await T.semear({ "config/liberar_9B": { outra: { sim1: "9A" } }, "alunos/sim1": { id: "sim1", nome: "Ana Teste Souza", turma: "9B", codigo: "1001", ativo: true, outraTurma: "9A" }, "config/tela_9A": { cheia: true, dia: hoje, em: Date.now() } });
  await pg.goto(T.BASE + "/#/apostilas"); await pg.reload(); await pg.waitForTimeout(5000);
  const comOutra = await pg.evaluate(() => !!(document.querySelector(".tela-cheia-dlg") || {}).open);
  await T.semear({ "config/liberar_9B": { outra: {} } }); await pg.waitForTimeout(3500);
  const semOutra = await pg.evaluate(() => !!(document.querySelector(".tela-cheia-dlg") || {}).open);
  const ok = comOutra && !semOutra;
  console.log(JSON.stringify({ comOutra, semOutra, erros: pg.erros }));
  console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

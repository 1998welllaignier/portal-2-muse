/* 🧪 Roteiro (01/12/2026, pedido do professor): 📚 "Leitura obrigatória" do tema desmarcada no painel libera NA HORA a janela de
   curiosidades aberta (sem relógio) e, nas próximas entradas, a janela não abre sozinha. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/tema": { modo: "natal" } });
  const pg = await T.pagina(b, "aluno"); await pg.goto(T.BASE + "/");
  await pg.evaluate(() => sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "7", turma: "7A", modo: "sozinho", nuvem: true, alunoIds: ["sim1"], nomes: ["Ana"], apelidos: [""], avatares: [{ tipo: "m" }], entrou: Date.now() })));
  await pg.reload(); await pg.waitForTimeout(2500);
  await pg.evaluate(async () => { const app = window.PORTAL.nuvem.app(0); await app.pronto; if (!app.auth.currentUser) await app.auth.signInAnonymously(); window.PORTAL.tema = "natal"; window.PORTAL.curiosidadesNoLogin([{ alunoId: "simX" }], "7A"); });
  await pg.waitForTimeout(2500);
  const antes = await pg.evaluate(() => { const bt = document.querySelector(".cur-dlg #cur-ok"); return bt ? bt.disabled : "sem janela"; });
  await T.semear({ "config/tema": { modo: "natal", leituraLivre: true } }); await pg.waitForTimeout(3000);
  const depois = await pg.evaluate(() => { const bt = document.querySelector(".cur-dlg #cur-ok"); return bt ? bt.disabled : "sem janela"; });
  await pg.evaluate(() => { const d = document.querySelector(".cur-dlg"); d && d.close(); });
  await pg.evaluate(() => window.PORTAL.curiosidadesNoLogin([{ alunoId: "simY" }], "7A")); await pg.waitForTimeout(1500);
  const abriuDeNovo = await pg.evaluate(() => !!document.querySelector(".cur-dlg"));
  const ok = antes === true && depois === false && abriuDeNovo === false;
  console.log(JSON.stringify({ antes, depois, abriuDeNovo, erros: pg.erros })); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

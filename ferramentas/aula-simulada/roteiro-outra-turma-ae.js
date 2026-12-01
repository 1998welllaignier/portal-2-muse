/* 🧪 Roteiro (01/12/2026, relato do professor): aluno do 7B que assiste à aula especial de IA do 7A abre a apostila sem "Cannot read properties of undefined (reading 'ae')" (ilustrações sem ícones). */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const hoje = T.hoje ? T.hoje() : new Date().toLocaleDateString("sv-SE"), agora = Date.now();
  await T.semear({ "config/liberar_7B": { outra: { sim1: "7A" } }, "alunos/sim1": { id: "sim1", nome: "Ana", turma: "7B", codigo: "1001", ativo: true, outraTurma: "7A" },
    "config/hoje_7A": { dia: hoje, iniciadaDia: hoje, iniciadaEm: agora - 30 * 60e3, mid: "ae", aid: "informatica-7ano-ia", largadaEm: agora - 20 * 60e3, avaliativa: true } });
  const pg = await T.pagina(b, "aluno"); const st = []; pg.on("pageerror", e => st.push(e.stack)); pg.on("console", m => { if (m.type() === "error") st.push("console: " + m.text()); });
  await pg.goto(T.BASE + "/");
  await pg.evaluate(() => sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "7", turma: "7B", modo: "sozinho", nuvem: true, alunoIds: ["sim1"], nomes: ["Ana"], apelidos: [""], avatares: [{ tipo: "m" }], entrou: Date.now() })));
  await pg.evaluate(async () => { const app = window.PORTAL.nuvem.app(0); await app.pronto; if (!app.auth.currentUser) await app.auth.signInAnonymously(); });
  await pg.goto(T.BASE + "/#/apostilas"); await pg.reload(); await pg.waitForTimeout(6000);
  console.log("url", pg.url()); console.log("txt", (await pg.evaluate(() => document.body.innerText)).slice(0, 300));
  for (const u of ["/#/apostila/informatica-7ano-ia", "/#/apostila/informatica-7ano-ia/ae"]) { await pg.goto(T.BASE + u); await pg.waitForTimeout(3500); console.log(u, "->", pg.url(), (await pg.evaluate(() => (document.querySelector(".erro, .falha") || document.body).innerText)).slice(0, 160).replace(/\n/g, " ")); }
  const ok = !st.some(x => /TypeError/.test(x)); console.log(st.slice(0, 4).join("\n---\n")); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

/* 🧪 Roteiro (29/11/2026, 23h40): o professor mandou "liga tudo". Sem nada salvo no painel, nascem LIGADOS:
   🎙️ o Duelo do Microfone (botão da roleta), 🎮 o lobby vivo e 🎲 a Praça das Mesas na sala de espera. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const C = {};
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, duelo: null, lobbyVivo: null } });
  const prof = await T.professor(b, "#/painel/aula/9A"); const a0 = await T.aluno(b, 0); await a0.waitForTimeout(4000);
  await prof.locator(".pp-cx-b", { hasText: "Aula ao vivo" }).click(); await prof.waitForTimeout(3000);
  C.dueloLigadoNoBotao = /duelo do microfone ligado/.test(await prof.locator(".pc-b", { hasText: "Roleta" }).first().innerText().catch(() => ""));
  C.lobbyVivoLigado = await a0.locator(".es-vivo:not([hidden])").count() === 1;
  C.pracaLigada = await a0.locator(".c-praca:not([hidden])").count() === 1;
  await a0.screenshot({ path: "/tmp/padroes-aluno.png" }); await prof.screenshot({ path: "/tmp/padroes-prof.png" });
  console.log({ CONFERE: C, geral: (await T.loja())["config/geral"] }); console.log("erros", prof.erros, a0.erros); await b.close(); })();

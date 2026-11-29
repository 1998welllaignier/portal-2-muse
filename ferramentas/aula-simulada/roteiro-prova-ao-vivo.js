/* 🧪 Roteiro (28/11/2026): aluno já dentro do portal (na aula) vai sozinho para a prova quando o professor liga o Dia de prova. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); await T.semear();
  const R = {};
  const pr = await T.professor(b, "#/painel"); await pr.waitForTimeout(2500);
  const al = await T.aluno(b, 0); await T.fecharJanelas(al); await al.waitForTimeout(2000);
  R.antes = al.url().split("#")[1];
  await pr.evaluate(async () => { const P = window.PORTAL; await P.nuvem.db().collection("config").doc(P.docProva("9A")).set({ aberta: true, dia: P.nuvem.hoje(), abertaEm: Date.now(), ate: Date.now() + 3600000, missoes: ["m1"] }, { merge: true }); });
  await al.waitForTimeout(6000);
  R.depois = al.url().split("#")[1];
  await al.screenshot({ path: "/tmp/prova-ao-vivo.png" });
  console.log(R); console.log("CONFERE", { naoEstavaNaProva: !/^\/prova\//.test(R.antes || ""), foiParaProva: /^\/prova\//.test(R.depois || "") });
  console.log("erros", al.erros, pr.erros); await b.close(); })();

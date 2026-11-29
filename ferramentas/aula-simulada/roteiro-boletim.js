/* 🧪 Roteiro (29/11/2026): 📒 Meu boletim — o painel publica (Diário / Prova › 🔄 Atualizar), o aluno vê a nota final, a
   📘 Apostila, a 📝 Prova e a 🧾 correção comentada (explicação embaralhada que se abre com a resposta certa); o painel
   segura e libera antes (config/boletim_<turma>_<bimestre>). As regras do Firebase (quem lê o quê) não rodam no simulador. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const aid = "informatica-9ano-4bim";
  const ex = { "prof/diario/turmas/9A/aulas/2026-11-26": { presencas: { sim1: "P" }, carimbos: { sim1: 1 }, missaoHoje: { mid: "m1" }, encontro: "Missão 1" },
    ["provas/sim1_" + aid + "_1"]: { alunoId: "sim1", turma: "9A", aid, tentativa: 1, respostas: { m1v1: "Verdadeiro", m1v2: "Verdadeiro", m2e1: "VRO" }, qs: ["m1v1", "m1v2", "m2e1"], nq: 3, acertos: 2, nota: 3.33, dia: "2026-11-26" } };
  ex["config/hoje_9A"] = { dia: "" }; await T.semear(ex);
  const R = {};
  const pr = await T.professor(b, "#/painel/prova/9A"); await pr.waitForTimeout(4500);
  R.blocoProva = await pr.locator(".pp-bolaluno").count();
  await pr.locator("#pv-bol-pub").click(); await pr.waitForTimeout(5000);
  R.docs = await pr.evaluate(async () => { const P = window.PORTAL, pid = P.periodoAtual(); const a = await P.nuvem.db().collection("boletins").doc("sim1_" + pid).get(), p = await P.nuvem.db().collection("boletins").doc("sim1_" + pid + "_prova").get();
    return { ap: a.exists ? a.data() : null, pv: p.exists ? p.data() : null }; });
  const al = await T.aluno(b, 0); await T.fecharJanelas(al); await al.waitForTimeout(2000);
  await al.goto(T.BASE + "/#/apostilas"); await al.waitForTimeout(2500); R.urlLista = al.url().split("#")[1];
  R.cta = await al.locator(".bol-cta").count();
  await al.goto(T.BASE + "/#/boletim"); await al.waitForTimeout(5000);
  R.final = (await al.locator(".bol-final").innerText().catch(() => "")).replace(/\s+/g, " ");
  R.partes = (await al.locator(".bol-duas").innerText().catch(() => "")).replace(/\s+/g, " ");
  R.cor = (await al.locator(".bol-cor").innerText().catch(() => "")).replace(/\s+/g, " ");
  await al.screenshot({ path: "/tmp/boletim-aluno.png", fullPage: true });
  // segurar → config
  await pr.goto(T.BASE + "/#/painel/prova/9A"); await pr.waitForTimeout(4000);
  await pr.locator("#pv-bol-seg").click(); await pr.waitForTimeout(3000);
  R.segurado = (await pr.locator(".pp-bolaluno").innerText()).includes("Segurado");
  await pr.locator(".pp-bolaluno").screenshot({ path: "/tmp/boletim-painel.png" }).catch(() => {});
  await pr.locator("#pv-bol-seg").click(); await pr.waitForTimeout(3000);
  await pr.locator("#pv-bol-lib").click(); await pr.waitForTimeout(4000);
  R.liberado = (await pr.locator(".pp-bolaluno").innerText()).includes("Liberado agora");
  console.log(JSON.stringify(R, null, 1).slice(0, 2500));
  console.log("CONFERE", { blocoProva: R.blocoProva === 1, publicou: !!(R.docs.ap && R.docs.pv), cta: R.cta === 1, final: /de 10/.test(R.final), apostila: /Apostila/.test(R.partes) && /Básico feito em/.test(R.partes),
    prova: /acertou 2 de 3/.test(R.partes), correcao: /Resposta certa: VRO|Resposta certa: Falso/.test(R.cor) && /💡/.test(R.cor) && /andam? 3 casas|anda 3 casas/.test(R.cor), segurou: R.segurado, liberou: R.liberado });
  console.log("erros", pr.erros, al.erros); await b.close(); })();

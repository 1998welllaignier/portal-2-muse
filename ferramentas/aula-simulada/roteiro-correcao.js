/* 🧪 Roteiro (29/11/2026): 🧾 correção comentada da prova na leitura guiada — a sala de espera mostra "Começar a correção",
   as questões vêm das mais erradas para as mais acertadas, o projetor/professor mostram a certa, o porquê e a % (sem nomes)
   e cada aluno vê só na tela dele se acertou (só depois que o professor revela). */
const { chromium } = require("playwright"); const T = require("./turma.js");
const bt = (pg, txt) => pg.locator(".pc-b", { hasText: txt }).first().click();
const tem = (pg, txt) => pg.locator(".pc-b", { hasText: txt }).count();
const palco = pg => pg.locator(".pc-aluno .pc-stage").innerText().catch(() => "");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const d = T.hoje(), aid = "informatica-9ano-4bim";
  const pv = (id, resp) => ({ alunoId: id, turma: "9A", aid, tentativa: 1, respostas: resp, qs: Object.keys(resp), nq: 3, acertos: 0, nota: 0, dia: "2026-11-26" });
  await T.semear({ "config/hoje_9A": { dia: d, iniciadaDia: d, espera: true, largadaEm: 0, aid, mid: "m1", titulo: "Missão 1", travar: true, fixo: true },
    ["provas/sim1_" + aid + "_1"]: pv("sim1", { m1v1: "Verdadeiro", m1v2: "Verdadeiro", m2e1: "VRO" }),
    ["provas/sim2_" + aid + "_1"]: pv("sim2", { m1v1: "Verdadeiro", m1v2: "Falso", m2e1: "TPM" }),
    ["provas/sim3_" + aid + "_1"]: pv("sim3", { m1v1: "Verdadeiro", m1v2: "Verdadeiro", m4v1: "Verdadeiro" }) });
  const prof = await T.professor(b, "#/painel/aula/9A");
  const al = [await T.aluno(b, 0), await T.aluno(b, 1), await T.aluno(b, 3)];
  await prof.waitForTimeout(1500);
  await prof.locator(".pp-cx-b", { hasText: "Aula ao vivo" }).click(); await prof.waitForTimeout(3500);
  conf(await tem(prof, "Começar a Revanche da Prova") === 1, "sala de espera mostra ⚔️ Começar a Revanche da Prova");
  conf(await tem(prof, "➕ rounds") === 1 && await tem(prof, "Responder de novo (revanche): ligado") === 1 && await tem(prof, "Pistas: ligadas") === 1 && await tem(prof, "Automático: ligado") === 1, "controles: rounds, revanche, pistas, automático");
  await bt(prof, "Automático: ligado"); await prof.waitForTimeout(500);
  await bt(prof, "Começar a Revanche da Prova"); await prof.waitForTimeout(6000);
  conf(/REVANCHE DA PROVA/.test(await palco(al[0])), "aluno vê a abertura da revanche");
  await bt(prof, "Próximo"); await prof.waitForTimeout(3500);
  const q1 = await palco(al[0]); conf(/O caminho com menos paradas/.test(q1), "round 1 = a questão mais errada");
  conf(/Pista:/.test(q1) && !/Falso\. O que vale/.test(q1), "🔦 pista aparece, sem a explicação");
  conf(await al[0].locator(".pc-op.certa").count() === 0, "antes de revelar: a certa não aparece");
  const toca = async (pg, txt) => pg.locator("button.pc-op", { hasText: txt }).first().click();
  await toca(al[0], "Falso"); await toca(al[1], "Verdadeiro"); await toca(al[2], "Falso"); await prof.waitForTimeout(6000);
  const a0 = await palco(al[0]), a1 = await palco(al[1]), a2 = await palco(al[2]);
  conf(/Viu\? Com um pouquinho mais de atenção, você acertou/.test(a0), "errou na prova e acertou na revanche: 🎉 Viu? …");
  conf(/Um pouquinho mais de atenção/.test(a1), "errou na revanche: 🔎 Um pouquinho mais de atenção");
  conf(/✅ Você acertou!/.test(a2), "aluno sem essa questão na prova: ✅ Você acertou!");
  conf(/Na prova: 33%/.test(a0) && /Na revanche: 67%/.test(a0) && /💡/.test(a0), "placar Na prova 33% → Na revanche 67% e o 💡 porquê");
  const pp = await prof.locator(".pc-area-p").innerText();
  conf(!/Você/.test(pp) && !/Ana|Bruno|Davi/.test(pp) && /67%/.test(pp), "tela do professor/projetor: sem nomes, com o placar");
  await prof.locator(".pc-area-p").screenshot({ path: "/tmp/revanche-projetor.png" }); await al[0].screenshot({ path: "/tmp/revanche-aluno.png" });
  await bt(prof, "Sair da revanche"); await prof.waitForTimeout(2500);
  conf(await tem(prof, "Começar pela leitura") + await tem(prof, "Começar pelo vídeo") >= 1, "saiu: volta à sala de espera normal");
  // 👀 só mostrar (revanche desligada): o resultado da prova de cada um
  await bt(prof, "Responder de novo (revanche): ligado"); await prof.waitForTimeout(500);
  await bt(prof, "Começar a Revanche da Prova"); await prof.waitForTimeout(4000); await bt(prof, "Próximo"); await prof.waitForTimeout(2500);
  conf(await al[0].locator("button.pc-op").count() === 0, "revanche desligada: o aluno não responde");
  await bt(prof, "Mostrar a resposta"); await prof.waitForTimeout(3500);
  conf(/Na prova, você marcou: Verdadeiro/.test(await palco(al[0])) && /Na prova, você acertou esta/.test(await palco(al[1])), "revanche desligada: cada um vê o resultado da prova dele");
  await bt(prof, "Sair da revanche"); await prof.waitForTimeout(1500);
  const erros = [prof, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();

/* 🧪 Roteiro: 🚂 Trem da Revisão (28/11/2026) — na aula de Revisão ("rv"), a leitura guiada vira estações:
   🎬 vídeo da estação → 🤔 perguntas da missão (cara própria de pergunta) → próxima estação → 🏁 largada.
   Confere também: ligar/desligar o trem, a volta automática quando o vídeo acaba e que o aluno vê o mesmo slide. */
const { chromium } = require("playwright"); const T = require("./turma.js");
const bt = (pg, txt) => pg.locator(".pc-b", { hasText: txt }).first().click();
const tem = (pg, txt) => pg.locator(".pc-b", { hasText: txt }).count();
const sh = (pg, n) => pg.screenshot({ path: require("os").tmpdir() + "/trem-" + n + ".png" });
const st = pg => pg.locator(".pc-st").innerText();
const palco = pg => pg.locator(".pc-aluno .pc-stage").innerText().catch(() => "");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" }); const d = T.hoje();
  await T.semear({ "config/hoje_9A": { dia: d, iniciadaDia: d, espera: true, largadaEm: 0, aid: "informatica-9ano-4bim", mid: "rv", titulo: "Revisão", travar: true, fixo: true, revisa: ["m1", "m2"] } });
  const prof = await T.professor(b, "#/painel/aula/9A");
  await prof.evaluate(() => { window.PORTAL.videosRevisao = { "informatica-9ano-4bim": { m1: "AAAAAAAAAA1", m2: "AAAAAAAAAA2" } }; });
  const al = []; for (let i = 0; i < 3; i++) al.push(await T.aluno(b, i));
  await prof.waitForTimeout(1500);
  await prof.locator(".pp-cx-b", { hasText: "Aula ao vivo" }).click(); await prof.waitForTimeout(2500);
  conf(await tem(prof, "Começar o Trem da Revisão") === 1, "sala de espera mostra 🚂 Começar o Trem da Revisão");
  conf(await tem(prof, "Trem da Revisão: ligado") === 1, "controle liga/desliga aparece");
  await bt(prof, "Trem da Revisão: ligado"); await prof.waitForTimeout(800);
  conf(await tem(prof, "Começar pela leitura") === 1 && await tem(prof, "Trem da Revisão: desligado") === 1, "desligado: volta a leitura normal");
  await bt(prof, "Trem da Revisão: desligado"); await prof.waitForTimeout(800);
  conf(await tem(prof, "Começar o Trem da Revisão") === 1, "religado");
  conf(await tem(prof, "Automático: ligado") === 1, "🤖 automático vem ligado por padrão");
  await bt(prof, "Automático: ligado"); await prof.waitForTimeout(600);
  conf(await tem(prof, "Manual (automático desligado)") === 1, "✋ trocou para manual");
  await bt(prof, "Começar o Trem da Revisão"); await prof.waitForTimeout(6000);
  conf(/Estação Missão 1/.test(await palco(al[0])), "aluno vê a Estação Missão 1"); await sh(prof, "1-prof-estacao"); await sh(al[0], "1-aluno-estacao");
  conf(await tem(prof, "Ver o vídeo da estação") === 1, "botão 🎬 Ver o vídeo da estação");
  await bt(prof, "Ver o vídeo da estação"); await prof.waitForTimeout(2500);
  conf(/Vídeo/.test(await st(prof)), "foi para o vídeo da estação");
  conf(await tem(prof, "Ir para as perguntas da estação") === 1, "no vídeo: botão 🤔 Ir para as perguntas da estação");
  // o vídeo acaba sozinho → as perguntas aparecem
  await prof.evaluate(() => { const p = window.__ytPlayers[0]; p.seekTo(118); p.playVideo(); }); await prof.waitForTimeout(6000);
  conf(/Pergunta/.test(await st(prof)), "fim do vídeo: as perguntas da estação aparecem sozinhas (" + (await st(prof)).replace(/\n/g, " ") + ")");
  await prof.waitForTimeout(1500);
  conf(await al[1].locator(".pc-perg-faixa").count() === 1, "aluno vê o slide de PERGUNTA com a faixa própria"); await sh(al[1], "2-aluno-pergunta");
  await al[0].locator(".pc-op").nth(0).click(); await al[1].locator(".pc-op").nth(1).click(); await al[2].locator(".pc-op").nth(2).click();
  await prof.waitForTimeout(5000);
  conf(/Acertaram/.test(await al[0].locator(".pc-resultado").innerText().catch(() => "")), "todos responderam: a resposta aparece sozinha");
  // 🤖 liga o automático no meio da viagem: depois da resposta, passa sozinho para a próxima pergunta
  const antes = await st(prof); await bt(prof, "Manual (toque para automático)"); await prof.waitForTimeout(8500);
  const depois = await st(prof); conf(depois !== antes && /slide 3 de/.test(depois), "automático: passou sozinho para o próximo slide (" + depois.replace(/\n/g, " ") + ")");
  await bt(prof, "Automático: ligado (toque para manual)"); await prof.waitForTimeout(600);
  conf(/seus pontos na revisão: 5/.test(await al[0].locator(".pc-al-txt").innerText()) || /seus pontos na revisão: 5/.test(await al[1].locator(".pc-al-txt").innerText()) || /seus pontos na revisão: 5/.test(await al[2].locator(".pc-al-txt").innerText()), "quem acertou vê ⭐ seus pontos na revisão: 5");
  conf(/🚂 M1/.test(await palco(al[0])), "mapa da viagem no alto: 🚂 M1");
  let viu2 = false, fim = false;
  for (let k = 0; k < 12; k++) { await bt(prof, "Próximo"); await prof.waitForTimeout(900); const p = await palco(al[0]); if (/Estação Missão 2/.test(p)) viu2 = true; if (/Fim da viagem/.test(p)) { fim = true; break; } }
  conf(viu2, "chegou à Estação Missão 2"); conf(fim, "chegou ao 🏁 Fim da viagem");
  conf(await tem(prof, "Dar a largada (atividades da revisão)") === 1, "no fim: 🏁 Dar a largada");
  const e = [prof.erros, ...al.map(a => a.erros)].flat().filter(Boolean); conf(!e.length, "sem erros de JavaScript " + (e.length ? JSON.stringify(e).slice(0, 300) : ""));
  await b.close(); console.log(falhas ? `❌ ${falhas} falha(s)` : "✅ TUDO CERTO"); process.exit(falhas ? 1 : 0); })();

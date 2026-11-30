/* 🧪 Roteiro (29/11/2026): 🎮 LOBBY VIVO (Etapa 1) — desligado por padrão; ligado pelo painel: figurinhas, 🕺 comemorar,
   🙌 toca aqui (+1 para os dois, 1 por dupla), ⚡ desafio relâmpago 1×1 e 🎯 meta da turma. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const pts = pg => pg.locator(".es-pts").innerText().then(Number).catch(() => -1);
const feed = pg => pg.locator(".es-feed").innerText().catch(() => "");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/historico_9A": { porDia: { "2026-11-20": { sim1: 1 }, "2026-11-23": { sim1: 2, sim2: 3 } } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2500); await prof.evaluate(() => document.querySelectorAll(".es-gav").forEach(d => { d.open = true; })); await prof.waitForTimeout(300);  // 🗄️ 29/11/2026: os controles ficam em gavetas
  const al0 = await T.aluno(b, 0); await al0.waitForTimeout(3500);
  conf(await al0.locator(".es-vivo:not([hidden])").count() === 0, "padrão: lobby vivo desligado (nada muda para o aluno)");
  conf(await prof.locator(".es-lobby-vivo").count() === 1, "painel: botão 🎮 Lobby vivo");
  await prof.locator(".es-lobby-vivo").click(); await prof.waitForTimeout(1500);
  conf(/ligado/.test(await prof.locator(".es-lobby-vivo").innerText()) && await prof.locator(".es-meta-tg").count() === 1, "ligou + botão 🎯 Meta");
  const al1 = await T.aluno(b, 1); const al2 = await T.aluno(b, 2); await al1.waitForTimeout(3000);
  await al0.reload(); await al0.waitForTimeout(5000);
  conf(await al0.locator(".es-vivo:not([hidden]) .es-fig").count() === 8, "aluno vê as 7 figurinhas + 🕺 Comemorar");
  conf(await al0.locator(".es-colega.toca").count() >= 2, "colegas viram botões (toca aqui / desafio)");
  conf(/2 pódios · 👑 1 vez no 1º lugar/.test(await al0.locator(".es-conq").innerText().catch(() => "")), "🏆 conquistas de verdade: 2 pódios · 1 vez no 1º lugar");
  // figurinha
  await al0.locator('.es-fig[data-f="🔥"]').click(); await al1.waitForTimeout(4000);
  conf(/mandou fogo/.test(await feed(al1)), "figurinha chega nos colegas (🔥 mandou fogo)");
  // toca aqui
  const p0 = await pts(al0), p1 = await pts(al1);
  const nome1 = await al1.locator(".es-nome").innerText();
  await al0.locator(".es-colega.toca", { hasText: nome1.trim() }).first().click(); await al0.locator('.es-menu [data-m="toca"]').click(); await al0.waitForTimeout(5000);
  conf(await pts(al0) === p0 + 1 && await pts(al1) === p1 + 1, `🙌 toca aqui: +1 para os dois (${p0}→${await pts(al0)}, ${p1}→${await pts(al1)})`);
  await al0.locator(".es-colega.toca", { hasText: nome1.trim() }).first().click(); await al0.locator('.es-menu [data-m="toca"]').click(); await al0.waitForTimeout(4000);
  conf(await pts(al0) === p0 + 1, "o 2º toca aqui da mesma dupla não vale");
  // desafio relâmpago
  await al0.locator(".es-colega.toca", { hasText: nome1.trim() }).first().click(); await al0.locator('.es-menu [data-m="desafio"]').click(); await al1.waitForTimeout(4500);
  conf(await al1.locator(".es-convite").count() === 1, "⚡ o colega recebe o convite do desafio");
  await al1.locator('.es-convite [data-r="sim"]').click(); await al0.waitForTimeout(4500);
  conf(await al0.locator(".es-rel-area").count() === 1 && await al1.locator(".es-rel-area").count() === 1, "os dois entram no desafio relâmpago");
  for (let i = 0; i < 4; i++) { await al0.locator(".es-rel-area .es-alvo").click().catch(() => {}); await al0.waitForTimeout(150); }
  await al1.locator(".es-rel-area .es-alvo").click().catch(() => {});
  await al0.waitForTimeout(24000);
  const r0 = await al0.locator(".es-rel.fim").innerText().catch(() => ""), r1 = await al1.locator(".es-rel.fim").innerText().catch(() => "");
  conf(/venceu o desafio/.test(r0) && /venceu desta vez/.test(r1), "resultado: quem clicou mais vence (+5)");
  await al0.screenshot({ path: "/tmp/lobby-vivo-desafio.png" });
  // comemorar e meta
  // 🕺 anti-bagunça: padrão "só na vitória" + 1 por minuto
  conf(/só na vitória/.test(await prof.locator(".es-danca-tg").innerText()), "painel: 🕺 Comemorar começa em \"só na vitória\"");
  conf(/🔒/.test(await al2.locator(".es-comemora").innerText()), "quem não venceu nada vê o 🕺 trancado");
  await al2.locator(".es-comemora").click(); await al1.waitForTimeout(3500);
  conf(!/comemorando/.test(await feed(al1)), "trancado: clicar não faz dançar");
  conf(!/🔒/.test(await al0.locator(".es-comemora").innerText()), "quem venceu (toca aqui + desafio) tem o 🕺 liberado");
  await al0.locator(".es-comemora").click(); await al1.waitForTimeout(4000);
  conf(/está comemorando/.test(await feed(al1)), "🕺 comemoração aparece para a turma");
  conf(/Daqui a pouco/.test(await al0.locator(".es-comemora").innerText()), "depois de comemorar, espera 1 minuto");
  await prof.locator(".es-danca-tg").click(); await prof.waitForTimeout(1500);
  conf(/livre/.test(await prof.locator(".es-danca-tg").innerText()), "painel troca para 🕺 livre");
  await al2.waitForTimeout(3500);
  conf(!/🔒/.test(await al2.locator(".es-comemora").innerText()), "no modo livre, o aluno destrava na hora (sem recarregar)");
  await prof.locator(".es-danca-tg").click(); await prof.waitForTimeout(3500);
  conf(/desligado/.test(await prof.locator(".es-danca-tg").innerText()) && await al2.locator(".es-comemora:not([hidden])").count() === 0, "desligado: o botão 🕺 some do aluno");
  await prof.locator(".es-danca-tg").click(); await prof.waitForTimeout(1500);
  await prof.reload(); await prof.waitForTimeout(6000); await prof.evaluate(() => document.querySelectorAll(".es-gav").forEach(d => { d.open = true; })); await prof.waitForTimeout(300); 
  conf(/só na vitória/.test(await prof.locator(".es-danca-tg").innerText().catch(() => "")), "a escolha fica salva no painel (recarregou e continua)");
  conf(await al0.locator(".es-meta:not([hidden])").count() === 1 && /A turma tem/.test(await al0.locator(".es-meta-n").innerText()), "🎯 meta da turma aparece");
  await al0.locator(".es-turma").scrollIntoViewIfNeeded(); await al0.screenshot({ path: "/tmp/lobby-vivo.png", fullPage: true });
  const erros = [prof, al0, al1, al2].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();

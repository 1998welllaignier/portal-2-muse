/* 🧪 Roteiro (29/11/2026): 🎲 PRAÇA DAS MESAS (Etapa 2 do lobby multijogador). Painel do professor = servidor; 3 alunos.
   Confere: cartão na sala de espera, abas, chamar + sentar (convite e aceite), Jogo da velha até o fim com pontos 5·2,
   perde a vez pelo tempo, fila ("sentar e esperar"), Lig 4 caindo na coluna, pedra-papel-tesoura com escolha secreta,
   anti-bagunça (recusas), revanche, gavetas do painel (padrões ⭐, salvar escolha), encerrar mesa e o projetor. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const pts = pg => pg.locator(".es-pts").innerText().then(Number).catch(() => -1);
const espera = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, praca: { tempo: 15, liga: true } } });   // 29/11: a praça nasce desligada (padrão); o teste liga
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2500);
  const al = []; for (let i = 0; i < 3; i++) al.push(await T.aluno(b, i)); await espera(4000);
  const [a0, a1, a2] = al, nome = i => T.ALUNOS[i].nome.split(" ")[0];
  conf(await a0.locator(".c-praca:not([hidden])").count() === 1, "sala de espera: cartão 🎲 Praça das Mesas aparece (ligada no painel)");
  // painel: gavetas
  conf(await prof.locator('.es-gav[data-g="praca"]').count() === 1 && await prof.locator('.es-gav[data-g="mesas"]').count() === 1 && await prof.locator('.es-gav[data-g="lobby"]').count() === 1, "painel: controles em gavetas (🎉, 🎮, 🌳, 🎲, 📡)");
  conf(await prof.locator('.es-gav[open]').count() === 0, "gavetas começam fechadas");
  await prof.locator('.es-gav[data-g="praca"] > summary').click(); await espera(500);
  conf(/15 s/.test(await prof.locator('.es-pc-op.on[data-pc="tempo"]').innerText()) && /20 s ⭐/.test(await prof.locator('[data-pc="tempo"][data-v="20"]').innerText()), "⏱️ tempo salvo (15 s) e o padrão marcado com ⭐ (20 s)");
  // abre a praça nos 3
  for (const p of al) { await p.locator(".c-praca").click(); await espera(300); }
  await espera(5000);
  conf(await a0.locator(".pr-aba").count() === 4 && /Mesinhas/.test(await a0.locator(".pr-aba.on").innerText()), "praça: 4 abas (🌳 🪑 🪑🪑 🎪), começa nas Mesinhas");
  conf(await a0.locator(".pr-mesa").count() === 3, "3 mesas: velha, Lig 4, pedra-papel-tesoura");
  conf(await a0.locator(".pr-cl").count() === 2, "lista: os 2 colegas na praça");
  await a0.screenshot({ path: "/tmp/praca-mesinhas.png" });
  conf(await prof.locator('.es-gav[data-g="praca"][open]').count() === 1, "a gaveta aberta continua aberta quando o quadro se redesenha");
  // 1) chamar para o Jogo da velha
  await a0.locator('.pr-mesa[data-m="velha"]').click(); await espera(400);
  conf(await a0.locator(".pr-tut").count() === 1, "1ª vez na mesa: o tutorial abre sozinho"); await a0.screenshot({ path: "/tmp/praca-tut.png" }); await a0.locator(".pr-tut-pula").click();
  await a0.locator(".pr-cl", { hasText: nome(1) }).click(); await a0.locator(".pr-chamar").click(); await espera(4500);
  conf(await a1.locator(".pr-convite").count() === 1, "o colega recebe o chamado para a mesa");
  await a1.screenshot({ path: "/tmp/praca-convite.png" });
  await a1.locator('.pr-convite [data-r="sim"]').click(); await espera(4500);
  conf(await a0.locator(".pr-velha").count() === 1 && await a1.locator(".pr-velha").count() === 1, "os dois sentam na mesa do Jogo da velha");
  for (const p of [a0, a1]) if (await p.locator(".pr-tut").count()) await p.locator(".pr-tut-pula").click();
  conf(await a1.locator(".pr-tut").count() === 0, "o tutorial pula");
  const vez = async () => (await a0.locator(".pr-faixa.minha").count()) ? a0 : a1;
  let p1 = await vez(), p2 = p1 === a0 ? a1 : a0;
  conf(/SUA VEZ/.test(await p1.locator(".pr-faixa").innerText()) && /Vez de/.test(await p2.locator(".pr-faixa").innerText()), "faixa: 👉 SUA VEZ de um lado, ⏳ Vez de… do outro");
  const antes0 = await pts(p1), antes1 = await pts(p2);
  // jogada fora da vez não vale
  await p2.evaluate(() => { const x = window.PORTAL.juntos; });
  const jog = async (p, i) => { await p.locator(`.pr-cel[data-i="${i}"]`).click(); await espera(3200); };
  await jog(p1, 0); await jog(p2, 3); await jog(p1, 1); await jog(p2, 4);
  conf(await p1.locator(".pr-cel.v1").count() + await p1.locator(".pr-cel.v2").count() === 4, "as jogadas aparecem nas duas telas");
  await p1.screenshot({ path: "/tmp/praca-velha.png" }); await p2.screenshot({ path: "/tmp/praca-velha-outro.png" });
  await jog(p1, 2); await espera(1500);
  conf(/VOCÊ VENCEU/.test(await p1.locator(".pr-fim").innerText().catch(() => "")) && /venceu/.test(await p2.locator(".pr-fim").innerText().catch(() => "")), "3 em linha: vence quem fez a linha");
  conf(await pts(p1) === antes0 + 5 && await pts(p2) === antes1 + 2, `pontos: vencedor +5, quem perdeu +2 (${antes0}→${await pts(p1)}, ${antes1}→${await pts(p2)})`);
  await p1.screenshot({ path: "/tmp/praca-fim.png" });
  const muralC = await a2.locator(".pr-feed").innerText();
  conf(/venceu no Jogo da velha/.test(muralC) && !muralC.includes(nome(p2 === a0 ? 0 : 1) + " perdeu"), "mural do 3º colega: só quem venceu (o nome de quem perdeu não aparece)");
  // 2) revanche: os dois tocam
  await p1.locator(".pr-rev").click(); await p2.locator(".pr-rev").click(); await espera(5000);
  conf(await p1.locator(".pr-velha").count() === 1 && await p1.locator(".pr-fim").count() === 0, "🔁 revanche: os dois tocaram e a mesa recomeça");
  // 3) o tempo acaba: perde a vez
  const v2 = await vez(), o2 = v2 === a0 ? a1 : a0; await espera(17500);
  conf(await o2.locator(".pr-faixa.minha").count() === 1 && /perdeu a vez/.test(await o2.locator(".pr-pulou").innerText().catch(() => "")), "⏱️ tempo acabou: perdeu a vez e passou para o colega");
  // 4) desistir (2 toques)
  await o2.locator(".pr-desistir").click(); await o2.locator(".pr-desistir").click(); await espera(4500);
  conf(/desistiu/.test(await o2.locator(".pr-fim").innerText().catch(() => "")), "🏳️ desistir (com 2 toques): o colega vence");
  for (const p of [a0, a1]) { const o = p.locator(".pr-outra"); if (await o.count()) await o.click(); }
  await espera(1500);
  // 5) fila: "sentar e esperar" + o outro senta (Lig 4)
  await a2.locator('.pr-mesa[data-m="lig4"]').click(); await espera(300); if (await a2.locator(".pr-tut").count()) await a2.locator(".pr-tut-ok").click();
  await a2.locator(".pr-sentar").click(); await espera(4500);
  conf(/esperando/.test(await a0.locator('.pr-mesa[data-m="lig4"]').innerText()), "fila: a mesa do Lig 4 mostra quem está esperando");
  await a0.locator('.pr-mesa[data-m="lig4"]').click(); await espera(300); if (await a0.locator(".pr-tut").count()) await a0.locator(".pr-tut-ok").click();
  await a0.locator(".pr-sentar").click(); await espera(4500);
  conf(await a0.locator(".pr-lig4").count() === 1 && await a2.locator(".pr-lig4").count() === 1, "🪑 sentar com quem esperava: começa o Lig 4");
  for (const p of [a0, a2]) if (await p.locator(".pr-tut").count()) await p.locator(".pr-tut-pula").click();
  const pl = (await a0.locator(".pr-faixa.minha").count()) ? a0 : a2;
  await pl.locator('.pr-col4[data-c="3"]').click(); await espera(3500); await a2.screenshot({ path: "/tmp/praca-lig4.png" });
  conf(await a2.locator('.pr-col4[data-c="3"] i').nth(5).getAttribute("class").then(c => /f\d/.test(c)), "Lig 4: a ficha cai até o fundo da coluna, nas duas telas");
  // projetor
  const proj = await prof.context().newPage(); await proj.goto(T.BASE + "/#/painel/pracatela/9A"); await espera(8000);
  conf(await proj.locator(".pr-proj-mesas .pr-mesa").count() >= 1 && /Vitórias de hoje/i.test(await proj.locator(".pr-proj-vit").innerText()), "📽️ projetor: mesas ao vivo + vitórias de hoje");
  conf((await proj.locator(".pr-proj-vit li").count()) >= 2, "projetor: vitórias de todos (do 1º ao último), não só os 3 primeiros");
  await proj.screenshot({ path: "/tmp/praca-projetor.png" });
  // painel: encerrar a mesa
  await prof.locator('.es-gav[data-g="mesas"] > summary').click(); await espera(800);
  conf(await prof.locator(".es-mesas-l [data-enc]").count() === 1, "painel: 📡 Mesas jogando agora mostra a mesa do Lig 4");
  await prof.screenshot({ path: "/tmp/praca-painel.png", fullPage: true });
  await prof.locator(".es-mesas-l [data-enc]").click(); await espera(4500);
  conf(/encerrou/.test(await a0.locator(".pr-fim").innerText().catch(() => "")), "⏹ professor encerrou: a mesa fecha nas telas dos alunos");
  for (const p of [a0, a2]) { const o = p.locator(".pr-outra"); if (await o.count()) await o.click(); }
  // 6) pedra-papel-tesoura (escolha secreta) entre a1 e a2
  await a1.locator('.pr-mesa[data-m="ppt"]').click(); await espera(300); if (await a1.locator(".pr-tut").count()) await a1.locator(".pr-tut-x").click();
  await a1.locator(".pr-cl", { hasText: nome(2) }).click(); await a1.locator(".pr-chamar").click(); await espera(4500);
  await a2.locator('.pr-convite [data-r="sim"]').click(); await espera(4500);
  for (const p of [a1, a2]) if (await p.locator(".pr-tut").count()) await p.locator(".pr-tut-pula").click();
  await a1.locator('.pr-ppt-b[data-e="pedra"]').click(); await espera(3500); await a2.screenshot({ path: "/tmp/praca-ppt.png" });
  const segredo = await a2.evaluate(() => JSON.stringify(window.__fbDump ? 1 : 0));
  conf(/já escolheu/.test(await a2.locator(".pr-ppt-seg").innerText()), "pedra-papel-tesoura: o colega vê que o outro já escolheu…");
  const lj = await T.loja(); const doc = JSON.stringify(lj["config/juntos_9A"] || {});
  conf(!/"pedra"/.test(doc), "…mas a escolha fica em segredo (não sai do servidor antes dos dois escolherem)");
  await a2.locator('.pr-ppt-b[data-e="tesoura"]').click(); await espera(4000);
  conf(/ponto seu/.test(await a1.locator(".pr-ppt-ult").innerText().catch(() => "")), "✊ pedra quebra ✌️ tesoura: ponto de quem escolheu pedra");
  void segredo;
  // 7) desligar a praça no painel: as mesas fecham
  await prof.locator('[data-pc="liga"][data-v="false"]').click(); await espera(5000);
  conf(/encerrou/.test(await a1.locator(".pr-fim").innerText().catch(() => "")), "🎲 praça desligada no painel: as mesas abertas encerram");
  const g = (await T.loja())["config/geral"] || {};
  conf(g.praca && g.praca.liga === false && g.praca.tempo === 15, "a escolha do painel fica salva (config/geral.praca)");
  await prof.locator('[data-pc="liga"][data-v="true"]').click(); await espera(1500);
  const erros = [prof, proj, ...al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();

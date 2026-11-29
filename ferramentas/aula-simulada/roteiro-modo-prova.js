/* 🧪 Roteiro (29/11/2026): 📽️ Modo prova — tela do projetor (horário final, cronômetro, relógio, X de Y entregaram, fim casa/ficar,
   aviso de 10 min), painel (fim, avisos, nota, +5 min, ao vivo) e o fim da prova do aluno (sem nota; 🎮 pode ficar → jogos;
   troca para 🏠 → sai do portal). */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--autoplay-policy=no-user-gesture-required"] });
  const d = new Date(); const hoje = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  await T.semear({ "config/hoje_9A": { dia: "" } });
  const R = {};
  const pr = await T.professor(b, "#/painel"); await pr.waitForTimeout(2000);
  const doc = await pr.evaluate(() => window.PORTAL.docProva("9A"));
  const setCfg = o => pr.evaluate(async ([doc, o]) => { const P = window.PORTAL; await P.nuvem.db().collection("config").doc(doc).set(o, { merge: true }); }, [doc, o]);
  const tl = await T.professor(b, "#/painel/provatela/9A", { width: 1280, height: 720 }); await tl.waitForTimeout(2500);
  R.esperaAntes = await tl.locator("#pt-espera").isVisible();
  await setCfg({ aberta: true, dia: hoje, abertaEm: Date.now(), ate: Date.now() + 10 * 60000 + 6000, missoes: ["m1"], fim: "ficar" });
  await tl.waitForTimeout(2500);
  R.corpo = await tl.locator("#pt-corpo").isVisible();
  R.ate = await tl.locator("#pt-ate").innerText(); R.falta = await tl.locator("#pt-falta").innerText(); R.fimTxt = await tl.locator("#pt-fim").innerText();
  await tl.screenshot({ path: "/tmp/modo-prova-projetor.png" });
  await tl.waitForTimeout(6500); R.aviso10 = await tl.locator("#pt-aviso").isVisible().catch(() => false);
  await tl.screenshot({ path: "/tmp/modo-prova-aviso.png" });
  R.musica = await tl.evaluate(() => window.PORTAL.musica && window.PORTAL.musica.modo + "|" + window.PORTAL.musica.estilo);
  // aluno faz a prova
  const al = await T.aluno(b, 0); await T.fecharJanelas(al); await al.waitForTimeout(3000);
  if (!/prova/.test(al.url())) { await al.evaluate(() => location.hash = "#/apostilas"); await al.waitForTimeout(3000); }
  R.alunoNaProva = /\/prova\//.test(al.url());
  await tl.waitForTimeout(2000); R.entregasAntes = await tl.locator("#pt-entregas").innerText();
  await al.locator(".pv-mapa button").last().click().catch(() => {}); await al.waitForTimeout(800);
  await al.locator('[data-x="env"]').click().catch(() => {}); await al.waitForTimeout(600);
  await al.locator('[data-x="sim"]').click().catch(() => {});
  await al.waitForTimeout(3000);
  R.fimAluno = (await al.locator(".prova-fim").innerText().catch(() => "")).replace(/\s+/g, " ");
  await al.screenshot({ path: "/tmp/modo-prova-fim-aluno.png" });
  await tl.waitForTimeout(2000); R.entregasDepois = await tl.locator("#pt-entregas").innerText();
  // painel: ao vivo
  await pr.goto(T.BASE + "/#/painel/prova/9A"); await pr.waitForTimeout(4500);
  R.vivo = (await pr.locator("#pv-vivo-c").innerText().catch(() => "")).replace(/\s+/g, " ");
  await pr.locator(".pp-modoprova").screenshot({ path: "/tmp/modo-prova-painel.png" }).catch(() => {});
  // ficar → jogos; depois o professor troca para casa
  await al.locator("#pv-jogos").click().catch(() => {}); await al.waitForTimeout(3000); R.foiJogos = al.url().split("#")[1];
  await pr.locator('[data-fim="casa"]').click(); await pr.waitForTimeout(3500);
  R.dlgCasa = await al.locator("dialog[open]").innerText().catch(() => "");
  await al.waitForTimeout(16000); R.saiu = al.url().split("#")[1];
  await tl.waitForTimeout(1500); R.fimTxtCasa = await tl.locator("#pt-fim").innerText();
  // +5 min
  await pr.goto(T.BASE + "/#/painel/prova/9A"); await pr.waitForTimeout(4000); const ateAntes = R.ate;
  await pr.locator("#pv-mais5").click(); await pr.waitForTimeout(3000); await tl.waitForTimeout(1500); R.ateDepois = await tl.locator("#pt-ate").innerText();
  // sai da tela do projetor: a música volta
  await tl.evaluate(() => location.hash = "#/painel"); await tl.waitForTimeout(1500); R.musicaDepois = await tl.evaluate(() => window.PORTAL.musica && window.PORTAL.musica.modo);
  console.log(R);
  console.log("CONFERE", { esperaAntes: R.esperaAntes, corpo: R.corpo, cronometro: /^\d+:\d\d$/.test(R.falta), fimFicar: /pode ficar/i.test(R.fimTxt), aviso10: R.aviso10,
    lofi: /^so:lofi\|lofi\d+$/.test(R.musica || ""), alunoNaProva: R.alunoNaProva, semNota: /Boletim/.test(R.fimAluno) && !/de 10/.test(R.fimAluno), ficarMsg: /permite que você fique/.test(R.fimAluno),
    entregou: /1 de 1/.test(R.entregasDepois.replace(/\s+/g, " ")), vivo: /Entregou/.test(R.vivo), jogos: /jogos/.test(R.foiJogos || ""), dlgCasa: /ir para casa/i.test(R.dlgCasa), saiu: !/jogos/.test(R.saiu || ""),
    projetorCasa: /ir para casa/i.test(R.fimTxtCasa), mais5: R.ateDepois !== ateAntes, musicaVoltou: R.musicaDepois !== "so:lofi" });
  console.log("erros", pr.erros, tl.erros, al.erros); await b.close(); })();

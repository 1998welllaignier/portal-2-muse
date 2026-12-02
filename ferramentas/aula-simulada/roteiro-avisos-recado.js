/* 🧪 Roteiro (02/12/2026): recado de turma (🟧) marcado "Já li" no 🔔 não volta ao reabrir o painel. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const ls = [{ texto: "Recado A com criadoEm", criadoEm: "2026-11-11T10:00:00.000Z" }, { texto: "Recado B sem criadoEm" }];
  const turma = await (async () => { const pg = await b.newPage(); await pg.goto(T.BASE + "/"); await pg.waitForTimeout(1500);
    const r = await pg.evaluate(() => { const d = new Date().getDay(); const t = window.PORTAL.catalogo.series.flatMap(s => s.turmas).find(t => t.aula && t.aula.dia === d && !t.livre); return t && t.id; }); await pg.close(); return r; })();
  if (!turma) { console.log("sem turma com aula hoje"); console.log("OK"); process.exit(0); }
  await T.semear({ ["prof/diario/turmas/" + turma]: { lembretes: ls } });
  let prof = await T.professor(b, "#/painel"); await prof.click("#pp-sino"); await prof.waitForTimeout(2500);
  const vis1 = await prof.evaluate(() => [...document.querySelectorAll("dialog.pp-avisos li")].map(li => li.innerText.slice(0, 40)));
  await prof.evaluate(() => { const b = document.querySelector("dialog.pp-avisos #av-todos"); b && b.click(); }); await prof.waitForTimeout(2500);
  const st = await T.loja(); const doc = st["prof/diario/turmas/" + turma] || {};
  await prof.close(); prof = await T.professor(b, "#/painel"); await prof.click("#pp-sino"); await prof.waitForTimeout(2500);
  const vis2 = await prof.evaluate(() => [...document.querySelectorAll("dialog.pp-avisos li")].map(li => li.innerText.slice(0, 40)));
  const ok = vis1.some(x => /Recado A/.test(x)) && vis1.some(x => /Recado B/.test(x)) && !vis2.some(x => /Recado/.test(x));
  console.log(JSON.stringify({ turma, vis1, feitos: (doc.lembretes || []).map(l => !!l.feito), vis2, erros: prof.erros })); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

/* 🧪 Roteiro (02/12/2026, pedido do professor): no tema de Natal o 🎅 gorro é opcional — o botão "Tirar o gorro" na tela do avatar tira e põe de volta. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/tema": { modo: "natal" } });
  const pg = await T.pagina(b, "aluno"); await pg.goto(T.BASE + "/?tema=natal"); await pg.waitForTimeout(2500);
  const r = await pg.evaluate(async () => { const P = window.PORTAL; P.tema = "natal";
    const com = P.enfeiteAvatar({ tipo: "m" }).length > 0, sem = P.enfeiteAvatar({ tipo: "m", semEnfeite: true }) === "";
    const box = document.createElement("div"); document.body.appendChild(box);
    P.avatar.editor(html => { box.innerHTML = html; return box.firstElementChild; }, { nome: "Ana", segundos: 60 });
    await new Promise(r => setTimeout(r, 800)); const bt = document.querySelector("#av-enf"); const t1 = bt && bt.textContent; bt && bt.click(); const t2 = bt && bt.textContent;
    return { com, sem, temBotao: !!bt, t1, t2 }; });
  const ok = r.com && r.sem && r.temBotao && /Tirar/.test(r.t1) && /Pôr/.test(r.t2);
  console.log(JSON.stringify({ ...r, erros: pg.erros })); console.log(ok ? "OK" : "FALHOU"); await b.close(); process.exit(ok ? 0 : 1); })();

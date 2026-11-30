/* 🧪 Roteiro (30/11/2026): 📝 Aula avaliativa — 🧭 Como avaliar este bimestre? (painel, aba 📝 Prova), a caixinha no
   ▶️ Iniciar aula (já marcada quando a turma está em "Aula avaliativa" e hoje é o dia), o aluno (aviso no início, faixa fixa,
   avaliação entregue com a nota), a conta da nota (de primeira = 100%, erro tira um pouco, Grande final 50%), o 📒 Diário
   (nota no lugar da prova), o 📒 Meu boletim e a tela do projetor. */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const aid = "informatica-9ano-4bim", mid = "m3", hoje = T.hoje(), R = {};
  await T.semear({ "config/hoje_9A": { dia: "" } });
  const pr = await T.professor(b, "#/painel/prova/9A"); await pr.waitForTimeout(4500);
  const pid = await pr.evaluate(() => window.PORTAL.periodoAtual());
  R.caixa = await pr.locator(".pp-avaliar").count();
  R.padrao = (await pr.locator(".pp-avaliar .pp-av-ops").innerText().catch(() => "")).includes("✔ ⭐ Decidir depois");
  // escolhe "Aula avaliativa" e muda o dia da avaliação para hoje
  await pr.locator('[data-avm="aula"]').click(); await pr.waitForTimeout(3500);
  const loja1 = await T.loja(); R.gravou = ((loja1["prof/diario/turmas/9A"] || {}).avaliarPor || {})[pid];
  await pr.evaluate(async ([pid, hoje]) => window.PORTAL.nuvem.db().collection("prof/diario/turmas").doc("9A").set({ provaDiaPor: { [pid]: hoje } }, { merge: true }), [pid, hoje]);
  await pr.reload(); await pr.waitForTimeout(4500); await T.fecharJanelas(pr);
  R.textoAula = (await pr.locator(".pp-avaliar").innerText().catch(() => "")).replace(/\s+/g, " ");
  R.botaoProj = await pr.locator("#av-proj").count();
  await pr.locator(".pp-av-gav summary").click(); await pr.waitForTimeout(300);
  await pr.locator(".pp-avaliar").screenshot({ path: "/tmp/av-como-avaliar.png" }).catch(() => {});
  // regra: mostrar a nota na hora
  await pr.locator('[data-avr="mostrarNota:1"]').click(); await pr.waitForTimeout(3000);
  R.regraNota = ((await T.loja())["config/geral"] || {}).avaliativa;
  // ▶️ Iniciar aula: a caixinha vem marcada
  await pr.goto(T.BASE + "/#/painel/turma/9A"); await pr.waitForTimeout(3500); await T.fecharJanelas(pr);
  await pr.evaluate(() => { const b = document.querySelector("#pp-ini"); b.hidden = false; b.click(); }); await pr.waitForTimeout(800);
  const sim = pr.locator("#ini-sim"); if (await sim.count()) { await sim.click(); }
  await pr.waitForTimeout(3000);
  await pr.selectOption("#ini-t", "9A"); await pr.waitForTimeout(4000);
  R.caixinha = await pr.locator("#ini-av-ck").isChecked().catch(() => null);
  await pr.selectOption("#ini-m", mid).catch(() => {}); await pr.waitForTimeout(300);
  await pr.locator("#ini-espera").uncheck().catch(() => {});
  await pr.locator(".pp-ini-dlg").screenshot({ path: "/tmp/av-iniciar.png" }).catch(() => {});
  await pr.locator("#ini-ok").click(); await pr.waitForTimeout(4000); await T.fecharJanelas(pr);
  const loja2 = await T.loja(); const av = (loja2["config/hoje_9A"] || {}).avaliativa || {};
  R.avGravada = { dia: av.dia === hoje, aid: av.aid, mid: av.mid, fim: av.fimMs > Date.now(), mostrar: av.regras && av.regras.mostrarNota };
  R.avDiario = !!((loja2["prof/diario/turmas/9A/aulas/" + hoje] || {}).avaliativa);
  // 👦 aluno: aviso no início + faixa
  const al = await T.aluno(b, 0); await T.fecharJanelas(al); await al.waitForTimeout(1500);
  await al.goto(T.BASE + "/#/missao/" + aid + "/" + mid); await al.waitForTimeout(5000);
  R.faixa = (await al.locator(".av-faixa").innerText().catch(() => "")).replace(/\s+/g, " ");
  R.avisoIni = (await al.locator(".av-caixa").innerText().catch(() => "")).replace(/\s+/g, " ");
  await al.screenshot({ path: "/tmp/av-aluno-inicio.png" });
  await al.locator(".av-caixa .av-btn").click().catch(() => {}); await al.waitForTimeout(500);
  await al.screenshot({ path: "/tmp/av-aluno-faixa.png" });
  // 🧮 conta da nota (no navegador do aluno, com as atividades de verdade da missão)
  R.conta = await al.evaluate(([aid, mid]) => { const P = window.PORTAL, A = P.avaliativa, G = A.atividades(aid, mid);
    const tudo = {}; G.lista.forEach(at => tudo[at.id] = { status: "certo", tentativas: 0 });
    const umErro = Object.assign({}, tudo, { [G.lista[0].id]: { status: "certo", tentativas: 1 } });
    const metade = {}; G.lista.slice(0, Math.floor(G.lista.length / 2)).forEach(at => metade[at.id] = { status: "certo", tentativas: 0 });
    return { n: G.lista.length, tudo: A.nota(aid, mid, tudo).n10, umErro: A.nota(aid, mid, umErro).n10, metade: A.nota(aid, mid, metade).n10, nada: A.nota(aid, mid, {}).n10,
      // Grande final: com uma atividade marcada como final, ela vale 50%
      final: (() => { const f = G.lista[G.lista.length - 1], orig = A.atividades;
        A.atividades = () => ({ lista: G.lista, final: [f], resto: G.lista.filter(x => x !== f), estacoes: false });
        const r = A.nota(aid, mid, { [f.id]: { status: "certo", tentativas: 0 } }); A.atividades = orig; return r; })() }; }, [aid, mid]);
  // 🏁 avaliação entregue: o aluno termina o Básico
  await al.evaluate(([aid, mid]) => { const P = window.PORTAL, G = P.avaliativa.atividades(aid, mid), pr = P.getProg(aid);
    G.lista.forEach((at, i) => pr.atv[at.id] = { status: "certo", tentativas: i === 0 ? 2 : 0 }); P.setProg(aid, pr);
    // todas as obrigatórias do Básico (também as que não contam na nota), para o Básico ficar completo
    P.montarMissao(aid, mid).pages.forEach(pg => (pg.atividades || []).forEach(at => { if (at.nivel === "basico" && !pr.atv[at.id]) pr.atv[at.id] = { status: "certo", tentativas: 0 }; })); P.setProg(aid, pr);
    return P.nuvem.enviar(aid); }, [aid, mid]);
  await al.waitForTimeout(3000);
  R.entregue = (await al.locator(".av-caixa").innerText().catch(() => "")).replace(/\s+/g, " ");
  await al.screenshot({ path: "/tmp/av-aluno-entregue.png" });
  // 📽️ projetor
  const pj = await T.professor(b, "#/painel/avaltela/9A"); await pj.waitForTimeout(3500);
  R.projetor = (await pj.locator(".avt").innerText().catch(() => "")).replace(/\s+/g, " ");
  await pj.screenshot({ path: "/tmp/av-projetor.png" });
  // 📒 Diário: a nota entra no lugar da prova; 📒 Meu boletim mostra a aula avaliativa
  await pr.goto(T.BASE + "/#/painel/prova/9A"); await pr.waitForTimeout(4000); await T.fecharJanelas(pr);
  await pr.locator("#pv-bol-lib").click().catch(() => {}); await pr.waitForTimeout(2500);
  await pr.locator("#pv-bol-pub").click().catch(() => {}); await pr.waitForTimeout(6000);
  const loja3 = await T.loja(); R.chavesBol = Object.keys(loja3).filter(k => /^boletins|aulas\//.test(k)); R.aulaDoc = loja3["prof/diario/turmas/9A/aulas/" + hoje];
  R.progDoc = Object.keys(loja3).filter(k => /^progresso\/sim1_/.test(k)); R.toast = await pr.evaluate(() => [...document.querySelectorAll(".toast,[class*=toast]")].map(x => x.textContent).join(" | "));
  const pv = loja3["boletins/sim1_" + pid + "_prova"] || {};
  R.boletimDoc = { B: pv.B, av: pv.av && pv.av.n10, partes: pv.av && pv.av.partes && pv.av.partes.length };
  await al.goto(T.BASE + "/#/boletim"); await al.waitForTimeout(5000);
  R.boletim = (await al.locator(".bol-duas").innerText().catch(() => "")).replace(/\s+/g, " ");
  await al.screenshot({ path: "/tmp/av-boletim.png", fullPage: true });
  console.log(JSON.stringify(R, null, 1).slice(0, 3500));
  console.log("CONFERE", { caixa: R.caixa === 1, padraoDecidirDepois: R.padrao, gravouAula: R.gravou === "aula", textoAula: /AVALIAÇÃO do bimestre/.test(R.textoAula), botaoProjetor: R.botaoProj === 1,
    regraNota: !!(R.regraNota && R.regraNota.mostrarNota === true), caixinhaMarcada: R.caixinha === true, avGravada: R.avGravada.dia && R.avGravada.mid === mid && R.avGravada.fim && R.avGravada.mostrar === true, avDiario: R.avDiario,
    faixa: /Aula avaliativa/.test(R.faixa) && /termina às/.test(R.faixa), avisoInicio: /Hoje a aula vale a sua NOTA/.test(R.avisoIni),
    contaTudo: R.conta.tudo === 10, contaErro: R.conta.umErro < 10 && R.conta.umErro > 9, contaMetade: R.conta.metade > 3 && R.conta.metade <= 5.1, contaNada: R.conta.nada === 0,
    grandeFinal50: R.conta.final.partes.length === 2 && R.conta.final.partes[1].val === 5, entregueComNota: /Avaliação entregue/.test(R.entregue) && /de 10/.test(R.entregue),
    projetor: /Termina às/.test(R.projetor) && /já terminaram/.test(R.projetor), boletimDoc: R.boletimDoc.av != null && R.boletimDoc.B === Math.round(R.boletimDoc.av * 5) / 10,
    boletimAluno: /Aula avaliativa/.test(R.boletim) && /Como foi calculada/.test(R.boletim) });
  console.log("erros", pr.erros, al.erros, pj.erros); await b.close(); })();

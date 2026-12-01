/* 🧪 Roteiro (30/11/2026): 📆 Remarcar aula. O professor abre 📆 Remarcar (barra do topo), remarca a aula do 9º A para HOJE,
   num horário que já começou, com a ⭐ aula especial de IA e 📝 valendo como avaliação. Confere: o que foi gravado
   (config/remarcadas, aviso dos alunos, dia da avaliação), a lista com ↩️ Desfazer, o ▶️ Iniciar a aula que abre sozinho
   já preenchido (faixa "📆 Aula remarcada", missão e caixinha 📝), o aviso que o aluno vê ao entrar, e o ↩️ Desfazer
   (volta tudo: item, aviso e dia da avaliação). */
const { chromium } = require("playwright"); const T = require("./turma.js");
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const hoje = T.hoje(), R = {}, ag = new Date(), ini = String(Math.max(0, ag.getHours() - (ag.getMinutes() < 5 ? 1 : 0))).padStart(2, "0") + ":" + String(ag.getMinutes() < 5 ? 55 : ag.getMinutes() - 5).padStart(2, "0");
  await T.semear({ "config/hoje_9A": { dia: "" }, "config/remarcadas": { itens: {} } });
  const pr = await T.professor(b, "#/painel/turma/9A"); await pr.waitForTimeout(2500);
  const pid = await pr.evaluate(() => window.PORTAL.periodoAtual());
  // 📆 abre a janela pelo botão da barra
  R.botao = await pr.locator("#pp-remarcar").count();
  await pr.locator("#pp-remarcar").click(); await pr.waitForTimeout(3500);
  R.janela = await pr.locator(".pp-rm-dlg").count();
  await pr.selectOption("#rm-t", "9A"); await pr.waitForTimeout(3500);
  const ops = await pr.locator("#rm-de option").allInnerTexts(); R.opcoes = ops.length;
  const deEsc = await pr.locator("#rm-de").inputValue();
  R.outrasMarcadas = await pr.locator("[data-ot]:checked").count();   // 30/11 foi feriado: as outras turmas de segunda vêm marcadas
  await pr.locator(".pp-rm-dlg").screenshot({ path: "/tmp/rm-janela.png" }).catch(() => {});
  await pr.evaluate(() => document.querySelectorAll("[data-ot]:checked").forEach(k => { k.checked = false; }));
  await pr.selectOption("#rm-m", "esp|informatica-9ano-ia").catch(() => {});
  await pr.fill("#rm-para", hoje); await pr.fill("#rm-ini", ini);
  await pr.locator("#rm-av").check(); await pr.locator("#rm-para").dispatchEvent("change"); await pr.waitForTimeout(400);
  R.leva = (await pr.locator("#rm-leva").innerText()).replace(/\s+/g, " ");
  await pr.locator("#rm-ok").click(); await pr.waitForTimeout(4000);
  const l1 = await T.loja(), itens = (l1["config/remarcadas"] || {}).itens || {}, it = itens["9A_" + deEsc] || {};
  R.item = { de: it.de, para: it.para, ini: it.ini, aid: it.aid, mid: it.mid, av: it.avaliativa };
  R.aviso = ((l1["config/avisos_9A"] || {}).lista || []).find(a => /^rm-/.test(a.id)) || null;
  R.provaDia = ((l1["prof/diario/turmas/9A"] || {}).provaDiaPor || {})[pid] || "";
  R.listaTxt = (await pr.locator(".pp-rm-lista").innerText().catch(() => "")).replace(/\s+/g, " ");
  await pr.locator(".pp-rm-dlg").screenshot({ path: "/tmp/rm-lista.png" }).catch(() => {});
  await pr.close();
  // ▶️ no "dia novo" (hoje, horário que já começou): o painel abre o Iniciar a aula sozinho, já preenchido
  const p2 = await T.pagina(b, "prof"); await p2.goto(T.BASE + "/#/painel/turma/9A"); await p2.waitForTimeout(6000);
  const sim = p2.locator("#ini-sim"); R.perguntou = await sim.count(); if (R.perguntou) { await sim.click(); await p2.waitForTimeout(4500); }
  R.iniTurma = await p2.locator("#ini-t").inputValue().catch(() => "");
  R.iniFaixa = (await p2.locator("#ini-rm").innerText().catch(() => "")).replace(/\s+/g, " ");
  R.iniMissao = await p2.locator("#ini-m").inputValue().catch(() => "");
  R.iniAv = await p2.locator("#ini-av-ck").isChecked().catch(() => null);
  await p2.locator(".pp-ini-dlg").screenshot({ path: "/tmp/rm-iniciar.png" }).catch(() => {});
  await T.fecharJanelas(p2);
  // 👦 o aluno vê o aviso ao entrar
  // 🚦 no horário novo, o aluno cai na sala de espera da aula remarcada
  const al0 = await T.aluno(b, 1); await al0.waitForTimeout(2000); await al0.goto(T.BASE + "/#/apostilas"); await al0.waitForTimeout(4500);
  R.alunoLobby = /espera/.test(al0.url()) || (await al0.locator("text=Sala de espera").count()) > 0;
  await al0.screenshot({ path: "/tmp/rm-aluno-lobby.png" });
  // 📣 antes do dia novo (aqui: a aula passa para amanhã), o aluno vê o aviso ao entrar nas apostilas
  const amanha = (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); })();
  await p2.evaluate(async ([k, am]) => { const db = window.PORTAL.nuvem.db(), sn = await db.collection("config").doc("remarcadas").get(), it = sn.data().itens;
    it[k] = Object.assign({}, it[k], { para: am }); await db.collection("config").doc("remarcadas").set({ itens: it }); }, ["9A_" + deEsc, amanha]);
  // entrada limpa: o T.aluno recarrega a página logo depois do login e, às vezes, apaga o aviso que acabou de abrir
  // (o portal mostra os avisos uma vez por entrada); por isso o teste zera a marca de entrada e recarrega, como um aluno que acabou de entrar
  const al = await T.aluno(b, 0);
  await al.evaluate(() => Object.keys(sessionStorage).filter(k => k.startsWith("portalJK:entrou:")).forEach(k => sessionStorage.removeItem(k)));
  await al.goto(T.BASE + "/#/apostilas"); await al.reload(); await al.waitForSelector(".aviso-prof", { timeout: 20000 }).catch(() => {});
  R.alunoAviso = (await al.locator(".aviso-prof").innerText().catch(() => "")).replace(/\s+/g, " ");
  await al.screenshot({ path: "/tmp/rm-aluno.png" });
  // ↩️ desfazer
  await p2.evaluate(() => { const d = [...document.querySelectorAll("dialog[open]")]; d.forEach(x => x.close()); });
  await p2.locator("#pp-remarcar").click(); await p2.waitForTimeout(3500);
  await p2.evaluate(() => { window.PORTAL.confirmar = async () => true; });
  await p2.locator("[data-rm-desf]").first().click(); await p2.waitForTimeout(3500);
  const l2 = await T.loja();
  R.desfeito = { itens: Object.keys(((l2["config/remarcadas"] || {}).itens) || {}).length, aviso: ((l2["config/avisos_9A"] || {}).lista || []).some(a => /^rm-/.test(a.id)),
    provaDia: ((l2["prof/diario/turmas/9A"] || {}).provaDiaPor || {})[pid] || "" };
  R.CONFERE = {
    botaoNaBarra: R.botao === 1, janelaAbre: R.janela === 1, listaDeAulas: R.opcoes >= 3,
    gravou: R.item.para === hoje && R.item.ini === ini && R.item.av === true && R.item.aid === "informatica-9ano-ia" && R.item.mid === "ae",
    avisoDosAlunos: !!(R.aviso && /mudou de dia/.test(R.aviso.texto) && R.aviso.ate === hoje),
    listaComDesfazer: /Desfazer/.test(R.listaTxt) && /9º A/.test(R.listaTxt),
    iniciarAbriuSozinho: R.perguntou === 1 && R.iniTurma === "9A",
    iniciarComFaixa: /Aula remarcada/.test(R.iniFaixa),
    iniciarComMissao: R.iniMissao === "esp|informatica-9ano-ia",
    iniciarComAvaliacao: R.iniAv === true,
    alunoNaSalaDeEspera: R.alunoLobby === true,
    alunoVeAviso: /mudou de dia/.test(R.alunoAviso),
    desfazerVoltaTudo: R.desfeito.itens === 0 && !R.desfeito.aviso,
    semErroJs: !pr.erros.length && !p2.erros.length && !al.erros.length && !al0.erros.length
  };
  console.log(R);
  console.log("erros", pr.erros, p2.erros, al.erros);
  await b.close();
})();

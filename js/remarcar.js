/* ============================================================
   📆 REMARCAR AULA (30/11/2026, regra do professor: "ter o controle de tudo")
   Portal da Informática · Professor Welington Laignier
   ------------------------------------------------------------
   O professor remarca QUALQUER aula de QUALQUER turma para qualquer dia e horário (inclusive sexta), pelo painel
   (botão 📆 Remarcar na barra do topo). Tudo fica num documento só, que todos leem (aluno e painel):
     config/remarcadas = { itens: { "<turma>_<diaOriginal>": {
       turma, de (AAAA-MM-DD, o dia original), deIni ("HH:MM"), para (AAAA-MM-DD, o dia novo), ini ("HH:MM"),
       aid, mid, titulo (o que a aula vai ter; vazio = o que já estava planejado),
       avaliativa (true = a aula é a avaliação do bimestre), provaAntes (o provaDiaPor que havia antes, para o ↩️ Desfazer),
       aviso (true = gravou o aviso para os alunos em config/avisos_<turma>), em } } }
     config/geral.remarcar = { aviso, outras, abrir } (os 3 controles; ⭐ todos ligados)
   Aqui só a CONSULTA (síncrona, com o documento em cache): quem precisa do horário da turma num dia pergunta
   P.remarcar.naData(t, dia) e recebe a turma "como ela é naquele dia":
     - aula remarcada PARA esse dia → a mesma turma, com aula { dia: dia da semana do dia novo, ini: horário novo };
     - aula remarcada DESSE dia para outro → a turma sem aula nesse dia (dia: -1);
     - senão → a turma como sempre.
   A gravação (janela, desfazer, avisos, Diário) fica no js/painel.js.
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  let cache = { itens: {} }, lidoEm = 0, ouvindo = null;
  const diaISO = x => { const d = x instanceof Date ? x : new Date(typeof x === "number" ? x : String(x).length === 10 ? x + "T12:00:00" : x);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const semana = d => new Date(d + "T12:00:00").getDay();
  const db = () => P.nuvem && P.nuvem.pronto && P.nuvem.db ? P.nuvem.db() : null;
  const R = P.remarcar = {
    diaISO, semana,
    chave: (turma, de) => turma + "_" + de,
    itens() { return Object.values((cache && cache.itens) || {}).filter(x => x && x.turma && x.de && x.para); },
    daTurma(turma) { return R.itens().filter(x => x.turma === turma).sort((a, b) => a.para < b.para ? -1 : 1); },
    /* a aula desta turma que foi remarcada PARA o dia d (ou null) */
    para(turma, d) { return R.itens().find(x => x.turma === turma && x.para === d) || null; },
    /* a aula desta turma que SAIU do dia d (ou null) */
    de(turma, d) { return R.itens().find(x => x.turma === turma && x.de === d && x.para !== d) || null; },
    /* a turma como ela é no dia (ms, Date ou "AAAA-MM-DD"): ver o comentário do topo */
    naData(t, quando) {
      if (!t || !t.aula || !t.aula.ini) return t;
      const d = diaISO(quando == null ? Date.now() : quando), novo = R.para(t.id, d);
      if (novo) return Object.assign({}, t, { aula: Object.assign({}, t.aula, { dia: semana(d), ini: novo.ini || t.aula.ini }), remarcada: novo });
      if (R.de(t.id, d)) return Object.assign({}, t, { aula: Object.assign({}, t.aula, { dia: -1 }), remarcadaSaiu: R.de(t.id, d) });
      return t;
    },
    /* lê o documento (no máximo 1 vez por minuto, a não ser que force) */
    async carregar(forcar) {
      if (!forcar && Date.now() - lidoEm < 60000) return cache;
      const b = db(); if (!b) return cache;
      try { const sn = await b.collection("config").doc("remarcadas").get(); cache = sn.exists ? sn.data() : { itens: {} }; lidoEm = Date.now(); } catch (e) { /* sem rede: fica o que tinha */ }
      return cache;
    },
    /* painel: escuta as mudanças na hora (cb é chamado a cada mudança) */
    ouvir(cb) {
      const b = db(); if (!b || ouvindo) return;
      try { ouvindo = b.collection("config").doc("remarcadas").onSnapshot(sn => { cache = sn.exists ? sn.data() : { itens: {} }; lidoEm = Date.now(); if (cb) cb(cache); }, () => {}); } catch (e) {}
    },
    /* para os testes e para o painel trocar o cache sem esperar a nuvem */
    _usar(doc) { cache = doc || { itens: {} }; lidoEm = Date.now(); }
  };
  // o aluno e o painel já começam com o documento em cache (as funções que usam naData são síncronas)
  let tent = 0; const tentar = () => { if (db()) R.carregar(true); else if (tent++ < 40) setTimeout(tentar, 500); };
  setTimeout(tentar, 300);
})();

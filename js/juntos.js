/* 🎮 JUNTOS: como as telas dos alunos conversam (Etapa 0 do lobby multijogador, 28/11/2026; plano em docs/LOBBY-MULTIJOGADOR.md)
   As regras do Firebase não mudam: o aluno só grava os PRÓPRIOS documentos e não lê os dos colegas. Então:
   - ALUNO → PAINEL: o aluno grava os pedidos em progresso/<aluno>_juntos  { tipo: "juntos", alunoId, turma, dia, fila: [ {id, ac, para, jogo, dados, em} ] }
     (só os 20 mais novos ficam);
   - PAINEL → TODOS: o painel do professor (aba Aula aberta, que já ouve todo o progresso da turma) confere cada pedido (limites, se a
     sala está ligada) e publica em config/juntos_<turma>  { dia, liga, eventos: [últimos 40], vistos: {aluno: em}, atualizado }.
   Atraso esperado: 1 a 2 s. Por isso os jogos são de vez, de somar ou de comparar (nada de reflexo cara a cara).
   Anti-bagunça: tudo pré-pronto (sem texto livre), 1 figurinha a cada 5 s, 1 "toca aqui" por dupla por aula, e o professor desliga tudo. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const N = () => P.nuvem;
  const hoje = () => N().hoje();
  const MAX_FILA = 20, MAX_EVENTOS = 40;
  // ações que o painel aceita (o resto é ignorado) e os limites de cada uma
  const ACOES = { fig: 1, toca: 1, comemora: 1, boasvindas: 1, convite: 1, aceita: 1, recusa: 1, fila: 1, jogada: 1, sai: 1 };
  const FIGS = ["👏", "🔥", "😂", "⭐", "🤝", "🎉", "👋"];
  const ESPERA_FIG = 5000, ESPERA_DANCA = 60000;   // 🕺 comemorar: 1 por minuto por aluno (29/11/2026)
  const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---------------- lado do ALUNO ---------------- */
  function entrar({ turma, ids, nomes, onEvento, onEstado }) {
    const d = hoje(), eu = ids[0], meuNome = String((nomes || [])[0] || "").split(" ")[0];
    const ref = N().app(0).db.collection("progresso").doc(eu + "_juntos");
    let fila = [], unsub = null, vistos = new Set(), primeira = true;
    const enviar = (ac, extra) => {
      if (!ACOES[ac]) return null;
      const it = Object.assign({ id: novoId(), ac, em: Date.now() }, extra || {});
      fila = fila.concat([it]).slice(-MAX_FILA);
      ref.set({ tipo: "juntos", alunoId: eu, turma, dia: d, nome: meuNome, fila }, { merge: true }).catch(e => console.warn("sala", e));
      return it.id;
    };
    try {
      unsub = N().app(0).db.collection("config").doc("juntos_" + turma).onSnapshot(sn => {
        const x = sn.exists ? sn.data() : {}; const valeHoje = x.dia === d;
        onEstado && onEstado({ liga: valeHoje ? x.liga !== false : true, meta: valeHoje ? x.meta || null : null, danca: x.danca || "vitoria", partidas: valeHoje ? x.partidas || {} : {} });
        const evs = valeHoje ? x.eventos || [] : [];
        // na 1ª leitura, o que já aconteceu antes de eu entrar só é marcado como visto (não pipoca tudo de novo na tela)
        evs.forEach(e => { if (vistos.has(e.id)) return; vistos.add(e.id); if (!primeira && onEvento) onEvento(e, e.de === eu || e.para === eu); });
        primeira = false;
      }, () => {});
    } catch (e) {}
    return { enviar, eu, sair: () => { try { unsub && unsub(); } catch (e) {} } };
  }

  /* ---------------- lado do PAINEL (o "carteiro") ---------------- */
  // processa os pedidos novos de todos os alunos e publica os eventos; chamado a cada mudança no progresso da turma
  function carteiro(turmaId) {
    const db = N().app(0).db, ref = db.collection("config").doc("juntos_" + turmaId);
    let estado = null, carregando = null, gravando = Promise.resolve();
    const carregar = () => carregando || (carregando = ref.get().then(sn => {
      const x = sn.exists ? sn.data() : {}, d = hoje();
      estado = x.dia === d ? { dia: d, liga: x.liga !== false, eventos: x.eventos || [], vistos: x.vistos || {}, tocas: x.tocas || {}, ultFig: {}, ultDanca: {}, danca: x.danca || "vitoria", meta: x.meta || null, partidas: x.partidas || {} }
        : { dia: d, liga: x.liga !== false, eventos: [], vistos: {}, tocas: {}, ultFig: {}, ultDanca: {}, danca: x.danca || "vitoria", meta: null, partidas: {} };
    }).catch(() => { estado = { dia: hoje(), liga: true, eventos: [], vistos: {}, tocas: {}, ultFig: {}, ultDanca: {}, danca: "vitoria", meta: null, partidas: {} }; }));
    const publicar = () => { const e = estado; gravando = gravando.then(() => ref.set({ dia: e.dia, liga: e.liga, eventos: e.eventos.slice(-MAX_EVENTOS), vistos: e.vistos, tocas: e.tocas, meta: e.meta, danca: e.danca || "vitoria", partidas: e.partidas, atualizado: Date.now() }).catch(err => console.warn("sala painel", err))); return gravando; };
    async function processar(prog, nomeDe) {
      await carregar(); const d = hoje(); if (estado.dia !== d) { estado = { dia: d, liga: estado.liga, eventos: [], vistos: {}, tocas: {}, ultFig: {}, ultDanca: {}, danca: estado.danca, meta: null, partidas: {} }; }
      let mudou = false;
      prog.forEach(p => {
        if (p.tipo !== "juntos" || p.dia !== d || !Array.isArray(p.fila)) return;
        const de = p.alunoId, ult = estado.vistos[de] || 0;
        p.fila.filter(it => it && it.em > ult).sort((a, b) => a.em - b.em).forEach(it => {
          estado.vistos[de] = Math.max(estado.vistos[de] || 0, it.em); mudou = true;
          if (!estado.liga && it.ac !== "sai") return;                                   // 🔕 professor desligou as interações
          if (!ACOES[it.ac]) return;
          const ev = { id: String(it.id || "").slice(0, 20), ac: it.ac, de, nome: (nomeDe && nomeDe[de]) || p.nome || "", em: Date.now() };
          if (it.para) ev.para = String(it.para);
          if (it.jogo) ev.jogo = String(it.jogo).slice(0, 30);
          if (it.ac === "fig") {
            if (!FIGS.includes(it.fig)) return;
            if (it.em - (estado.ultFig[de] || 0) < ESPERA_FIG) return;   // 1 a cada 5 s (pela hora do próprio pedido)
            estado.ultFig[de] = it.em; ev.fig = it.fig;
          }
          if (it.ac === "comemora") {                                                     // 🕺 desligado no painel, ou antes de 1 minuto: ignora
            if (estado.danca === "off" || it.em - ((estado.ultDanca || {})[de] || 0) < ESPERA_DANCA) return;
            (estado.ultDanca = estado.ultDanca || {})[de] = it.em;
          }
          if (it.ac === "toca" || it.ac === "boasvindas") {
            if (!ev.para) return; const par = it.ac + ":" + [de, ev.para].sort().join("+");
            if (estado.tocas[par]) return;                                                 // 1 por dupla por aula
            estado.tocas[par] = 1;
          }
          if (it.dados && typeof it.dados === "object") ev.dados = JSON.parse(JSON.stringify(it.dados).slice(0, 600));
          estado.eventos.push(ev);
        });
      });
      if (mudou) { estado.eventos = estado.eventos.slice(-MAX_EVENTOS); await publicar(); }
    }
    async function ligar(v) { await carregar(); estado.liga = !!v; await publicar(); }
    // 🎯 meta da turma (Etapa 1): { degraus: [a, b, c], soma } — só números, calculados pelo painel com os pontos da sala de espera
    async function meta(m) { await carregar(); if (JSON.stringify(estado.meta) === JSON.stringify(m)) return; estado.meta = m; await publicar(); }
    // 🕺 modo do comemorar: "vitoria" (padrão: só depois de uma conquista), "livre" ou "off"
    async function danca(m) { await carregar(); m = ["vitoria", "livre", "off"].includes(m) ? m : "vitoria"; if (estado.danca === m) return; estado.danca = m; await publicar(); }
    async function ligada() { await carregar(); return estado.liga; }
    return { processar, ligar, ligada, meta, danca };
  }

  P.juntos = { entrar, carteiro, FIGS, ESPERA_FIG, ESPERA_DANCA };
})();

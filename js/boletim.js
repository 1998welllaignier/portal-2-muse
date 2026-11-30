/* 📒 MEU BOLETIM (29/11/2026, decisão do professor em 28/11): o aluno escolhe o ano e o bimestre e vê a nota final,
   a parte da 📘 Apostila, a 📝 Prova e a 🧾 correção comentada (o que marcou, a certa e o porquê).
   A prova só aparece a partir da meia-noite do dia seguinte (ou quando o professor libera); quem garante são as regras
   do Firebase. As explicações das questões ficam embaralhadas em dados/provas-explicacoes/ e só se abrem com a resposta
   certa (a mesma proteção da prova). */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const N = () => P.nuvem;
  const db = () => N().db();
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = n => n == null ? "–" : (Math.round(n * 100) / 100).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const dataBR = d => d ? d.split("-").reverse().slice(0, 2).join("/") : "";
  const DSEM = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

  /* explicações embaralhadas: cada uma só se abre com a resposta certa daquela questão */
  P.explicacoesProva = P.explicacoesProva || {};
  P.registrarExplicacoes = (aid, d) => { P.explicacoesProva[aid] = d; };
  function carregarExp(aid) {
    if (P.explicacoesProva[aid]) return Promise.resolve(P.explicacoesProva[aid]);
    return new Promise(res => { const sc = document.createElement("script"); sc.src = "dados/provas-explicacoes/" + aid + ".js?v=" + (P.versaoDados || "1");
      sc.onload = () => res(P.explicacoesProva[aid] || {}); sc.onerror = () => res({}); document.head.appendChild(sc); });
  }
  function abrir(aid, qid, certa, cifra) {
    try {
      const b = Uint8Array.from(atob(cifra), c => c.charCodeAt(0));
      let ks = ""; for (let k = 0; ks.length < b.length; k++) ks += P.provaHash(aid, qid + "#" + k, certa);
      const out = b.map((x, i) => x ^ ks.charCodeAt(i));
      const txt = new TextDecoder().decode(out);
      return txt.startsWith("OK|") ? txt.slice(3) : "";
    } catch (e) { return ""; }
  }

  async function tela(mount) {
    const s = P.sess && P.sess.get();
    if (!s || !s.nuvem || s.prof || (s.alunoIds || []).length !== 1) {
      mount(`<section class="tela"><div class="painel"><h1>📒 Meu boletim</h1><p>Entre com o seu código para ver o seu boletim.</p><a class="btn" href="#/">Entrar</a></div></section>`); return; }
    const alunoId = s.alunoIds[0];
    const cat = P.catalogo || {}, pers = (cat.periodos || []).filter(p => p.inicio && p.inicio <= (N().hoje ? N().hoje() : "9999"));
    const atual = P.periodoAtual ? P.periodoAtual() : (pers[pers.length - 1] || {}).id;
    const anos = [...new Set(pers.map(p => String(p.inicio).slice(0, 4)))].sort().reverse();
    let pid = atual;
    const el = mount(`<section class="tela bol-tela"><div class="painel bol-cab"><h1>📒 Meu boletim</h1>
        <div class="bol-sel"><label>Ano <select id="bol-ano">${anos.map(a => `<option ${String((pers.find(p => p.id === pid) || {}).inicio || "").startsWith(a) ? "selected" : ""}>${a}</option>`).join("")}</select></label>
        <label>Bimestre <select id="bol-bim"></select></label></div>
        <p class="ajuda">Só você vê as suas notas. Dúvida em alguma nota? Fale com o ${esc(cat.professor || "professor")}.</p></div>
      <div id="bol-corpo"><p class="painel">Carregando o seu boletim…</p></div>
      <p><a class="btn btn-sec" href="#/apostilas">← Voltar</a></p></section>`);
    const selAno = el.querySelector("#bol-ano"), selBim = el.querySelector("#bol-bim"), corpo = el.querySelector("#bol-corpo");
    const encherBim = () => { const a = selAno.value, ps = pers.filter(p => String(p.inicio).startsWith(a));
      if (!ps.some(p => p.id === pid)) pid = (ps[ps.length - 1] || {}).id;
      selBim.innerHTML = ps.map(p => `<option value="${esc(p.id)}" ${p.id === pid ? "selected" : ""}>${esc(p.nome || p.id)}</option>`).join(""); };
    selAno.onchange = () => { encherBim(); carregar(); };
    selBim.onchange = () => { pid = selBim.value; carregar(); };
    encherBim();

    async function carregar() {
      corpo.innerHTML = `<p class="painel">Carregando o seu boletim…</p>`;
      const per = pers.find(p => p.id === pid) || {}, bimNome = per.nome || "bimestre";
      let ap = null, pv = null, bloqueada = false, erro = false;
      try { const x = await db().collection("boletins").doc(alunoId + "_" + pid).get(); ap = x.exists ? x.data() : null; } catch (e) { erro = true; }
      try { const x = await db().collection("boletins").doc(alunoId + "_" + pid + "_prova").get(); pv = x.exists ? x.data() : null; } catch (e) { bloqueada = true; }
      if (erro || (!ap && !pv)) { corpo.innerHTML = `<div class="painel bol-vazio"><p class="bol-ic">📒</p><p><b>O seu boletim do ${esc(bimNome)} ainda está sendo preparado.</b></p><p>Ele aparece aqui depois que o professor fechar as notas. Volte mais tarde!</p></div>`; return; }
      const cfgB = await db().collection("config").doc("boletim_" + s.turma + "_" + pid).get().then(x => x.exists ? x.data() : {}).catch(() => ({}));
      const apostila = ap ? `<div class="painel bol-parte"><h2>📘 Apostila</h2><p class="bol-n">${fmt(ap.A)} <small>de 5,0</small></p><div class="bol-barra"><i style="width:${Math.min(100, ap.A / 5 * 100)}%"></i></div>
        <p>✅ Básico feito em <b>${ap.bas} de ${ap.nAulas || ap.bas}</b> aula${(ap.nAulas || ap.bas) === 1 ? "" : "s"} de missão <small>(vale até 4,0)</small></p>
        <p>⭐ Desafios e Turbo: <b>+${fmt(ap.bonus)}</b> de bônus <small>(0,25 cada, até 1,0)</small></p>
        ${(ap.faltaApostila || []).length ? `<p class="bol-falta">Faltou: ${esc(ap.faltaApostila.join(" · "))}. Dá para recuperar fazendo o Básico dessas missões.</p>` : ""}</div>` : "";
      let provaHtml = "", finalHtml = "";
      if (pv) {
        const ok = pv.final >= 5, sitT = pv.sit && pv.sit.t ? pv.sit.t : ok ? "Aprovado" : "Abaixo da média";
        finalHtml = `<div class="painel bol-final ${ok ? "ok" : "bad"}"><p class="bol-grande">${fmt(pv.final)} <small>de 10</small></p>
          <div><b>Nota final do ${esc(bimNome)}</b><br><span class="bol-sit">${ok ? "✅" : "⚠️"} ${esc(sitT)} <small>(a média é 5,0)</small></span>
          <p class="ajuda">${pv.tarefas ? "Nota final = 📘 Apostila × 2 (neste bimestre não teve prova)" : `Nota final = 📘 Apostila + ${pv.av ? "📝 Aula avaliativa" : "📝 Prova"}`}${pv.recUsada ? " · valeu a nota da 📝 recuperação, que foi maior" : ""}</p></div></div>`;
        // 📝 AULA AVALIATIVA (30/11/2026): no lugar da prova, com a explicação de como a nota foi calculada
        const fmt1 = n => (Math.round(n * 10) / 10).toFixed(1).replace(".", ",");
        if (pv.tarefas) provaHtml = `<div class="painel bol-parte"><h2>📘 Só tarefas</h2><p>Neste bimestre não teve prova: a nota é a da 📘 Apostila, dobrada.</p>${pv.r != null ? `<p>📝 Recuperação: <b>${fmt(pv.r)}</b> de 10${pv.recUsada ? " (valeu esta nota)" : ""}</p>` : ""}</div>`;
        else if (pv.av) provaHtml = `<div class="painel bol-parte"><h2>📝 Aula avaliativa <small>(no lugar da prova)</small></h2><p class="ajuda">${esc(pv.av.titulo || "")}${pv.av.dia ? ` · ${esc(dataBR(pv.av.dia))}` : ""}${pv.av.casa ? " · feita em casa" : ""}</p>
          <p class="bol-n">${fmt(pv.B)} <small>de 5,0</small></p><div class="bol-barra"><i style="width:${Math.min(100, (pv.B || 0) / 5 * 100)}%"></i></div>
          <table class="bol-av">${(pv.av.partes || []).map(x => `<tr><td>${esc(x.rot)} (${x.pct}%)</td><td><b>${fmt1(x.val)}</b> de ${fmt1(x.max)}</td></tr>`).join("")}<tr><td><b>Nota de 0 a 10</b></td><td><b>${fmt1(pv.av.n10)}</b></td></tr><tr><td>Acertou de primeira</td><td>${pv.av.primeira} de ${pv.av.total}</td></tr></table>
          <p class="ajuda">💡 Como foi calculada: cada atividade certa de primeira vale 100%; cada tentativa errada antes de acertar tira um pouco (até ficar em 25%); atividade não feita vale 0. No boletim vale a metade da nota de 0 a 10.</p>
          ${pv.r != null ? `<p>📝 Recuperação: <b>${fmt(pv.r)}</b> de 10${pv.recUsada ? " (valeu esta nota)" : ""}</p>` : ""}
          ${(pv.faltaProva || []).length ? `<p class="bol-falta">Falta: ${esc(pv.faltaProva.join(" · "))}.</p>` : ""}</div>`;
        else provaHtml = `<div class="painel bol-parte"><h2>📝 Prova</h2><p class="bol-n">${fmt(pv.B)} <small>de 5,0</small></p><div class="bol-barra"><i style="width:${Math.min(100, (pv.B || 0) / 5 * 100)}%"></i></div>
          ${pv.acertos != null ? `<p>Você acertou <b>${pv.acertos} de ${pv.nq || 10}</b> questões.</p>` : pv.provaManual ? `<p>Prova feita em papel.</p>` : ""}
          ${pv.r != null ? `<p>📝 Recuperação: <b>${fmt(pv.r)}</b> de 10${pv.recUsada ? " (valeu esta nota)" : ""}</p>` : ""}
          ${(pv.faltaProva || []).length ? `<p class="bol-falta">Falta: ${esc(pv.faltaProva.join(" · "))}.</p>` : ""}</div>`;
      } else if (ap && ap.provaEm) {
        const lib = new Date(ap.provaEm + "T12:00:00"); lib.setDate(lib.getDate() + 1);
        const quando = `${DSEM[lib.getDay()]} (${String(lib.getDate()).padStart(2, "0")}/${String(lib.getMonth() + 1).padStart(2, "0")})`;
        provaHtml = `<div class="painel bol-espera"><p class="bol-ic">📒⏳</p><p><b>${cfgB.segurar ? "A nota da sua prova aparece aqui quando o professor liberar." : bloqueada || ap.provaEm <= N().hoje() ? `A nota da sua prova aparece aqui a partir de ${quando}.` : `A sua prova é no dia ${dataBR(ap.provaEm)}. A nota aparece aqui no dia seguinte.`}</b></p>
          <p>Enquanto isso, a parte da 📘 Apostila já está aqui.</p></div>`;
      }
      corpo.innerHTML = finalHtml + `<div class="bol-duas">${apostila}${provaHtml}</div><div id="bol-cor"></div>`;
      if (pv && pv.aid && pv.acertos != null) correcao(pv.aid, el.querySelector("#bol-cor"));
    }
    async function correcao(aid, alvo) {
      alvo.innerHTML = `<p class="painel">Carregando a correção…</p>`;
      let d = null; try { const x = await db().collection("provas").doc(alunoId + "_" + aid + "_1").get(); d = x.exists ? x.data() : null; } catch (e) {}
      if (!d) { alvo.innerHTML = ""; return; }
      await (P.prova && P.prova.carregar ? P.prova.carregar(aid).catch(() => null) : null);
      const Pv = (P.provas || {})[aid]; if (!Pv) { alvo.innerHTML = ""; return; }
      const exps = await carregarExp(aid);
      const qs = (d.qs || Object.keys(d.respostas || {})).map(id => Pv.questoes.find(q => q.id === id)).filter(Boolean);
      const itens = qs.map((q, i) => {
        const certa = q.opcoes.find(o => P.provaHash(aid, q.id, o) === q.h), marcou = (d.respostas || {})[q.id];
        const acertou = marcou != null && P.provaHash(aid, q.id, marcou) === q.h, exp = certa && exps[q.id] ? abrir(aid, q.id, certa, exps[q.id]) : "";
        return `<div class="bol-q ${acertou ? "bol-ok" : "bol-x"}"><p><b>${i + 1}.</b> ${acertou ? "✅" : "❌"} ${q.tipo === "vf" ? "<i>Verdadeiro ou falso:</i> " : ""}${esc(q.p)}</p>
          <p>Você marcou: <b>${marcou == null ? "(em branco)" : esc(marcou)}</b>${acertou ? " ✔" : ` · Resposta certa: <b>${esc(certa || "?")}</b>`}</p>
          ${exp ? `<p class="bol-exp">💡 ${esc(exp)}</p>` : ""}</div>`;
      }).join("");
      alvo.innerHTML = `<div class="painel bol-cor"><h2>🧾 Correção comentada da prova</h2><p class="ajuda">Cada questão: o que você marcou, a resposta certa e o porquê.</p>${itens}</div>`;
    }
    await carregar();
  }
  P.boletim = { tela, explicacoes: carregarExp, abrir };
})();

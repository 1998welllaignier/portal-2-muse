/* 📝 AULA AVALIATIVA (30/11/2026, pedido do professor; desenho aprovado em 30/11, 14h47)
   Motor GERAL: qualquer aula (qualquer série, bimestre, missão comum ou aula especial) vira a avaliação do bimestre,
   marcada no ▶️ Iniciar aula (config/hoje_<turma>.avaliativa). A nota de 0 a 10 vem das atividades com correção automática
   do 🟢 Básico da missão do dia, pela mesma conta dos pontos: certa de primeira = 100%; cada erro antes de acertar tira um
   pouco (mínimo 25% para quem concluiu); não feita = 0. Se a apostila tiver um 🏆 Grande final (atividades com
   `grandeFinal: true` ou `desafioFinal: true`), a nota é (100 − peso)% das outras atividades + peso% do Grande final
   (padrão 50 / 50). Não contam: ler em voz alta, roleta, votos, rapidez. No boletim, vale a metade (até 5,0), no lugar da prova.
   Aqui ficam: a conta da nota (usada pelo aluno e pelo painel), as telas do aluno (aviso no início, faixa fixa, lembrete
   dos 15 min, avaliação entregue, fim do tempo) e a tela do projetor (#/painel/avaltela/<turma>).
   Não muda js/nuvem.js nem as regras do Firebase: o painel calcula a nota a partir do progresso que o aluno já envia. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PADRAO = { pesoFinal: 50, mostrarNota: false, avisoIni: true, faixa: true, aviso15: true, avisoFim: true, faltou: "prova" };
  const A = P.avaliativa = { PADRAO };
  /* ⚙️ regras (config/geral.avaliativa), com os padrões ⭐ já escolhidos */
  A.regras = g => Object.assign({}, PADRAO, (g && g.avaliativa) || {});
  const r1 = n => Math.round(n * 10) / 10;
  const fmt = n => r1(n).toFixed(1).replace(".", ",");
  A.fmt = fmt;
  const hm = ms => new Date(ms).toTimeString().slice(0, 5);

  /* ---------- 🧮 a conta da nota ---------- */
  const NAO_CONTA = new Set(["voto", "revelacao"]);   // 🎣 voto do gancho e revelação não têm certo/errado
  A.atividades = function (aid, mid) {
    let pages = []; try { pages = P.montarMissao(aid, mid).pages || []; } catch (e) { return null; }
    const lista = [];
    pages.forEach(pg => (pg.atividades || []).forEach(at => {
      if (at.nivel !== "basico" || at.opcional || at.semNota || NAO_CONTA.has(at.k) || ((P.tipos || {})[at.tipo] || {}).semStatus) return;
      lista.push(at);
    }));
    const final = lista.filter(at => at.grandeFinal || at.desafioFinal), resto = lista.filter(at => !(at.grandeFinal || at.desafioFinal));
    const estacoes = resto.some(at => at.tipo === "expedicao");
    return { lista, final, resto, estacoes };
  };
  /* atv = estado das atividades ({ id: {status, tentativas, melhor} }); peso = % do Grande final */
  A.nota = function (aid, mid, atv, peso) {
    const G = A.atividades(aid, mid); if (!G || !G.lista.length) return null;
    const pt = at => (P.pontoAt ? P.pontoAt(at, (atv || {})[at.id]) : 0);
    const media = l => l.length ? l.reduce((s, at) => s + pt(at), 0) / l.length : 0;
    const w = Math.max(0, Math.min(100, peso == null ? PADRAO.pesoFinal : +peso)) / 100;
    const feitas = G.lista.filter(at => { const s = (atv || {})[at.id]; return s && (s.status || s.melhor != null); }).length;
    const primeira = G.lista.filter(at => { const s = (atv || {})[at.id]; return s && s.status === "certo" && !s.tentativas; }).length;
    let n10, partes;
    if (G.final.length && G.resto.length) {
      const mr = media(G.resto), mf = media(G.final);
      n10 = 10 * ((1 - w) * mr + w * mf);
      partes = [{ rot: G.estacoes ? "🏛️ Estações" : "✅ Atividades", pct: Math.round((1 - w) * 100), val: r1(10 * (1 - w) * mr), max: r1(10 * (1 - w)) },
        { rot: "🏆 Grande final", pct: Math.round(w * 100), val: r1(10 * w * mf), max: r1(10 * w) }];
    } else {
      const m = media(G.lista); n10 = 10 * m;
      partes = [{ rot: G.estacoes ? "🏛️ Estações" : "✅ Atividades do Básico", pct: 100, val: r1(n10), max: 10 }];
    }
    return { n10: r1(n10), b5: Math.round(n10 * 5) / 10, partes, feitas, total: G.lista.length, primeira };
  };
  /* o painel: atv vem do progresso (texto JSON) */
  A.notaDoProgresso = function (p, peso) {
    let atv = {}; try { atv = typeof p.atv === "string" ? JSON.parse(p.atv) : (p.atv || {}); } catch (e) {}
    return A.nota(p.aid, p.mid, atv, peso);
  };

  /* ---------- 🎨 estilo (fica aqui, para não mexer no css/portal.css) ---------- */
  function estilo() {
    if (document.getElementById("av-estilo")) return;
    const st = document.createElement("style"); st.id = "av-estilo";
    st.textContent = `
.av-faixa{position:sticky;top:var(--av-top,58px);z-index:29;display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#7a3ff2;color:#fff;padding:7px 18px;font-size:16px}
.av-faixa b{font-size:17px}.av-faixa .av-rel{margin-left:auto;background:#fff;color:#7a3ff2;border-radius:20px;padding:2px 12px;font-weight:800;white-space:nowrap}
.av-fundo{position:fixed;inset:0;z-index:2000;background:rgba(20,26,45,.55);display:flex;align-items:center;justify-content:center;padding:16px}
.av-caixa{background:#fff;color:#1d2233;border-radius:18px;box-shadow:0 10px 40px rgba(0,0,0,.35);padding:24px 28px;max-width:680px;width:100%;max-height:calc(100dvh - 32px);overflow:auto;text-align:center}
.av-caixa h2{font-size:28px;margin:6px 0 8px}.av-ic{font-size:56px;line-height:1}
.av-lista{text-align:left;background:#efe7ff;border-radius:14px;padding:10px 16px;margin:12px 0}.av-lista p{margin:7px 0}
.av-btn{display:inline-block;border:0;border-radius:12px;padding:12px 22px;font:inherit;font-size:19px;font-weight:800;color:#fff;background:#7a3ff2;cursor:pointer;margin:4px}
.av-btn.av-azul{background:#2f7de1}
.av-lembra{position:fixed;right:18px;bottom:18px;z-index:1900;max-width:440px;background:#fff6e0;border:2px solid #f2a900;border-radius:14px;padding:12px 16px;box-shadow:0 6px 24px rgba(0,0,0,.18);font-size:16px}
.av-nota{font-size:78px;font-weight:900;color:#7a3ff2;line-height:1;margin:6px 0 0}
.av-tab{width:100%;border-collapse:collapse;margin-top:10px;font-size:16px}.av-tab td{padding:6px 8px;border-bottom:1px solid #d9dbe3;text-align:left}.av-tab td:last-child{text-align:right;font-weight:700}
.av-mini{font-size:13px;color:#5b6275}
.avt{background:#101526;color:#fff;min-height:100vh;font-family:inherit}
.avt-cab{display:flex;align-items:center;gap:16px;padding:16px 26px;background:#1d2233;flex-wrap:wrap}.avt-cab b{font-size:26px}
.avt-grade{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:30px 26px}
.avt-card{background:rgba(255,255,255,.08);border-radius:18px;padding:22px;text-align:center}.avt-card.av-roxo{background:#7a3ff2}
.avt-card span{opacity:.85;font-size:22px}.avt-card b{display:block;font-size:min(9vw,96px);font-weight:900;line-height:1.1}
.avt-card.av-fim b{animation:avPulsa 1s infinite}@keyframes avPulsa{50%{opacity:.55}}
.avt-linha{padding:0 26px;font-size:28px;display:flex;gap:34px;flex-wrap:wrap}
.avt-calma{padding:24px 26px;font-size:26px;opacity:.85}
.avt-espera{padding:80px 26px;text-align:center;font-size:28px}`;
    document.head.appendChild(st);
  }

  /* ---------- 👦 telas do aluno ---------- */
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let estado = null, tLembra = null, tFim = null, vigia = null;
  function caixa(html, botoes) {
    estilo();
    const f = document.createElement("div"); f.className = "av-fundo";
    f.innerHTML = `<div class="av-caixa" role="dialog" aria-modal="true">${html}<p style="margin-top:14px">${botoes.map((b, i) => `<button type="button" class="av-btn ${b[1] || ""}" data-i="${i}">${b[0]}</button>`).join("")}</p></div>`;
    document.body.appendChild(f);
    return new Promise(ok => f.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { f.remove(); const x = botoes[+b.dataset.i]; ok(x[2]); if (x[3]) x[3](); }));
  }
  function lembrete(html, ms) {
    estilo(); document.querySelectorAll(".av-lembra").forEach(x => x.remove());
    const d = document.createElement("div"); d.className = "av-lembra"; d.setAttribute("role", "status"); d.innerHTML = html;
    document.body.appendChild(d); setTimeout(() => d.remove(), ms || 10000);
  }
  function rotaMissao() { const m = location.hash.match(/^#\/missao\/([^/]+)\/([^/]+)/); return m ? { aid: decodeURIComponent(m[1]), mid: decodeURIComponent(m[2]) } : null; }
  /* a avaliação de hoje para esta sessão (ou null) */
  async function avDaSessao() {
    const s = P.sess && P.sess.get(); if (!s || !s.nuvem || !P.trava || !P.nuvem || !P.nuvem.pronto) return null;
    if (P.agEh && P.agEh(s)) return null;   // 🎒 agregado: sem nota
    const h = await P.trava.hoje(s).catch(() => null);
    if (!h || !h.avaliativa || h.avaliativa.dia !== P.nuvem.hoje()) return null;
    return { s, h, av: h.avaliativa };
  }
  const daAula = (x, aid, mid) => { const ap = P.apostila(aid) || {}; return (aid === x.av.aid || ap.base === x.av.aid) && (!x.av.mid || mid === x.av.mid); };
  function faixa(x) {
    document.querySelectorAll(".av-faixa").forEach(e => e.remove());
    if (!x || !x.regras.faixa) return;
    estilo();
    const tb = document.getElementById("topbar"); if (!tb) return;
    const f = document.createElement("div"); f.className = "av-faixa";
    f.innerHTML = `📝 <b>Aula avaliativa</b><span>vale a nota do bimestre · faça com calma e atenção</span><span class="av-rel">⏰ termina às ${hm(x.av.fimMs)}</span>`;
    tb.insertAdjacentElement("afterend", f);
    try { document.documentElement.style.setProperty("--av-top", tb.offsetHeight + "px"); } catch (e) {}
  }
  function faltamTxt(x) {
    const r = rotaMissao(); if (!r || !daAula(x, r.aid, r.mid)) return "";
    try { const G = A.atividades(r.aid, r.mid), atv = P.getProg(r.aid).atv || {}; if (!G) return "";
      const n = G.lista.filter(at => { const s = atv[at.id]; return !(s && (s.status || s.melhor != null)); }).length;
      return n ? ` Ainda falta${n > 1 ? "m" : ""} <b>${n} atividade${n > 1 ? "s" : ""}</b>.` : " Você já fez todas: confira se não deixou nada para trás."; } catch (e) { return ""; }
  }
  async function entregue(x, aid, mid) {
    const chave = "av:ent:" + x.av.dia + ":" + (x.s.alunoIds || []).join("+");
    if (lsGet(chave)) return; lsSet(chave, "1");
    const nt = A.nota(aid, mid, P.getProg(aid).atv || {}, x.av.pesoFinal);
    const comNota = x.regras.mostrarNota && nt;
    const html = `<div class="av-ic">🏁</div><h2>Avaliação entregue!</h2>${comNota
      ? `<p class="av-nota">${fmt(nt.n10)}</p><p class="av-mini">de 10</p><table class="av-tab">${nt.partes.map(p => `<tr><td>${esc(p.rot)} · ${p.pct}%</td><td>${fmt(p.val)} de ${fmt(p.max)}</td></tr>`).join("")}<tr><td>Acertou de primeira</td><td>${nt.primeira} de ${nt.total}</td></tr></table><p class="av-mini">No boletim, vale ${fmt(nt.b5)} de 5,0 (metade da nota de 0 a 10).</p>`
      : `<p style="font-size:20px">Você terminou a aula avaliativa. 👏</p><p>📒 A sua nota aparece no <b>Meu boletim</b> a partir de <b>amanhã</b>, com a explicação de como ela foi calculada.</p>`}`;
    await caixa(html, [["👍 Combinado!", "av-azul"]]);
  }
  async function verificar() {
    let x = null; try { x = await avDaSessao(); } catch (e) {}
    if (!x) { estado = null; faixa(null); clearTimeout(tLembra); clearTimeout(tFim); return; }
    const g = await (P.nuvem.db().collection("config").doc("geral").get().then(d => d.exists ? d.data() : {}).catch(() => ({})));
    x.regras = Object.assign(A.regras(g), x.av.regras || {});
    const agora = P.trava.agora ? await P.trava.agora().catch(() => Date.now()) : Date.now();
    const tol = (P.catalogo.toleranciaTarefas || 15) * 60000;
    if (agora > x.av.fimMs + tol) { estado = null; faixa(null); return; }
    estado = x; faixa(x);
    const r = rotaMissao();
    // 👋 aviso no início: uma vez por dia, quando o aluno entra na missão da avaliação e as tarefas estão abertas
    if (r && daAula(x, r.aid, r.mid) && x.regras.avisoIni && agora < x.av.fimMs) {
      const chave = "av:ini:" + x.av.dia + ":" + (x.s.alunoIds || []).join("+");
      const aberta = await P.trava.estado(x.s, r.mid).then(e => e && e.aberta).catch(() => false);
      if (aberta && !lsGet(chave)) { lsSet(chave, "1");
        caixa(`<div class="av-ic">📝</div><h2>Hoje a aula vale a sua NOTA!</h2><p style="font-size:20px">Esta aula é a <b>avaliação do bimestre</b>. Ela vale no lugar da prova.</p>
          <div class="av-lista"><p>✅ <b>Contam para a nota:</b> as atividades da apostila que o portal corrige sozinho${(A.atividades(r.aid, r.mid) || {}).final && A.atividades(r.aid, r.mid).final.length ? " (as estações e o 🏆 Grande final)" : ""}.</p>
          <p>🎯 <b>Acertar de primeira vale mais.</b> Errou? Leia de novo com calma e tente outra vez: ainda conta, só um pouquinho menos.</p>
          <p>🙅 <b>Não contam:</b> ler em voz alta, a roleta, os votos e quem termina primeiro. Não precisa correr!</p>
          <p>⏰ A aula termina às <b>${hm(x.av.fimMs)}</b>. O que não for feito até lá conta como não feito.</p></div>`, [["👍 Entendi, vamos lá!"]]);
      }
    }
    // ⏳ lembrete dos 15 min e ⏰ fim do tempo
    clearTimeout(tLembra); clearTimeout(tFim);
    const falta15 = x.av.fimMs - 15 * 60000 - agora;
    if (x.regras.aviso15 && falta15 > 0) tLembra = setTimeout(() => { if (estado) lembrete(`<b>⏳ Faltam 15 minutos!</b><br>${faltamTxt(estado) || "Confira se não deixou nada para trás."} <span class="av-mini">(some sozinho em 10 s)</span>`); }, falta15);
    const ateFim = x.av.fimMs - agora;
    if (x.regras.avisoFim && ateFim > 0) tFim = setTimeout(() => { if (!estado) return; const ch = "av:fim:" + estado.av.dia + ":" + (estado.s.alunoIds || []).join("+"); if (lsGet(ch)) return; lsSet(ch, "1");
      caixa(`<div class="av-ic">⏰</div><h2>A aula avaliativa terminou!</h2><p style="font-size:19px">O que você fez até agora foi registrado. 📒 A nota aparece no <b>Meu boletim</b>${x.regras.mostrarNota ? "" : " a partir de amanhã"}.</p>`, [["👍 OK", "av-azul"]]); }, ateFim);
    // 🏁 já terminou o Básico? (ex.: recarregou a página depois de terminar)
    if (r && daAula(x, r.aid, r.mid)) { try { const st = P.statusMissao(r.aid, r.mid); if (st.basico[1] && st.basico[0] === st.basico[1]) entregue(x, r.aid, r.mid); } catch (e) {} }
  }
  function ligarAluno() {
    if (vigia) return; vigia = true;
    const v = () => { if (/^#\/painel/.test(location.hash)) { faixa(null); return; } verificar().catch(() => {}); };
    addEventListener("hashchange", () => setTimeout(v, 400));
    document.addEventListener("nuvem:enviado", ev => {
      if (!estado) return; const d = ev.detail || {}; if (!daAula(estado, d.aid, d.mid)) return;
      try { const st = P.statusMissao(d.aid, d.mid); if (st.basico[1] && st.basico[0] === st.basico[1]) entregue(estado, d.aid, d.mid); } catch (e) {}
    });
    setInterval(v, 60000);   // a aula pode virar avaliativa (ou terminar) com o aluno já dentro
    setTimeout(v, 1500);
  }
  A.verificar = verificar;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligarAluno); else ligarAluno();

  /* ---------- 📽️ projetor (#/painel/avaltela/<turma>): só números, sem nomes ---------- */
  A.projetor = function (box, tid, nomeTurma, professor) {
    estilo();
    const db = P.nuvem.db(), hoje = P.nuvem.hoje(), unsubs = [];
    const DSEM = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"], MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    const d0 = new Date(hoje + "T12:00:00"), dataTxt = `${DSEM[d0.getDay()]}, ${d0.getDate()} de ${MESES[d0.getMonth()]}`;
    let av = null, docs = [];
    box.innerHTML = `<div class="avt"><div class="avt-cab"><b>📝 Aula avaliativa</b><span>com o <strong>${esc(professor)}</strong> · ${esc(nomeTurma)} · ${esc(dataTxt)}</span></div><div id="avt-c"></div></div>`;
    const c = box.querySelector("#avt-c");
    const desenhar = () => {
      if (!av) { c.innerHTML = `<div class="avt-espera"><p style="font-size:64px;margin:0">📝</p><p>A aula avaliativa desta turma ainda não começou.</p><p style="opacity:.7;font-size:22px">Ela começa no ▶️ Iniciar aula (caixinha “📝 Esta aula é a avaliação do bimestre”). Esta tela acompanha sozinha.</p></div>`; return; }
      const ag = Date.now(), resto = Math.max(0, av.fimMs - ag), mm = Math.floor(resto / 60000), ss = Math.floor(resto % 60000 / 1000);
      const daMis = docs.filter(p => (p.aid === av.aid || (P.apostila(p.aid) || {}).base === av.aid) && (!av.mid || p.mid === av.mid) && p.dias && p.dias[hoje]);
      const naAula = new Set(daMis.map(p => p.alunoId)).size, prontos = new Set(daMis.filter(p => p.basico && p.basico[1] && p.basico[0] === p.basico[1]).map(p => p.alunoId)).size;
      c.innerHTML = `<div class="avt-grade"><div class="avt-card"><span>⏰ Termina às</span><b>${hm(av.fimMs)}</b></div>
        <div class="avt-card av-roxo ${resto && resto < 5 * 60000 ? "av-fim" : ""}"><span>⏳ Tempo restante</span><b>${resto ? `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}` : "fim!"}</b></div>
        <div class="avt-card"><span>🕒 Agora são</span><b>${hm(ag)}</b></div></div>
        <div class="avt-linha"><div>🏁 <b>${prontos} de ${naAula}</b> já terminaram</div></div>
        <p class="avt-calma">🤫 Cada um no seu ritmo. Não precisa correr: acertar de primeira vale mais!</p>`;
    };
    unsubs.push(db.collection("config").doc("hoje_" + tid).onSnapshot(sn => { const h = sn.exists ? sn.data() : {}; av = h.avaliativa && h.avaliativa.dia === hoje ? h.avaliativa : null; desenhar(); }, () => {}));
    unsubs.push(db.collection("progresso").where("turma", "==", tid).onSnapshot(q => { docs = q.docs.map(x => x.data()).filter(p => p.aid && p.mid); desenhar(); }, () => {}));
    const iv = setInterval(desenhar, 1000);
    return () => { clearInterval(iv); unsubs.forEach(f => { try { f(); } catch (e) {} }); };
  };
})();

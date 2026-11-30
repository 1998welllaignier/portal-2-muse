/* ============================================================
   🧭 AULA EXPEDIÇÃO — tipo de atividade "expedicao" (29–30/11/2026, modelo aprovado pelo professor)
   Uma aula inteira em volta de uma jornada com ESTAÇÕES. Cada estação é uma atividade:
     🎬 trecho do vídeo → 📖 plaquinha (lida da própria apostila: o parágrafo do "Para começar" que começa com o rótulo da estação)
     → 👆 interação (cada estação uma diferente) → 🃏 figurinha → ✔ concluída.
   Este arquivo é o modo 🎒 Por conta própria (ritmo do aluno). O modo 🎤 Ao vivo usa os MESMOS dados pela Aula ao vivo (js/palco.js).
   Tipos de estação (at.k): "voto" (gancho, sem certo nem errado) · "estacao" · "revelacao" (fecho).
   Interações (at.int.tipo): descobrir · lampada · escolher · ensinar · etiquetar.
   Dados: dados/atividades/<apostila>.js (campo "expedicao" no topo de cada atividade; mundo em P.expedicao[<apostila>]).
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL; if (!P || !P.tipos) return;
  const T = P.tipos, U = P.util || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = U.md || (x => x);
  const som = n => { try { if (P.sons && P.sons[n]) P.sons[n](); } catch (e) {} };
  P.expedicao = P.expedicao || {};          // mundos: P.expedicao[aid] = { nome, salas:[{ic,ano,nome}], pecas:[{ic,cor,nome}], figurinhas:{...} }
  const aidAtual = () => { const m = location.hash.match(/#\/(?:missao|m|apostila|ver|prof)\/([^/]+)/); return (m && m[1]) || Object.keys(P.expedicao)[0]; };
  const mundo = at => P.expedicao[at.mundo || aidAtual()] || P.expedicao[Object.keys(P.expedicao)[0]] || { salas: [], pecas: [] };

  /* ---------- estilo (fica aqui para não mexer no css/portal.css) ---------- */
  if (!document.getElementById("exp-css")) { const st = document.createElement("style"); st.id = "exp-css"; st.textContent = `
  .exp{--ouro:#b8860b;--tinta:#14213d;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#5b2a52 0%,#2a1430 55%,#150a1c 100%);color:#fff;font-family:Poppins,system-ui,sans-serif;border:4px solid var(--ouro)}
  .exp-topo{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 14px;background:rgba(10,14,36,.75);border-bottom:3px solid var(--ouro)}
  .exp-titulo{font-weight:800;color:#fde68a;font-size:1.05rem;margin-right:auto}
  .exp-mapa{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;min-width:260px;flex:1 1 300px;max-width:440px}
  .exp-mapa span{height:30px;border-radius:7px;background:#334155;border:2px solid #475569;display:flex;align-items:center;justify-content:center;font-size:.85rem;position:relative}
  .exp-mapa span.ok{background:#fde68a;border-color:#fde68a}
  .exp-mapa span.aqui{background:#ffd23f;border-color:#fff;box-shadow:0 0 10px #ffd23f}
  .exp-mapa span.aqui::after{content:"📍";position:absolute;top:-16px;font-size:.9rem}
  .exp-pecas{display:flex;gap:3px;align-items:center;font-weight:800;color:#fde68a;font-size:.85rem}
  .exp-pecas i{width:20px;height:16px;border-radius:4px;border:2px solid #fde68a;background:#1f2937;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:.6rem}
  .exp-relogio{background:#0f172a;border:2px solid var(--ouro);border-radius:10px;padding:2px 10px;font-weight:800;color:#fde68a}
  .exp-passos{display:flex;gap:6px;padding:10px 14px 0;flex-wrap:wrap}
  .exp-passos b{font-size:.85rem;padding:4px 12px;border-radius:999px;background:#334155;color:#cbd5e1;border:2px solid #475569}
  .exp-passos b.on{background:#ffd23f;color:var(--tinta);border-color:#fff}
  .exp-passos b.ok{background:#16a34a;color:#fff;border-color:#86efac}
  .exp-corpo{padding:14px}
  .exp-cena{display:grid;grid-template-columns:minmax(220px,38%) 1fr;gap:16px;align-items:start}
  @media (max-width:820px){.exp-cena{grid-template-columns:1fr}}
  .exp-vitrine{position:relative;border:6px solid var(--ouro);border-radius:14px;background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.04));box-shadow:0 0 0 4px var(--tinta);padding:12px;text-align:center;min-height:210px}
  .exp-foto{background:#e8dcc4;border:5px solid #fff;outline:3px solid var(--tinta);display:flex;align-items:center;justify-content:center;min-height:150px;font-size:4rem;overflow:hidden}
  .exp-foto img{max-width:100%;max-height:200px}
  .exp-cred{font-size:.68rem;color:#e5e7eb;opacity:.85;margin-top:6px;line-height:1.3;padding-right:96px;text-align:left}
  .exp-pioneiro{position:absolute;right:-14px;bottom:-14px;height:130px;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35))}
  .exp-placa{background:linear-gradient(170deg,#f6d77a,#d9a93a 55%,#c08a1e);border:5px solid var(--tinta);border-radius:16px;padding:16px 20px;box-shadow:inset 0 0 0 3px #fff3c4,0 7px 0 var(--tinta);color:#2a1608}
  .exp-placa .ano{display:inline-block;background:#3b1d0e;color:#fde68a;border-radius:9px;padding:2px 10px;font-weight:800;font-size:.85rem;margin-bottom:6px}
  .exp-placa p{font-size:1.08rem;line-height:1.55;margin:0}
  .exp-placa strong{color:#3b1d0e}
  .exp-onde{margin-top:12px;background:#0f766e;border:3px solid var(--tinta);border-radius:12px;padding:8px 12px;font-size:.95rem;box-shadow:0 5px 0 var(--tinta)}
  .exp-onde b{color:#fde68a}
  .exp-acoes{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}
  .exp-bt{font:800 1rem Poppins,system-ui,sans-serif;border:4px solid var(--tinta);border-radius:14px;padding:10px 18px;color:#fff;background:#2563eb;box-shadow:0 5px 0 var(--tinta);cursor:pointer}
  .exp-bt:active{transform:translateY(3px);box-shadow:0 2px 0 var(--tinta)}
  .exp-bt.verde{background:#16a34a}.exp-bt.roxo{background:#7c3aed}.exp-bt.cinza{background:#475569}.exp-bt.amarelo{background:#ffd23f;color:var(--tinta)}
  .exp-int-tit{font-weight:800;font-size:1.25rem;text-align:center;margin:4px 0 2px;text-shadow:0 3px 0 var(--tinta)}
  .exp-int-sub{text-align:center;color:#fde68a;margin-bottom:12px}
  .exp-ops{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
  .exp-op{font:800 1.05rem Poppins,system-ui,sans-serif;border:4px solid var(--tinta);border-radius:14px;padding:12px 16px;background:#fff;color:var(--tinta);box-shadow:0 5px 0 var(--tinta);cursor:pointer;min-width:120px}
  .exp-op.certa{background:#16a34a;color:#fff}.exp-op.errada{background:#dc2626;color:#fff;animation:exp-trem .4s}
  .exp-op.frase{text-align:left;font-weight:500;max-width:640px;width:100%}
  .exp-op.carta{width:200px;padding:8px}.exp-op.carta .exp-foto{min-height:120px;font-size:3.2rem}
  .exp-op.porta{width:260px;padding:0;overflow:hidden;background:#7c2d12;color:#fde68a}
  .exp-op.porta .letra{font-size:3rem;padding:14px 0}.exp-op.porta .fala{background:#fff;color:var(--tinta);font-weight:500;padding:10px 12px;text-align:left;min-height:84px}
  @keyframes exp-trem{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .exp-linha{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;position:relative;padding:10px 0}
  .exp-data{background:#fff;color:var(--tinta);border:4px solid var(--tinta);border-radius:12px;padding:6px 10px;text-align:center;font-weight:800;min-width:78px}
  .exp-vaga{border:4px dashed #fde68a;border-radius:12px;min-width:62px;height:58px;background:rgba(255,255,255,.08);cursor:pointer;color:#fde68a;font-weight:800}
  .exp-vaga.certa{background:#a855f7;border-style:solid;border-color:#fff;color:#fff}
  .exp-cracha{display:inline-block;background:#a855f7;border:4px solid var(--tinta);border-radius:14px;padding:6px 16px;font-weight:800;box-shadow:0 5px 0 var(--tinta)}
  .exp-modal{position:fixed;inset:0;background:rgba(10,14,36,.6);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}
  .exp-modal>div{background:#fffbeb;color:var(--tinta,#14213d);border:5px solid #14213d;border-radius:20px;padding:20px 24px;max-width:620px;box-shadow:0 10px 0 #14213d}
  .exp-modal h3{color:#b45309;margin:0 0 6px}
  .exp-hot{position:relative;display:inline-block;margin:8px}
  .exp-hot .q{position:absolute;top:-10px;right:-10px;width:44px;height:44px;border-radius:50%;background:#7c3aed;border:3px solid var(--tinta);display:flex;align-items:center;justify-content:center;font-size:1.4rem;cursor:pointer;box-shadow:0 4px 0 var(--tinta)}
  .exp-hot .q.ok{background:#16a34a}
  .exp-hot .obj{background:rgba(255,255,255,.1);border:3px solid rgba(255,255,255,.25);border-radius:14px;padding:10px;width:200px;min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-weight:800}
  .exp-hot .obj img{max-width:170px;max-height:120px}.exp-hot .obj .ic{font-size:3.4rem}
  .exp-neuro{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap}
  .exp-ent{display:flex;flex-direction:column;gap:10px}
  .exp-ent button{width:70px;height:56px;border-radius:14px;border:4px solid var(--tinta);font:800 1.4rem Poppins,system-ui;cursor:pointer;box-shadow:0 4px 0 var(--tinta)}
  .exp-ent button.on{background:#facc15}.exp-ent button.off{background:#334155;color:#fff}
  .exp-soma{width:150px;height:150px;border-radius:50%;background:#e0f2fe;color:var(--tinta);border:5px solid var(--tinta);display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:800}
  .exp-soma big{font-size:2.2rem}.exp-lamp{font-size:4.5rem;filter:grayscale(1) brightness(.6)}.exp-lamp.acesa{filter:none;text-shadow:0 0 30px #fde047}
  .exp-cartoes{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
  .exp-cartao{background:#fff;color:var(--tinta);border:4px solid var(--tinta);border-radius:14px;padding:10px;width:200px;text-align:center;box-shadow:0 5px 0 var(--tinta)}
  .exp-cartao .fig{font-size:3.4rem}.exp-cartao .palp{background:#e0e7ff;border-radius:10px;padding:4px;margin:6px 0;font-weight:800}
  .exp-cartao .bts{display:flex;gap:6px;justify-content:center}.exp-cartao .bts button{flex:1;border:3px solid var(--tinta);border-radius:10px;font:800 .95rem Poppins,system-ui;padding:6px;cursor:pointer}
  .exp-cartao .bts .s{background:#bbf7d0}.exp-cartao .bts .n{background:#fecaca}.exp-cartao.feito{outline:5px solid #16a34a}
  .exp-peso{display:inline-block;transition:transform .5s}
  .exp-etq{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
  .exp-etq .item{background:#fff;color:var(--tinta);border:4px solid var(--tinta);border-radius:14px;padding:10px;width:170px;text-align:center;box-shadow:0 5px 0 var(--tinta)}
  .exp-etq .item .fig{font-size:3.4rem}.exp-etq select{font:800 1rem Poppins,system-ui;border:3px solid var(--tinta);border-radius:10px;padding:4px;width:100%}
  .exp-etq .item.certa{outline:5px solid #16a34a}.exp-etq .item.errada{outline:5px solid #dc2626}
  .exp-fig{display:flex;gap:20px;align-items:center;justify-content:center;flex-wrap:wrap}
  .exp-card{width:270px;border-radius:20px;border:5px solid var(--tinta);background:conic-gradient(from 30deg,#fde68a,#f9a8d4,#a5b4fc,#86efac,#fde68a);padding:10px;box-shadow:0 8px 0 var(--tinta);transform:rotate(-3deg);animation:exp-gira .8s ease-out}
  @keyframes exp-gira{from{transform:rotateY(90deg) scale(.6)}to{transform:rotate(-3deg)}}
  .exp-card>div{background:#fffbeb;border:3px solid var(--tinta);border-radius:14px;overflow:hidden;color:var(--tinta)}
  .exp-card .cab{background:#6d28d9;color:#fff;font-weight:800;font-size:.8rem;padding:4px 10px;display:flex;justify-content:space-between}
  .exp-card .img{height:170px;background:radial-gradient(#fef3c7,#fde68a);display:flex;align-items:flex-end;justify-content:center;border-bottom:3px solid var(--tinta);font-size:5rem}
  .exp-card .img img{max-height:160px}
  .exp-card .nome{text-align:center;font-weight:800;font-size:1.25rem;margin-top:6px}
  .exp-card .txt{text-align:center;font-size:.85rem;padding:2px 12px}
  .exp-card .peca{margin:8px auto 10px;width:max-content;max-width:90%;border:3px solid var(--tinta);border-radius:10px;color:#fff;font-weight:800;font-size:.85rem;padding:4px 10px}
  .exp-album{display:grid;grid-template-columns:repeat(5,44px);gap:6px}
  .exp-album span{height:54px;border:3px solid #fde68a;border-radius:8px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:1.3rem;overflow:hidden}
  .exp-album span.tem{background:#fde68a}.exp-album span img{max-height:50px}
  .exp-voto{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
  .exp-voto button{width:190px;height:160px;border:5px solid var(--tinta);border-radius:20px;font:800 1.3rem Poppins,system-ui;color:#fff;box-shadow:0 7px 0 var(--tinta);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center}
  .exp-voto button span{font-size:3.2rem}.exp-voto button.marcado{outline:6px solid #fde68a}
  .exp-rev{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
  @media (max-width:820px){.exp-rev{grid-template-columns:repeat(2,1fr)}}
  .exp-rev button{border:4px solid var(--tinta);border-radius:14px;color:#fff;font:800 .9rem Poppins,system-ui;padding:10px 6px;min-height:110px;cursor:pointer;box-shadow:0 5px 0 var(--tinta)}
  .exp-rev button .ic{font-size:2rem;display:block}.exp-rev button.fechado{filter:saturate(.25) brightness(.8)}
  .exp-fim{background:#ffd23f;color:var(--tinta);border:4px solid var(--tinta);border-radius:14px;padding:10px 16px;text-align:center;font-weight:800;margin-top:12px;box-shadow:0 5px 0 var(--tinta)}
  .exp-video{position:relative;padding-top:56.25%;background:#000;border:4px solid var(--ouro);border-radius:12px;overflow:hidden}
  .exp-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .exp-aviso{background:rgba(10,14,36,.7);border:3px dashed #fde68a;border-radius:12px;padding:14px;text-align:center;color:#fde68a}
  `; document.head.appendChild(st); }

  /* ---------- pedaços ---------- */
  const IMG = "img/especial-ia/";
  const imgOuEmoji = (src, emoji, cls) => src ? `<img src="${/^img\//.test(src) ? src : IMG + src}" alt="" class="${cls || ""}" loading="lazy">` : `<span>${emoji || "🖼️"}</span>`;
  function modal(html, botao, aoFechar) {
    const m = document.createElement("div"); m.className = "exp-modal";
    m.innerHTML = `<div role="dialog" aria-modal="true">${html}<div class="exp-acoes"><button type="button" class="exp-bt">${botao || "Entendi! ✔"}</button></div></div>`;
    document.body.appendChild(m); const b = m.querySelector("button"); b.focus();
    b.onclick = () => { m.remove(); aoFechar && aoFechar(); };
  }
  // plaquinha: o parágrafo do 💡 Para começar que começa com o rótulo da estação (um texto só para a apostila e a visita)
  function plaquinha(at) {
    if (at.texto) return `<p>${at.texto}</p>`;   // plaquinha própria da estação (padrão desde 30/11: o Para começar é a leitura guiada curta)
    const C = P.conteudo && P.conteudo[at.mundo || aidAtual()]; const m = C && (C.missoes || []).find(x => x.id === (at.missao || "ae"));
    const blocos = (m && m.comecar) || []; const alvo = at.placa;
    const b = blocos.find(x => x && typeof x.h === "string" && x.h.replace(/<[^>]+>/g, "").includes(alvo));
    if (!b) return `<p>⚠️ Plaquinha "${esc(alvo)}" não encontrada na apostila.</p>`;
    return `<p>${b.h.replace(/^<strong>[^<]*<\/strong>\s*/, "")}</p>`;
  }
  function topo(at, W, prog) {
    const n = at.sala || 0, salas = W.salas || [];
    const feitas = new Set((prog || []).map(x => x)); const pecas = W.pecas || [];
    const nPecas = at.pecasAntes || 0;
    const h = at.hora || "00:00";
    return `<div class="exp-topo"><span class="exp-titulo">${esc(W.nome || "🧭 Expedição")}${n ? ` · Sala ${n}` : ""}</span>
      <div class="exp-mapa" aria-label="Mapa: você está na sala ${n}">${salas.map((s, i) => `<span class="${i + 1 === n ? "aqui" : feitas.has(i + 1) ? "ok" : ""}" title="${esc((i + 1) + " · " + s.ano + " · " + s.nome)}">${feitas.has(i + 1) || i + 1 === n ? s.ic : "🔒"}</span>`).join("")}</div>
      <span class="exp-pecas">🧩 ${pecas.map((p, i) => `<i style="${i < nPecas ? "background:" + p.cor : ""}">${i < nPecas ? p.ic : ""}</i>`).join("")}</span>
      <span class="exp-relogio">🕛 ${esc(h)}</span></div>`;
  }
  // salas já visitadas por este aluno (pelas atividades "expedicao" concluídas da mesma apostila)
  // ids iguais aos do portal (montarMissao): "<missão>-<nível>-<n>" (Mão na massa usa "-pratica-")
  function feitas(at) {
    try { const aid = at.mundo || aidAtual(), p = P.getProg(aid), A = (P.atividades && P.atividades[aid]) || {}; const out = [];
      Object.keys(A).forEach(mid => ["pratica", "basico", "desafio", "turbo"].forEach(nv => (A[mid][nv] || []).forEach((a, i) => {
        const id = a.id || `${mid}-${nv}-${i + 1}`; if (a.tipo === "expedicao" && p.atv[id] && p.atv[id].status) out.push(a); })));
      return out; } catch (e) { return []; }
  }
  const visitadas = at => feitas(at).filter(a => a.sala).map(a => a.sala);
  const figurinhasTem = at => feitas(at).filter(a => a.fig).map(a => a.fig);
  const cartaFig = (f, num, total) => `<div class="exp-card"><div><div class="cab"><span>Nº ${num} de ${total}</span><span>${esc(f.ano || "")}</span></div>
    <div class="img">${imgOuEmoji(f.img, f.emoji)}</div><div class="nome">${esc(f.nome)}</div><div class="txt">${md(f.txt || "")}</div>
    ${f.peca ? `<div class="peca" style="background:${f.peca.cor}">deu ao Cronobô: ${f.peca.ic} ${esc(f.peca.nome)}</div>` : `<div class="peca" style="background:#334155">${esc(f.extra || "")}</div>`}</div></div>`;

  /* ---------- interações ---------- */
  const INT = {};
  // 👆 descobrir: tocar em cada ❓ da vitrine e ler o "Você sabia?"
  INT.descobrir = (box, it, st, fim) => {
    st.abertos = st.abertos || [];
    const draw = () => { box.innerHTML = `<div class="exp-int-tit">${esc(it.titulo)}</div><div class="exp-int-sub">${md(it.sub || "")}</div>
      <div style="text-align:center">${it.itens.map((o, i) => `<span class="exp-hot"><span class="obj">${o.img ? `<img src="${IMG + o.img}" alt="">` : `<span class="ic">${o.ic}</span>`}${esc(o.nome)}</span><button type="button" class="q ${st.abertos.includes(i) ? "ok" : ""}" data-i="${i}" aria-label="Descobrir: ${esc(o.nome)}">${st.abertos.includes(i) ? "✔" : "❓"}</button></span>`).join("")}</div>
      <div class="exp-int-sub" style="margin-top:10px">${st.abertos.length} de ${it.itens.length} descobertas</div>`;
      box.querySelectorAll(".q").forEach(b => b.onclick = () => { const i = +b.dataset.i, o = it.itens[i]; som("clec");
        modal(`<h3>💡 Você sabia?</h3><p style="font-size:1.1rem;line-height:1.5">${md(o.texto)}</p>`, "Entendi! ✔", () => {
          if (!st.abertos.includes(i)) st.abertos.push(i); draw(); if (st.abertos.length === it.itens.length) fim(true); }); }); };
    draw();
  };
  // ⚡ lâmpada: ligar as entradas até a soma chegar ao limite (rodadas)
  INT.lampada = (box, it, st, fim, errou) => {
    st.r = st.r || 0; let ent = (it.rodadas[st.r] || {}).ini ? it.rodadas[st.r].ini.slice() : [0, 0, 0];
    const draw = () => { const R = it.rodadas[st.r], soma = ent.reduce((a, b) => a + b, 0), acesa = soma >= R.limite;
      box.innerHTML = `<div class="exp-int-tit">${esc(it.titulo)}</div><div class="exp-int-sub">Rodada ${st.r + 1} de ${it.rodadas.length}: ${md(R.pedido)}</div>
      <div class="exp-neuro"><div class="exp-ent">${ent.map((v, i) => `<button type="button" data-i="${i}" class="${v ? "on" : "off"}" aria-label="Entrada ${i + 1}: ${v ? "ligada" : "desligada"}">${v}</button>`).join("")}</div>
      <span style="font-size:2rem">➜</span><div class="exp-soma">soma<big>${soma}</big>limite: ${R.limite}</div><span style="font-size:2rem">➜</span><div class="exp-lamp ${acesa ? "acesa" : ""}">💡</div></div>
      <div class="exp-acoes" style="justify-content:center"><button type="button" class="exp-bt verde exp-ok">✔ Pronto, conferir</button></div>`;
      box.querySelectorAll(".exp-ent button").forEach(b => b.onclick = () => { ent[+b.dataset.i] = ent[+b.dataset.i] ? 0 : 1; som("clec"); draw(); });
      box.querySelector(".exp-ok").onclick = () => { const soma2 = ent.reduce((a, b) => a + b, 0), ok = R.quer === "acesa" ? soma2 >= R.limite : soma2 < R.limite;
        if (!ok) { errou(R.erro || "Ainda não. Some os 1 e compare com o limite."); return; }
        som("pergunta"); st.r++; if (st.r >= it.rodadas.length) fim(true); else { ent = (it.rodadas[st.r].ini || [0, 0, 0]).slice(); draw(); } }; };
    draw();
  };
  // 👆 escolher: uma resposta certa entre opções (portas, cartas, palavras, frases, linha do tempo)
  INT.escolher = (box, it, st, fim, errou) => {
    const draw = (marca) => {
      let ops;
      if (it.layout === "linha") ops = `<div class="exp-int-sub">${md(it.cracha || "")}</div><div class="exp-linha">${it.linha.map((x, i) => x === "?" ? `<button type="button" class="exp-vaga ${marca && marca.i === i ? marca.c : ""}" data-i="${i}">${marca && marca.i === i && marca.c === "certa" ? esc(it.valor) : "aqui?"}</button>` : `<span class="exp-data">${x}</span>`).join("")}</div>`;
      else ops = `<div class="exp-ops">${it.opcoes.map((o, i) => {
        const cls = `exp-op ${it.layout || ""} ${marca && marca.i === i ? marca.c : ""}`;
        if (it.layout === "porta") return `<button type="button" class="${cls}" data-i="${i}"><div class="letra">${esc(o.letra)}</div><div class="fala">${md(o.t)}</div></button>`;
        if (it.layout === "carta") return `<button type="button" class="${cls}" data-i="${i}"><div class="exp-foto">${imgOuEmoji(o.img, o.ic)}</div><div style="margin-top:6px">${esc(o.t)}</div></button>`;
        return `<button type="button" class="${cls}" data-i="${i}">${md(o.t)}</button>`; }).join("")}</div>`;
      box.innerHTML = `<div class="exp-int-tit">${esc(it.titulo)}</div><div class="exp-int-sub">${md(it.sub || "")}</div>${it.antes || ""}${ops}`;
      box.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const i = +b.dataset.i;
        const ok = it.layout === "linha" ? i === it.certo : !!it.opcoes[i].ok;
        if (ok) { som("tandam"); draw({ i, c: "certa" }); setTimeout(() => fim(true), 900); }
        else { draw({ i, c: "errada" }); errou((it.layout === "linha" ? it.erro : it.opcoes[i].why) || "Essa não. Releia a plaquinha com calma."); setTimeout(() => draw(), 900); } }); };
    draw();
  };
  // 🔁 ensinar: o aluno diz se o palpite da máquina está certo ou errado; o peso gira
  INT.ensinar = (box, it, st, fim, errou) => {
    st.feitos = st.feitos || []; let peso = st.feitos.length;
    const draw = () => { box.innerHTML = `<div class="exp-int-tit">${esc(it.titulo)}</div><div class="exp-int-sub">${md(it.sub || "")}</div>
      <div style="text-align:center;margin-bottom:10px">🎛️ peso: <span class="exp-peso" style="transform:rotate(${peso * 60}deg)">⬆️</span> · a máquina aprendeu com <b>${st.feitos.length}</b> exemplo(s)</div>
      <div class="exp-cartoes">${it.cartoes.map((k, i) => `<div class="exp-cartao ${st.feitos.includes(i) ? "feito" : ""}"><div class="fig">${k.fig}</div><div>É um <b>${esc(k.nome)}</b></div>
        <div class="palp">🤖 Palpite: ${esc(k.palpite)}</div>${st.feitos.includes(i) ? `<div>✔ ${k.palpite === k.nome ? "Acertou: mantém o peso" : "Errou: peso ajustado"}</div>` :
        `<div class="bts"><button type="button" class="s" data-i="${i}" data-r="1">✔ Acertou</button><button type="button" class="n" data-i="${i}" data-r="0">✘ Errou</button></div>`}</div>`).join("")}</div>`;
      box.querySelectorAll(".bts button").forEach(b => b.onclick = () => { const i = +b.dataset.i, k = it.cartoes[i], certo = (k.palpite === k.nome) === (b.dataset.r === "1");
        if (!certo) { errou("Compare o palpite da máquina com o que o cartão é de verdade."); return; }
        st.feitos.push(i); peso++; som("clec"); draw(); if (st.feitos.length === it.cartoes.length) fim(true); }); };
    draw();
  };
  // 🏷️ etiquetar: dar a etiqueta certa a cada figura (como no ImageNet)
  INT.etiquetar = (box, it, st, fim, errou) => {
    st.esc = st.esc || {}; let marcas = {};
    const draw = () => { box.innerHTML = `<div class="exp-int-tit">${esc(it.titulo)}</div><div class="exp-int-sub">${md(it.sub || "")}</div>
      <div class="exp-etq">${it.itens.map((o, i) => `<div class="item ${marcas[i] || ""}"><div class="fig">${o.fig}</div><select data-i="${i}" aria-label="Etiqueta da figura ${i + 1}"><option value="">etiqueta…</option>${it.etiquetas.map(e => `<option ${st.esc[i] === e ? "selected" : ""}>${esc(e)}</option>`).join("")}</select></div>`).join("")}</div>
      <div class="exp-acoes" style="justify-content:center"><button type="button" class="exp-bt verde exp-ok">✔ Conferir as etiquetas</button></div>`;
      box.querySelectorAll("select").forEach(s => s.onchange = () => { st.esc[+s.dataset.i] = s.value; delete marcas[+s.dataset.i]; });
      box.querySelector(".exp-ok").onclick = () => { if (it.itens.some((_, i) => !st.esc[i])) { errou("Dê uma etiqueta a cada figura."); return; }
        marcas = {}; let err = 0; it.itens.forEach((o, i) => { const ok = st.esc[i] === o.r; marcas[i] = ok ? "certa" : "errada"; if (!ok) { err++; delete st.esc[i]; } });
        draw(); if (err) errou(`${err} etiqueta${err > 1 ? "s" : ""} trocada${err > 1 ? "s" : ""} (vermelho).`); else { som("tandam"); setTimeout(() => fim(true), 700); } }; };
    draw();
  };
  // acha a atividade de voto pelo id do portal ("ae-pratica-1")
  function mundoVoto(id) { const m = String(id).match(/^(.+?)-(pratica|basico|desafio|turbo)-(\d+)$/); if (!m) return null;
    const A = (P.atividades || {})[aidAtual()] || {}; return ((A[m[1]] || {})[m[2]] || [])[+m[3] - 1] || null; }
  P.expedicaoInteracoes = INT;   // a Aula ao vivo (modo 🎤) usa as mesmas interações

  /* ---------- o tipo ---------- */
  T.expedicao = {
    auto: true,
    /* ✅ Resposta do professor (30/11/2026): a resposta de verdade de cada estação, para o modal da 👀 Visualização do professor */
    respostaHTML(at) {
      const lst = a => `<ul class="aula-lista">${a.map(x => `<li>${x}</li>`).join("")}</ul>`, b = x => `<strong>${x}</strong>`;
      if (at.k === "voto") return `<p>Não tem resposta certa nem errada: é a opinião do aluno${at.antes ? ", agora comparada com o voto do começo" : ""}. Vale ponto por participar.</p>`;
      if (at.k === "revelacao") return `<p>O Cronobô é a própria IA de hoje, montada com as peças que cada pioneiro deixou. Cada peça está no celular:</p>` + lst((at.itens || []).map(i => `${i.ic} ${b(i.peca)} → ${i.app}`));
      const I = at.int || {}, ok = (I.opcoes || []).find(o => o.ok);
      if (I.tipo === "descobrir") return `<p>Tocar nos ${(I.itens || []).length} ❓ e ler cada “Você sabia?”:</p>` + lst((I.itens || []).map(i => `${b(i.nome)}: ${i.texto}`));
      if (I.tipo === "lampada") return lst((I.rodadas || []).map((r, k) => `Rodada ${k + 1} (limite ${r.limite}): ligar ${b(r.limite + " entradas")} (soma = ${r.limite}) e a lâmpada acende.`));
      if (I.tipo === "escolher" && I.layout === "linha") return `<p>O crachá ${b(I.valor)} vai na vaga entre ${b(I.linha[I.certo - 1])} e ${b(I.linha[I.certo + 1])}.</p>`;
      if (I.tipo === "escolher" && ok) return `<p>${ok.letra ? "Porta " + ok.letra + ": " : ""}${b(ok.t || ok.nome || ok.cap || "a opção certa")}${ok.why ? " → " + ok.why : ""}</p>`;
      if (I.tipo === "ensinar") return lst((I.cartoes || []).map(c => `${c.fig} é ${c.nome}; a máquina disse “${c.palpite}” → ${b(c.palpite === c.nome ? "acertou" : "errou")}`));
      if (I.tipo === "etiquetar") return lst((I.itens || []).map(i => `${i.fig} → ${b(i.r)}`));
      return "";
    },
    render(c, at, ctx) {
      const st = ctx.st, W = mundo(at); st.passo = st.passo || 0;
      if (ctx.esconderVerificar) ctx.esconderVerificar();
      // 🎬 só aparece quando a estação tem trecho com tempo marcado; no formato padrão (30/11) o vídeo passa inteiro antes, na Aula ao vivo
      const temTrecho = !!(at.video && at.video.ini != null);
      const PASSOS = at.k === "estacao" ? (temTrecho ? ["🎬 Vídeo"] : []).concat(["📖 Plaquinha", "👆 Missão da sala", "🃏 Figurinha"]) : [];
      const OFF = temTrecho ? 0 : 1;   // passos internos: 0 vídeo · 1 plaquinha · 2 missão da sala (até 30/11 se chamava “Desafio”; trocado para não confundir com o 🟡 Desafio das missões) · 3 figurinha
      const casca = corpo => `<div class="exp">${topo(at, W, visitadas(at))}${PASSOS.length ? `<div class="exp-passos">${PASSOS.map((p, i) => `<b class="${st.status || i + OFF < st.passo ? "ok" : i + OFF === st.passo ? "on" : ""}">${p}</b>`).join("")}</div>` : ""}<div class="exp-corpo">${corpo}</div></div>`;
      const ir = n => { st.passo = n; ctx.salvar(); draw(); const t = c.querySelector(".exp"); if (t && t.scrollIntoView) t.scrollIntoView({ block: "nearest" }); };
      const errou = m => ctx.errou(m);
      const draw = () => {
        /* 🎣 voto (gancho): sem certo nem errado */
        if (at.k === "voto") {
          const antesTxt = () => { if (!at.antes) return ""; try { const v = (P.getProg(at.mundo || aidAtual()).atv[at.antes] || {}).voto, o = mundoVoto(at.antes); return v == null || !o ? "" : `<div class="exp-int-sub" style="color:#fff">Antes da visita, você votou: <b>${o.opcoes[v].ic} ${esc(o.opcoes[v].t)}</b></div>`; } catch (e) { return ""; } };
          c.innerHTML = casca(`<div class="exp-int-tit" style="font-size:1.6rem">${esc(at.pergunta)}</div><div class="exp-int-sub">${md(at.sub || "")}</div>${antesTxt()}
            <div class="exp-voto">${at.opcoes.map((o, i) => `<button type="button" data-i="${i}" style="background:${o.cor}" class="${st.voto === i ? "marcado" : ""}"><span>${o.ic}</span>${esc(o.t)}</button>`).join("")}</div>`);
          c.querySelectorAll(".exp-voto button").forEach(b => b.onclick = () => { st.voto = +b.dataset.i; st.votoEm = Date.now(); som("clec"); ctx.salvar(); draw(); if (!st.status) ctx.concluir("feito", "Voto guardado! No fim da visita você vota de novo."); });
          return; }
        /* ❓ revelação: quem é o Cronobô? (tocar em cada peça para ver onde ela está no celular) */
        if (at.k === "revelacao") { st.vistas = st.vistas || [];
          const tudo = st.vistas.length === at.itens.length;
          c.innerHTML = casca(`<div class="exp-cena"><div class="exp-vitrine" style="min-height:260px"><img src="${IMG}pioneiros/cronobo8.webp" alt="Cronobô com as 8 peças" style="max-height:250px"></div>
            <div><div class="exp-int-tit" style="font-size:1.5rem">${esc(at.titulo)}</div><div class="exp-int-sub">${md(at.sub || "")}</div>
            <div class="exp-rev">${at.itens.map((o, i) => `<button type="button" data-i="${i}" style="background:${o.cor}" class="${st.vistas.includes(i) ? "" : "fechado"}"><span class="ic">${o.ic}</span>${st.vistas.includes(i) ? md(o.app) : esc(o.peca)}</button>`).join("")}</div>
            ${tudo ? `<div class="exp-fim">${md(at.fecho)}</div>` : ""}</div></div>`);
          c.querySelectorAll(".exp-rev button").forEach(b => b.onclick = () => { const i = +b.dataset.i; if (!st.vistas.includes(i)) st.vistas.push(i); som("clec"); ctx.salvar(); draw();
            if (st.vistas.length === at.itens.length && !st.status) { som("tandam"); ctx.concluir("certo", "Você descobriu quem é o Cronobô! 🤖📱"); } });
          return; }
        /* 🏛️ estação */
        const F = at.figurinha || {};
        if (st.status && st.passo < 3) st.passo = 3;
        if (!temTrecho && st.passo === 0) st.passo = 1;
        if (st.passo === 0) {   // 🎬 vídeo
          const v = at.video || {}, id = v.id || W.videoId;
          c.innerHTML = casca(`<div class="exp-int-tit">🎬 ${esc(at.titulo)}</div>
            <div class="exp-int-sub">O trecho desta sala passou no projetor. Quer rever? Aqui ele passa <b>sem som</b> e <b>com legenda</b>.</div>
            ${id ? `<div class="exp-video" hidden><iframe title="Trecho do vídeo" allow="autoplay; encrypted-media" src=""></iframe></div>` : `<div class="exp-aviso">🎬 O vídeo desta sala ainda está sendo terminado. Pode seguir para a plaquinha.</div>`}
            <div class="exp-acoes">${id ? `<button type="button" class="exp-bt roxo exp-rever">🎬 Rever o trecho</button>` : ""}<button type="button" class="exp-bt verde exp-seg">📖 Ir para a plaquinha ▶</button></div>`);
          const r = c.querySelector(".exp-rever"); if (r) r.onclick = () => { const box = c.querySelector(".exp-video"), f = box.querySelector("iframe");
            f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?start=${Math.floor(v.ini || 0)}${v.fim ? "&end=" + Math.floor(v.fim) : ""}&autoplay=1&mute=1&cc_load_policy=1&cc_lang_pref=pt&rel=0&modestbranding=1`;
            box.hidden = false; r.hidden = true; };
          c.querySelector(".exp-seg").onclick = () => ir(1); return; }
        if (st.passo === 1) {   // 📖 plaquinha
          c.innerHTML = casca(`<div class="exp-cena"><div class="exp-vitrine"><div class="exp-foto">${imgOuEmoji(at.vitrine && at.vitrine.img, at.vitrine && at.vitrine.ic)}</div>
            <div class="exp-cred">${md((at.vitrine && at.vitrine.cred) || "")}</div>${F.img ? `<img class="exp-pioneiro" src="${IMG + F.img}" alt="${esc(F.nome)} (ilustração)">` : ""}</div>
            <div><div class="exp-placa"><span class="ano">${esc(at.titulo)}</span>${plaquinha(at)}</div>
            ${at.onde ? `<div class="exp-onde">🌎 <b>Onde eu uso isso?</b> ${md(at.onde)}</div>` : ""}</div></div>
            <div class="exp-acoes">${temTrecho ? `<button type="button" class="exp-bt cinza exp-volta">◀ Vídeo</button>` : ""}<button type="button" class="exp-bt verde exp-seg">📖 Li a plaquinha ▶</button></div>`);
          const vt = c.querySelector(".exp-volta"); if (vt) vt.onclick = () => ir(0); c.querySelector(".exp-seg").onclick = () => ir(2); return; }
        if (st.passo === 2) {   // 👆 interação
          c.innerHTML = casca(`<div class="exp-int"></div><div class="exp-acoes"><button type="button" class="exp-bt cinza exp-volta">📖 Reler a plaquinha</button></div>`);
          c.querySelector(".exp-volta").onclick = () => ir(1);
          st.int = st.int || {};
          (INT[at.int.tipo] || INT.escolher)(c.querySelector(".exp-int"), at.int, st.int, () => { ctx.salvar(); ir(3); }, errou);
          return; }
        // 🃏 figurinha
        const tem = figurinhasTem(at); if (!tem.includes(at.fig)) tem.push(at.fig);
        const lista = W.figurinhas || [];
        c.innerHTML = casca(`<div class="exp-int-tit">🃏 Figurinha nova no seu álbum!</div><div class="exp-fig">${cartaFig(F, at.sala, lista.length || 10)}
          <div><b style="color:#fde68a">📒 Seu álbum: ${tem.length} de ${lista.length || 10}</b><div class="exp-album" style="margin-top:8px">${lista.map(f => `<span class="${tem.includes(f.id) ? "tem" : ""}">${tem.includes(f.id) ? (f.img ? `<img src="${IMG + f.img}" alt="">` : f.emoji || "★") : "?"}</span>`).join("")}</div>
          <p style="color:#fde68a;max-width:260px;font-size:.9rem;margin-top:10px">✨ Junte as ${lista.length || 10} e ganhe a <b>figurinha dourada</b> do Cronobô.</p></div></div>
          ${st.status ? `<div class="exp-acoes"><button type="button" class="exp-bt cinza exp-rev0">🔁 Rever esta sala</button></div>` : ""}`);
        const rv = c.querySelector(".exp-rev0"); if (rv) rv.onclick = () => ir(1);
        if (!st.status) { som("sorteado"); ctx.concluir("certo", `Sala ${at.sala} concluída! Siga para a próxima sala. 🗺️`); }
      };
      ctx.resolver = null;
      draw();
    },
    imprimir(at) { return at.k === "estacao" ? `<p><b>${esc(at.titulo)}</b> · ${esc(at.int && at.int.titulo || "")}</p>` : `<p>${esc(at.pergunta || at.titulo || "")}</p>`; },
    resumoResposta(at, st) { return at.k === "voto" ? (at.opcoes[st.voto] || {}).t || "" : st.status ? "✔" : ""; }
  };
})();

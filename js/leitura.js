/* ============================================================
   📖 LEITURA GUIADA — peças usadas pela 🎤 Aula ao vivo (js/palco.js) — Prof. Welington Laignier
   Desde a 🎤 Aula ao vivo, a leitura guiada (trechos, roleta de quem lê, pergunta relâmpago, palavra difícil)
   roda inteira no palco. Este arquivo ficou só com as peças que o palco usa:
     • trechos(aid, mid)  → o texto "💡 Para começar" da missão cortado em trechos curtos (slides) + termos
     • acharTermo / ligarPalavras → a palavra difícil destacada no trecho abre o significado
     • semTags / norm      → limpeza de texto
   04/12/2026 (P20 de docs/PROBLEMAS-DO-PAINEL.md): saíram as telas antigas da leitura guiada (iniciar, telão próprio,
   tela do aluno, controle do professor), que nenhum botão chamava mais. A versão completa fica no histórico do git
   (commit anterior a esta data) e em docs/PROBLEMAS-DO-PAINEL.md › P20.
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const semTags = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

  /* ---------- o texto dividido em trechos (~70 palavras; a ilustração vai junto com o bloco de antes) ---------- */
  const cacheT = {};
  async function trechos(aid, mid) {
    const k = aid + "|" + mid; if (cacheT[k]) return cacheT[k];
    const b = await P.leituraBase(aid, mid); if (!b) return (cacheT[k] = { lista: [], termos: [] });
    const filhos = [...b.el.children], grupos = []; let atual = [], pal = 0; const ALVO = 60;
    // a ilustração "pesa" como um parágrafo (ocupa a tela): assim cada trecho cabe sem a letra ficar miúda
    const conta = c => c.classList.contains("ilustracao") ? 40 : semTags(c.textContent).split(" ").filter(Boolean).length;
    filhos.forEach(c => { const w = conta(c); if (atual.length && w && pal + w > ALVO * 1.35 && pal >= ALVO * 0.45) { grupos.push(atual); atual = []; pal = 0; } atual.push(c); pal += w; });
    if (atual.length) grupos.push(atual);
    if (grupos.length > 1 && grupos[grupos.length - 1].reduce((t, c) => t + conta(c), 0) < 25) { const u = grupos.pop(); grupos[grupos.length - 1].push(...u); }
    return (cacheT[k] = { lista: grupos.map(g => g.map(x => x.outerHTML).join("")), termos: b.termos, titulo: b.titulo, icone: b.icone });
  }
  // palavra destacada → significado (os botões vêm do texto já pronto, sem o clique original)
  // se a palavra destacada não está no "O que significa?" desta missão, procura nas outras apostilas já carregadas
  const todosTermos = () => { const L = [], visto = new Set(), anda = o => { if (!o || typeof o !== "object" || visto.has(o)) return; visto.add(o); if (Array.isArray(o)) return o.forEach(anda); if (o.termo && o.def) L.push(o); Object.values(o).forEach(anda); }; anda(P.conteudo || {}); return L; };
  const acharTermo = (termos, txt) => achar1(termos, txt) || achar1(todosTermos(), txt);
  const achar1 = (termos, txt) => { const t = norm(txt); return (termos || []).find(y => norm(String(y.termo).replace(/\s*\(.*?\)\s*/g, " ")).startsWith(t) || t.startsWith(norm(String(y.termo).replace(/\s*\(.*?\)\s*/g, " ")))); };
  /* 👆 20/11/2026 (pedido do professor): na leitura guiada, a palavra difícil abre COM O CLIQUE DO PROFESSOR e aparece igual
     em todas as telas (alunos, telão e a do professor), como numa apresentação. O aluno não abre sozinho durante a leitura guiada;
     fora dela (estudo normal), cada aluno toca e abre a sua. modo: "prof" (cb = ao escolher) | "travado" (aluno na leitura guiada) */
  function ligarPalavras(raiz, termos, modo, cb) {
    raiz.querySelectorAll(".termo-link").forEach(b => { const x = acharTermo(termos, b.textContent);
      if (modo === "travado") { b.onclick = e => { e.preventDefault(); e.stopPropagation(); }; b.tabIndex = -1; b.classList.add("lg-so-prof"); b.title = "O professor vai abrir esta palavra para todos"; return; }
      if (modo === "prof") { b.title = "Clique para mostrar o significado na tela de TODOS"; b.onclick = e => { e.stopPropagation(); if (x) cb(x); }; return; }
      b.onclick = e => { e.stopPropagation(); if (!x) return; const d = h(`<dialog class="pp-dlg lg-def"><h2>📖 ${x.rotulo || esc(x.termo)}</h2>${P.termoImg ? P.termoImg(x.termo, x.rotulo) : ""}<p class="modal-def">${x.def}</p><form method="dialog" class="row-btns"><button class="btn btn-ok">👍 Entendi</button></form></dialog>`);
        document.body.appendChild(d); d.addEventListener("close", () => d.remove()); d.showModal(); }; });
  }
  P.leitura = { trechos, acharTermo, ligarPalavras, semTags, norm };
})();

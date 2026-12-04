/* ============================================================
   🎤 AULA AO VIVO (palco) — Prof. Welington Laignier (23/11/2026)
   Pedido do professor ("organizar essa bagunça"): um caminho só para o começo da aula.
     ▶️ Iniciar a aula → 🚦 Sala de espera (cada aluno, ao entrar, espera ali) →
     🎬 Vídeo em sincronia  OU  📖 Leitura guiada (troca quando quiser) →
     ✕ fechar o vídeo ou a leitura = TODOS voltam para a sala de espera →
     🏁 Largada: aí sim cada um vai para a missão, no próprio ritmo.
   FONTE ÚNICA DA VERDADE: um registro só diz em que momento a aula está (config/palco_<turma>) e TODA tela obedece
   (os alunos pelo Firebase; o projetor, no mesmo computador do professor, pelo BroadcastChannel, sem internet).
   Telas (escolha do professor, guardada no computador): "1 tela" (o projetor duplica o monitor: tudo aqui, comandos
   numa barra só dele e "👥 A turma" num botão flutuante) ou "2 telas" (projetor = janela só com o conteúdo e o vídeo
   com som; no monitor dele, metade é o slide e metade os comandos + a turma = modo apresentador). O Veyon não conta.
   A leitura é um SLIDE de tamanho fixo (1280 × 720) que só aumenta ou diminui: fica idêntico em todas as telas e o
   risco do pincel cai no mesmo lugar. Perguntas relâmpago são slides logo depois do trecho que explica a palavra;
   quando todos os que estão online respondem, a certa aparece sozinha com quem acertou e quem errou, para todos.
   Dados:
   - config/palco_<turma> (o professor grava): { dia, sessao, aid, mid, titulo, momento: "espera"|"video"|"leitura",
       vivoEm, on: {n, total}, video: { vid, titulo, estado: "play"|"pause"|"fim", pos, emMs },
       slide, leitor: {id, nome}|null, leu, termo: {t, slide}|null, perg: {slide, revelada, resp, total, certa,
       acertaram: [nomes], erraram: [nomes], semResp: [nomes]}, xp: {alunoId: pts}, lidos: {trecho: {id, nome}} }
   - progresso/<aluno>_palco (o aluno grava): { tipo: "palco", dia, sessao, momento, slide, ping, falhou, resp: {"<sessao>_<slide>": opção} }
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const hoje = () => (P.nuvem && P.nuvem.hoje ? P.nuvem.hoje() : new Date().toISOString().slice(0, 10));
  const db = () => P.nuvem.app(0).db;
  const L = () => P.leitura;
  const semTags = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const W = 1280, H = 720, XP_LEITOR = 10, XP_PERGUNTA = 5, VELHO = 3 * 60 * 1000;
  const BC = "BroadcastChannel" in window ? new BroadcastChannel("portal-palco") : null;
  const nomeCurto = n => String(n || "").split(" ").filter(Boolean).slice(0, 2).join(" ");
  const ms = v => v == null ? 0 : typeof v === "number" ? v : v.toMillis ? v.toMillis() : (v.seconds || 0) * 1000;

  /* ⏱️ relógio do servidor (o vídeo de cada computador anda pelo mesmo relógio) */
  let offset = 0, melhorRtt = Infinity;
  async function medir(ref, extra) { try { const t0 = Date.now(); await ref.set(Object.assign({ relogio: firebase.firestore.FieldValue.serverTimestamp() }, extra || {}), { merge: true });
    const t1 = Date.now(), sn = await ref.get(), srv = ms(sn.exists && sn.data().relogio); if (srv && t1 - t0 < melhorRtt) { melhorRtt = t1 - t0; offset = srv - (t0 + t1) / 2; } } catch (e) {} }
  const agora = () => Date.now() + offset;
  const esperado = v => !v ? 0 : v.estado === "play" ? (v.pos || 0) + Math.max(0, agora() - (v.emMs || agora())) / 1000 : (v.pos || 0);

  /* ▶️ API do YouTube (uma vez só) */
  let ytProm = null;
  function yt() { if (window.YT && window.YT.Player) return Promise.resolve(window.YT); if (ytProm) return ytProm;
    ytProm = new Promise(res => { const antes = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { try { antes && antes(); } catch (e) {} res(window.YT); };
      const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { ytProm = null; s.remove(); }; document.head.appendChild(s); });
    return ytProm; }

  /* ================= 📚 MATERIAL: trechos + perguntas como slides ================= */
  const cacheM = {};
  async function material(aid, mid, rev, cor) {
    if (cor && cor.aid && (cor.qs || []).length) { const kc = "cp|" + cor.aid + "|" + cor.qs.map(x => x.id).join(","); return cacheM[kc] || (cacheM[kc] = await materialCorrecao(cor)); }
    if (mid === "rv" && rev && rev.ms && rev.ms.length) { const kr = aid + "|rv|" + rev.ms.join(",") + "|" + (rev.n || 3); return cacheM[kr] || (cacheM[kr] = await materialRevisao(aid, rev)); }
    const k = aid + "|" + mid; if (cacheM[k]) return cacheM[k];
    const T = await L().trechos(aid, mid), slides = [], usados = new Set();
    T.lista.forEach((_, i) => { slides.push({ t: "trecho", i }); const q = perguntaDe(T, i, usados); if (q) slides.push({ t: "pergunta", i, q }); });
    return (cacheM[k] = { T, slides });
  }
  // a pergunta só cobra uma palavra que ACABOU de aparecer no trecho (regra do professor: só depois de terem visto o conteúdo)
  function perguntaDe(T, i, usados) {
    const termos = (T.termos || []).filter(t => t.termo && t.def); if (termos.length < 3) return null;
    const txt = " " + norm(semTags(T.lista[i] || "")).replace(/[^a-z0-9]+/g, " ") + " ", base = t => norm(String(t.termo).replace(/\s*\(.*?\)\s*/g, " ")).replace(/[^a-z0-9]+/g, " ").trim();
    const alvo = termos.find(t => base(t) && !usados.has(base(t)) && txt.includes(" " + base(t) + " ")); if (!alvo) return null; usados.add(base(alvo));
    const def = t => semTags(t.def).split(/\s+Onde (eu |fica|se |está|aparece)/)[0].replace(/[.:;]$/, "");
    const outras = termos.filter(t => t !== alvo && def(t) !== def(alvo)); if (outras.length < 2) return null;
    const s = i * 7 + 3, d1 = outras[s % outras.length], d2 = outras[(s + 3) % outras.length] === d1 ? outras[(s + 1) % outras.length] : outras[(s + 3) % outras.length];
    const ops = [def(alvo), def(d1), def(d2)], ordem = [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0]][i % 4];
    return { termo: semTags(alvo.termo), q: `O que significa “${semTags(alvo.termo)}”?`, ops: ordem.map(k => ops[k]), certa: ordem.indexOf(0) };
  }

  /* ================= 🚂 TREM DA REVISÃO (28/11/2026, ideia do professor) =================
     Na aula de Revisão ("rv"), a leitura guiada vira uma viagem de trem: cada missão que a turma viu é uma ESTAÇÃO.
     Estação: 🎬 o vídeo "Rev Mx" (P.videosRevisao, js/historia.js) → 🤔 perguntas daquela missão → próxima estação.
     As perguntas saem dos termos da missão ("O que significa…?"), NUNCA do banco da prova. Mesmos slides, sons e XP
     da leitura guiada. Missões = hoje_<turma>.revisa (o que a turma viu, pelo Diário). Controles na Aula ao vivo. */
  const vidsRevisao = aid => { const base = (P.apostila && P.apostila(aid) && P.apostila(aid).base) || aid, V = P.videosRevisao || {}; return V[base] || V[aid] || {}; };
  function perguntasEstacao(T, n, semente, i0) {
    const termos = (T.termos || []).filter(t => t.termo && t.def); if (termos.length < 3) return [];
    const def = t => semTags(t.def).split(/\s+Onde (eu |fica|se |está|aparece)/)[0].replace(/[.:;]$/, ""), out = [];
    for (let j = 0; j < termos.length && out.length < n; j++) { const alvo = termos[j], outras = termos.filter(t => t !== alvo && def(t) !== def(alvo)); if (outras.length < 2) continue;
      const s = (j + semente) * 7 + 3, d1 = outras[s % outras.length], d2 = outras[(s + 3) % outras.length] === d1 ? outras[(s + 1) % outras.length] : outras[(s + 3) % outras.length];
      const ops = [def(alvo), def(d1), def(d2)], ordem = [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0]][(j + semente) % 4];
      out.push({ t: "pergunta", i: i0 + j, q: { termo: semTags(alvo.termo), q: `O que significa “${semTags(alvo.termo)}”?`, ops: ordem.map(k => ops[k]), certa: ordem.indexOf(0) } }); }
    return out; }
  async function materialRevisao(aid, rev) {
    const V = vidsRevisao(aid), slides = [], termos = [];
    if (V.abertura) slides.push({ t: "estacao", m: "abertura", vid: V.abertura, titulo: "" });
    for (const [k, m] of rev.ms.entries()) { const T = await L().trechos(aid, m); (T.termos || []).forEach(x => termos.push(x));
      slides.push({ t: "estacao", m, vid: V[m] || null, titulo: semTags(T.titulo || m), icone: T.icone || "", num: k + 1 });
      perguntasEstacao(T, rev.n || 3, k, (k + 1) * 100).forEach(q => slides.push(Object.assign(q, { m, num: k + 1 }))); }
    slides.push({ t: "estacao", m: "fim", titulo: "" });
    return { T: { lista: [], termos, titulo: "Trem da Revisão", icone: "🚂" }, slides, rev: true, nEst: rev.ms.length };
  }

  /* ================= ⚔️ REVANCHE DA PROVA (correção comentada, 29/11/2026, pedido e aprovado pelo professor) =================
     Mundo próprio (Regra 0: cada trabalho, um mundo novo): a prova foi a 1ª partida; na aula seguinte, a turma tem a REVANCHE,
     no estilo fliperama 8 bits. Cada questão é um ROUND (as que a turma mais errou primeiro): 🔦 a pista clareia a questão SEM
     entregar a resposta (andaime) → cada aluno responde de novo na tela dele (vale XP) → revela: a certa em verde, o 💡 porquê
     e o placar SEM nomes "Na prova: X% → Na revanche: Y%". Só na tela de cada aluno: o resultado dele (feedback formativo).
     d.cor = { aid, qs: [{ id, ac, n }], rev (revanche ligada), pistas } — só números da turma, nunca nomes. */
  function embaralharOps(id, ops) { if (ops.length <= 2) return ops.slice(); let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const a = ops.slice(); for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  async function materialCorrecao(cor) {
    if (P.prova && P.prova.carregar) await P.prova.carregar(cor.aid).catch(() => null);
    const Pv = (P.provas || {})[cor.aid] || { questoes: [] }, exps = P.boletim && P.boletim.explicacoes ? await P.boletim.explicacoes(cor.aid).catch(() => ({})) : {};
    const abre = (k, c) => c && exps[k] && P.boletim && P.boletim.abrir ? P.boletim.abrir(cor.aid, k, c, exps[k]) : "";
    const slides = [{ t: "cp", k: "abertura" }];
    cor.qs.forEach(x => { const q = Pv.questoes.find(y => y.id === x.id); if (!q) return;
      const certa = q.opcoes.find(o => P.provaHash(cor.aid, q.id, o) === q.h) || "", ops = embaralharOps(q.id, q.opcoes);
      slides.push({ t: "cp", k: "q", id: q.id, num: slides.length, vf: q.tipo === "vf", p: q.p, ops, certa, iCerta: ops.indexOf(certa), exp: abre(q.id, certa), pista: abre(q.id + "#pista", certa), ac: x.ac || 0, n: x.n || 0 }); });
    slides.push({ t: "cp", k: "fim" });
    return { T: { lista: [], termos: [], titulo: "Revanche da Prova", icone: "⚔️" }, slides, cor: true, nQ: slides.length - 2 };
  }
  const pctTxt = (a, n) => n ? Math.round(100 * a / n) + "%" : "–";
  function mapaRounds(d, M) { const sl = M.slides[d.slide || 0] || {}, atual = sl.k === "q" ? sl.num : sl.k === "fim" ? M.nQ + 1 : 0, res = d.rounds || {};
    return `<b class="pc-mapa pc-mapa-rv">${M.slides.filter(x => x.k === "q").map(x => `<span class="${x.num < atual ? "feita" : x.num === atual ? "aqui" : ""}">${x.num === atual ? "⚔️" : ""}R${x.num}${x.num < atual ? (res[x.num] ? " 🏆" : " ✔") : ""}</span>`).join("<i>━</i>")}<i>━</i><span class="${sl.k === "fim" ? "aqui" : ""}">🏁</span></b>`; }
  function slideCorrecao(d, M, quem, minha) {
    const sl = M.slides[d.slide || 0], rv = !!(d.cor && d.cor.rev), mi = minha || {}, meus = mi.meus || [];
    if (sl.k !== "q") { const fim = sl.k === "fim", melhorou = Object.values(d.rounds || {}).filter(Boolean).length;
      return `${cab(d, M)}<div class="pc-est pc-rv-tela${fim ? " fim" : ""}"><p class="pc-est-trem pc-rv-ic">${fim ? "🏆" : "⚔️"}</p><h2 class="pc-rv-tit">${fim ? "FIM DA REVANCHE!" : "REVANCHE DA PROVA"}</h2>
        <p class="pc-est-t">${fim ? (rv ? `A turma foi melhor do que na prova em <b>${melhorou}</b> de ${M.nQ} rounds!` : "Ficou alguma dúvida? Pergunte ao professor.") : `A prova foi a 1ª partida. Agora é a revanche: <b>${M.nQ} rounds</b>, começando pelas questões que mais derrubaram a turma.`}</p>
        <p class="pc-est-info">${fim ? "📒 A sua prova corrigida também está no seu Boletim." : rv ? "🔦 Em cada round vem uma pista. Leia com atenção e responda na sua tela: quem acertar ganha XP!" : "Pense em cada uma antes de ver a resposta."}</p></div>`; }
    const rev = !!(d.perg && d.perg.slide === d.slide && d.perg.revelada), g = rev ? d.perg : (d.perg && d.perg.slide === d.slide ? d.perg : null), resp = mi.resp;
    const um = meus.length === 1 ? meus[0] : null, podeTocar = quem === "aluno" && rv && !rev && resp == null;
    const ops = sl.ops.map((o, k) => { const marcadoProva = !rv && rev && um && um.marcou === o, minhaR = rv && resp === k;
      return `<${podeTocar ? "button type=\"button\"" : "div"} class="pc-op${rev && k === sl.iCerta ? " certa" : ""}${rev && ((minhaR && k !== sl.iCerta) || (marcadoProva && o !== sl.certa)) ? " errada" : ""}${minhaR || marcadoProva ? " minha" : ""}" data-op="${k}"><span>${"ABCD"[k]}</span>${esc(o)}</${podeTocar ? "button" : "div"}>`; }).join("");
    const pista = d.cor && d.cor.pistas !== false && sl.pista && !rev ? `<p class="pc-rv-pista">🔦 <b>Pista:</b> ${esc(sl.pista)}</p>` : "";
    let rodape = "";
    if (!rev) {
      if (quem === "aluno") rodape = `<p class="pc-info">${rv ? (resp != null ? "✔ Resposta enviada! Espere a turma…" : "👆 Toque na resposta certa") : meus.some(x => x.caiu) ? "🤔 Esta questão caiu na sua prova. Qual é a certa?" : "🤔 Pense: qual é a certa?"}</p>`;
      else rodape = `<p class="pc-info">${rv ? `✋ Responderam: <b>${(g && g.resp) || 0}</b> de ${(g && g.total) || 0} · ` : ""}📊 Na prova, esta questão caiu para <b>${sl.n}</b> aluno${sl.n === 1 ? "" : "s"}.</p>`;
    } else {
      const acertou = resp != null && resp === sl.iCerta;
      const linha = x => { const naProva = x.caiu && x.marcou === sl.certa;
        if (rv) { if (resp == null) return `<p class="pc-meu sem">⏰ Você não respondeu a tempo. Veja a explicação 👇</p>`;
          if (acertou) return x.caiu && naProva ? `<p class="pc-meu ok">🏆 Parabéns, você acertou de novo! <b>+${XP_PERGUNTA} XP</b></p>` : x.caiu ? `<p class="pc-meu ok">🎉 Viu? Com um pouquinho mais de atenção, você acertou! <b>+${XP_PERGUNTA} XP</b></p>` : `<p class="pc-meu ok">✅ Você acertou! <b>+${XP_PERGUNTA} XP</b></p>`;
          return `<p class="pc-meu no">🔎 Um pouquinho mais de atenção: veja a explicação 👇</p>`; }
        return !x.caiu ? `<p class="pc-meu sem">👀 Esta questão não caiu na sua prova.</p>` : x.marcou == null ? `<p class="pc-meu sem">⬜ Você deixou em branco na prova.</p>`
          : naProva ? `<p class="pc-meu ok">✅ Na prova, você acertou esta!</p>` : `<p class="pc-meu no">❌ Na prova, você marcou: <b>${esc(x.marcou)}</b></p>`; };
      const placar = rv && g ? `<p class="pc-rv-placar">📊 Na prova: <b>${pctTxt(sl.ac, sl.n)}</b> <span>→</span> Na revanche: <b class="${g.n && g.ac / g.n > (sl.n ? sl.ac / sl.n : 0) ? "subiu" : ""}">${pctTxt(g.ac || 0, g.n || 0)}</b>${g.n && sl.n && g.ac / g.n > sl.ac / sl.n ? " 🏆" : ""}</p>` : `<p class="pc-cp-pct">📊 <b>${pctTxt(sl.ac, sl.n)}</b> da turma acertou na prova <small>(${sl.ac} de ${sl.n})</small></p>`;
      rodape = `${quem === "aluno" ? (rv ? linha(meus[0] || { caiu: false }) : meus.map(linha).join("")) : ""}${sl.exp ? `<p class="pc-cp-exp">💡 ${esc(sl.exp)}</p>` : ""}${placar}`; }
    return `${cab(d, M)}<div class="pc-perg pc-cp"><p class="pc-perg-faixa">⚔️ ROUND ${sl.num} DE ${M.nQ}</p><h2>${sl.vf ? "<small>Verdadeiro ou falso:</small> " : ""}${esc(sl.p)}</h2>${pista}<div class="pc-ops">${ops}</div>${rodape}</div>`;
  }

  /* ================= 🖼️ O SLIDE (igual para aluno, projetor e professor) ================= */
  function cab(d, M, extra) { const sl = M.slides[d.slide || 0] || {}, nT = M.T.lista.length;
    const pos = extra || (sl.t === "pergunta" ? (M.rev ? `🤔 Pergunta · Estação ${sl.num} de ${M.nEst}` : "🤔 Pergunta relâmpago") : sl.t === "estacao" ? (sl.num ? `Estação ${sl.num} de ${M.nEst}` : "") : `Trecho ${(sl.i || 0) + 1} de ${nT}`);
    if (M.cor) return `<div class="pc-cab pc-cab-trem pc-cab-rv"><span class="pc-selo">⚔️ Revanche</span>${mapaRounds(d, M)}<span class="pc-pos">${sl.k === "q" ? `Round ${sl.num} de ${M.nQ}` : sl.k === "fim" ? "🏆 fim" : "🎮 começo"}</span></div>`;
    if (M.rev) return `<div class="pc-cab pc-cab-trem"><span class="pc-selo">🚂 Revisão</span>${mapaViagem(d, M)}<span class="pc-pos">${extra || momentoTrem(d, M)}</span></div>`;
    return `<div class="pc-cab"><span class="pc-selo">📖 Leitura guiada</span><b>${esc(M.T.icone || "")} ${esc(semTags(M.T.titulo || ""))}</b><span class="pc-pos">${pos}</span></div>`; }
  /* 🗺️ "Você está aqui" do Trem (28/11/2026, pedido do professor: uma linha só, sem ocupar espaço):
     M1 ✅ ━ 🚂 M2 ━ M3 ━ 🏁 + o momento ("🤔 pergunta 2 de 3"). Mesma linha no aluno, no projetor e no professor. */
  function mapaViagem(d, M) { const sl = M.slides[d.slide || 0] || {}, ests = M.slides.filter(x => x.t === "estacao" && x.num), atual = sl.num || (sl.m === "fim" ? ests.length + 1 : 0);
    return `<b class="pc-mapa">${ests.map(e => `<span class="${e.num < atual ? "feita" : e.num === atual ? "aqui" : ""}">${e.num === atual ? "🚂 " : ""}${esc(e.m.toUpperCase())}${e.num < atual ? " ✅" : ""}</span>`).join("<i>━</i>")}<i>━</i><span class="${sl.m === "fim" ? "aqui" : ""}">🏁</span></b>`; }
  function momentoTrem(d, M) { const sl = M.slides[d.slide || 0] || {};
    if (sl.t === "pergunta") { const da = M.slides.filter(x => x.t === "pergunta" && x.num === sl.num), j = da.indexOf(sl) + 1; return `🤔 pergunta ${j} de ${da.length}`; }
    return sl.m === "fim" ? "🏁 fim da viagem" : sl.m === "abertura" ? "🎬 abertura" : `Estação ${sl.num} de ${M.nEst}`; }
  function slideHTML(d, M, quem, minha) {   // quem: "aluno" | "telao" | "prof"
    if (d.momento === "espera") { const o = d.on || {};
      return `<div class="pc-espera">${d.aviso ? `<p class="pc-aviso-semana">${esc(d.aviso)}</p>` : ""}<p class="pc-grande">🚦</p><h2>A aula já vai começar!</h2>${quem !== "aluno" && o.total ? `<p class="pc-esp-num">👥 <b>${o.n || 0}</b> de ${o.total} alunos já entraram</p>` : ""}<p class="pc-marca">💻 Aula de Informática com o Prof. Welington Laignier</p></div>`; }
    if (d.momento === "video") return `<div class="pc-espera"><p class="pc-grande">🎬</p><h2>Agora vamos ver um vídeo</h2>${quem === "aluno" ? "" : `<p>${esc(d.video && d.video.titulo || "")}</p>`}</div>`;
    const sl = M.slides[d.slide || 0]; if (!sl) return `<div class="pc-espera"><h2>📖</h2></div>`;
    if (sl.t === "cp") return slideCorrecao(d, M, quem, minha);
    if (sl.t === "estacao") { const fim = sl.m === "fim", ab = sl.m === "abertura";
      return `${cab(d, M)}<div class="pc-est${fim ? " fim" : ""}"><p class="pc-est-trem">${fim ? "🏁" : "🚂"}</p><h2>${fim ? "Fim da viagem!" : ab ? "Todos a bordo: começa a viagem!" : `Estação Missão ${esc(sl.m.slice(1))}`}</h2>${!fim && !ab ? `<p class="pc-est-t">${esc(sl.icone)} ${esc(sl.titulo)}</p>` : ""}
        <p class="pc-est-info">${fim ? "Agora é a sua vez: as atividades da revisão!" : ab ? "🎬 Primeiro, a abertura da viagem." : sl.vid ? "🎬 Primeiro o vídeo da estação, depois as perguntas." : "🤔 Vamos às perguntas desta estação."}</p></div>`; }
    if (sl.t === "pergunta") {
      const q = sl.q, g = d.perg && d.perg.slide === d.slide ? d.perg : null, rev = !!(g && g.revelada);
      const ops = q.ops.map((o, k) => `<button type="button" class="pc-op${rev && k === q.certa ? " certa" : ""}${rev && minha === k && k !== q.certa ? " errada" : ""}${minha === k ? " minha" : ""}" data-op="${k}" ${quem !== "aluno" || rev || minha != null ? "disabled" : ""}><span>${"ABC"[k]}</span>${esc(o)}</button>`).join("");
      let rodape = "";
      if (rev) { const lst = (t, arr, cls) => `<div class="pc-res ${cls}"><b>${t} (${arr.length})</b><p>${arr.length ? arr.map(n => `<span>${esc(n)}</span>`).join("") : "<i>ninguém</i>"}</p></div>`;
        rodape = `${quem === "aluno" && minha != null ? `<p class="pc-meu ${minha === q.certa ? "ok" : "no"}">${minha === q.certa ? `✅ Você acertou! <b>+${XP_PERGUNTA} XP</b>` : "❌ Não foi dessa vez: veja a certa em verde"}</p>` : quem === "aluno" ? `<p class="pc-meu no">⏰ Você não respondeu a tempo</p>` : ""}
          <div class="pc-resultado">${lst("✅ Acertaram", g.acertaram || [], "ok")}${lst("❌ Erraram", g.erraram || [], "no")}${(g.semResp || []).length ? lst("⏰ Não responderam", g.semResp, "sem") : ""}</div>`; }
      else rodape = quem === "aluno" ? `<p class="pc-info">${minha != null ? "✔ Resposta enviada! Espere todos responderem…" : "👆 Toque na resposta certa"}</p>` : `<p class="pc-info">✋ Responderam: <b>${(g && g.resp) || 0}</b> de ${(g && g.total) || 0}</p>`;
      return `${cab(d, M)}<div class="pc-perg"><p class="pc-perg-faixa">🤔 PERGUNTA!</p><h2>${esc(q.q)}</h2><div class="pc-ops">${ops}</div>${rodape}</div>`;
    }
    const souEu = quem === "aluno" && d.leitor && (minha === "eu");
    const faixa = d.leitor ? (souEu ? `<div class="pc-leitor eu">🎤 <b>É a sua vez de ler!</b></div>` : `<div class="pc-leitor">📖 Lendo agora: <b>${esc(d.leitor.nome)}</b>${d.leu ? " ✔" : ""}${d.leitor.maestra ? ` <span class="pc-maestra">🌟 escolha de ${esc(String(d.leitor.maestra.nome || "").split(" ")[0])}</span>` : ""}</div>`) : `<div class="pc-leitor sem">🎡 Quem vai ler?</div>`;
    let termo = "";
    if (d.termo && d.termo.slide === d.slide) { const x = L().acharTermo(M.T.termos, d.termo.t) || { termo: d.termo.t, def: "" };
      termo = `<div class="pc-termo"><div class="pc-termo-cx"><p class="pc-termo-sup">📖 Palavra difícil</p><h2>${x.rotulo || esc(x.termo)}</h2>${P.termoImg ? P.termoImg(x.termo, x.rotulo) : ""}<p class="modal-def">${x.def || ""}</p>${quem === "prof" ? `<button type="button" class="btn btn-ok pc-termo-x">✕ Fechar para todos</button>` : `<p class="pc-termo-pe">👀 O professor abriu esta palavra para todos</p>`}</div></div>`; }
    return `${cab(d, M)}${faixa}<div class="pc-txt leitura">${M.T.lista[sl.i] || ""}</div>${termo}`;
  }
  // a letra diminui até o trecho caber no slide (tudo em px do slide: o resultado é igual em qualquer tela)
  function encaixar(st) { const pg = st && st.querySelector(".pc-perg");
    if (pg) { let f = 30, n = 0; pg.style.fontSize = f + "px"; while (pg.scrollHeight > pg.clientHeight + 2 && f > 16 && n++ < 30) { f -= 1; pg.style.fontSize = f + "px"; } return; }
    const box = st && st.querySelector(".pc-txt"); if (!box) return;
    let f = 34; const ims = [...box.querySelectorAll(".ilustracao svg, .ilustracao img, img")]; let mh = 330;
    const aplica = () => { box.style.fontSize = f + "px"; ims.forEach(x => { x.style.maxHeight = mh + "px"; x.style.width = "auto"; x.style.maxWidth = "100%"; }); };
    aplica(); let n = 0;
    while (box.scrollHeight > box.clientHeight + 2 && n++ < 60) { if (f > 26) f -= 1; else if (ims.length && mh > 170) mh -= 15; else if (f > 18) f -= 1; else break; aplica(); } }
  // o slide de 1280 × 720 se encaixa (aumenta ou diminui) na caixa que o recebe, centralizado
  function escalar(host, st) { const r = host.getBoundingClientRect(); if (!r.width || !r.height) return; const k = Math.min(r.width / W, r.height / H);
    st.style.transform = `scale(${k})`; st.style.left = ((r.width - W * k) / 2) + "px"; st.style.top = ((r.height - H * k) / 2) + "px"; }
  function montarPalco(host) { host.classList.add("pc-host"); const st = h(`<div class="pc-stage"></div>`); host.appendChild(st);
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => escalar(host, st)) : null; ro ? ro.observe(host) : addEventListener("resize", () => escalar(host, st)); escalar(host, st); return st; }
  function pintarSlide(st, d, M, quem, minha) { st.innerHTML = slideHTML(d, M, quem, minha); encaixar(st);
    st.querySelectorAll("img").forEach(im => { if (!im.complete) im.addEventListener("load", () => encaixar(st), { once: true }); }); }

  /* ================= 👩‍🎓 ALUNO ================= */
  const A = { docs: {}, unsubs: [], turma: null, cx: null, st: null, chave: "", player: null, vid: null, iv: null, vigia: null, pronto: false, hb: null, receb: {}, resp: {}, lousaU: [] };
  const sessaoAluno = () => P.sess && P.sess.get && P.sess.get();
  const provasCache = {};
  function provaDoAluno(id, aid) { const k = id + "_" + aid + "_1"; if (!(k in provasCache)) provasCache[k] = db().collection("provas").doc(k).get().then(x => x.exists ? x.data() : null).catch(() => null); return provasCache[k]; }
  function ativoAluno() {
    const s = sessaoAluno(); if (!s || !s.nuvem || /^#\/(painel|prova|telao)/.test(location.hash)) return null;
    for (const [t, d] of Object.entries(A.docs)) if (d && d.dia === hoje() && d.sessao && (d.momento === "video" || d.momento === "leitura") && Date.now() - (A.receb[t] || 0) < VELHO) return Object.assign({ turmaAula: t }, d);
    return null;
  }
  function gravarAluno(extra) { const s = sessaoAluno(), d = ativoAluno(); if (!s || !d) return;
    (s.alunoIds || []).forEach((id, i) => { try { P.nuvem.app(i).db.collection("progresso").doc(id + "_palco").set(Object.assign({ alunoId: id, turma: s.turma, tipo: "palco", sala: d.turmaAula, dia: hoje(), sessao: d.sessao, momento: d.momento, slide: d.slide || 0, ping: Date.now() }, extra || {}), { merge: true }).catch(() => {}); } catch (e) {} }); }
  let avTm = null;
  function avisoAluno() { if (!A.cx) return; let a = A.cx.querySelector(".pc-so-olhe"); if (!a) { a = h(`<div class="pc-so-olhe">👀 Só acompanhe: quem comanda é o professor</div>`); A.cx.appendChild(a); }
    a.classList.add("on"); clearTimeout(avTm); avTm = setTimeout(() => a.classList.remove("on"), 1800); }
  document.addEventListener("keydown", e => { if (A.cx && A.cx.isConnected && e.key !== "Escape") { e.preventDefault(); e.stopPropagation(); } }, true);
  function fecharAluno() {
    clearInterval(A.iv); clearInterval(A.hb); clearTimeout(A.vigia); A.iv = A.hb = null; try { A.player && A.player.destroy && A.player.destroy(); } catch (e) {} A.player = null; A.vid = null; A.pronto = false;
    if (P.lousa && P.lousa.receberEspelho) P.lousa.receberEspelho(null, () => null);
    if (A.cx) { A.cx.remove(); A.cx = null; A.st = null; } A.chave = ""; document.body.classList.remove("pc-travado"); P.leituraAtiva = false;
  }
  async function atualizarAluno() {
    const d = ativoAluno(); if (!d) return fecharAluno();
    const s = sessaoAluno();
    if (!A.cx || !A.cx.isConnected) { A.cx = h(`<div class="pc-aluno" role="dialog" aria-label="Aula ao vivo"><div class="pc-barra-al"><span class="pc-vivo">● AO VIVO</span><span class="pc-al-txt"></span></div><div class="pc-area"><div class="pc-video" hidden></div><div class="pc-falha" hidden></div></div></div>`);
      document.body.appendChild(A.cx); A.st = montarPalco(A.cx.querySelector(".pc-area"));
      A.cx.addEventListener("contextmenu", e => e.preventDefault());
      // 🔒 o aluno não mexe em nada: cliques fora das respostas da pergunta só mostram um aviso; teclas não fazem nada
      A.cx.addEventListener("pointerdown", e => { if (e.target.closest(".pc-op:not(:disabled), .pc-falha button")) return; e.preventDefault(); e.stopPropagation(); avisoAluno(); }, true);
      const s0 = sessaoAluno(); medir(P.nuvem.app(0).db.collection("progresso").doc(s0.alunoIds[0] + "_palco"), { alunoId: s0.alunoIds[0], turma: s0.turma, tipo: "palco" });
      clearInterval(A.hb); A.hb = setInterval(() => gravarAluno({}), 15000); }
    document.body.classList.add("pc-travado"); P.leituraAtiva = d.momento === "leitura";
    const meusPts = (d.rev || d.cor) ? (s.alunoIds || []).reduce((a, id) => a + ((d.xp || {})[id] || 0), 0) : 0;   // ⭐ 28/11/2026: no Trem, os pontos do aluno na mesma barra (uma linha só)
    A.cx.querySelector(".pc-al-txt").innerHTML = (d.momento === "video" ? "<b>📺 Vídeo da turma</b>" : d.cor && d.momento === "leitura" ? "<b>⚔️ Revanche da Prova</b>" : d.rev ? "<b>🚂 Trem da Revisão</b>" : "<b>📖 Leitura guiada</b>") + (d.cor && d.cor.rev && d.momento === "leitura" ? ` <span class="pc-al-pts">⭐ seus pontos na revanche: <b>${meusPts}</b></span>` : d.rev ? ` <span class="pc-al-pts">⭐ seus pontos na revisão: <b>${meusPts}</b></span>` : "");
    const vbox = A.cx.querySelector(".pc-video");
    if (d.momento === "video") { A.st.hidden = true; vbox.hidden = false; await videoAluno(d, vbox); }
    else { if (A.player) { try { A.player.destroy(); } catch (e) {} A.player = null; A.vid = null; clearInterval(A.iv); clearTimeout(A.vigia); vbox.innerHTML = ""; }
      vbox.hidden = true; A.cx.querySelector(".pc-falha").hidden = true; A.st.hidden = false; await leituraAluno(d, s); }
    if (P.vinheta) { const vn = d.vinheta; if (vn && vn.tipo === d.momento) P.vinheta.mostrar(A.cx, vn, agora, { som: false }); else P.vinheta.parar(A.cx); }   // 🎬📖 vinhetinha (sem som: os PCs dos alunos não têm áudio)
    gravarAluno({});
  }
  /* 🌟 MODO HELENA NA LEITURA GUIADA (27/11/2026, aprovado pelo professor: "tudo A")
     Montado sozinho a partir das palavras difíceis da missão que têm figura ou foto (dados/termos-imagens.js), então vale
     para todas as missões de todos os anos sem escrever nada à mão:
     - TRECHO: logo abaixo do texto, o 🌟 cartão com a figura e a palavra grande (a primeira palavra difícil do trecho que tem figura).
     - PERGUNTA RELÂMPAGO: primeiro a vez do aluno do Modo Helena — "Qual figura mostra “<palavra>”?" com 3 figuras
       (a certa e duas de outras palavras da missão). Errou: a certa brilha e ele tenta de novo (vale metade: 3 XP em vez de 5).
       Em dupla, o colega lê a pergunta para ele e depois responde a pergunta normal na vez dele.
     - Sem figura para aquela palavra: ele responde a pergunta normal (com o colega lendo, se estiver em dupla). */
  const temImg = t => !!(P.termoImg && P.termoImg(t));
  const baseT = t => norm(String(t || "").replace(/<[^>]+>/g, "").replace(/\s*\(.*?\)\s*/g, " ")).replace(/[^a-z0-9]+/g, " ").trim();
  function hzCartao(M, i) { const txt = " " + norm(semTags(M.T.lista[i] || "")).replace(/[^a-z0-9]+/g, " ") + " ";
    return (M.T.termos || []).find(t => t.termo && baseT(t.termo) && txt.includes(" " + baseT(t.termo) + " ") && temImg(t.termo)) || null; }
  function hzPergunta(M, sl) {
    const com = (M.T.termos || []).filter(t => t.termo && temImg(t.termo)), alvo = com.find(t => baseT(t.termo) === baseT(sl.q.termo)); if (!alvo) return null;
    const vistos = new Set([P.termoImg(alvo.termo)]), outras = com.filter(t => { const im = P.termoImg(t.termo); if (t === alvo || vistos.has(im)) return false; vistos.add(im); return true; });
    if (outras.length < 2) return null;
    const s0 = sl.i * 5 + 1, d1 = outras[s0 % outras.length], d2 = outras[(s0 + 2) % outras.length] === d1 ? outras[(s0 + 1) % outras.length] : outras[(s0 + 2) % outras.length];
    const ordem = [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0]][sl.i % 4], ops = [alvo, d1, d2];
    return { termo: semTags(alvo.termo), ops: ordem.map(k => ops[k]), certa: ordem.indexOf(0) };
  }
  const gravarUm = (i, extra) => { const s = sessaoAluno(), d = ativoAluno(); if (!s || !d) return; const id = (s.alunoIds || [])[i]; if (!id) return;
    try { P.nuvem.app(i).db.collection("progresso").doc(id + "_palco").set(Object.assign({ alunoId: id, turma: s.turma, tipo: "palco", sala: d.turmaAula, dia: hoje(), sessao: d.sessao, momento: d.momento, slide: d.slide || 0, ping: Date.now() }, extra), { merge: true }).catch(() => {}); } catch (e) {} };
  A.hz = {};
  async function leituraAluno(d, s) {
    const M = await material(d.aid, d.mid, d.rev, d.cor); if (!M.slides.length) return;
    const sl = M.slides[d.slide || 0] || {}, meus = s.alunoIds || [], kResp = d.sessao + "_" + (d.slide || 0);
    if (sl.t === "cp") {   // ⚔️ revanche: o resultado de cada aluno, só na tela dele
      const meusCp = sl.k === "q" ? await Promise.all(meus.map(async (id, j) => { const pv = await provaDoAluno(id, d.cor.aid); const caiu = !!(pv && ((pv.qs || []).includes(sl.id) || (pv.respostas || {})[sl.id] != null));
        return { nome: String((s.nomes || [])[j] || "").split(" ")[0], caiu, marcou: caiu ? ((pv.respostas || {})[sl.id] ?? null) : null }; })) : [];
      const minhaCp = { meus: meusCp, resp: A.resp[kResp] };
      const chaveCp = JSON.stringify([d.momento, d.slide, d.perg && d.perg.slide === d.slide ? [d.perg.revelada, d.perg.ac, d.perg.n] : 0, minhaCp, d.cor.qs.length, d.cor.rev, d.cor.pistas]);
      if (chaveCp === A.chave) return; A.chave = chaveCp; pintarSlide(A.st, d, M, "aluno", minhaCp);
      A.st.querySelectorAll("button.pc-op").forEach(b => b.onclick = () => { if (A.resp[kResp] != null) return; A.resp[kResp] = +b.dataset.op; gravarAluno({ resp: { [kResp]: +b.dataset.op } }); A.chave = ""; leituraAluno(d, s); });
      return; }
    const hz = P.helena && P.helena.estado ? await P.helena.estado(s).catch(() => null) : null;
    const minha = sl.t === "pergunta" ? A.resp[kResp] : (d.leitor && meus.includes(d.leitor.id) ? "eu" : null);
    const rev = !!(d.perg && d.perg.slide === d.slide && d.perg.revelada);
    const chave = JSON.stringify([d.momento, d.slide, d.leitor, d.leu, d.termo, d.perg && d.perg.slide === d.slide ? d.perg.revelada : 0, minha, d.aid, d.mid, hz ? A.hz[kResp] || 0 : 0]);
    if (chave === A.chave) return; A.chave = chave;
    pintarSlide(A.st, d, M, "aluno", minha);
    if (L().ligarPalavras) L().ligarPalavras(A.st, M.T.termos, "travado");
    const responder = k => { if (A.resp[kResp] != null) return; A.resp[kResp] = k;
      const z = hz && A.hz[kResp]; if (z && z.fase === "colega") meus.forEach((_, j) => { if (j !== hz.idx) gravarUm(j, { resp: { [kResp]: k } }); }); else gravarAluno({ resp: { [kResp]: k } });
      A.chave = ""; leituraAluno(d, s); };
    A.st.querySelectorAll(".pc-op").forEach(b => b.onclick = () => responder(+b.dataset.op));
    if (!hz) return;
    const nome = esc(hz.nome), colega = hz.dupla ? esc(hz.colega) : "";
    // 🌟 trecho: o cartão com a figura
    if (sl.t === "trecho") { const t = hzCartao(M, sl.i), box = A.st.querySelector(".pc-txt"); if (!t || !box) return;
      box.insertAdjacentHTML("beforeend", `<div class="pc-hz-cartao"><div class="pc-hz-fig">${P.termoImg(t.termo)}</div><div><span class="pc-hz-tag">🌟 Para ${nome}</span><p class="pc-hz-pal">${esc(semTags(t.termo))}</p></div></div>`);
      encaixar(A.st); A.st.querySelectorAll("img").forEach(im => { if (!im.complete) im.addEventListener("load", () => encaixar(A.st), { once: true }); }); return; }
    const pg = A.st.querySelector(".pc-perg"); if (sl.t !== "pergunta" || rev || !pg) return;
    if (A.resp[kResp] != null) { if ((A.hz[kResp] || {}).feito === "ok") pg.insertAdjacentHTML("afterbegin", `<p class="pc-hz-festa">🎉 Muito bem, ${nome}! Você acertou a figura.</p>`); return; }
    const z = A.hz[kResp] = A.hz[kResp] || { fase: "hz", erros: [] }, fq = hzPergunta(M, sl);
    if (z.fase === "hz") {
      const dica = hz.dupla ? `<p class="pc-hz-dica">👧🧒 <b>${colega}</b>, leia a pergunta para ${nome} e deixe que ${nome} escolha a resposta. Se precisar, pode apontar, mas quem toca é ${nome}.</p>` : "";
      if (!fq) {   // sem figura: a pergunta normal, na vez dele
        pg.insertAdjacentHTML("afterbegin", `<p class="pc-hz-vez">🌟 Sua vez, ${nome}!</p>${dica}`);
        A.st.querySelectorAll(".pc-op").forEach(b => b.onclick = () => { const k = +b.dataset.op;
          if (hz.dupla) { gravarUm(hz.idx, { resp: { [kResp]: k } }); z.fase = "colega"; z.feito = k === sl.q.certa ? "ok" : "no"; A.chave = ""; leituraAluno(d, s); } else responder(k); });
        encaixar(A.st); return; }
      pg.innerHTML = `<p class="pc-hz-vez">🌟 Sua vez, ${nome}!</p>${dica}<h2>Qual figura mostra “${esc(fq.termo)}”?</h2>
        <div class="pc-hz-ops">${fq.ops.map((t, k) => `<button type="button" class="pc-op pc-hz-op${z.erros.includes(k) ? " errada" : ""}${z.erros.length && k === fq.certa ? " brilha" : ""}" data-op="${k}" aria-label="Figura ${k + 1}" ${z.erros.includes(k) ? "disabled" : ""}>${P.termoImg(t.termo)}</button>`).join("")}</div>
        <p class="pc-info">${z.erros.length ? "Quase! A figura certa está brilhando: toque nela 😉" : "👆 Toque na figura certa"}</p>`;
      pg.style.fontSize = "";
      pg.querySelectorAll(".pc-hz-op").forEach(b => b.onclick = () => { const k = +b.dataset.op;
        if (k !== fq.certa) { if (!z.erros.includes(k)) z.erros.push(k); A.chave = ""; leituraAluno(d, s); return; }
        const meia = z.erros.length > 0, rr = { resp: { [kResp]: sl.q.certa } }; if (meia) rr.hzMeia = { [kResp]: 1 };
        z.feito = "ok";
        if (hz.dupla) { gravarUm(hz.idx, rr); z.fase = "colega"; A.chave = ""; leituraAluno(d, s); }
        else { A.resp[kResp] = sl.q.certa; gravarAluno(rr); z.fase = "fim"; A.chave = ""; leituraAluno(d, s); } });
      return; }
    if (z.fase === "colega") {
      pg.insertAdjacentHTML("afterbegin", `${z.feito === "ok" ? `<p class="pc-hz-festa">🎉 Muito bem, ${nome}!</p>` : ""}<p class="pc-hz-vez colega">👉 Agora é a vez de ${colega}: responda a pergunta.</p>`);
      encaixar(A.st); }
  }
  async function videoAluno(d, box) {
    const v = d.video || {}; if (!v.vid) return;
    if ((A.player || A.criando) && A.vid === v.vid) return sincAluno();
    if (A.player) { try { A.player.destroy(); } catch (e) {} A.player = null; }
    box.innerHTML = `<div id="pc-yt-al"></div><div class="pc-escudo" aria-hidden="true"></div><div class="pc-pausa" hidden>⏸ O vídeo começa quando o professor der o play</div><div class="pc-fim" hidden>🎬 Fim do vídeo</div>`; A.vid = v.vid; A.criando = true; A.pronto = false; falhaAluno(null);
    clearTimeout(A.vigia); A.vigia = setTimeout(() => { if (!A.pronto && A.vid === v.vid && ativoAluno()) falhaAluno("demorou"); }, 15000);
    let Y; try { Y = await Promise.race([yt(), new Promise((_, no) => setTimeout(() => no(new Error("api")), 14000))]); } catch (e) { A.criando = false; falhaAluno("sem-api"); return; }
    A.criando = false; const dd = ativoAluno(); if (!dd || dd.momento !== "video" || A.vid !== v.vid) return;
    A.player = new Y.Player("pc-yt-al", { videoId: v.vid, host: "https://www.youtube-nocookie.com", width: "100%", height: "100%",
      playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, modestbranding: 1, rel: 0, playsinline: 1, iv_load_policy: 3, cc_load_policy: 0, start: Math.floor(esperado(v)) },
      events: { onReady: e => { A.pronto = true; falhaAluno(null); try { e.target.mute(); } catch (x) {} semLegenda(e.target); sincAluno(); }, onError: e => falhaAluno("erro " + (e && e.data)) } });
    clearInterval(A.iv); A.iv = setInterval(sincAluno, 700);
  }
  // 💬 25/11/2026: os vídeos já têm a legenda dentro; o YouTube ligava a legenda automática por cima (vídeo sem som) e ficava uma em cima da outra
  const semLegenda = (p => { try { p.unloadModule && (p.unloadModule("captions"), p.unloadModule("cc")); p.setOption && p.setOption("captions", "track", {}); } catch (x) {} });
  function sincAluno() {
    const d = ativoAluno(), p = A.player; if (!d || d.momento !== "video" || !p || !p.getCurrentTime || !A.cx) return;
    const v = d.video || {};
    try { if (p.isMuted && !p.isMuted()) p.mute(); if (!A.semCC || Date.now() - A.semCC > 5000) { A.semCC = Date.now(); semLegenda(p); }
      const cur = p.getCurrentTime(), exp = esperado(v), st = p.getPlayerState();
      A.cx.querySelector(".pc-fim").hidden = v.estado !== "fim"; A.cx.querySelector(".pc-pausa").hidden = !(v.estado === "pause" && (v.pos || 0) < 1);
      if (v.estado === "play") { if (st !== 1 && st !== 3) p.playVideo(); if (Math.abs(cur - exp) > 0.5) p.seekTo(exp, true); }
      else { if (st === 1 || st === 3) p.pauseVideo(); if (v.estado !== "fim" && Math.abs(cur - exp) > 0.3) p.seekTo(exp, true); } } catch (e) {}
  }
  function falhaAluno(motivo) {
    const box = A.cx && A.cx.querySelector(".pc-falha"); if (!box) return;
    if (!motivo) { if (!box.hidden) { box.hidden = true; gravarAluno({ falhou: null }); } return; }
    box.innerHTML = `<div class="pc-cartao"><div class="pc-ic">😕</div><h2>O vídeo não abriu neste computador</h2><p>Assista pelo projetor.</p><button type="button" class="btn btn-grande btn-ok">🔁 Tentar de novo</button></div>`;
    box.querySelector("button").onclick = () => { box.hidden = true; try { A.player && A.player.destroy(); } catch (e) {} A.player = null; A.vid = null; A.criando = false; atualizarAluno(); };
    box.hidden = false; gravarAluno({ falhou: String(motivo) });
  }
  async function ouvir(s) {
    if (!s || !s.nuvem || !P.nuvem || !P.nuvem.app || s.prof) return;
    // 🎒 Agregados (26/11/2026): só ouve a aula da turma em que o professor o incluiu hoje (P.agAula, atualizado pelo portal.js)
    const ehAG = !!(P.agEh && P.agEh(s)), chave = ehAG ? s.turma + "|" + (P.agAula || "") : s.turma;
    if (A.turma === chave && (A.unsubs.length || ehAG)) return;
    A.unsubs.forEach(u => { try { u(); } catch (e) {} }); A.unsubs = []; A.docs = {}; A.turma = chave;
    if (ehAG && !P.agAula) return;
    try {
      const lb = await db().collection("config").doc("liberar_" + s.turma).get().catch(() => null), Lb = (lb && lb.exists && lb.data()) || {};
      if ((s.alunoIds || []).length && s.alunoIds.every(id => (Lb.casa || {})[id])) return;   // 🏠 quem estuda em casa não participa
      const turmas = ehAG ? [P.agAula] : [s.turma, ...new Set((s.alunoIds || []).map(id => (Lb.outra || {})[id]).filter(Boolean))];   // 🏫 quem frequenta a aula de outra turma
      turmas.forEach(t => {
        A.unsubs.push(db().collection("config").doc("palco_" + t).onSnapshot(sn => { A.docs[t] = sn.exists ? sn.data() : null; A.receb[t] = Date.now(); atualizarAluno(); }, () => {}));
        // ✏️ risco e laser do professor por cima do slide (só os da leitura de agora: confere a sessão, não o relógio do computador)
        A.unsubs.push(db().collection("config").doc("lousaLeitura_" + t).onSnapshot(sn => { let x = sn.exists ? sn.data() : null; try { if (x && x.j) x = Object.assign(JSON.parse(x.j), { sessao: x.sessao }); } catch (e) { x = null; }
          if (!P.lousa || !P.lousa.receberEspelho) return; const d = ativoAluno();
          if (!x || !d || d.momento !== "leitura" || (x.sessao && x.sessao !== d.sessao) || !A.st) return P.lousa.receberEspelho(null, () => null);
          P.lousa.receberEspelho(x, () => A.st && A.st.isConnected ? A.st : null); }, () => {}));
      });
    } catch (e) {}
  }
  addEventListener("hashchange", () => { if (A.cx || Object.keys(A.docs).length) atualizarAluno(); });
  setInterval(() => { if (A.cx) atualizarAluno(); }, 20000);   // professor sumiu há 3 min (aba fechada): libera sozinho

  /* ================= 📽️ PROJETOR (2 telas): #/telao/<turma> — conteúdo e vídeo COM SOM, sem comandos ================= */
  async function telao(mount, turma) {
    document.body.classList.add("modo-telao");
    const el = mount(`<section class="pc-telao"><div class="pc-area pc-area-t"></div><div class="pc-video pc-video-t" hidden></div>
      <button type="button" class="pc-ativar"><b>👆 Clique aqui uma vez</b><span>para a tela cheia e o som do vídeo</span><small>(depois, é só arrastar esta janela para o projetor)</small><i>⛶ Tela cheia</i></button></section>`);
    const st = montarPalco(el.querySelector(".pc-area-t")), vbox = el.querySelector(".pc-video-t"), at = el.querySelector(".pc-ativar");
    let ativo = false, d = null, M = null, player = null, vid = null, chave = "", offT = 0;
    const vinTelao = () => { if (!P.vinheta) return; const vn = d && d.vinheta; if (vn && vn.tipo === d.momento) P.vinheta.mostrar(el, vn, () => Date.now() + offT, { som: true }); else P.vinheta.parar(el); };   // 🔊 o som da vinheta sai AQUI (mesma janela do som do vídeo)
    /* 🖥️ P33 (04/12/2026): o aviso grande "Clique aqui uma vez" aparece SÓ na primeira vez (ele libera o som). Se depois a janela
       sair da tela cheia (o navegador tira quando você clica em outra janela na MESMA tela; no projetor, que é outra tela, ela fica),
       aparece só um botãozinho "⛶ Tela cheia" no canto, sem cobrir o vídeo nem a leitura. */
    const cheia = () => !!document.fullscreenElement || matchMedia("(display-mode: fullscreen)").matches || innerHeight >= screen.height - 4;
    const pinta = () => { const ok = cheia(); at.hidden = ativo && ok; at.classList.toggle("mini", ativo && !ok); };
    at.onclick = () => { ativo = true; (document.documentElement.requestFullscreen ? document.documentElement.requestFullscreen() : Promise.reject()).catch(() => {}).finally(() => setTimeout(pinta, 300));
      if (player) try { player.unMute(); player.setVolume(100); } catch (e) {} relatar(); };
    addEventListener("fullscreenchange", pinta); addEventListener("resize", pinta); pinta();
    const relatar = () => { if (!BC) return; let v = null; try { if (player && player.getCurrentTime) v = { estado: ({ 1: "play", 2: "pause", 0: "fim", 3: "play" })[player.getPlayerState()] || "pause", pos: player.getCurrentTime(), mudo: player.isMuted(), dur: player.getDuration() }; } catch (e) {}
      BC.postMessage({ tipo: "telao", turma, ativo, vid, v, em: Date.now() }); };
    setInterval(relatar, 1000);
    async function videoMestre(v) {
      if (player && vid === v.vid) return;
      if (player) { try { player.destroy(); } catch (e) {} player = null; }
      vid = v.vid; vbox.innerHTML = `<div id="pc-yt-t"></div>`;
      const Y = await yt(); if (vid !== v.vid) return;
      player = new Y.Player("pc-yt-t", { videoId: v.vid, host: "https://www.youtube-nocookie.com", width: "100%", height: "100%",
        playerVars: { autoplay: 0, controls: 1, rel: 0, modestbranding: 1, playsinline: 1, iv_load_policy: 3, cc_load_policy: 0 },
        events: { onReady: e => { try { e.target.unMute(); e.target.setVolume(100); } catch (x) {} semLegenda(e.target); relatar(); }, onStateChange: () => relatar() } });
    }
    function comando(m) { const p = player; if (!p || !p.playVideo) return; try {
      if (m.cmd === "play") { p.unMute(); p.playVideo(); } else if (m.cmd === "pause") p.pauseVideo(); else if (m.cmd === "mudo") p.mute(); else if (m.cmd === "som") { p.unMute(); p.setVolume(100); }
      else if (m.cmd === "inicio") { p.seekTo(0, true); p.pauseVideo(); } } catch (e) {} setTimeout(relatar, 150); }
    let pergVista = "";
    async function render() {
      vinTelao();
      if (!d || d.dia !== hoje()) { st.innerHTML = `<div class="pc-espera"><p class="pc-grande">📽️</p><h2>Janela do projetor</h2><p>Esperando o professor…</p></div>`; return; }
      if (d.momento === "video" && d.video && d.video.vid) { el.querySelector(".pc-area-t").hidden = true; vbox.hidden = false; return videoMestre(d.video); }
      if (player) { try { player.destroy(); } catch (e) {} player = null; vid = null; vbox.innerHTML = ""; }
      vbox.hidden = true; el.querySelector(".pc-area-t").hidden = false;
      if (d.momento === "leitura") M = await material(d.aid, d.mid, d.rev, d.cor);
      const k = JSON.stringify([d.momento, d.slide, d.leitor, d.leu, d.termo, d.perg, d.on, d.aid, d.mid, d.rev, d.cor && d.cor.qs.length]); if (k === chave) return; chave = k;
      const slT = d.momento === "leitura" && M && M.slides[d.slide || 0], kP = d.sessao + "_" + d.slide; if (slT && (slT.t === "pergunta" || (slT.t === "cp" && slT.k === "q")) && kP !== pergVista) { pergVista = kP; if (P.sons && P.sons.pergunta) try { P.sons.pergunta(); } catch (e) {} }   // 🤔 som de atenção no projetor
      pintarSlide(st, d, M || { T: { lista: [], termos: [] }, slides: [] }, "telao"); if (M && L().ligarPalavras) L().ligarPalavras(st, M.T.termos, "travado");
    }
    if (BC) BC.addEventListener("message", e => { const m = e.data || {}; if (m.turma !== turma) return;
      if (m.tipo === "estado") { d = m.d; offT = m.off || 0; render(); } else if (m.tipo === "cmd") comando(m); else if (m.tipo === "quem") relatar(); });
    if (BC) BC.postMessage({ tipo: "pede", turma });
    // 🎡 a roleta também aparece no projetor (girando e depois o nome)
    let rolVisto = "", rolCx = null;
    try { db().collection("config").doc("roleta_" + turma).onSnapshot(sn => { const r = sn.exists ? sn.data() : null; if (!r || r.dia !== hoje() || !r.em || Date.now() - r.em > 90000) { if (P.duelo) P.duelo.mostrar(null, "telao"); return; }
      if (P.duelo && (r.rodas || r.duelo)) { if (rolCx) { rolCx.remove(); rolCx = null; } rolVisto = ""; P.duelo.mostrar(r, "telao"); return; } else if (P.duelo) P.duelo.mostrar(null, "telao");   // 🎙️ duelo do microfone (29/11/2026)
      const k = r.em + (r.girando ? "g" : "n"); if (k === rolVisto) return; rolVisto = k; if (rolCx) rolCx.remove();
      rolCx = h(`<div class="rol-aluno telao"><div>${r.girando ? (r.roda && P.rodaRoletaHTML ? `<h2 class="rol-tit-roda">🎡 A roleta está girando…</h2>${P.rodaRoletaHTML(r.roda)}` : `<p class="rol-ic rol-gira">🎡</p><h2>A roleta está girando…</h2>`)
        : `<div class="rol-festa" aria-hidden="true">${["🎉", "✨", "🎊", "⭐", "🎉", "✨", "🎊", "⭐"].map((x, i) => `<i style="--k:${i}">${x}</i>`).join("")}</div>${P.rolTelaoNome ? P.rolTelaoNome(r) : `<p class="rol-ic">📖</p><p class="rol-sup">Quem vai ler é:</p><h2>${esc(r.nome || "")}</h2>`}`}</div></div>`);
      document.body.appendChild(rolCx); const cx = rolCx; if (r.girando && r.roda && P.rodaGirar) P.rodaGirar(cx, r.roda); setTimeout(() => { if (cx.isConnected) cx.remove(); }, r.girando ? 15000 : 7000); }, () => {}); } catch (e) {}
    render();
  }

  /* ================= 👨‍🏫 PROFESSOR ================= */
  // ctx: { t, alunos, getProg, turmas, aid, mid, nomeTurma, roleta(op), C, ap, modo: "2" (1 tela) | "3" (2 telas) }
  let aberto = null;
  // 🚂 controles do Trem da Revisão (regra do professor: toda funcionalidade tem controle; ficam guardados neste computador)
  const lerPref = (k, pad) => { try { const v = localStorage.getItem(k); return v == null ? pad : v; } catch (e) { return pad; } };
  const tremLigado = () => lerPref("pc-trem", "1") !== "0";
  const autoLigado = () => lerPref("pc-trem-auto", "1") !== "0";   // 🤖 trem automático (padrão) × manual (28/11/2026, pedido do professor)
  const perguntasPorEstacao = () => Math.max(1, Math.min(8, +lerPref("pc-trem-n", "3") || 3));
  const videosDa = (aid, mid) => { const base = (P.apostila && P.apostila(aid) && P.apostila(aid).base) || aid, vv = ((P.videosMissao || {})[base] || {})[mid];
    return (Array.isArray(vv) ? vv : [vv]).filter(v => v && /^[\w-]{11}$/.test(v.id || v)).map((v, k) => ({ id: v.id || v, nome: v.nome || (k ? "Vídeo extra (passo a passo)" : "Vídeo da missão") })); };
  function abrir(ctx, op) {
    op = op || {};
    if (P.duelo && !aberto) P.duelo.lerCfg().then(() => { try { if (aberto && aberto.pintar) aberto.pintar(); } catch (e) {} });   // 🎙️ rótulo do botão da roleta com o estado do duelo
    if (aberto) { if (op.momento && op.momento !== "espera") aberto.ir(op.momento, op); else aberto.restaurar(); return aberto; }
    const { t, aid, mid } = ctx, doisTelas = ctx.modo === "3", alvo = [...new Set([t.id, ...(ctx.turmas || [])])].filter(x => x === t.id || (ctx.turmasJuntas || []).includes(x));
    const vids = videosDa(aid, mid);
    let M = null, d = { dia: hoje(), sessao: Math.random().toString(36).slice(2, 10), aid, mid, titulo: "", momento: "espera", vivoEm: 0, on: { n: 0, total: ctx.alunos.length },
      video: null, slide: 0, leitor: null, leu: false, termo: null, perg: null, xp: {}, lidos: {}, perguntas: {},
      rev: mid === "rv" && (ctx.revisa || []).length && tremLigado() ? { ms: ctx.revisa.slice(), n: perguntasPorEstacao() } : null };
    let telaoInfo = null, jan = ctx.jan || null, mestre = null, abrirTurma = false, inicioLeitura = 0;
    /* ↩️ P29 (04/12/2026): apertar F5 fechava a Aula ao vivo e os alunos voltavam para a sala de espera (isso continua: com o
       painel fechado, ninguém fica preso numa tela parada). Agora o ponto onde parou fica guardado nesta aba (sessionStorage,
       só sobrevive ao F5, não a fechar a aba) por 20 min, e na sala de espera aparece "↩️ Continuar de onde parou".
       Controle: ⚙️ do 📊 quadro de status › "↩️ Continuar de onde parou" (config/geral.statusAula.retomar; ⭐ padrão: ligado). */
    const RK = "pc-retomar-" + t.id, retomarLigado = () => ctx.retomar !== false;
    let RET = null, retX = null;
    try { const r = JSON.parse(sessionStorage.getItem(RK) || "null"); sessionStorage.removeItem(RK);
      if (r && r.d && r.d.dia === hoje() && Date.now() - r.em < 20 * 60000 && r.d.aid === aid && r.d.mid === mid && (r.d.momento === "leitura" || r.d.momento === "video") && retomarLigado()) RET = r.d; } catch (e) {}
    /* 📢 aviso da semana (30/11/2026, decisão do professor): passa logo depois do lobby e antes do vídeo da aula; o 🎬 Começar
       pelo vídeo toca primeiro o aviso e, quando ele acaba, o vídeo da aula começa sozinho. Controle: js/espera.js (gaveta 📢). */
    let AV = null;
    const avP = !P.avisoSemana ? Promise.resolve() : Promise.all([db().collection("config").doc("geral").get(), db().collection("config").doc("hoje_" + t.id).get()]).then(([g, hj]) => {
      const c = P.avisoSemana.cfg(g.exists ? g.data().aviso : null), hd = hj.exists ? hj.data() : null, vid = P.avisoSemana.vid(c, t.serie && t.serie.id);
      if (!P.avisoSemana.vale(c) || P.avisoSemana.tocado(hd)) return;
      AV = { vid, video: c.video !== false && !!vid, feito: false, cadeia: false }; d.aviso = P.avisoSemana.texto(c, t.serie && t.serie.id);
      if (d.momento === "espera") { salvar(true); pintar(); } }).catch(() => {});
    const marcarAviso = () => { if (!AV || AV.feito) return; AV.feito = true; d.aviso = null;
      alvo.forEach(tt => db().collection("config").doc("hoje_" + tt).set({ avisoEm: Date.now() }, { merge: true }).catch(() => {})); };
    const tr = P.leitura && P.leitura.trechos ? material(aid, mid, d.rev).then(m => { M = m; d.titulo = semTags(m.T.titulo); pintar(); }) : Promise.resolve();
    document.body.classList.add("pc-aberto"); document.body.classList.toggle("pc-2t", doisTelas);   // 🎡 P35: na 2 telas, a roleta fica à esquerda da coluna do painel
    const cx = h(`<div class="pc-prof ${doisTelas ? "pc-dois" : "pc-um"}" role="dialog" aria-label="Aula ao vivo">
      <div class="pc-palco-prof"><div class="pc-area pc-area-p"></div><div class="pc-video pc-video-p" hidden></div></div>
      <aside class="pc-lado"><div class="pc-topo"><h2>🎤 Aula ao vivo · ${esc(ctx.nomeTurma || t.id)}</h2><span class="pc-modo">${doisTelas ? "🖥️📽️ 2 telas" : "🖥️ 1 tela"}</span></div>
        <div class="pc-st"></div><div class="pc-bts"></div><div class="pc-rel"></div></aside>
      <button type="button" class="pc-fab" hidden>👥 A turma</button></div>`);
    document.body.appendChild(cx);
    const st = montarPalco(cx.querySelector(".pc-area-p")), vbox = cx.querySelector(".pc-video-p"), lado = cx.querySelector(".pc-lado"), stEl = cx.querySelector(".pc-st"), bts = cx.querySelector(".pc-bts"), rel = cx.querySelector(".pc-rel"), fab = cx.querySelector(".pc-fab");
    if (P.foraAula) { P.foraAula.ouvir(t.id, () => { if (!cx.isConnected) return; try { relatorio(); contar(); } catch (e) {} });   // 🚪 tirar o aluno da aula
      P.foraAula.ligar(rel, t, id => ctx.alunos.find(a => a.id === id)); }
    fab.hidden = doisTelas;
    const medirBarra = () => { if (!doisTelas) cx.style.setProperty("--pc-bar", lado.offsetHeight + "px"); };
    try { new ResizeObserver(medirBarra).observe(lado); } catch (e) {} fab.onclick = () => { abrirTurma = !abrirTurma; cx.classList.toggle("pc-turma-aberta", abrirTurma); fab.textContent = abrirTurma ? "✕ Fechar a turma" : "👥 A turma"; relatorio(); };
    P.leituraAtual = { turmas: alvo, sessao: d.sessao };
    if (doisTelas) garantirTelao();   // 2 telas: a janela do projetor abre junto (ainda dentro do clique)   // ✏️ o pincel espelha para os alunos destas turmas
    medir(db().collection("prof").doc("relogio"));

    /* ---- gravar: Firebase (alunos) + BroadcastChannel (projetor, no mesmo computador) ---- */
    let passoUlt = "";
    const publico = () => { const o = JSON.parse(JSON.stringify(d)); delete o.perguntas; return o; };
    function salvar(semPintar) {
      const passo = d.momento + d.slide; if (passo !== passoUlt) { passoUlt = passo; if (P.lousa && P.lousa.limparPincel) P.lousa.limparPincel(); }
      if (d.termo && d.termo.slide !== d.slide) d.termo = null;
      d.vivoEm = agora(); const o = publico();
      alvo.forEach(id => db().collection("config").doc("palco_" + id).set(o).catch(e => console.warn("palco", e)));
      if (BC) BC.postMessage({ tipo: "estado", turma: t.id, d: o, off: offset });
      if (P.podio && P.podio.setBonus) alvo.forEach(id => P.podio.setBonus(id, hoje(), d.xp));
      if (!semPintar) pintar();
    }
    if (BC) BC.addEventListener("message", onBC);
    function onBC(e) { const m = e.data || {}; if (m.turma !== t.id) return;
      if (m.tipo === "pede") BC.postMessage({ tipo: "estado", turma: t.id, d: publico(), off: offset });
      if (m.tipo === "telao" && pend && m.ativo) { const pp = pend; pend = null; telaoInfo = m; irAgora(pp.momento, pp.o2, true); }   // 📽️ o professor clicou na janela do projetor: agora sim, valendo
      if (m.tipo === "telao") { const antes = telaoInfo && telaoInfo.v ? telaoInfo.v.estado + telaoInfo.v.mudo : null; telaoInfo = m; if (doisTelas && d.momento === "video" && m.v && m.vid === (d.video || {}).vid) { publicarVideo(m.v); if (antes !== m.v.estado + m.v.mudo) pintar(); else pintarRemoto(); } } }
    const hb = setInterval(() => { if (!cx.isConnected) return clearInterval(hb); salvar(true); }, 20000);
    const ivOn = setInterval(() => { if (!cx.isConnected) return clearInterval(ivOn); contar(); if (!doisTelas || d.momento !== "video") relatorio(); }, 2000);
    addEventListener("beforeunload", sairUnload);
    function sairUnload() { try { if (d.momento === "leitura" || d.momento === "video") sessionStorage.setItem(RK, JSON.stringify({ em: Date.now(), d })); } catch (e) {}
      try { const o = publico(); o.momento = "espera"; alvo.forEach(id => db().collection("config").doc("palco_" + id).set(o)); } catch (e) {} }

    /* ---- quem está online e respostas ---- */
    const foraIds = () => P.foraAula ? P.foraAula.ids(t.id) : new Set();   // 🚪 tirados da aula pelo professor (03/12/2026): não são esperados nem contados
    const online = () => { const pr = ctx.getProg(), ag = Date.now(), fo = foraIds(); return ctx.alunos.filter(a => { if (fo.has(a.id)) return false; const s2 = pr.find(p => p.tipo === "sessao" && p.alunoId === a.id); if (s2 && ag - ms(s2.ping) < 180000) return true;
      /* 02/12/2026 (8º B): o aluno que está acompanhando o palco (ping do doc "palco") também conta como "entrou" — antes a tabela dizia "0 de 32 entraram · 8 acompanhando" e o 🎡 sorteio ficava sem ninguém */
      const pp = pr.find(p => p.tipo === "palco" && p.alunoId === a.id && p.dia === hoje()); if (pp && ag - ms(pp.ping) < 180000) return true;
      /* e, como na 🚦 sala de espera do painel, quem tem "entrada" hoje (o sinal da sessão às vezes não chega) */
      return pr.some(p => p.tipo === "entrada" && p.alunoId === a.id && p.dias && p.dias[hoje()]); }); };
    const docP = id => ctx.getProg().find(p => p.tipo === "palco" && p.alunoId === id && p.dia === hoje() && p.sessao === d.sessao);
    function contar() {
      const on = online(), n = { n: on.length, total: ctx.alunos.length };
      if (n.n !== d.on.n || n.total !== d.on.total) { d.on = n; salvar(true); if (d.momento === "espera") pintar(); }
      const sl = M && M.slides[d.slide]; const rvQ = sl && sl.t === "cp" && sl.k === "q" && d.cor && d.cor.rev;
      if (d.momento !== "leitura" || !sl || (sl.t !== "pergunta" && !rvQ) || (d.perg && d.perg.slide === d.slide && d.perg.revelada)) return;
      const k = d.sessao + "_" + d.slide, rs = on.filter(a => (((docP(a.id) || {}).resp) || {})[k] != null);
      if (!d.perg || d.perg.slide !== d.slide || d.perg.resp !== rs.length || d.perg.total !== on.length) { d.perg = { slide: d.slide, revelada: false, resp: rs.length, total: on.length }; salvar(); }
      // ✅ todos os que estão online responderam: mostra a certa sozinha (1,5 s depois, para a última resposta chegar)
      if (on.length && rs.length >= on.length && !d._auto) { d._auto = d.slide; setTimeout(() => { if (d.momento === "leitura" && d.slide === d._auto && !(d.perg && d.perg.revelada)) (rvQ ? revelarCp : revelar)(); d._auto = null; }, 1500); }
    }
    function revelar() {
      const sl = M.slides[d.slide]; if (!sl || sl.t !== "pergunta") return;
      const k = d.sessao + "_" + d.slide, on = online(), resp = {}; ctx.alunos.forEach(a => { const r = (((docP(a.id) || {}).resp) || {})[k]; if (r != null) resp[a.id] = r; });
      const ac = ctx.alunos.filter(a => resp[a.id] === sl.q.certa), er = ctx.alunos.filter(a => resp[a.id] != null && resp[a.id] !== sl.q.certa), sem = on.filter(a => resp[a.id] == null);
      ac.forEach(a => { const meia = !!((((docP(a.id) || {}).hzMeia) || {})[k]); d.xp[a.id] = (d.xp[a.id] || 0) + (meia ? 3 : XP_PERGUNTA); });   // 🌟 Modo Helena: acertou a figura na 2ª tentativa = 3 XP
      d.perg = { slide: d.slide, revelada: true, certa: sl.q.certa, resp: ac.length + er.length, total: on.length, acertaram: ac.map(a => nomeCurto(a.nome)), erraram: er.map(a => nomeCurto(a.nome)), semResp: sem.map(a => nomeCurto(a.nome)) };
      d.perguntas[d.slide] = { termo: sl.q.termo, acertos: ac.length, resp: ac.length + er.length, quem: ac.map(a => a.id) };
      if (P.sons && P.sons.tandam) try { P.sons.tandam(); } catch (e) {}   // 🥁 "tan-dam!" curtinho (pedido do professor)
      salvar(); agendarAuto();
    }

    /* ---- 🎬 vídeo ---- */
    let ultPub = "";
    function publicarVideo(v) {   // v: { estado, pos } do player mestre (aqui ou no projetor)
      if (!d.video) return; const novo = { vid: d.video.vid, titulo: d.video.titulo, estado: v.estado, pos: v.pos || 0, emMs: agora() };
      const k = novo.estado + "|" + Math.round(novo.pos); const deriva = d.video.estado === "play" && novo.estado === "play" ? Math.abs(esperado(d.video) - novo.pos) : 99;
      if (k === ultPub || (novo.estado === d.video.estado && deriva < 0.6)) return; ultPub = k; const fimAntes = d.video.estado === "fim"; d.video = novo; salvar(true);
      if ((novo.estado === "fim") !== fimAntes) pintar();   // 🏁 P37: o botão da largada aparece quando o vídeo acaba
    }
    const tocandoAgora = () => doisTelas ? !!(telaoInfo && telaoInfo.v && telaoInfo.v.estado === "play" && Date.now() - telaoInfo.em < 3000) : !!(mestre && mestre.getPlayerState && mestre.getPlayerState() === 1);
    const ivMus = setInterval(() => { if (!cx.isConnected) return clearInterval(ivMus); if (d.momento === "video" && tocandoAgora() && P.musica) P.musica.abafar(2500); }, 1000);
    async function mestreLocal(v) {   // 1 tela: o player com som fica aqui
      if (mestre && mestre._vid === v.vid) return;
      if (mestre) { try { mestre.destroy(); } catch (e) {} mestre = null; }
      vbox.innerHTML = `<div id="pc-yt-p"></div>`; const Y = await yt(); if (!d.video || d.video.vid !== v.vid) return;
      mestre = new Y.Player("pc-yt-p", { videoId: v.vid, host: "https://www.youtube-nocookie.com", width: "100%", height: "100%",
        playerVars: { autoplay: 0, controls: 1, rel: 0, modestbranding: 1, playsinline: 1, iv_load_policy: 3, cc_load_policy: 0 },
        events: { onReady: e => { try { e.target.unMute(); e.target.setVolume(100); } catch (x) {} semLegenda(e.target); pintarRemoto(); },
          onStateChange: e => { const s = e.data; publicarVideo({ estado: s === 1 || s === 3 ? "play" : s === 0 ? "fim" : "pause", pos: e.target.getCurrentTime() }); pintar(); } } });
      mestre._vid = v.vid;
      const iv = setInterval(() => { if (!mestre || mestre._vid !== v.vid) return clearInterval(iv); try { if (mestre.getPlayerState() === 1) { publicarVideo({ estado: "play", pos: mestre.getCurrentTime() }); pintarRemoto(); } } catch (e) {} }, 1000);
    }
    function remoto(cmd) {
      if (doisTelas) { if (BC) BC.postMessage({ tipo: "cmd", turma: t.id, cmd }); return; }
      const p = mestre; if (!p || !p.playVideo) return;
      try { if (cmd === "play") { p.unMute(); p.playVideo(); } else if (cmd === "pause") p.pauseVideo(); else if (cmd === "mudo") p.mute(); else if (cmd === "som") { p.unMute(); p.setVolume(100); }
        else if (cmd === "inicio") { p.seekTo(0, true); p.pauseVideo(); setTimeout(() => publicarVideo({ estado: "pause", pos: 0 }), 200); } } catch (e) {}
      setTimeout(pintar, 200);
    }
    const estadoMestre = () => { if (doisTelas) { const v = telaoInfo && Date.now() - telaoInfo.em < 3000 ? telaoInfo.v : null; return v ? { tocando: v.estado === "play", mudo: v.mudo, pos: v.pos, dur: v.dur } : null; }
      try { return mestre && mestre.getPlayerState ? { tocando: mestre.getPlayerState() === 1, mudo: mestre.isMuted(), pos: mestre.getCurrentTime(), dur: mestre.getDuration() } : null; } catch (e) { return null; } };
    const mmss = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    function pintarRemoto() { const r = lado.querySelector(".pc-remoto-info"); if (!r) return; const e = estadoMestre();
      r.innerHTML = e ? `${e.tocando ? "▶ tocando" : "⏸ pausado"} · ${mmss(e.pos)} de ${mmss(e.dur)} · ${e.mudo ? "🔇 <b>sem som</b>" : "🔊 com som"}` : doisTelas ? "⚠️ A janela do projetor não respondeu: clique em 📽️ Abrir a janela do projetor" : "⏳ carregando o vídeo…"; }

    /* ---- trocar de momento ----
       📽️ 2 telas (pedido do professor, 27/11/2026): ao clicar em 🎬/📖, NADA muda nos alunos (continuam livres na sala de
       espera) até ele arrastar a janela do projetor e clicar nela (tela cheia + som). Só nesse clique as telas travam e a
       🎬📖 vinhetinha começa em todas ao mesmo tempo; no fim da vinheta do vídeo, o vídeo dá play sozinho. */
    let pend = null, tPlay = 0, tVin = 0;
    const telaoAtivo = () => !!(telaoInfo && telaoInfo.ativo && Date.now() - telaoInfo.em < 3500);
    const vinOn = () => !!(P.vinheta && P.vinheta.ligada());
    const vinAtiva = () => !!(d.vinheta && d.vinheta.tipo === d.momento && agora() < d.vinheta.em + d.vinheta.dur);
    function ir(momento, o2) {
      o2 = o2 || {};
      if (momento === "video" && !o2.vid && AV && AV.video && !AV.feito) { o2 = { vid: AV.vid, nome: "📢 Aviso da semana" }; AV.cadeia = vids.length > 0; marcarAviso(); }
      if (momento === "video" && !o2.vid && !vids.length) { P.toast && P.toast("Esta missão ainda não tem vídeo cadastrado."); return; }
      const etapa = (momento === "video" || momento === "leitura") && d.momento !== momento;
      if (doisTelas && etapa && !telaoAtivo()) { pend = { momento, o2 }; restaurar(); garantirTelao(); pintar(); return; }
      pend = null; irAgora(momento, o2, etapa);
    }
    function retomar() { const r = RET; RET = null; if (!r) return pintar();
      ["sessao", "xp", "lidos", "perguntas", "voltaSlide", "_viuVideo"].forEach(k => { if (r[k] != null) d[k] = r[k]; });   // as respostas dos alunos usam a mesma sessão
      P.leituraAtual = { turmas: alvo, sessao: d.sessao };
      if (r.momento === "leitura") { retX = { slide: r.slide, leitor: r.leitor, leu: r.leu, perg: r.perg }; ir("leitura"); }
      else ir("video", r.video && r.video.vid ? { vid: r.video.vid, nome: r.video.titulo } : {}); }
    function vinhetaLocal() {   // na tela do professor também (com som só na 1 tela: na 2 telas o som sai do projetor)
      const host = cx.querySelector(".pc-palco-prof"); if (!P.vinheta) return;
      if (vinAtiva()) { P.vinheta.mostrar(host, d.vinheta, agora, { som: !doisTelas }); clearTimeout(tVin); tVin = setTimeout(pintar, d.vinheta.em + d.vinheta.dur - agora() + 150); }
      else P.vinheta.parar(host);
    }
    function agendarPlay() {   // ▶️ automático no "VAI!" (tenta de novo se o player ainda estiver carregando)
      clearTimeout(tPlay); const v = d.vinheta; if (!v || v.tipo !== "video" || d.momento !== "video") return;
      const tenta = n => { if (d.momento !== "video" || d.vinheta !== v) return; const e = estadoMestre(); if (e && e.tocando) return pintar(); remoto("play"); if (n < 16) tPlay = setTimeout(() => tenta(n + 1), 500); };
      tPlay = setTimeout(() => tenta(0), Math.max(0, v.em + v.dur - agora()));
    }
    function pularVinheta() { if (!d.vinheta) return; d.vinheta.dur = Math.max(0, agora() - d.vinheta.em); salvar(true); vinhetaLocal(); if (d.momento === "video") { clearTimeout(tPlay); agendarPlay(); } pintar(); }
    function irAgora(momento, o2, etapa) {
      o2 = o2 || {}; restaurar();
      if (d.momento === "leitura" && momento !== "leitura") registrarLeitura();
      if (momento === "video") { const v = o2.vid ? vids.find(x => x.id === o2.vid) || { id: o2.vid, nome: o2.nome || "Vídeo do YouTube" } : vids[0];
        if (!v) { P.toast && P.toast("Esta missão ainda não tem vídeo cadastrado."); return; }
        d.video = { vid: v.id, titulo: v.nome, estado: "pause", pos: 0, emMs: agora() }; ultPub = "";
        if (doisTelas) garantirTelao(); }
      const trem = !!(M && M.rev), volta = trem && momento === "leitura" && d.momento === "video" && d.voltaSlide != null;
      if (momento === "leitura" && d.momento !== "leitura") { if (volta) { d.slide = Math.min(d.voltaSlide, N() - 1); d.voltaSlide = null; d.perg = null; d.termo = null; const s2 = M.slides[d.slide]; if (s2 && s2.t === "pergunta" && !doisTelas && P.sons && P.sons.pergunta) setTimeout(() => { try { P.sons.pergunta(); } catch (e) {} }, 300); } else if (retX) { d.slide = Math.min(retX.slide || 0, Math.max(0, N() - 1)); d.leitor = retX.leitor || null; d.leu = !!retX.leu; d.perg = retX.perg || null; d.termo = null; retX = null; inicioLeitura = Date.now(); } else { d.slide = 0; d.leitor = null; d.leu = false; d.perg = null; d.termo = null; inicioLeitura = Date.now(); } }
      if (momento === "video") d._fimAuto = false;
      if (trem && d.momento !== "espera" && momento !== "espera") etapa = false;   // 🚂 entre a estação e as perguntas, sem vinhetinha (só na primeira vez)
      if (momento !== "video" && mestre) { try { mestre.destroy(); } catch (e) {} mestre = null; vbox.innerHTML = ""; }
      if (momento !== "leitura" && P.lousa && P.lousa.fechar && P.lousa.estado && P.lousa.estado().modo === "pincel") P.lousa.fechar();
      d.vinheta = etapa && vinOn() ? { tipo: momento, em: agora() + 900, dur: P.vinheta.DUR[momento] } : (momento === d.momento ? d.vinheta : null);
      d.momento = momento; salvar();
      if (etapa && d.vinheta) { if (P.musica && P.musica.abafar) P.musica.abafar(d.vinheta.dur + 2500); agendarPlay(); }   // 🎵 a música do portal pausa durante a vinheta
      vinhetaLocal();
      if (momento === "leitura") { clearTimeout(tAuto); setTimeout(agendarAuto, d.vinheta ? Math.max(0, d.vinheta.em + d.vinheta.dur - agora()) : 0); } else clearTimeout(tAuto);
    }
    function garantirTelao() {   // abre a janela do projetor (precisa ser no clique: o navegador bloqueia janela aberta depois)
      if (jan && !jan.closed) { try { jan.focus(); } catch (e) {} return; }
      jan = window.open("#/telao/" + t.id, "telao-" + t.id, "popup,width=1280,height=720");
      if (!jan) { P.toast && P.toast("⚠️ O navegador bloqueou a janela do projetor: permita pop-ups deste site e clique em 📽️ Abrir a janela do projetor."); return; }
      if ("getScreenDetails" in window) getScreenDetails().then(sd => { const outras = sd.screens.filter(s => s !== sd.currentScreen); if (!outras.length) return;
        const a = outras.sort((x, y) => y.width * y.height - x.width * x.height)[0]; jan.moveTo(a.availLeft, a.availTop); jan.resizeTo(a.availWidth, a.availHeight); }).catch(() => {});
      setTimeout(() => BC && BC.postMessage({ tipo: "estado", turma: t.id, d: publico() }), 1200);
    }

    /* ---- 🚂 Trem da Revisão: ligar/desligar e perguntas por estação (só na sala de espera) ---- */
    async function remontar() { M = await material(aid, mid, d.rev, d.cor); d.slide = 0; salvar(); }
    /* 🧾 correção comentada da prova: começar, sair, revelar e quantas questões (as que a turma mais errou primeiro) */
    const cpN = () => { const v = +lerPref("pc-cp-n", "10"); return v >= 0 ? v : 10; };   // 0 = todas
    const cpQs = () => { const c = ctx.correcao; if (!c) return []; const L2 = Object.entries(c.stats).filter(([, x]) => x.n > 0).map(([id, x]) => ({ id, ac: x.ac, n: x.n }))
      .sort((a, b) => a.ac / a.n - b.ac / b.n || b.n - a.n || (a.id < b.id ? -1 : 1)); return cpN() ? L2.slice(0, cpN()) : L2; };
    const rvLigada = () => lerPref("pc-rv", "1") !== "0", pistasLigadas = () => lerPref("pc-rv-pista", "1") !== "0", rvAuto = () => lerPref("pc-rv-auto", "1") !== "0";
    async function comecarCorrecao() { d.cor = { aid: ctx.correcao.aid, qs: cpQs(), rev: rvLigada(), pistas: pistasLigadas() }; d.perg = null; d.rounds = {}; M = await material(aid, mid, d.rev, d.cor); d.slide = 0; ir("leitura"); }
    async function sairCorrecao() { d.cor = null; d.perg = null; M = await material(aid, mid, d.rev); d.slide = 0; ir("espera"); }
    function trocarRv(k, v) { try { localStorage.setItem(k, v ? "1" : "0"); } catch (e) {} if (d.cor) { if (k === "pc-rv-pista") d.cor.pistas = v; salvar(); } if (k === "pc-rv-auto") agendarAutoRv(); pintar(); }
    function trocarCpN(k) { const L3 = [5, 10, 15, 20, 0], i = Math.max(0, Math.min(L3.length - 1, L3.indexOf(cpN()) + k)); try { localStorage.setItem("pc-cp-n", String(L3[i])); } catch (e) {} pintar(); }
    function revelarCp() { const sl = M.slides[d.slide]; if (!sl || sl.k !== "q") return;
      let ac = 0, n = 0;
      if (d.cor && d.cor.rev) { const k = d.sessao + "_" + d.slide; ctx.alunos.forEach(a => { const r = (((docP(a.id) || {}).resp) || {})[k]; if (r == null) return; n++; if (r === sl.iCerta) { ac++; d.xp[a.id] = (d.xp[a.id] || 0) + XP_PERGUNTA; } });
        d.rounds = d.rounds || {}; d.rounds[sl.num] = n > 0 && ac / n > (sl.n ? sl.ac / sl.n : 0); }   // 🏆 a turma foi melhor do que na prova neste round
      d.perg = { slide: d.slide, revelada: true, ac, n, resp: n, total: (d.perg && d.perg.total) || online().length };
      if (P.sons && P.sons.tandam) try { P.sons.tandam(); } catch (e) {} salvar(); agendarAutoRv(); }
    let tRv = 0;
    function agendarAutoRv() { clearTimeout(tRv); if (!(M && M.cor) || !rvAuto() || d.momento !== "leitura" || pend) return; const sl = M.slides[d.slide], k = d.slide; if (!sl) return;
      const mesmo = () => cx.isConnected && d.momento === "leitura" && d.slide === k && rvAuto();
      if (sl.k === "abertura") tRv = setTimeout(() => { if (mesmo()) irSlide(d.slide + 1); }, 6000);
      else if (sl.k === "q" && d.perg && d.perg.slide === d.slide && d.perg.revelada) tRv = setTimeout(() => { if (mesmo()) irSlide(d.slide + 1); }, 12000); }
    function trocarTrem(v) { try { localStorage.setItem("pc-trem", v ? "1" : "0"); } catch (e) {} d.rev = v && (ctx.revisa || []).length ? { ms: ctx.revisa.slice(), n: perguntasPorEstacao() } : null; remontar(); }
    function trocarN(k) { const n = Math.max(1, Math.min(8, perguntasPorEstacao() + k)); try { localStorage.setItem("pc-trem-n", String(n)); } catch (e) {} if (d.rev) { d.rev = { ms: d.rev.ms, n }; remontar(); } }
    /* 🤖 Automático (pedido do professor, 28/11/2026): a estação abre o vídeo sozinha; o vídeo acaba e vêm as perguntas;
       todos responderam, a resposta aparece e, uns segundos depois, vem a próxima pergunta ou a próxima estação. No fim, para
       e espera a largada. Manual: o professor passa tudo pelos botões (as perguntas ainda aparecem sozinhas no fim do vídeo). */
    let tAuto = 0;
    function agendarAuto() { clearTimeout(tAuto); if (!(M && M.rev) || !autoLigado() || d.momento !== "leitura" || pend) return; const sl = M.slides[d.slide], k = d.slide; if (!sl) return;
      const mesmo = () => cx.isConnected && d.momento === "leitura" && d.slide === k && autoLigado();
      if (sl.t === "estacao" && sl.vid) tAuto = setTimeout(() => { if (mesmo()) { d.voltaSlide = d.slide + 1; ir("video", { vid: sl.vid, nome: sl.m === "abertura" ? "Trem da Revisão" : "Estação " + sl.m.toUpperCase() + " · " + sl.titulo }); } }, 4000);
      else if (sl.t === "estacao" && sl.m !== "fim") tAuto = setTimeout(() => { if (mesmo()) irSlide(d.slide + 1); }, 4000);
      else if (sl.t === "pergunta" && d.perg && d.perg.slide === d.slide && d.perg.revelada) tAuto = setTimeout(() => { if (mesmo()) irSlide(d.slide + 1); }, 7000); }
    function trocarAuto(v) { try { localStorage.setItem("pc-trem-auto", v ? "1" : "0"); } catch (e) {} if (v) agendarAuto(); else clearTimeout(tAuto); pintar(); }
    const ivAviso = setInterval(() => {   // 📢 o aviso acabou: o vídeo da aula começa sozinho (sem vinheta de novo)
      if (!cx.isConnected) return clearInterval(ivAviso); if (!AV || !AV.cadeia || d.momento !== "video" || !d.video || d.video.vid !== AV.vid) return;
      let fim = false; try { fim = doisTelas ? !!(telaoInfo && telaoInfo.v && telaoInfo.v.estado === "fim" && telaoInfo.vid === AV.vid) : !!(mestre && mestre.getPlayerState && mestre.getPlayerState() === 0); } catch (e) {}
      if (!fim) return; AV.cadeia = false; ir("video");
      const tenta = n => { if (d.momento !== "video" || !d.video || d.video.vid === AV.vid) return; const e = estadoMestre(); if (e && e.tocando) return pintar(); remoto("play"); if (n < 20) setTimeout(() => tenta(n + 1), 600); };
      setTimeout(() => tenta(0), 1500); }, 1200);
    const ivTrem = setInterval(() => {   // 🚂 o vídeo da estação acabou: as perguntas aparecem sozinhas
      if (!cx.isConnected) return clearInterval(ivTrem); if (!(M && M.rev) || d.momento !== "video" || d.voltaSlide == null || d._fimAuto) return;
      let fim = false; try { fim = doisTelas ? !!(telaoInfo && telaoInfo.v && telaoInfo.v.estado === "fim" && telaoInfo.vid === (d.video || {}).vid) : !!(mestre && mestre.getPlayerState && mestre.getPlayerState() === 0); } catch (e) {}
      if (fim) { d._fimAuto = true; ir("leitura"); } }, 1500);

    /* ---- leitura: avançar, voltar, roleta, leu ---- */
    const N = () => M ? M.slides.length : 0;
    function irSlide(i) { if (!M) return; d.slide = Math.max(0, Math.min(N() - 1, i)); const sl = M.slides[d.slide];
      if ((sl.t === "pergunta" || (sl.t === "cp" && sl.k === "q")) && !doisTelas && P.sons && P.sons.pergunta) try { P.sons.pergunta(); } catch (e) {}   // 🤔 som de atenção (com 2 telas, toca no projetor; 🧾 também na correção)
      d.leitor = sl.t === "trecho" ? (d.lidos[sl.i] || null) : d.leitor; d.leu = sl.t === "trecho" ? !!d.lidos[sl.i] : d.leu; if (sl.t !== "pergunta" || !(d.perg && d.perg.slide === d.slide)) { if (sl.t === "pergunta") d.perg = null; } salvar(); agendarAuto(); agendarAutoRv(); }
    function sortear(pular) { if (!ctx.roleta) return; ctx.roleta({ leitura: true, pular: pular ? pular.id : null, aoEscolher: (a, ex) => { d.leitor = { id: a.id, nome: a.nome }; if (ex && ex.maestra) d.leitor.maestra = ex.maestra; if (ex && ex.duelo && ex.duelo.pts) ex.duelo.perderam.forEach(id => { d.xp[id] = (d.xp[id] || 0) + ex.duelo.pts; });   /* 🎙️ quem perdeu o duelo ganha os pontos por jogar */ d.leu = false; salvar(); } }); }
    function leu() { const sl = M.slides[d.slide]; if (!d.leitor || !sl) return; d.leu = true; d.lidos[sl.i] = d.leitor; d.xp[d.leitor.id] = (d.xp[d.leitor.id] || 0) + XP_LEITOR; const mae = d.leitor.maestra; if (mae && mae.id) d.xp[mae.id] = (d.xp[mae.id] || 0) + XP_LEITOR; salvar(); }   // 🌟 a maestra que escolheu ganha os mesmos pontos de quem leu
    async function registrarLeitura() {   // 📒 no Diário (aula do dia) e no relatório da família, como antes
      if (!M || M.cor) return; const leitores = Object.entries(d.lidos).filter(([, x]) => x).map(([i, x]) => ({ id: x.id, nome: x.nome, trecho: +i + 1 }));
      if (!leitores.length && !Object.keys(d.perguntas).length) return;
      const respostas = {}; Object.values(d.perguntas).forEach(pq => (pq.quem || []).forEach(id => { respostas[id] = (respostas[id] || 0) + 1; }));
      const reg = { feita: true, aid, mid, titulo: semTags(M.T.titulo), trechos: M.T.lista.length, video: !!d._viuVideo, leitores, perguntas: Object.entries(d.perguntas).map(([i, x]) => ({ trecho: (M.slides[i] || {}).i + 1, termo: x.termo, acertos: x.acertos, resp: x.resp })), acertosPorAluno: respostas, xp: d.xp, inicio: inicioLeitura, fim: Date.now() };
      const linha = `📖 Leitura guiada do texto "${semTags(M.T.titulo).replace(/^[^–]*–\s*/, "")}"${d._viuVideo ? " (com o vídeo da missão antes)" : ""}: ${M.T.lista.length} trechos; leram em voz alta: ${leitores.map(x => x.nome.split(" ")[0]).join(", ") || "—"}.`;
      try { await Promise.all(alvo.map(async id => { const ref = db().collection("prof/diario/turmas/" + id + "/aulas").doc(hoje()); let r0 = ""; try { const sn = await ref.get(); r0 = (sn.exists && sn.data().registro) || ""; } catch (e) {}
        const registro = r0.includes("📖 Leitura guiada") ? r0.replace(/📖 Leitura guiada[^\n]*/, linha) : (r0 ? r0.trim() + "\n" : "") + linha;
        return ref.set({ data: hoje(), leituraGuiada: reg, registro }, { merge: true }); })); } catch (e) { console.warn("diário leitura", e); }
    }
    async function largada() {
      if (P.confirmar && !(await P.confirmar("🏁 Dar a largada agora? Cada aluno vai para a missão e faz no próprio ritmo.", "🏁 Sim, valendo!"))) return;
      try { await Promise.all(alvo.map(id => db().collection("config").doc("hoje_" + id).set({ largadaEm: Date.now() }, { merge: true }))); } catch (e) { P.toast && P.toast("Não foi possível dar a largada: " + (e.message || e)); return; }
      fechar(true); P.toast && P.toast("🏁 Largada! A turma começou junta.");
    }
    async function fechar(semPergunta) {
      if (d.momento === "leitura") registrarLeitura();
      d.momento = "espera"; d.vinheta = null; pend = null; clearTimeout(tAuto); salvar(true); clearInterval(hb); clearInterval(ivOn); clearInterval(ivMus); clearTimeout(tPlay); clearTimeout(tVin);
      if (P.vinheta) P.vinheta.parar(cx.querySelector(".pc-palco-prof"));
      if (mestre) try { mestre.destroy(); } catch (e) {} mestre = null;
      if (P.lousa && P.lousa.fechar && P.lousa.estado && P.lousa.estado().modo) P.lousa.fechar();
      if (BC) BC.removeEventListener("message", onBC); removeEventListener("beforeunload", sairUnload);
      if (jan && !jan.closed) try { jan.close(); } catch (e) {}
      P.leituraAtual = null; document.body.classList.remove("pc-aberto", "pc-mini", "pc-2t"); if (pilula) pilula.remove(); cx.remove(); aberto = null;
    }

    /* ---- 🔗 qualquer vídeo do YouTube (colar o link), em sincronia, como antes no 📡 Transmitir ---- */
    async function colarLink() {
      const txt = P.perguntar ? await P.perguntar("Cole aqui o link do vídeo do YouTube:", "") : null; if (!txt) return;
      const m = String(txt).match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/) || String(txt).trim().match(/^([\w-]{11})$/);
      if (!m) { P.aviso ? P.aviso("Não reconheci esse link. Copie o endereço do vídeo no YouTube (ex.: https://youtu.be/…) e tente de novo.") : null; return; }
      ir("video", { vid: m[1], nome: "Vídeo do YouTube" });
    }
    /* ---- 📚 vídeo de outra missão da mesma apostila (23/11/2026, pedido do professor) ---- */
    function outraMissao() {
      const base = (P.apostila && P.apostila(aid) && P.apostila(aid).base) || aid, tudo = (P.videosMissao || {})[base] || {}, C = (P.conteudo || {})[aid] || (P.conteudo || {})[base];
      const tit = m => { const x = C && C.missoes.find(y => y.id === m); return x ? `${x.icone || ""} ${x.titulo || m}` : m.toUpperCase(); };
      const lista = Object.entries(tudo).flatMap(([m, v]) => (Array.isArray(v) ? v : [v]).filter(x => x && /^[\w-]{11}$/.test(x.id || x)).map((x, k) => ({ m, id: x.id || x, nome: x.nome || (k ? "vídeo extra (passo a passo)" : "vídeo da missão") })));
      if (!lista.length) { P.aviso && P.aviso("Esta apostila ainda não tem vídeos cadastrados."); return; }
      const dl = h(`<dialog class="pp-dlg pc-lista-v"><h2>📚 Vídeos desta apostila</h2><p class="ajuda">Toque num vídeo: ele passa em sincronia no projetor e nos computadores.</p>
        <div class="pc-lv">${lista.map((v, i) => `<button type="button" class="btn ${v.m === mid ? "btn-ok" : "btn-sec"}" data-i="${i}">${esc(tit(v.m))}<small> · ${esc(v.nome)}${v.m === mid ? " (missão de hoje)" : ""}</small></button>`).join("")}</div>
        <form method="dialog" class="row-btns"><button class="btn">Cancelar</button></form></dialog>`);
      document.body.appendChild(dl); dl.addEventListener("close", () => dl.remove()); dl.showModal();
      dl.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const v = lista[+b.dataset.i]; dl.close(); ir("video", { vid: v.id, nome: tit(v.m).replace(/^\S+\s/, "") + " · " + v.nome }); });
    }
    /* ---- ⬇ ir ao painel sem encerrar: os alunos continuam onde estão (sala de espera, slide ou vídeo) ---- */
    let mini = false, pilula = null;
    function minimizar() {
      if (P.lousa && P.lousa.fechar && P.lousa.estado && P.lousa.estado().modo) P.lousa.fechar();
      mini = true; document.body.classList.add("pc-mini"); document.body.classList.remove("pc-aberto");
      if (!pilula) { pilula = h(`<button type="button" class="pc-volta"></button>`); pilula.onclick = restaurar; document.body.appendChild(pilula); }
      pintarPilula();
    }
    function restaurar() { if (!mini) return; mini = false; document.body.classList.remove("pc-mini"); document.body.classList.add("pc-aberto"); if (pilula) { pilula.remove(); pilula = null; } pintar(); }
    function pintarPilula() { if (!pilula) return; const sl = M && M.slides[d.slide];
      pilula.innerHTML = `<span class="pc-vivo">● AO VIVO</span> 🎤 ${esc(ctx.nomeTurma || t.id)}: ${d.momento === "espera" ? `🚦 sala de espera (👥 ${d.on.n} de ${d.on.total})` : d.momento === "video" ? "🎬 vídeo" : sl && sl.t === "pergunta" ? "🤔 pergunta" : sl && sl.t === "estacao" ? "🚂 estação" : "📖 leitura"} · <b>▲ Voltar para a Aula ao vivo</b>`; }

    /* ---- a tela do professor ---- */
    function pintar() {
      if (mini) return pintarPilula();
      const ehVideo = d.momento === "video";
      cx.dataset.momento = d.momento;
      if (ehVideo && !doisTelas) { st.hidden = true; vbox.hidden = false; mestreLocal(d.video); }
      else { st.hidden = false; vbox.hidden = true;
        if (d.momento !== "leitura" || M) { pintarSlide(st, d, M || { T: { lista: [], termos: [] }, slides: [] }, "prof");
          if (M && L().ligarPalavras) L().ligarPalavras(st, M.T.termos, "prof", x => { d.termo = { t: semTags(x.termo), slide: d.slide }; salvar(); });
          const fx = st.querySelector(".pc-termo-x"); if (fx) fx.onclick = () => { d.termo = null; salvar(); }; } }
      const sl = M && M.slides[d.slide];
      if (pend) {   // 📽️ esperando a janela do projetor ficar pronta (os alunos ainda estão livres)
        stEl.innerHTML = `<div class="pc-prep">📽️ <b>${pend.momento === "video" ? "🎬 Vídeo" : "📖 Leitura guiada"} pronto para começar.</b><br>Arraste a janela do projetor até o projetor e <b>clique nela</b> (tela cheia e som). Só nesse clique as telas dos alunos travam e a vinheta começa em todas.<br><small>Enquanto isso, os alunos continuam livres na sala de espera.</small></div>`;
        bts.innerHTML = ""; [["pc-g pc-verde", "▶ Começar mesmo assim", () => { const pp = pend; pend = null; irAgora(pp.momento, pp.o2, true); }, "Se a janela do projetor não responder"],
          ["", "📽️ Abrir a janela do projetor", garantirTelao], ["pc-sai", "✕ Cancelar", () => { pend = null; pintar(); }]].forEach(([c, txt, fn, dica]) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn pc-b " + c; b.textContent = txt; if (dica) b.title = dica; b.onclick = fn; bts.appendChild(b); });
        relatorio(); return; }
      stEl.innerHTML = d.momento === "espera" ? `🚦 <b>Sala de espera</b> · 👥 <b>${d.on.n}</b> de ${d.on.total} entraram`
        : ehVideo ? `🎬 <b>Vídeo:</b> ${esc(d.video && d.video.titulo || "")}<br><span class="pc-remoto-info"></span>`
        : !sl ? "📖 carregando o texto…" : sl.t === "cp" ? `⚔️ <b>Revanche da Prova</b> · ${sl.k === "q" ? `round ${sl.num} de ${M.nQ}` : sl.k === "fim" ? "fim" : "começo"}` : sl.t === "estacao" ? `🚂 <b>${sl.m === "fim" ? "Fim da viagem" : sl.m === "abertura" ? "Abertura da viagem" : `Estação ${sl.num} de ${M.nEst}`}</b> · slide ${d.slide + 1} de ${N()}` : sl.t === "pergunta" ? `🤔 <b>Pergunta relâmpago</b> · slide ${d.slide + 1} de ${N()}` : `📖 <b>Trecho ${sl.i + 1}</b> de ${M.T.lista.length} · slide ${d.slide + 1} de ${N()} · ${d.leitor ? `lendo: <b>${esc(nomeCurto(d.leitor.nome))}</b>${d.leu ? " ✔" : ""}` : "falta sortear quem lê"}`;
      const B = [];   // [classe, rótulo, ação, dica]
      if (vinAtiva()) B.push(["pc-g pc-amarelo", "⏭ Pular vinheta", pularVinheta, d.momento === "video" ? "O vídeo começa agora" : "Vai direto para o primeiro trecho"]);
      if (d.momento === "espera") {
        if (RET) { const r = RET, lt = r.momento === "leitura";
          B.push(["pc-g pc-amarelo", lt ? `↩️ Continuar a leitura de onde parou${M ? ` (slide ${(r.slide || 0) + 1} de ${N()})` : ""}` : `↩️ Voltar ao vídeo (${esc((r.video && r.video.titulo) || "vídeo")})`, () => retomar(), "A aula ao vivo fechou (F5 ou a página recarregou): volta para onde estava, com os pontos e as respostas de antes"]);
          B.push(["", "✕ Não, começar do zero", () => { RET = null; pintar(); }]); }
        const comAviso = AV && AV.video && !AV.feito;
        B.push(["pc-g pc-verde", comAviso ? "🎬 Começar pelo vídeo (antes, o 📢 aviso)" : "🎬 Começar pelo vídeo", () => { d._viuVideo = true; ir("video"); }, comAviso ? "Primeiro o vídeo do aviso da semana; quando ele acabar, o vídeo da aula começa sozinho" : vids.length ? vids[0].nome : "Esta missão não tem vídeo"]);
        if (AV && AV.vid && !AV.feito) B.push(["", "📢 Tocar só o aviso", () => { marcarAviso(); ir("video", { vid: AV.vid, nome: "📢 Aviso da semana" }); }, "O vídeo do aviso da semana; a faixa sai do lobby"]);
        if (M && M.rev) B.push(["pc-g pc-azul", "🚂 Começar o Trem da Revisão", () => ir("leitura"), "Estações das missões que a turma viu: vídeo e perguntas de cada uma"]);
        else B.push(["pc-g pc-azul", "📖 Começar pela leitura", () => ir("leitura")]);
        if (mid === "rv" && (ctx.revisa || []).length) {
          B.push(["", tremLigado() ? "🚂 Trem da Revisão: ligado" : "🚂 Trem da Revisão: desligado", () => trocarTrem(!tremLigado()), "Desligado, a leitura da revisão volta a ser o texto com as instruções"]);
          if (tremLigado()) { B.push(["", autoLigado() ? "🤖 Automático: ligado" : "✋ Manual (automático desligado)", () => trocarAuto(!autoLigado()), "Automático: a estação abre o vídeo, as perguntas vêm sozinhas e, depois da resposta, passa para a próxima. Manual: você passa pelos botões"]); B.push(["", "➖ pergunta por estação", () => trocarN(-1), "Menos perguntas em cada estação"]); B.push(["", `➕ pergunta por estação (agora: ${perguntasPorEstacao()})`, () => trocarN(1), "Mais perguntas em cada estação (de 1 a 8)"]); } }
        if (vids.length > 1) vids.slice(1).forEach(v => B.push(["", "🎬 " + v.nome, () => ir("video", { vid: v.id })]));
        if (ctx.correcao) { const nq = cpQs().length, tot = Object.values(ctx.correcao.stats).filter(x => x.n > 0).length;
          B.push(["pc-g pc-azul", `⚔️ Começar a Revanche da Prova (${nq} rounds)`, comecarCorrecao, "Questão por questão, as que a turma mais errou primeiro: a certa, o porquê e quantos % acertaram (sem nomes). Cada aluno vê só na tela dele se acertou"]);
          B.push(["", "➖ rounds", () => trocarCpN(-1)]); B.push(["", `➕ rounds (agora: ${cpN() ? cpN() : "todos"} de ${tot})`, () => trocarCpN(1)]);
          B.push(["", rvLigada() ? "⚔️ Responder de novo (revanche): ligado" : "👀 Só mostrar (revanche desligada)", () => trocarRv("pc-rv", !rvLigada()), "Ligado: cada aluno responde de novo na tela dele e ganha XP se acertar; o placar mostra prova × revanche. Desligado: só mostra a certa e o porquê"]);
          B.push(["", pistasLigadas() ? "🔦 Pistas: ligadas" : "🔦 Pistas: desligadas", () => trocarRv("pc-rv-pista", !pistasLigadas()), "A pista clareia a questão sem entregar a resposta"]);
          B.push(["", rvAuto() ? "🤖 Automático: ligado" : "✋ Manual (automático desligado)", () => trocarRv("pc-rv-auto", !rvAuto()), "Automático: depois da resposta, passa sozinho para o próximo round. Manual: você passa pelo Próximo ▶"]); }
        if (P.duelo) B.push(["", P.duelo.rotuloBotao(), () => P.duelo.abrirAjustes(() => pintar()), "🎙️ Duelo do microfone: duas (ou três) roletas e um jogo rápido para decidir quem lê. Liga, desliga e ajusta aqui"]);
        B.push(["pc-g pc-largada", "🏁 Dar a largada", largada, "Cada aluno vai para a missão, no próprio ritmo"]);
        B.push(["", "📚 Vídeo de outra missão", outraMissao, "Todos os vídeos desta apostila, de qualquer missão"]);
        B.push(["", "🔗 Outro vídeo (colar link do YouTube)", colarLink, "Qualquer vídeo do YouTube, em sincronia em todos os computadores"]);
        if (doisTelas) B.push(["", "📽️ Abrir a janela do projetor", garantirTelao]);
        B.push(["pc-mini", "⬇ Ir ao painel (os alunos continuam esperando)", minimizar, "Para ver códigos, chamada etc. Volte pelo botão 🎤 no alto da tela"]);
        B.push(["pc-sai", "✕ Fechar a Aula ao vivo", () => fechar()]);
      } else if (ehVideo) {
        const e = estadoMestre() || {};
        B.push(["pc-g " + (e.tocando ? "pc-amarelo" : "pc-verde"), e.tocando ? "⏸ Pausar" : "▶️ Play", () => remoto(e.tocando ? "pause" : "play")]);
        B.push(["", e.mudo ? "🔊 Ligar o som" : "🔇 Tirar o som", () => remoto(e.mudo ? "som" : "mudo")]);
        B.push(["", "⏮ Voltar ao início (pausado)", () => remoto("inicio")]);
        if (doisTelas) B.push(["", "📽️ Abrir a janela do projetor", garantirTelao]);
        if (M && M.rev && d.voltaSlide != null) B.push(["pc-g pc-azul", "🤔 Ir para as perguntas da estação", () => ir("leitura"), "Também acontece sozinho quando o vídeo acaba"]);
        else B.push(["pc-azul", "📖 Ir para a leitura", () => ir("leitura")]);
        { const e2 = estadoMestre(), acabou = (d.video && d.video.estado === "fim") || (e2 && e2.dur > 0 && e2.pos >= e2.dur - 3);
          if (acabou && !(M && M.rev) && ctx.largadaFim !== false) B.push(["pc-g pc-largada", "🏁 Dar a largada (fecha o vídeo e começa a missão)", largada, "O mesmo que fechar o vídeo e dar a largada na sala de espera, de uma vez"]); }   // 🏁 P37
        B.push(["", "📚 Vídeo de outra missão", outraMissao]);
        B.push(["", "🔗 Trocar por outro link", colarLink]);
        B.push(["pc-mini", "⬇ Ir ao painel", minimizar, "O vídeo continua; volte pelo botão 🎤 no alto da tela"]);
        B.push(["pc-sai", "✕ Fechar o vídeo (volta à sala de espera)", () => ir("espera")]);
      } else if (sl && sl.t === "cp") {
        if (sl.k === "q" && !(d.perg && d.perg.slide === d.slide && d.perg.revelada)) B.push(["pc-g pc-verde", d.cor && d.cor.rev ? "✅ Mostrar a resposta agora" : "👁️ Mostrar a resposta", revelarCp, "A certa em verde, o porquê e quantos % acertaram; na tela de cada aluno aparece se ele acertou"]);
        B.push(["pc-nav", "◀ Anterior", () => irSlide(d.slide - 1)]);
        B.push(["pc-nav pc-g pc-azul", d.slide < N() - 1 ? "Próximo ▶" : "🏁 Fim da revanche: voltar à sala de espera", () => d.slide < N() - 1 ? irSlide(d.slide + 1) : sairCorrecao()]);
        B.push(["", pistasLigadas() ? "🔦 Pistas: ligadas" : "🔦 Pistas: desligadas", () => trocarRv("pc-rv-pista", !pistasLigadas())]);
        B.push(["", rvAuto() ? "🤖 Automático: ligado (toque para manual)" : "✋ Manual (toque para automático)", () => trocarRv("pc-rv-auto", !rvAuto())]);
        B.push(["pc-ferr", "✏️ Riscar", () => P.lousa && P.lousa.ferramenta && P.lousa.ferramenta("pincel"), "O risco aparece no projetor e nos computadores dos alunos"]);
        B.push(["pc-ferr", "🔴 Laser", () => P.lousa && P.lousa.ferramenta && P.lousa.ferramenta("laser")]);
        B.push(["pc-ferr", "🧽 Apagar riscos", () => P.lousa && P.lousa.limparPincel && P.lousa.limparPincel()]);
        B.push(["pc-mini", "⬇ Ir ao painel", minimizar, "Os alunos continuam no slide; volte pelo botão 🎤 no alto da tela"]);
        B.push(["pc-sai", "✕ Sair da revanche (volta à sala de espera)", sairCorrecao]);
      } else if (sl) {
        if (sl.t === "trecho") {
          if (!d.leitor) B.push(["pc-g pc-roxo", "🎡 Sortear quem lê", () => sortear()]);
          else if (!d.leu) { B.push(["pc-g pc-verde", `✔ Leu! (+${XP_LEITOR} XP)`, leu]); B.push(["", "⏭ Pular (sortear outro)", () => { const a = d.leitor; d.leitor = null; salvar(); sortear(a); }]); }
          else B.push(["pc-roxo", "🎡 Sortear outro leitor", () => { d.leitor = null; d.leu = false; salvar(); sortear(); }]);
        } else if (sl.t === "estacao") {
          if (sl.vid) B.push(["pc-g pc-verde", sl.m === "abertura" ? "🎬 Ver a abertura da viagem" : "🎬 Ver o vídeo da estação", () => { d.voltaSlide = d.slide + 1; ir("video", { vid: sl.vid, nome: sl.m === "abertura" ? "Trem da Revisão" : "Estação " + sl.m.toUpperCase() + " · " + sl.titulo }); }, "Quando o vídeo acabar, as perguntas da estação aparecem sozinhas"]);
          if (sl.m === "fim") B.push(["pc-g pc-largada", "🏁 Dar a largada (atividades da revisão)", largada]);
        } else if (!(d.perg && d.perg.revelada)) B.push(["pc-g pc-verde", "✅ Mostrar a resposta agora", revelar, "Aparece sozinha quando todos os que estão online responderem"]);
        if (M.rev) B.push(["", autoLigado() ? "🤖 Automático: ligado (toque para manual)" : "✋ Manual (toque para automático)", () => trocarAuto(!autoLigado()), "Automático: a estação abre o vídeo sozinha e, depois da resposta, passa para a próxima. Manual: você passa pelo Próximo ▶"]);
        B.push(["pc-nav", "◀ Anterior", () => irSlide(d.slide - 1)]);
        B.push(["pc-nav pc-g pc-azul", d.slide < N() - 1 ? "Próximo ▶" : "🏁 Fim do texto: voltar à sala de espera", () => d.slide < N() - 1 ? irSlide(d.slide + 1) : ir("espera")]);
        // 🏁 P37 (04/12/2026): no último slide, a largada direto daqui (fecha a leitura e larga, sem os alunos ficarem soltos na sala de espera)
        if (!M.rev && d.slide >= N() - 1 && ctx.largadaFim !== false) B.push(["pc-g pc-largada", "🏁 Dar a largada (fecha a leitura e começa a missão)", largada, "O mesmo que fechar a leitura e dar a largada na sala de espera, de uma vez"]);
        B.push(["pc-ferr", "✏️ Riscar", () => P.lousa && P.lousa.ferramenta && P.lousa.ferramenta("pincel"), "O risco aparece no projetor e nos computadores dos alunos"]);
        B.push(["pc-ferr", "🔴 Laser", () => P.lousa && P.lousa.ferramenta && P.lousa.ferramenta("laser")]);
        B.push(["pc-ferr", "🧽 Apagar riscos", () => P.lousa && P.lousa.limparPincel && P.lousa.limparPincel()]);
        B.push(["pc-ferr", "🖱️ Mouse (clicar nas palavras)", () => P.lousa && P.lousa.ferramenta && P.lousa.ferramenta("mouse")]);
        if (vids.length) B.push(["", "🎬 Ir para o vídeo", () => { d._viuVideo = true; ir("video"); }]);
        B.push(["pc-mini", "⬇ Ir ao painel", minimizar, "Os alunos continuam no slide; volte pelo botão 🎤 no alto da tela"]);
        B.push(["pc-sai", "✕ Fechar a leitura (volta à sala de espera)", () => ir("espera")]);
      }
      bts.innerHTML = ""; B.forEach(([c, txt, fn, dica]) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn pc-b " + (c || ""); b.textContent = txt; if (dica) b.title = dica; b.onclick = ev => { try { P.sons && P.sons.destravar && P.sons.destravar(); } catch (e) {} fn(ev); }; bts.appendChild(b); });
      const fer = P.lousa && P.lousa.estado ? P.lousa.estado() : {}; bts.querySelectorAll(".pc-ferr").forEach(b => { const f = /Riscar/.test(b.textContent) ? "pincel" : /Laser/.test(b.textContent) ? "laser" : /Mouse/.test(b.textContent) ? "mouse" : ""; b.classList.toggle("on", !!f && (fer.modo === "pincel" ? fer.ferr === f : f === "mouse")); b.addEventListener("click", () => setTimeout(pintar, 50)); });
      if (ehVideo) pintarRemoto();
      relatorio();
    }
    function relatorio() {   // 👥 a turma agora
      if (!doisTelas && !abrirTurma) return;
      const pr = ctx.getProg(), on = new Set(online().map(a => a.id)), sl = M && M.slides[d.slide], perg = d.momento === "leitura" && sl && sl.t === "pergunta", k = d.sessao + "_" + d.slide;
      const fo = foraIds(), tirar = P.foraAula && P.foraAula.cfg().liga !== false;
      const linhas = ctx.alunos.filter(a => !fo.has(a.id)).map(a => { const p = docP(a.id), s2 = pr.find(x => x.tipo === "sessao" && x.alunoId === a.id), tl = pr.find(x => x.tipo === "tela" && x.alunoId === a.id);
        const pc = s2 && /^PC\d+$/.test(s2.pc || "") ? s2.pc.slice(2) : "", junto = !!(p && p.momento === d.momento && Date.now() - ms(p.ping) < 45000), r = p && p.resp ? p.resp[k] : undefined;
        const leuA = Object.values(d.lidos).some(x => x && x.id === a.id), saiu = tl && tl.saidas && tl.saidas[hoje()] ? tl.saidas[hoje()] : 0;
        return { a, on: on.has(a.id), pc, junto, r, leuA, saiu, falhou: p && p.falhou, xp: d.xp[a.id] || 0 }; }).sort((x, y) => (y.on - x.on) || x.a.nome.localeCompare(y.a.nome, "pt-BR"));
      const nOn = linhas.filter(x => x.on).length, nJ = linhas.filter(x => x.junto).length, falhas = linhas.filter(x => x.falhou && d.momento === "video");
      rel.innerHTML = `<p class="pc-rel-t">👥 A turma agora</p><div class="pc-num"><span>✅ <b>${nOn}</b> de ${linhas.length} entraram</span>${fo.size ? `<span>🚪 <b>${fo.size}</b> fora da aula</span>` : ""}${d.momento !== "espera" ? `<span>👀 <b>${nJ}</b> acompanhando</span>` : ""}${perg ? `<span>✋ <b>${(d.perg && d.perg.resp) || 0}</b> responderam</span>` : ""}${falhas.length ? `<span class="alerta">😕 vídeo não abriu: ${falhas.map(x => esc(nomeCurto(x.a.nome))).join(", ")}</span>` : ""}</div>
        <table class="pc-tab"><thead><tr><th>Aluno</th><th>PC</th><th>Agora</th>${perg ? "<th>Resp.</th>" : ""}<th>XP</th>${tirar ? "<th></th>" : ""}</tr></thead><tbody>${linhas.map(x => `<tr class="${x.on ? "" : "fora"}"><td>${esc(nomeCurto(x.a.nome))}${x.leuA ? " 🎤" : ""}</td><td>${x.pc ? "💻 " + x.pc : "–"}</td>
          <td>${!x.on ? "⚪ não entrou" : d.momento === "espera" ? "🟢 na sala de espera" : x.falhou && d.momento === "video" ? "😕 vídeo não abriu" : x.junto ? "🟢 acompanhando" : "🟡 abrindo…"}${x.saiu ? ` <small>🖥️ saiu ${x.saiu}×</small>` : ""}</td>${perg ? `<td>${x.r == null ? "…" : d.perg && d.perg.revelada ? (x.r === sl.q.certa ? "✅" : "❌") : "✔"}</td>` : ""}<td>${x.xp ? "⭐ +" + x.xp : ""}</td>${tirar ? `<td><button type="button" class="pc-tirar" data-fora-tirar="${esc(x.a.id)}" title="🚪 Tirar ${esc(nomeCurto(x.a.nome))} da aula (foi embora, comportamento…)" aria-label="Tirar ${esc(nomeCurto(x.a.nome))} da aula">🚪</button></td>` : ""}</tr>`).join("")}</tbody></table>${P.foraAula ? P.foraAula.bloco(t.id) : ""}`;
    }
    aberto = { ir, fechar, restaurar, minimizar, d: () => d, cx, pintar };
    Promise.all([tr, avP.catch(() => {})]).then(() => { if (op.momento && op.momento !== "espera") ir(op.momento, op); });
    salvar(); contar();
    return aberto;
  }

  P.palco = { ouvir, telao, abrir, aberto: () => aberto, material, _A: A };
})();

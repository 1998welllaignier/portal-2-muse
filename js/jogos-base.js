/* 🎮 BIBLIOTECA DE JOGOS DA SALA DE ESPERA (20/11/2026, pedido do professor Welington Laignier)
   - Muitos jogos, para o aluno não enjoar no decorrer do ano: jogos de AÇÃO (inspirados nos que eles jogam no celular,
     mas com nome, desenho e regras nossos) e jogos de INFORMÁTICA (aprende brincando).
   - LIBERAÇÃO AUTOMÁTICA: cada jogo tem uma data de estreia (calendário abaixo, como os temas). A Sala de espera só mostra
     os que já estrearam, num rodízio diário (até 6 por aula, sempre com os jogos novos). O professor pode soltar um jogo
     antes da hora no painel (config/geral.jogosLiberados).
   - COMO JOGAR: antes de todo jogo aparece um tutorial animado (a mãozinha 👆 mostrando o que fazer, ou as teclas
     sendo apertadas) e os passos em frases curtas com ícones, para quem ainda lê devagar.
   - PONTOS: cada jogo chama api.ponto() quando o aluno vai bem (a Sala de espera dá +5 por acerto, sem teto).
     Pontos “rápidos demais” (menos de 1,2 s entre um e outro) são ignorados, para ninguém trapacear.
   - RECORDE PESSOAL: guardado em progresso/<aluno>_espera.recordes (cada jogo, a maior pontuação). */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const R = n => Math.floor(Math.random() * n);
  const lista = [];

  /* 📅 CALENDÁRIO SUGERIDO DE ESTREIAS (um jogo novo a cada ~2 semanas de aula; ajuste aqui se quiser) */
  const ESTREIA = {
    alvo: "2026-11-20", palavra: "2026-11-20", arquivo: "2026-11-20", tecla: "2026-11-20",
    "corta-virus": "2026-11-23", "corrida-cabo": "2026-11-23",
    "voo-wifi": "2026-11-30", "labirinto-antivirus": "2026-11-29", "chuva-letras": "2026-12-07",
    // ano letivo de 2027
    cobrinha: "2027-02-08", "acerta-bug": "2027-02-22", "senha-forte": "2027-03-08", "bloco-a-bloco": "2027-03-22",
    "golpe-ou-verdade": "2027-04-05", "combina-icones": "2027-04-19", "monte-pc": "2027-05-03", "quebra-spam": "2027-05-17",
    "atalho-relampago": "2027-05-31", "memoria": "2027-06-14", "binario": "2027-06-28", "2048-bytes": "2027-08-02",
    "robo-labirinto": "2027-08-16", "bolhas-pixels": "2027-08-30", "atravessa-rede": "2027-09-13"
  };

  function registrar(def) { def.estreia = def.estreia || ESTREIA[def.id] || "2027-12-31"; lista.push(def); }
  const hojeS = () => (P.nuvem && P.nuvem.hoje) ? P.nuvem.hoje() : new Date().toLocaleDateString("sv-SE");
  const NOVO_DIAS = 14;
  const ehNovo = j => { const d = (new Date(hojeS()) - new Date(j.estreia)) / 864e5; return d >= 0 && d < NOVO_DIAS; };

  /* jogos liberados hoje (data de estreia já passou ou o professor soltou antes) */
  let liberadosProf = [];
  async function lerLiberados() {
    try { const sn = await P.nuvem.app(0).db.collection("config").doc("geral").get(); liberadosProf = (sn.exists && sn.data().jogosLiberados) || []; } catch (e) {}
  }
  const liberados = () => lista.filter(j => j.estreia <= hojeS() || liberadosProf.includes(j.id));
  /* 🔁 rodízio do dia: até 6 jogos, sempre os novos + um sorteio fixo do dia para a turma (todos veem os mesmos) */
  function doDia(turma, max) {
    max = max || 6;
    const L = liberados(); if (L.length <= max) return L;
    let seed = 0; for (const c of hojeS() + (turma || "")) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const novos = L.filter(ehNovo).sort((a, b) => a.estreia < b.estreia ? 1 : a.estreia > b.estreia ? -1 : 0),   // o mais novo primeiro (25/11/2026)
       resto = L.filter(j => !ehNovo(j)).map(j => [rnd(), j]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    // mistura ação e informática
    const out = novos.slice(0, max);
    for (const cat of ["acao", "info", "acao", "info", "acao", "info"]) { if (out.length >= max) break; const i = resto.findIndex(j => j.cat === cat && !out.includes(j)); if (i >= 0) out.push(resto.splice(i, 1)[0]); }
    while (out.length < max && resto.length) out.push(resto.shift());
    return out;
  }
  const proximos = () => lista.filter(j => !liberados().includes(j)).sort((a, b) => a.estreia < b.estreia ? -1 : 1);

  /* ---------------- ajudantes de desenho para os tutoriais animados ---------------- */
  const D = {
    mao(ctx, x, y, clicando) {
      if (clicando) { ctx.save(); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3; ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); ctx.globalAlpha = .4; ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.font = "34px 'Segoe UI Emoji','Noto Color Emoji',sans-serif"; ctx.textBaseline = "top"; ctx.fillText("👆", x - 12, y - 4); ctx.restore();
    },
    tecla(ctx, x, y, rot, apertada, w) {
      w = w || 40; const h = 38, dy = apertada ? 4 : 0;
      ctx.save(); ctx.fillStyle = "#334155"; rr(ctx, x, y + 5, w, h, 7); ctx.fill();
      ctx.fillStyle = apertada ? "#fde68a" : "#fff"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; rr(ctx, x, y + dy, w, h, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.font = `bold ${rot.length > 2 ? 13 : 18}px Inter,Arial`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(rot, x + w / 2, y + dy + h / 2); ctx.restore();
    },
    texto(ctx, x, y, t, cor, tam, al) { ctx.save(); ctx.fillStyle = cor || "#0f172a"; ctx.font = `bold ${tam || 16}px Inter,Arial`; ctx.textAlign = al || "center"; ctx.textBaseline = "middle"; ctx.fillText(t, x, y); ctx.restore(); },
    emoji(ctx, x, y, e, tam) { ctx.save(); ctx.font = `${tam || 28}px 'Segoe UI Emoji','Noto Color Emoji',sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(e, x, y); ctx.restore(); },
    lerp: (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k)),
    fundo(ctx, W, H, c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1 || "#e0f2fe"); g.addColorStop(1, c2 || "#f8fafc"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  };
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  D.rr = rr;

  /* ---------------- motor dos jogos de canvas ---------------- */
  function montarCanvas(area, W, H) {
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H; cv.className = "jg-canvas"; cv.tabIndex = 0; cv.style.setProperty("--ar", String(W / H)); area.appendChild(cv);
    const ctx = cv.getContext("2d");
    const pos = ev => { const r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height }; };
    return { cv, ctx, pos };
  }
  function rodarCanvas(area, def, api) {
    const W = def.W || 800, H = def.H || 450;
    const { cv, ctx, pos } = montarCanvas(area, W, H);
    const jogo = def.criar(Object.assign({}, api, { W, H, ctx, D }));
    let ult = performance.now(), vivo = true, raf = 0;
    const loop = t => { if (!vivo) return; const dt = Math.min(0.05, (t - ult) / 1000); ult = t;
      if (!document.hidden) { try { jogo.update && jogo.update(dt); jogo.draw && jogo.draw(ctx); } catch (e) { console.warn(def.id, e); } }
      raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const K = ev => { if (!cv.isConnected) return limpar(); if (ev.target && /input|textarea|select/i.test(ev.target.tagName)) return;
      if (jogo.tecla) { const usou = jogo.tecla(ev.key, ev.type === "keydown", ev); if (usou !== false && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(ev.key)) ev.preventDefault(); } };
    let apertado = false;
    cv.onpointerdown = ev => { apertado = true; cv.setPointerCapture(ev.pointerId); cv.focus({ preventScroll: true }); const p = pos(ev); jogo.desce && jogo.desce(p.x, p.y); };
    cv.onpointermove = ev => { const p = pos(ev); jogo.move && jogo.move(p.x, p.y, apertado); };
    cv.onpointerup = cv.onpointercancel = ev => { apertado = false; const p = pos(ev); jogo.sobe && jogo.sobe(p.x, p.y); };
    addEventListener("keydown", K); addEventListener("keyup", K);
    function limpar() { vivo = false; cancelAnimationFrame(raf); removeEventListener("keydown", K); removeEventListener("keyup", K); }
    setTimeout(() => cv.focus({ preventScroll: true }), 50);
    return limpar;
  }

  /* ---------------- tela: menu → como jogar → jogo → fim ---------------- */
  function abrir(box, opc) {
    // opc: { turma, ganhar(n, el), recordes: {id: pts}, salvarRecorde(id, pts) }
    let parar = () => {};
    /* 🖥️ TELA CHEIA (26/11/2026, pedido do professor): ao tocar em ▶️ jogar, o jogo ocupa a tela inteira (tela cheia do próprio jogo);
       ao sair do jogo (🚪 Sair do jogo, ❓ Como jogar ou 🎮 Outro jogo no fim) volta ao normal. Se a página já estava em tela cheia,
       continua em tela cheia (o navegador volta para a página). Jogar de novo continua em tela cheia. */
    // ⚠️ 26/11/2026: a Sala de espera também usa tela cheia (pedido do professor), protegida pelo vigia abaixo: vídeo, leitura,
    //    roleta, pódio ou janela por cima → o jogo sai da tela cheia na hora; na largada a sala de espera troca de tela e a tela cheia
    //    do jogo some junto. opc.telaCheia === false desliga, se um dia precisar.
    const usaCheia = opc.telaCheia !== false;
    if (usaCheia) box.classList.add("jg-fs");
    // 🛟 segurança: se abrir a Aula ao vivo, a roleta, o pódio ou uma janela por cima, o jogo sai da tela cheia na hora
    const vigia = new MutationObserver(ms => { if (document.fullscreenElement !== box) return;
      if (ms.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches("dialog, .pc-aluno, .rol-aluno, .rl-cobre, .sala-dlg, .pp-dlg, .pc-volta") || (n.querySelector && n.querySelector(".pc-aluno, .rol-aluno"))))) || document.querySelector("dialog[open]")) cheiaOff(); });
    try { vigia.observe(document.body, { childList: true }); } catch (e) {}
    // ⌨️ Esc continua sendo tecla do jogo (ex.: pular a história do Byte): o navegador só sai da tela cheia se SEGURAR o Esc
    const trava = on => { try { const k = navigator.keyboard; if (!k) return; on ? k.lock && k.lock(["Escape"]).catch(() => {}) : k.unlock && k.unlock(); } catch (e) {} };
    const cheiaOn = () => { try { if (usaCheia && document.fullscreenElement !== box && box.requestFullscreen) box.requestFullscreen({ navigationUI: "hide" }).then(() => trava(true)).catch(() => {}); } catch (e) {} };
    const cheiaOff = () => { try { if (document.fullscreenElement === box) { trava(false); document.exitFullscreen().catch(() => {}); } } catch (e) {} };
    const recordes = opc.recordes || {};
    // 🏆 recordes da turma e da série (publicados pelo painel do professor em config/recordes_*; 20/11/2026)
    let recT = {}, recS = {};
    const meu = r => r && (opc.eu || []).includes(r.id);
    const lerRecordes = () => { try { const db = P.nuvem && P.nuvem.app(0).db; if (!db || !opc.turma) return Promise.resolve();
      return Promise.all([db.collection("config").doc("recordes_" + opc.turma).get(), opc.serie ? db.collection("config").doc("recordes_s" + opc.serie).get() : null])
        .then(([a, b]) => { recT = (a && a.exists && a.data().jogos) || {}; recS = (b && b.exists && b.data().jogos) || {}; }).catch(() => {}); } catch (e) { return Promise.resolve(); } };
    function mural() {
      parar(); parar = () => {}; cheiaOff();
      const lin = liberados().map(j => { const t = recT[j.id], sr = recS[j.id], eu = recordes[j.id];
        return `<tr><th>${j.ic} ${esc(j.nome)}</th><td>${t ? `${meu(t) ? "⭐ " : ""}<b>${esc(t.nome)}</b> · ${t.pts}` : "—"}</td><td>${sr ? `<b>${esc(sr.nome)}</b> <small>(${esc(sr.turma || "")})</small> · ${sr.pts}` : "—"}</td><td>${eu || "—"}</td></tr>`; }).join("");
      box.innerHTML = `<div class="jg-como-topo"><h3>🏆 Mural de recordes</h3><button type="button" class="btn btn-sec btn-peq" data-x="menu">← Jogos</button></div>
        <p class="ajuda">O recorde da turma e o da série se atualizam durante a aula, quando o professor está com o painel aberto.</p>
        <div class="jg-mural-cx"><table class="jg-mural"><thead><tr><th>Jogo</th><th>🏆 Da turma</th><th>🌟 Da série</th><th>⭐ Seu</th></tr></thead><tbody>${lin}</tbody></table></div>`;
      box.querySelector('[data-x="menu"]').onclick = menu;
    }
    function menu() {
      parar(); parar = () => {}; cheiaOff();
      const hoje = opc.todos ? liberados() : doDia(opc.turma), prox = proximos()[0];   // opc.todos: 🎮 Sala de jogos do 5º ano (todos os jogos; 25/11/2026)
      box.innerHTML = `<div class="jg-menu-topo"><h3>🎮 Escolha um jogo</h3><span class="ajuda">${opc.todos ? `Todos os ${hoje.length} jogos liberados` : `Os jogos de hoje · ${hoje.length} de ${liberados().length} liberados`}${prox ? ` · próximo jogo novo: <b>${esc(prox.ic)} ${esc(prox.nome)}</b> em ${prox.estreia.slice(8, 10)}/${prox.estreia.slice(5, 7)}` : ""}</span></div>
        <div class="jg-menu">${hoje.map(j => `<button type="button" class="jg-card ${j.cat}" data-j="${esc(j.id)}">${ehNovo(j) ? `<span class="jg-novo">🆕 NOVO</span>` : ""}<span class="jg-ic">${j.ic}</span><b>${esc(j.nome)}</b><small>${j.cat === "acao" ? "🕹️ Ação" : "💻 Informática"}</small>${recordes[j.id] || recT[j.id] ? `<small class="jg-card-rec">${recordes[j.id] ? `⭐ seu ${recordes[j.id]}` : ""}${recordes[j.id] && recT[j.id] ? " · " : ""}${recT[j.id] ? `🏆 turma ${recT[j.id].pts}` : ""}</small>` : ""}</button>`).join("")}</div>
        <p class="jg-mural-bt"><button type="button" class="btn btn-sec btn-peq" data-x="mural">🏆 Mural de recordes da turma e da série</button></p>`;
      box.querySelectorAll("[data-j]").forEach(b => b.onclick = () => comoJogar(lista.find(j => j.id === b.dataset.j)));
      box.querySelector('[data-x="mural"]').onclick = mural;
    }
    function comoJogar(j) {
      parar(); cheiaOff();
      box.innerHTML = `<div class="jg-como"><div class="jg-como-topo"><h3>${j.ic} ${esc(j.nome)}</h3><button type="button" class="btn btn-sec btn-peq" data-x="menu">← Outros jogos</button></div>
        <div class="jg-como-corpo"><div class="jg-demo"><canvas width="360" height="220"></canvas><span class="jg-demo-tag">👀 Veja como se joga</span></div>
          <div><p class="jg-como-t">Como jogar:</p><ol class="jg-passos">${j.como.map(p => `<li>${p}</li>`).join("")}</ol>
          <p class="jg-controle">${j.controle || ""}</p>
          <button type="button" class="btn btn-grande btn-ok" data-x="jogar">▶️ Entendi, vamos jogar!</button></div></div></div>`;
      box.querySelector('[data-x="menu"]').onclick = menu;
      box.querySelector('[data-x="jogar"]').onclick = () => jogar(j);
      const cv = box.querySelector(".jg-demo canvas"), ctx = cv.getContext("2d"); let vivo = true, t0 = performance.now();
      const f = t => { if (!vivo || !cv.isConnected) return; ctx.clearRect(0, 0, 360, 220); try { j.demo(ctx, ((t - t0) / 1000) % (j.demoDur || 4), 360, 220, D); } catch (e) {} requestAnimationFrame(f); };
      requestAnimationFrame(f); parar = () => { vivo = false; };
      setTimeout(() => { const b = box.querySelector('[data-x="jogar"]'); b && b.focus(); }, 50);
    }
    function jogar(j) {
      parar(); cheiaOn();
      box.innerHTML = `<div class="jg-topo"><h3>${j.ic} ${esc(j.nome)}</h3><span class="jg-rec">${recordes[j.id] ? `⭐ Seu recorde: <b>${recordes[j.id]}</b>` : "⭐ Faça o seu primeiro recorde!"}${recT[j.id] ? ` · 🏆 Turma: <b>${esc(recT[j.id].nome)} ${recT[j.id].pts}</b>` : ""}</span>
          <button type="button" class="btn btn-sec btn-peq" data-x="como">❓ Como jogar</button><button type="button" class="btn btn-sec btn-peq" data-x="menu">🚪 Sair do jogo</button></div>
        <div class="jg-area"></div>`;
      box.querySelector('[data-x="menu"]').onclick = menu;
      box.querySelector('[data-x="como"]').onclick = () => comoJogar(j);
      const area = box.querySelector(".jg-area");
      let ultPonto = 0, acabou = false;
      const api = {
        ponto: el => { const t = Date.now(); if (t - ultPonto < 1200) return; ultPonto = t; opc.ganhar && opc.ganhar(5, el || area); },
        fim: pts => { if (acabou) return; acabou = true; setTimeout(() => fim(j, Math.max(0, Math.round(pts || 0))), 500); },
        avatar: opc.avatar, area, esc, R, D,
        // 💾 progresso salvo do jogo (fases liberadas etc.; 25/11/2026): fica nos recordes do aluno com a chave "<jogo>_<nome>"
        ler: k => recordes[j.id + "_" + k] || 0,
        salvar: (k, v) => { recordes[j.id + "_" + k] = v; opc.salvarRecorde && opc.salvarRecorde(j.id + "_" + k, v); }
      };
      parar = j.tipo === "dom" ? (j.criar(api) || (() => {})) : rodarCanvas(area, j, api);
    }
    function fim(j, pts) {
      if (!box.isConnected) return;
      const novo = pts > (recordes[j.id] || 0);
      if (novo) { recordes[j.id] = pts; opc.salvarRecorde && opc.salvarRecorde(j.id, pts); }
      const t = recT[j.id], sr = recS[j.id];
      const bateuS = pts > 0 && sr && pts > sr.pts && !meu(sr), bateuT = pts > 0 && (!t || (pts > t.pts && !meu(t)));
      const nomeEu = (opc.nome || "Você");
      if (bateuT || (t && meu(t) && pts > t.pts)) recT[j.id] = { pts, nome: nomeEu, id: (opc.eu || [])[0] };
      const ov = document.createElement("div"); ov.className = "jg-fim";
      ov.innerHTML = `<div class="jg-fim-cx"><p class="jg-fim-t">🏁 Fim de jogo!</p><p class="jg-fim-p">${pts} <small>pontos no jogo</small></p>
        ${bateuS ? `<p class="jg-fim-rec jg-fim-serie">🌟 Você bateu o RECORDE DA SÉRIE!</p>` : bateuT ? `<p class="jg-fim-rec jg-fim-turma">🏆 Novo RECORDE DA TURMA!</p>` : ""}
        ${novo ? `<p class="jg-fim-rec">⭐ Novo recorde pessoal!</p>` : recordes[j.id] ? `<p>Seu recorde: <b>${recordes[j.id]}</b></p>` : ""}
        ${!bateuT && t && !meu(t) ? `<p class="ajuda">🏆 Recorde da turma: <b>${esc(t.nome)}</b> com ${t.pts}${t.pts - pts > 0 ? ` · faltaram ${t.pts - pts}` : ""}</p>` : ""}
        <div class="row-btns"><button type="button" class="btn btn-grande btn-ok" data-x="de-novo">🔁 Jogar de novo</button><button type="button" class="btn btn-sec" data-x="menu">🎮 Outro jogo</button></div></div>`;
      const area = box.querySelector(".jg-area"); if (!area) return; area.appendChild(ov);
      ov.querySelector('[data-x="de-novo"]').onclick = () => jogar(j); ov.querySelector('[data-x="menu"]').onclick = menu;
      ov.querySelector('[data-x="de-novo"]').focus();
    }
    Promise.all([lerLiberados(), lerRecordes()]).then(() => { if (box.isConnected && box.querySelector(".jg-menu")) menu(); });
    // opc.abrirJogo: abre direto o “como jogar” de um jogo (prévia do professor no painel e testes)
    const direto = opc.abrirJogo && lista.find(j => j.id === opc.abrirJogo);
    if (direto) comoJogar(direto); else menu();
    return () => { parar(); cheiaOff(); try { vigia.disconnect(); } catch (e) {} };
  }

  /* imagem do avatar do aluno para usar dentro dos jogos (ex.: a corrida) */
  function imagemAvatar(av, px) {
    return new Promise(res => { try { if (!av || !P.avatar) return res(null);
      const svg = P.avatar.svg(av, px || 96), img = new Image(); img.onload = () => res(img); img.onerror = () => res(null);
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.includes("xmlns") ? svg : svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"')); } catch (e) { res(null); } });
  }

  P.jogosEspera = { registrar, lista, abrir, doDia, liberados, proximos, ESTREIA, D, imagemAvatar, rr };
})();

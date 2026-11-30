/* 🎙️ DUELO DO MICROFONE (29/11/2026, caixa de ideias nº 1, 2 e 3; desenho aprovado pelo professor: "ficou ótimo").
   Para turmas grandes: em vez de uma roleta, DUAS (ou TRÊS) roletas giram juntas e sorteiam pessoas diferentes
   (sorteio sem reposição). Os sorteados disputam o microfone num jogo rápido, cada um no próprio computador, com a
   escolha ESCONDIDA e revelada ao mesmo tempo (jogada simultânea); quem vence lê o trecho.
   - ✊ Pedra, papel e tesoura (2) · ✌️ Par ou ímpar (2) · ☝️ Zerinho ou um (3 roletas ⭐, ou a turma toda), pela regra
     tradicional: quem fica diferente da maioria sai; tudo igual, joga de novo; sobrando 2, eles decidem no par ou ímpar.
   - Painel: chave em config/geral.duelo (⭐ = padrão). Desligada = a roleta de sempre (um nome).
   - Mínimo de jogadores: 1 na roleta = não tem duelo; 2 = só os jogos de dois; 3 ou mais = tudo.
   - Caiu num aluno do 🌟 Modo Helena: segue como maestra/maestro, sem duelo.
   - Estado em config/roleta_<turma>: rodas (girando) e duelo (fase, jogadores, quem já escolheu, revelação). As escolhas
     ficam em progresso/<aluno>_duelo, que os colegas não conseguem ler; o painel só publica quando todos escolheram.
   - Sons (só no painel do professor, que tem a caixinha de som): clec das roletas, suspense, plim, 3-2-1, tchan, festa,
     de novo, bloop. Gerados pelo navegador, sem arquivo. */
(function () {
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[x]);
  const curto = n => P.podio && P.podio.nomeCurto ? P.podio.nomeCurto(n) : String(n || "").split(" ")[0];
  const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  /* ---------- ⚙️ controles (config/geral.duelo) — ⭐ = o padrão já escolhido ---------- */
  const PADRAO = { liga: false, jogo: "rodizio", quem: "roletas", quando: 0, tempo: 15, tempoTurma: 6, semEscolha: "sorte", empate: 3, perde: 2, volta: true, sons: true, vol: 100 };
  const cfgDe = c => Object.assign({}, PADRAO, c || {});
  const OPC = [
    ["liga", "⚔️ Chave do duelo", [[false, "🎡 Desligado: roleta simples"], [true, "⚔️ Ligado: duelo do microfone"]]],
    ["jogo", "🎮 Jogo do desempate", [["ppt", "✊ Só pedra, papel e tesoura"], ["pi", "✌️ Só par ou ímpar"], ["zou", "☝️ Só zerinho ou um"], ["rodizio", "🔁 Os três em rodízio: 1, 2, 3…"]]],
    ["quem", "☝️ Quem joga o zerinho ou um", [["roletas", "🎡 Os 3 das roletas"], ["turma", "🙋 A turma toda (quem ainda não leu)"]]],
    ["quando", "👥 Quando usar o duelo", [[0, "Sempre"], [10, "Só com 10 ou mais na sala"], [15, "Só com 15 ou mais"]]],
    ["tempo", "⏱️ Tempo para escolher", [[10, "10 s"], [15, "15 s"], [20, "20 s"], [30, "30 s"]]],
    ["tempoTurma", "⏱️ Tempo da rodada (turma toda)", [[6, "6 s"], [8, "8 s"], [10, "10 s"]]],
    ["semEscolha", "🤷 Quem não escolher a tempo", [["sorte", "🎲 A sorte escolhe por ele"], ["perde", "Perde a vez (sai do duelo)"]]],
    ["empate", "🔁 Empate", [[3, "Joga de novo até 3 vezes; depois, a sorte decide"], [99, "Joga de novo sem limite"]]],
    ["perde", "⭐ Quem perde ganha", [[2, "+2 por jogar"], [0, "Nada"]]],
    ["volta", "🎡 Quem perde volta para a roleta?", [[true, "Sim, pode sair de novo"], [false, "Não, conta como \"já participou\""]]],
    ["sons", "🔊 Sons do duelo", [[true, "Ligados"], [false, "Desligados"]]],
    ["vol", "🔉 Volume dos sons do duelo", [[50, "Baixo"], [100, "Normal"], [150, "Alto"]]]
  ];
  const GAVETAS = [["⚔️ Duelo do microfone", ["liga", "jogo", "quem", "quando"]], ["⏱️ Tempo e empate", ["tempo", "tempoTurma", "semEscolha", "empate"]], ["⭐ Pontos e próxima rodada", ["perde", "volta"]], ["🔊 Sons", ["sons", "vol"]]];
  const db = () => P.nuvem && P.nuvem.app ? P.nuvem.app(0).db : null;
  let atual = null;   // a última configuração lida (para o rótulo do botão)
  async function lerCfg() { try { const sn = await db().collection("config").doc("geral").get(); atual = cfgDe(sn.exists ? sn.data().duelo : null); } catch (e) { atual = atual || cfgDe(); } return atual; }
  async function salvarCfg(c) { atual = cfgDe(c); try { await db().collection("config").doc("geral").set({ duelo: c }, { merge: true }); } catch (e) {} }

  /* ---------- 🎮 os jogos ---------- */
  const JOGOS = {
    ppt: { nome: "Pedra, papel e tesoura", ic: "✊✋✌️", min: 2, max: 2, regra: "✊ pedra quebra ✌️ tesoura · ✌️ tesoura corta ✋ papel · ✋ papel embrulha ✊ pedra. Deu igual? Joga de novo.",
      ops: [["pedra", "✊", "Pedra"], ["papel", "✋", "Papel"], ["tesoura", "✌️", "Tesoura"]] },
    pi: { nome: "Par ou ímpar", ic: "✌️", min: 2, max: 2, regra: "Cada um mostra de 0 a 5 dedos. A soma dos dois decide: deu par, vence quem é PAR; deu ímpar, vence quem é ÍMPAR.",
      ops: [[0, "✊", "0"], [1, "☝️", "1"], [2, "✌️", "2"], [3, "🤟", "3"], [4, "🖖", "4"], [5, "🖐️", "5"]] },
    zou: { nome: "Zerinho ou um", ic: "☝️", min: 3, max: 99, regra: "Cada um mostra 0 (mão fechada) ou 1 (um dedo). Quem ficar diferente da maioria sai. Tudo igual? Joga de novo. Sobrando 2, eles decidem no par ou ímpar.",
      ops: [[0, "✊", "Zerinho"], [1, "☝️", "Um"]] }
  };
  const ORDEM = ["ppt", "pi", "zou"];   // 🔁 rodízio: 1, 2, 3, 1, 2, 3…
  const GANHA = { pedra: "tesoura", tesoura: "papel", papel: "pedra" };
  const VERBO = { pedra: "✊ Pedra quebra ✌️ tesoura", tesoura: "✌️ Tesoura corta ✋ papel", papel: "✋ Papel embrulha ✊ pedra" };
  const icDe = (jogo, v) => { const o = (JOGOS[jogo] || JOGOS.ppt).ops.find(x => x[0] === v); return o ? o[1] : "❔"; };
  const rotDe = (jogo, v) => { const o = (JOGOS[jogo] || JOGOS.ppt).ops.find(x => x[0] === v); return o ? o[2] : "?"; };
  /* Qual jogo vale agora, dado quantos estão na roleta (número mínimo de jogadores) */
  function jogoDaVez(cfg, nPool, rod) {
    const ok = j => nPool >= JOGOS[j].min;
    if (cfg.jogo !== "rodizio") return ok(cfg.jogo) ? cfg.jogo : (nPool >= 2 ? "ppt" : null);   // ☝️ com menos de 3, o zerinho vira pedra, papel e tesoura
    for (let k = 0; k < 3; k++) { const j = ORDEM[((rod || 0) + k) % 3]; if (ok(j)) return j; }
    return null;
  }

  /* ---------- 🔊 sons (só no painel; mesmo estilo de js/sons.js) ---------- */
  let somCfg = cfgDe();
  const AC = () => (P.sons && P.sons.ctx && P.sons.pronto && P.sons.pronto() && somCfg.sons) ? P.sons.ctx() : null;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function nota(x, freq, t, dur, vol, tipo, para) { const o = x.createOscillator(), g = x.createGain(), t0 = x.currentTime + t, v = (vol || 0.2) * (somCfg.vol || 100) / 100;
    o.type = tipo || "triangle"; o.frequency.setValueAtTime(freq, t0); if (para) o.frequency.exponentialRampToValueAtTime(para, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(x.destination); o.start(t0); o.stop(t0 + dur + 0.05); }
  function ruido(x, t, dur, vol, corte) { const n = Math.max(1, Math.floor(x.sampleRate * dur)), b = x.createBuffer(1, n, x.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain(); s.buffer = b; f.type = "bandpass"; f.frequency.value = corte || 1800; g.gain.value = (vol || 0.15) * (somCfg.vol || 100) / 100;
    s.connect(f).connect(g).connect(x.destination); s.start(x.currentTime + t); }
  const sq = (x, m, t, d, v) => nota(x, hz(m), t, d, v || 0.1, "square");
  const bumbo = (x, t, v) => { nota(x, 150, t, 0.22, v || 0.5, "sine", 45); ruido(x, t, 0.03, 0.15, 900); };
  const abafa = ms => { try { P.musica && P.musica.abafar && P.musica.abafar(ms); } catch (e) {} };
  let tSusp = null;
  const SOM = {
    clec() { const x = AC(); if (!x) return; abafa(1500); ruido(x, 0, 0.03, 0.35, 3200); nota(x, hz(96), 0, 0.025, 0.05, "square"); },
    parou() { const x = AC(); if (!x) return; bumbo(x, 0, 0.55); sq(x, 79, 0, 0.25, 0.08); },
    suspense(on) { clearInterval(tSusp); tSusp = null; if (!on) return; const bate = () => { const x = AC(); if (!x) return; abafa(1500); bumbo(x, 0, 0.35); bumbo(x, 0.22, 0.22); for (let s = 0; s < 0.9; s += 0.06) ruido(x, s, 0.06, 0.03, 900); };
      bate(); tSusp = setInterval(bate, 900); },
    plim() { const x = AC(); if (!x) return; abafa(1000); sq(x, 84, 0, 0.09, 0.09); sq(x, 91, 0.08, 0.22, 0.08); nota(x, hz(96), 0.08, 0.3, 0.04, "sine"); },
    conta() { const x = AC(); if (!x) return; abafa(3200); [0, 0.8, 1.6].forEach(s => sq(x, 72, s, 0.18, 0.11)); sq(x, 84, 2.4, 0.45, 0.12); nota(x, hz(48), 2.4, 0.45, 0.12, "triangle"); },
    tchan() { const x = AC(); if (!x) return; abafa(1500); ruido(x, 0, 0.25, 0.35, 3500); bumbo(x, 0, 0.6); [60, 64, 67, 72].forEach(m => sq(x, m, 0, 0.7, 0.07)); nota(x, hz(36), 0, 0.7, 0.18, "triangle"); sq(x, 79, 0.02, 0.6, 0.06); },
    festa() { const x = AC(); if (!x) return; abafa(3000); const q = 0.09; [67, 72, 76, 79].forEach((m, i) => sq(x, m, i * q, q * 1.5, 0.1)); [76, 79].forEach((m, i) => sq(x, m, 0.42 + i * 0.12, 0.12, 0.1));
      [72, 76, 79, 84].forEach(m => sq(x, m, 0.7, 1.2, 0.07)); [48, 36].forEach(m => nota(x, hz(m), 0.7, 1.2, 0.13, "triangle"));
      for (let i = 0; i < 10; i++) sq(x, i % 2 ? 91 : 88, 0.75 + i * 0.07, 0.07, 0.04); for (let i = 0; i < 22; i++) ruido(x, 0.7 + Math.random() * 1.2, 0.04, 0.12, 2500 + Math.random() * 2500); },
    deNovo() { const x = AC(); if (!x) return; abafa(2200); [[67, 66], [66, 65], [65, 60]].forEach(([a, b], i) => nota(x, hz(a), i * 0.32, i < 2 ? 0.3 : 0.6, 0.11, "sawtooth", hz(b))); [72, 76, 79].forEach((m, i) => sq(x, m, 1.35 + i * 0.07, 0.1, 0.09)); },
    sai() { const x = AC(); if (!x) return; abafa(1000); nota(x, hz(79), 0, 0.35, 0.12, "square", hz(67)); sq(x, 72, 0.38, 0.12, 0.07); }
  };

  /* ---------- 🎨 desenho do palco (projetor, painel em 1 tela e tela de quem só assiste) ---------- */
  const avHTML = (j, tam) => j.av && P.avatar && P.avatar.svg ? `<span class="du-av-in">${P.avatar.svg(j.av, tam || 120, true)}</span>` : `<span class="du-ini">${esc((curto(j.nome) || "?").charAt(0))}</span>`;
  function rodasHTML(rodas) { return `<div class="du-rodas n${rodas.length}">${rodas.map((r, i) => `<div class="du-roda" data-i="${i}">${P.rodaRoletaHTML ? P.rodaRoletaHTML(r) : ""}<span class="du-et">🎡 Roleta ${i + 1}</span></div>`).join("")}</div>`; }
  function girarTodas(box, rodas) { if (!P.rodaGirar) return; box.querySelectorAll(".du-roda").forEach((el, i) => P.rodaGirar(el, rodas[i])); }
  function placaJog(D, j) {
    const fora = (D.sai || []).includes(j.id), esc1 = D.mostra && D.mostra[j.id] != null, venceu = D.vence === j.id, perdeu = D.vence && !venceu;
    const est = fora ? `<span class="du-est fora">🫧 Saiu</span>` : D.fase === "escolha" ? ((D.feito || {})[j.id] ? `<span class="du-est ok">✅ Já escolheu</span>` : `<span class="du-est pensa">🤔 Pensando…</span>`)
      : D.fase === "conta" ? `<span class="du-est ok">✅ Pronto</span>` : "";
    return `<div class="du-jog${fora ? " fora" : ""}${venceu ? " ganhou" : ""}${perdeu ? " perdeu" : ""}" data-id="${esc(j.id)}"><div class="du-av">${avHTML(j)}</div><h3>${esc(curto(j.nome))}</h3>
      ${j.papel ? `<span class="du-papel">${esc(j.papel)}</span>` : ""}${esc1 ? `<div class="du-mao">${icDe(D.jogoR || D.jogo, D.mostra[j.id])}</div>` : est}
      ${D.vence ? `<div class="du-ped">${venceu ? "🏆 VENCEU" : D.perde ? `⭐ +${D.perde} por jogar` : "👏 Jogou!"}</div>` : ""}</div>`;
  }
  function tituloD(D) { const J = JOGOS[D.jogo] || JOGOS.ppt;
    if (D.fase === "conta") return `<h1 class="du-321">3… 2… 1… JÁ!</h1>`;
    if (D.fase === "fim") return `<h1>🎙️ Quem vai ler é: ${esc(curto((D.jog.find(j => j.id === D.vence) || {}).nome))}!</h1><p>${esc(D.msg || "")}</p>`;
    if (D.fase === "revela") return `<h1>${J.ic} ${esc(J.nome.toUpperCase())}</h1><p class="du-msg">${esc(D.msg || "")}</p>`;
    return `<h1>${J.ic} ${esc(J.nome.toUpperCase())}${D.rod > 1 ? ` <small>· rodada ${D.rod}</small>` : ""}</h1><p>${esc(J.regra)}</p>`; }
  function palcoHTML(r, papel) {
    const barra = `<div class="du-barra"><span>🎙️ <b>Duelo do Microfone</b></span><span>${r.rodas ? `${r.rodas.length} roletas girando` : r.duelo ? esc((JOGOS[r.duelo.jogo] || {}).nome || "") : ""}</span></div>`;
    if (r.rodas) return `<div class="du-palco ${papel}">${barra}<div class="du-tit"><h1>🎙️ DUELO DO MICROFONE</h1><p>${r.rodas.length === 3 ? "Três roletas, três nomes diferentes." : "Duas roletas, dois nomes diferentes."} Quem vencer o duelo fica com o microfone e lê!</p></div>${rodasHTML(r.rodas)}<div class="du-mic" aria-hidden="true">🎙️<small>MICROFONE DE OURO</small></div><div class="du-chao"></div></div>`;
    const D = r.duelo, ativos = D.jog.filter(j => !(D.sai || []).includes(j.id)), muitos = D.jog.length > 3;
    const meio = muitos ? `<div class="du-grade">${D.jog.map(j => placaJog(D, j)).join("")}</div>`
      : `<div class="du-ringue">${D.jog.map((j, i) => (i ? `<div class="du-vs">VS</div>` : "") + placaJog(D, j)).join("")}</div>`;
    const rel = D.fase === "escolha" ? `<div class="du-relogio" data-seg="${D.seg || 0}">⏱️ <b>${D.seg || 0}</b> s</div>` : "";
    const faixa = D.fase === "fim" ? `<div class="du-faixa">🎙️ Quem vai ler é: ${esc((D.jog.find(j => j.id === D.vence) || {}).nome || "")}!<small>${D.volta ? "Quem perdeu volta para a roleta e pode sair no próximo trecho" : "Bom duelo, turma!"}</small></div>` : "";
    return `<div class="du-palco ${papel}${D.fase === "fim" ? " fim" : ""}">${barra}<div class="du-tit">${tituloD(D)}</div>${meio}${rel}${faixa}${ativos.length && D.fase === "escolha" ? `<p class="du-sigilo">🤫 As escolhas ficam escondidas até ${ativos.length > 2 ? "todos" : "os dois"} escolherem.</p>` : ""}<div class="du-chao"></div></div>`;
  }
  // relógio que corre sozinho na tela (a partir do momento em que a tela recebeu o estado)
  function ligarRelogio(box) { const el = box.querySelector(".du-relogio"); if (!el) return; const seg = +el.dataset.seg, t0 = Date.now();
    const iv = setInterval(() => { if (!el.isConnected) return clearInterval(iv); const s = Math.max(0, Math.ceil(seg - (Date.now() - t0) / 1000)); el.querySelector("b").textContent = s; el.classList.toggle("acaba", s <= 3); }, 250); }

  /* ---------- 📽️ projetor e placar: mostram o duelo (devolve true se tratou) ---------- */
  const caixas = {};
  function mostrar(r, papel, extra) {
    papel = papel || "telao"; const tem = r && (r.rodas || r.duelo);
    let cx = caixas[papel];
    if (!tem) { if (cx) { cx.remove(); caixas[papel] = null; } return false; }
    if (papel === "aluno") return aluno(r, extra || {});
    const k = JSON.stringify([r.em, !!r.rodas, r.duelo && [r.duelo.id, r.duelo.rod, r.duelo.fase, r.duelo.feito, r.duelo.sai, r.duelo.jogo]]);
    if (cx && cx.dataset.k === k) return true;
    if (!cx) { cx = h(`<div class="du-cobre ${papel}" role="dialog" aria-label="Duelo do Microfone"></div>`); document.body.appendChild(cx); caixas[papel] = cx; }
    cx.dataset.k = k; cx.innerHTML = palcoHTML(r, papel); if (r.rodas) girarTodas(cx, r.rodas); ligarRelogio(cx);
    clearTimeout(cx._t); cx._t = setTimeout(() => { if (cx.isConnected) { cx.remove(); caixas[papel] = null; } }, r.rodas ? 15000 : 95000);
    return true;
  }

  /* ---------- 🧒 tela do aluno: quem joga escolhe escondido; quem não joga assiste ---------- */
  let alVisto = "", alEscolheu = {};
  function aluno(r, o) {
    const ss = o.ss || {}, ids = ss.alunoIds || [];
    let cx = caixas.aluno;
    if (r.rodas) { const k = "r" + r.em; if (cx && cx.dataset.k === k) return true;
      if (!cx) { cx = h(`<div class="du-cobre aluno" role="alert"></div>`); document.body.appendChild(cx); caixas.aluno = cx; }
      cx.dataset.k = k; cx.innerHTML = `<div class="du-cx du-ve"><div class="du-top"><h2>🎙️ Duelo do Microfone!</h2><p>${r.rodas.length} roletas estão girando. Quem será que vai disputar o microfone?</p></div>${rodasHTML(r.rodas)}</div>`;
      girarTodas(cx, r.rodas); return true; }
    const D = r.duelo, euJ = D.jog.find(j => ids.includes(j.id) && !(D.sai || []).includes(j.id)), euFora = D.jog.find(j => ids.includes(j.id) && (D.sai || []).includes(j.id));
    const k = JSON.stringify([D.id, D.rod, D.fase, D.jogo, euJ && euJ.id, D.fase === "escolha" && !euJ ? D.feito : 0, D.sai]);
    if (cx && cx.dataset.k === k) return true;
    if (!cx) { cx = h(`<div class="du-cobre aluno" role="dialog" aria-label="Duelo do Microfone"></div>`); document.body.appendChild(cx); caixas.aluno = cx; }
    cx.dataset.k = k; const J = JOGOS[D.jogo] || JOGOS.ppt, outros = D.jog.filter(j => j !== euJ && !(D.sai || []).includes(j.id));
    const quemContra = outros.length === 1 ? esc(curto(outros[0].nome)) : `${outros.length} colegas`;
    const chaveEsc = D.id + "_" + D.rod + "_" + (euJ && euJ.id);
    if (euJ && D.fase === "escolha") {
      const ja = alEscolheu[chaveEsc];
      cx.className = "du-cobre aluno eu";
      cx.innerHTML = `<div class="du-cx du-joga ${D.jogo}"><div class="du-top"><h2>${ja != null ? `✅ Escolha feita: ${icDe(D.jogo, ja)} ${esc(rotDe(D.jogo, ja))}` : euJ.papel ? `${J.ic} ${esc(J.nome)}: você é ${esc(euJ.papel)}` : `🎙️ Você está no duelo do microfone!`}</h2>
        <p>${ja != null ? `Agora é esperar ${outros.length === 1 ? quemContra : "os colegas"} escolher. Quando ${outros.length > 1 ? "todos" : "os dois"} escolherem, aparece ao mesmo tempo no projetor e aqui.` : `Você × ${quemContra} · quem vencer lê o trecho. Escolha <b>escondido</b>: ninguém vê a sua escolha até ${outros.length > 1 ? "todos" : "os dois"} escolherem.`}</p></div>
        <div class="du-ops n${J.ops.length}">${J.ops.map(([v, ic, rot], i) => `<button type="button" class="du-op c${i % 3}${ja === v ? " sel" : ""}" data-v="${esc(v)}"${ja != null ? " disabled" : ""}><span class="du-op-ic">${ic}</span><span>${esc(rot)}</span>${!i && ja == null ? `<i class="du-toque">👆 Toque</i>` : ""}</button>`).join("")}</div>
        <p class="du-dica">💡 <b>Como funciona:</b> ${esc(J.regra)}</p>
        <div class="du-rodape"><span>🏆 Quem vencer: lê e ganha os pontos de leitor${D.perde ? ` · ⭐ Quem perder: +${D.perde} por jogar` : ""}</span><span class="du-relogio" data-seg="${D.seg || 0}">⏱️ <b>${D.seg || 0}</b> s</span></div></div>`;
      ligarRelogio(cx);
      cx.querySelectorAll(".du-op").forEach(b => b.onclick = () => {
        const raw = b.dataset.v, v = D.jogo === "ppt" ? raw : +raw; alEscolheu[chaveEsc] = v;
        cx.querySelectorAll(".du-op").forEach(x => { x.disabled = true; x.classList.toggle("sel", x === b); });
        cx.querySelector(".du-top h2").innerHTML = `✅ Escolha feita: ${icDe(D.jogo, v)} ${esc(rotDe(D.jogo, v))}`;
        cx.querySelector(".du-top p").innerHTML = `Agora é esperar ${outros.length === 1 ? quemContra : "os colegas"} escolher. Quando ${outros.length > 1 ? "todos" : "os dois"} escolherem, aparece ao mesmo tempo no projetor e aqui.`;
        const i = Math.max(0, ids.indexOf(euJ.id));
        try { o.gravar ? o.gravar(i, euJ.id + "_duelo", { alunoId: euJ.id, turma: ss.turma, tipo: "duelo", dia: P.nuvem.hoje(), em: D.id, rod: D.rod, escolha: v })
          : P.nuvem.app(i).db.collection("progresso").doc(euJ.id + "_duelo").set({ alunoId: euJ.id, turma: ss.turma, tipo: "duelo", dia: P.nuvem.hoje(), em: D.id, rod: D.rod, escolha: v }); } catch (e) {}
      });
      return true;
    }
    // quem assiste (ou quem já saiu, ou a revelação): o mesmo palco do projetor, menor
    cx.className = "du-cobre aluno" + (euJ ? " eu" : "");
    const aviso = euFora && D.fase !== "fim" ? `<p class="du-saiu">🫧 Você saiu desta disputa. Fique de olho: pode sair de novo no próximo trecho!</p>` : "";
    const eu = D.fase === "fim" && ids.includes(D.vence) ? `<p class="du-saiu vc">🎤 É VOCÊ que vai ler! Prepare-se para ler em voz alta.</p>` : "";
    cx.innerHTML = `<div class="du-cx du-ve">${palcoHTML(r, "mini")}${aviso}${eu}</div>`; ligarRelogio(cx);
    return true;
  }

  /* ---------- 👨‍🏫 PAINEL: o motor do duelo (chamado pela roleta do painel) ----------
     R = { cx, area, bts, info, pool, online(), publicar(dados), ja, ref, getProg, op, cfg, rodizio, anunciar(a, ex), maestra(a), voltar() } */
  async function rodar(R) {
    const cfg = R.cfg; somCfg = cfg;
    const jogo = jogoDaVez(cfg, R.pool.length, R.rodizio); if (!jogo) return false;
    const turma = jogo === "zou" && cfg.quem === "turma";
    // 🙂 o avatar redondo que o aluno escolheu (pedido do professor, 29/11); se ainda não escolheu, o avatar padrão do portal (menino/menina)
    const avs = {}, sxs = {}; R.getProg().forEach(p => { if (p.tipo === "avatar" && p.avatar) avs[p.alunoId] = p.avatar; if (p.tipo === "avatar" && p.sexo) sxs[p.alunoId] = p.sexo; });
    const avPad = id => P.avatar && P.avatar.PADRAO ? Object.assign({}, P.avatar.PADRAO, sxs[id] === "f" || sxs[id] === "m" ? { tipo: sxs[id] } : {}) : null;
    const jogador = a => { const av = avs[a.id] || avPad(a.id); return Object.assign({ id: a.id, nome: a.nome }, av ? { av } : {}); };
    R.cx.classList.add("rl-duelo");
    let escolhidos;
    if (turma) { escolhidos = R.pool.slice(); }
    else {
      // 🎡 2 ou 3 roletas, sem reposição: cada roleta tira o nome sorteado da anterior
      const k = jogo === "zou" ? 3 : 2, resto = R.pool.slice(), rodas = []; escolhidos = [];
      for (let i = 0; i < k; i++) { const n = resto.length, fat = 360 / n, w = Math.floor(Math.random() * n);
        rodas.push({ nomes: resto.map(a => curto(a.nome)), final: 360 * (5 + Math.floor(Math.random() * 2)) + (360 - (w * fat + fat / 2)) + (Math.random() - .5) * fat * 0.6, dur: 6500 + i * 450, t0: Date.now() });
        escolhidos.push(resto[w]); resto.splice(w, 1); }
      R.publicar({ girando: true, id: null, nome: null, roda: null, maestra: null, porMaestra: null, porFem: null, duelo: null, rodas });
      R.area.innerHTML = palcoHTML({ rodas }, "prof"); girarTodas(R.area, rodas); R.bts.innerHTML = ""; R.info.textContent = "";
      // clec de uma roleta só (um som, mesmo com 2 ou 3 rodas)
      await new Promise(res => { const r0 = rodas[0], ease = x => 1 - Math.pow(1 - x, 3.2), fat = 360 / r0.nomes.length; let ult = -1;
        const passo = () => { if (!R.cx.isConnected) return res(); const x = Math.min(1, (Date.now() - r0.t0) / r0.dur), a = r0.final * ease(x), f = Math.floor(((360 - (a % 360)) % 360) / fat); if (f !== ult) { ult = f; SOM.clec(); }
          if (Date.now() - rodas[rodas.length - 1].t0 < rodas[rodas.length - 1].dur) requestAnimationFrame(passo); else res(); };
        requestAnimationFrame(passo); });
      if (!R.cx.isConnected) return true;
      SOM.parou();
      // 🌟 caiu num aluno do Modo Helena: segue como maestra/maestro, sem duelo
      const hel = R.op.leitura && escolhidos.find(a => a.modoHelena);
      if (hel) { R.cx.classList.remove("rl-duelo"); R.publicar({ rodas: null, duelo: null }); R.maestra(hel); return true; }
      await new Promise(r => setTimeout(r, 900));
    }
    // ⚔️ o duelo
    const D = { id: Date.now(), jogo, jog: escolhidos.map(jogador), rod: 1, fase: "escolha", feito: {}, sai: [], seg: turma ? cfg.tempoTurma : cfg.tempo, emp: 0, perde: cfg.perde, volta: cfg.volta };
    if (jogo === "pi") { D.jog[0].papel = "PAR"; D.jog[1].papel = "ÍMPAR"; }
    let acabou = false, iv = null, tFim = 0, escolhas = {};
    const ativos = () => D.jog.filter(j => !D.sai.includes(j.id));
    const pub = () => R.publicar({ girando: false, id: null, nome: null, roda: null, rodas: null, maestra: null, porMaestra: null, porFem: null, duelo: JSON.parse(JSON.stringify(Object.assign({}, D, { mostra: D.mostra || null }))) });
    const pintarP = () => { if (!R.cx.isConnected) return; R.area.innerHTML = palcoHTML({ duelo: D }, "prof"); ligarRelogio(R.area); controles(); };
    function controles() {
      const at = ativos();
      R.info.innerHTML = D.fase === "escolha" ? `👀 ${at.map(j => `${esc(curto(j.nome))} ${D.feito[j.id] ? "✅ já escolheu" : "🤔 pensando"}`).join(" · ")}` : "";
      R.bts.innerHTML = "";
      const B = [];
      if (D.fase === "escolha" || D.fase === "revela") {
        if (!turma && D.fase === "escolha") at.forEach(j => B.push(["btn-sec", `⏭ Trocar ${curto(j.nome)}`, () => trocar(j), "Sorteia outro colega no lugar (por exemplo, se ele não estiver no computador)"]));
        B.push(["btn-sec", "🎲 A sorte decide agora", () => { const w = at[Math.floor(Math.random() * at.length)]; fim(w, "🎲 A sorte decidiu."); }]);
        B.push(["btn-sec rl-du-esc", "👨‍🏫 Escolher quem lê", () => { R.bts.innerHTML = ""; at.forEach(j => { const b = h(`<button type="button" class="btn btn-sec">${esc(curto(j.nome))}</button>`); b.onclick = () => fim(j, "👨‍🏫 O professor escolheu."); R.bts.appendChild(b); }); }]);
      }
      B.push(["btn-sec", "✕ Cancelar o duelo", () => { parar(); R.cx.classList.remove("rl-duelo"); R.publicar({ duelo: null, rodas: null, girando: false, id: null, nome: null }); R.voltar(); }]);
      B.forEach(([c, t, fn, dica]) => { const b = h(`<button type="button" class="btn ${c}">${esc(t)}</button>`); if (dica) b.title = dica; b.onclick = fn; R.bts.appendChild(b); });
    }
    function parar() { acabou = true; clearInterval(iv); SOM.suspense(false); }
    function trocar(j) { const usados = D.jog.map(x => x.id), livres = R.online().filter(a => !usados.includes(a.id) && !(R.ja || []).includes(a.id) && !(R.op.leitura && a.modoHelena));
      const livres2 = livres.length ? livres : R.online().filter(a => !usados.includes(a.id) && !(R.op.leitura && a.modoHelena));
      if (!livres2.length) { R.info.textContent = "Não há outro colega online para entrar no lugar."; return; }
      const n = livres2[Math.floor(Math.random() * livres2.length)], i = D.jog.indexOf(j), papel = j.papel; D.jog[i] = jogador(n); if (papel) D.jog[i].papel = papel;
      novaRodada(); }
    function novaRodada() { if (acabou) return; D.rod++; D.fase = "escolha"; D.feito = {}; D.mostra = null; D.msg = ""; D.seg = turma ? cfg.tempoTurma : cfg.tempo; escolhas = {}; tFim = Date.now() + D.seg * 1000; pub(); pintarP(); SOM.suspense(true); clearInterval(iv); vigiar(); }
    function fim(w, msg) { if (acabou && D.fase === "fim") return; parar(); D.fase = "fim"; D.vence = w.id; D.msg = msg || ""; pub(); pintarP(); SOM.festa();
      R.bts.innerHTML = ""; const b = h(`<button type="button" class="btn btn-grande btn-ok">➡ Continuar</button>`); R.bts.appendChild(b);
      const seguir = () => { if (!R.cx.isConnected || seguir.feito) return; seguir.feito = true; R.cx.classList.remove("rl-duelo");
        const perderam = D.jog.filter(j => j.id !== w.id).map(j => j.id), a = R.online().find(x => x.id === w.id) || { id: w.id, nome: w.nome };
        R.anunciar(a, { duelo: { perderam, pts: cfg.perde, volta: cfg.volta, jogo: D.jogo } }); };
      b.onclick = seguir; setTimeout(seguir, 3200); }
    function resolver() {
      clearInterval(iv); SOM.suspense(false);
      const at = ativos();
      at.forEach(j => { if (escolhas[j.id] == null && cfg.semEscolha === "sorte") { const ops = JOGOS[D.jogo].ops; escolhas[j.id] = ops[Math.floor(Math.random() * ops.length)][0]; D.sorte = (D.sorte || []).concat(j.id); } });
      const semNada = at.filter(j => escolhas[j.id] == null);
      D.fase = "conta"; pub(); pintarP(); SOM.conta();
      setTimeout(() => { if (!R.cx.isConnected) return parar(); if (acabou) return;
        D.fase = "revela"; D.mostra = {}; D.jogoR = D.jogo; at.forEach(j => { if (escolhas[j.id] != null) D.mostra[j.id] = escolhas[j.id]; });
        SOM.tchan();
        const nomeC = j => curto(j.nome);
        let w = null, depois = null;
        if (semNada.length && semNada.length < at.length) {   // "perde a vez": quem não escolheu sai
          D.sai = D.sai.concat(semNada.map(j => j.id)); D.msg = `⏰ ${semNada.map(nomeC).join(" e ")} não ${semNada.length > 1 ? "escolheram" : "escolheu"} a tempo e ${semNada.length > 1 ? "saíram" : "saiu"}.`;
          const rest = ativos(); if (rest.length === 1) w = rest[0]; else depois = () => proxFase(); }
        else if (semNada.length === at.length) { D.msg = "⏰ Ninguém escolheu a tempo. Vamos de novo!"; depois = () => novaRodada(); }
        else if (D.jogo === "ppt") { const [a, b] = at, A = escolhas[a.id], B2 = escolhas[b.id];
          if (A === B2) { D.emp++; if (D.emp >= cfg.empate) { w = at[Math.floor(Math.random() * 2)]; D.msg = `Empatou de novo (${icDe("ppt", A)} × ${icDe("ppt", B2)}): a sorte decidiu!`; } else { D.msg = `${icDe("ppt", A)} × ${icDe("ppt", B2)}: empate! Joga de novo.`; SOM.deNovo(); depois = () => novaRodada(); } }
          else { w = GANHA[A] === B2 ? a : b; D.msg = VERBO[escolhas[w.id]]; } }
        else if (D.jogo === "pi") { const [a, b] = at, s = (+escolhas[a.id]) + (+escolhas[b.id]); w = s % 2 === 0 ? at.find(j => j.papel === "PAR") || a : at.find(j => j.papel === "ÍMPAR") || b; D.msg = `${escolhas[a.id]} + ${escolhas[b.id]} = ${s}, que é ${s % 2 === 0 ? "PAR" : "ÍMPAR"}.`; }
        else { const z = at.filter(j => +escolhas[j.id] === 0), u = at.filter(j => +escolhas[j.id] === 1);
          if (!z.length || !u.length || z.length === u.length) { D.emp++; if (D.emp >= cfg.empate && !(z.length && u.length)) { const s1 = at[Math.floor(Math.random() * at.length)]; D.sai = D.sai.concat([s1.id]); D.msg = `Tudo igual de novo: a sorte tirou ${nomeC(s1)}.`; SOM.sai(); depois = () => proxFase(); }
            else { D.msg = !z.length || !u.length ? "Todo mundo mostrou igual! Joga de novo." : "Empatou: metade de cada lado! Joga de novo."; SOM.deNovo(); depois = () => novaRodada(); } }
          else { const menor = z.length < u.length ? z : u; D.sai = D.sai.concat(menor.map(j => j.id)); D.msg = `${menor.map(nomeC).join(", ")} ${menor.length > 1 ? "ficaram" : "ficou"} diferente${menor.length > 1 ? "s" : ""} e ${menor.length > 1 ? "saíram" : "saiu"}.`; SOM.sai(); depois = () => proxFase(); } }
        pub(); pintarP();
        if (w) setTimeout(() => { if (!acabou) fim(w, D.msg); }, 2600); else if (depois) setTimeout(() => { if (R.cx.isConnected && !acabou) depois(); }, 3000);
      }, 2500);
    }
    function proxFase() { const at = ativos(); if (at.length === 1) return fim(at[0], D.msg);
      if (D.jogo === "zou" && at.length === 2) { D.jogo = "pi"; D.emp = 0; at[0].papel = "PAR"; at[1].papel = "ÍMPAR"; D.msg = "Sobraram 2: agora é no par ou ímpar!"; }
      novaRodada(); }
    function vigiar() { iv = setInterval(() => { if (!R.cx.isConnected) return parar(); if (D.fase !== "escolha") return;
      const at = ativos(); let novo = false;
      at.forEach(j => { if (escolhas[j.id] != null) return; const p = R.getProg().find(x => x.tipo === "duelo" && x.alunoId === j.id && x.em === D.id && x.rod === D.rod); if (p && p.escolha != null) { escolhas[j.id] = p.escolha; D.feito[j.id] = 1; novo = true; } });
      if (novo) { SOM.plim(); pub(); pintarP(); }
      D.seg = Math.max(0, Math.ceil((tFim - Date.now()) / 1000));
      if (at.every(j => escolhas[j.id] != null) || Date.now() >= tFim) resolver(); }, 350); }
    tFim = Date.now() + D.seg * 1000; pub(); pintarP(); SOM.suspense(true); vigiar();
    return true;
  }

  /* ---------- ⚙️ janela de controles (gavetas) ---------- */
  async function abrirAjustes(aoMudar) {
    if (document.querySelector(".du-aj")) return;
    let c = await lerCfg();
    const cx = h(`<div class="rl-cobre du-aj" role="dialog" aria-label="Controles da roleta da leitura"><div class="rl-caixa du-aj-cx"><button type="button" class="rl-x">✕ Fechar</button>
      <h2>🎡 Roleta da leitura</h2><p class="rl-sub">⭐ = o padrão já escolhido. Fica salvo até você trocar e vale para todas as turmas.</p>
      <p class="du-aj-ajuda">❓ <b>Para que serve:</b> com a chave desligada, fica a roleta de sempre (um nome). Ligada, duas roletas sorteiam dois nomes diferentes e eles disputam o microfone num jogo rápido, cada um no próprio computador; quem vence lê. No zerinho ou um, são três roletas (ou a turma toda). Com 1 aluno só não tem duelo; com 2, só os jogos de dois; o zerinho ou um precisa de 3 ou mais.</p>
      <div class="du-aj-gav"></div></div></div>`);
    document.body.appendChild(cx); cx.querySelector(".rl-x").onclick = () => cx.remove();
    const abertas = new Set(["⚔️ Duelo do microfone"]);
    const pintar = () => { const box = cx.querySelector(".du-aj-gav");
      box.innerHTML = GAVETAS.map(([tit, ks]) => `<details class="es-gav du-gav"${abertas.has(tit) ? " open" : ""} data-t="${esc(tit)}"><summary>${esc(tit)} <small>${esc(resumo(ks))}</small></summary><div class="es-gav-in">${ks.map(k => { const o = OPC.find(x => x[0] === k);
        return `<div class="du-aj-l"><b>${esc(o[1])}</b><span class="du-aj-ops">${o[2].map(([v, t]) => `<button type="button" class="btn btn-peq ${c[k] === v ? "btn-ok" : "btn-sec"}" data-k="${k}" data-v='${JSON.stringify(v)}'>${esc(t)}${PADRAO[k] === v ? " ⭐" : ""}</button>`).join("")}</span></div>`; }).join("")}</div></details>`).join("");
      box.querySelectorAll("details").forEach(d => d.addEventListener("toggle", () => { if (d.open) abertas.add(d.dataset.t); else abertas.delete(d.dataset.t); }));
      box.querySelectorAll("[data-k]").forEach(b => b.onclick = async () => { c[b.dataset.k] = JSON.parse(b.dataset.v); somCfg = c; pintar(); await salvarCfg(c); if (P.toast) P.toast("✔ Salvo: " + OPC.find(x => x[0] === b.dataset.k)[1]); if (aoMudar) aoMudar(c); }); };
    const resumo = ks => ks.map(k => { const o = OPC.find(x => x[0] === k), v = o[2].find(x => x[0] === c[k]); return v ? v[1].replace(/^[^\wÀ-ú+]+/, "") : ""; }).join(" · ");
    pintar();
  }
  const rotuloBotao = c => { c = c || atual; return !c ? "🎡 Roleta da leitura: ajustes" : c.liga ? "🎡 Roleta: ⚔️ duelo do microfone ligado" : "🎡 Roleta: simples (duelo desligado)"; };

  P.duelo = { PADRAO, OPC, JOGOS, cfgDe, lerCfg, salvarCfg, jogoDaVez, rodar, mostrar, palcoHTML, abrirAjustes, rotuloBotao, SOM, _setSom: c => { somCfg = cfgDe(c); } };
})();

/* 🎲 PRAÇA DAS MESAS — tela do aluno (Etapa 2 do lobby multijogador, 29/11/2026; plano em docs/LOBBY-MULTIJOGADOR.md)
   Mundo escolhido pelo professor Welington Laignier: uma praça com mesas de jogos, como as praças da cidade.
   🌳 Banquinho = jogos de sozinho (a biblioteca de sempre, js/jogos-base.js) · 🪑 Mesinhas = jogos em dupla ·
   🪑🪑 Mesa grande = grupo de 2 a 4 (Etapa 4) · 🎪 Coreto = a turma toda (Etapa 4).
   Tudo passa pelo "servidor" (o painel do professor, js/juntos.js): ele confere a vez, o tempo e a jogada; aqui só se desenha.
   Anti-bagunça: nada de texto livre; 1 convite por vez e 3 por minuto; quem disse "agora não" 2 vezes não recebe mais
   convite daquele colega; 🔕 "não quero convites"; o mural nunca mostra o nome de quem perdeu; sem som na tela dos colegas. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MESAS = [
    { id: "velha", nome: "Jogo da velha", da: "do Jogo da velha", no: "no Jogo da velha", ic: "⭕❌", dur: "⚡ 1 min", tipo: ["rapido", "contra"], como: [["👆", "Na sua vez, clique num quadradinho vazio para pôr a sua marca."], ["⭕⭕⭕", "Faça <b>3 em linha</b>: deitado, em pé ou na diagonal."], ["🛡️", "<b>Bloqueie</b> o colega antes que ele faça 3!"]] },
    { id: "lig4", nome: "Lig 4", da: "do Lig 4", no: "no Lig 4", ic: "🔴🟡", dur: "⏳ 4 min", tipo: ["longo", "contra"], como: [["👆⬇️", "Na sua vez, clique numa <b>coluna</b>: a sua ficha cai até o fundo."], ["🔴🔴🔴🔴", "Faça <b>4 em linha</b>: deitado, em pé ou na diagonal."], ["🛡️🟡", "<b>Bloqueie</b> o colega antes que ele faça 4!"]] },
    { id: "ppt", nome: "Pedra, papel e tesoura", da: "de Pedra, papel e tesoura", no: "em Pedra, papel e tesoura", ic: "✊✋✌️", dur: "⚡ 1 min", tipo: ["rapido", "contra"], como: [["🤫", "Os dois escolhem <b>ao mesmo tempo</b>, em segredo: ninguém vê a escolha do outro antes."], ["✊✌️", "✊ Pedra quebra ✌️ tesoura · ✌️ tesoura corta ✋ papel · ✋ papel embrulha ✊ pedra."], ["🏆", "Ganha quem vencer mais rodadas: a melhor de 3 (ou de 5)."]] },
    { id: "montepc", nome: "Monte o PC", da: "do Monte o PC", no: "no Monte o PC", ic: "🖥️", dur: "⏳ 4 min", tipo: ["longo", "juntos"], como: [["🤝", "Vocês montam <b>juntos</b>: ou ganham juntos, ou perdem juntos. Ninguém consegue montar sozinho!"], ["🧩", "Na sua vez, toque numa peça da <b>sua mão</b> e depois no <b>lugar dela</b> na bancada. Só entra a peça certa, na hora certa."], ["📦", "Cada partida tem uma <b>encomenda de cliente</b> sorteada: um PC para a escola, para jogos ou para editar vídeos."]] }
  ];
  const ABAS = [["banco", "🌳 Banquinho", "sozinho"], ["mesinhas", "🪑 Mesinhas", "em dupla"], ["grande", "🪑🪑 Mesa grande", "grupo de 2 a 4"], ["coreto", "🎪 Coreto", "a turma toda"]];
  const FILTROS = [["todos", "Todos"], ["rapido", "⚡ Rápidos"], ["longo", "⏳ Longos"], ["contra", "⚔️ Contra"], ["juntos", "🤝 Juntos"]];
  const PPT = { pedra: "✊", papel: "✋", tesoura: "✌️" }, PPT_N = { pedra: "Pedra", papel: "Papel", tesoura: "Tesoura" };
  // 💡 Você sabia? (Regra de ouro 1: fatos conferidos em 29/11/2026: Wikipedia "Solved game"/"Connect Four" e arXiv 2410.05551)
  const SABIA = {
    rede: "Cada jogada sua viajou do seu computador até o computador do professor, que fez o papel de <b>servidor</b>, e de lá até o computador do colega. Os jogos on-line funcionam assim: é o modelo <b>cliente-servidor</b>.",
    velha: "Se os dois jogadores jogarem sem errar nenhuma vez, o jogo da velha <b>sempre termina empatado</b>. Por isso, para vencer, é preciso aproveitar um descuido do colega!",
    lig4: "Em 1988, dois pesquisadores, James D. Allen e Victor Allis, cada um por conta própria, mostraram com a ajuda do <b>computador</b> que quem começa no Lig 4 pode sempre vencer, se jogar perfeitamente.",
    montepc: "O processador (CPU) é o cérebro do computador, mas sozinho ele não faz nada: sem a <b>placa-mãe</b> para ligar as peças, sem a <b>memória RAM</b> e sem a <b>fonte</b> de energia, ele nem liga. Montar um PC é um trabalho de equipe — como o de vocês!"
  };
  const corSt = { livre: ["livre", "🟢 livre"], dnd: ["conc", "🔕 concentrado"], jog: ["ocup", "🪑 jogando"], esp: ["fila", "⏳ esperando"] };

  function abrir(box, ctx) {
    // ctx: { turma, ids, nomes, onde: "espera"|"jogos", ganhar(n, el), jogosOpts, sair() }
    const J = P.juntos, eu = ctx.ids[0], meuNome = (ctx.nomes || []).map(n => String(n || "").split(" ")[0]).join(" & ");
    let st = { praca: null, partidas: {}, liga: true }, aba = "mesinhas", filtro = "todos", escolhida = "lig4", alvo = null, dnd = false, pararBanco = null, vivo = true;
    let convite = null, aguardo = null, mesaVista = null, fimVisto = {}, tutAberto = null, feedGrupo = null, selMonte = null;
    box.innerHTML = `<div class="pr-tela" tabindex="-1">
      <div class="pr-topo"><span class="pr-ic">🎲</span><h2>PRAÇA DAS MESAS</h2><span class="pr-sub">jogos com os colegas</span><span class="pr-eu">🙂 ${esc(meuNome)}</span><button type="button" class="pr-sair">✕ Sair</button></div>
      <div class="pr-corpo"></div><div class="pr-sobre"></div></div>`;
    const tela = box.querySelector(".pr-tela"), corpo = tela.querySelector(".pr-corpo"), sobre = tela.querySelector(".pr-sobre");
    /* 🖥️ tela cheia da praça (igual aos jogos): se a Aula ao vivo, a roleta ou uma janela abrir por cima, sai da tela cheia na hora */
    const cheiaOn = () => { try { if (document.fullscreenElement !== tela && tela.requestFullscreen) tela.requestFullscreen({ navigationUI: "hide" }).catch(() => {}); } catch (e) {} };
    const cheiaOff = () => { try { if (document.fullscreenElement && tela.contains(document.fullscreenElement) || document.fullscreenElement === tela) document.exitFullscreen().catch(() => {}); } catch (e) {} };
    const vigia = new MutationObserver(ms => { if (ms.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches("dialog, .pc-aluno, .rol-aluno, .rl-cobre, .sala-dlg, .pp-dlg, .pc-volta") || (n.querySelector && n.querySelector(".pc-aluno, .rol-aluno")))))) cheiaOff(); });
    vigia.observe(document.body, { childList: true });
    cheiaOn();
    // 🔌 o servidor (painel do professor) só existe na aula: sem ele, as mesas ficam fechadas
    const T = J.entrar({ turma: ctx.turma, ids: ctx.ids, nomes: ctx.nomes, onEvento: (e, meu) => { try { evento(e, meu); } catch (x) { console.warn("praça", x); } }, onEstado: x => { st = x; try { pintar(); } catch (e) { console.warn("praça", e); } } });
    const presenca = () => T.praca({ st: dnd ? "dnd" : "livre", onde: ctx.onde === "jogos" ? "jogos" : "espera" });
    presenca();
    const cfg = () => J.cfgPraca(st.praca && st.praca.cfg);
    const servidorOn = () => !!(st.hoje && st.praca && Date.now() - (st.praca.vivoEm || 0) < 150000);
    const aberta = () => { const c = cfg(); return servidorOn() && st.liga && c.liga && (c.onde === "ambos" || c.onde === ctx.onde); };
    const quem = () => (st.praca && st.praca.quem) || [];
    const minhaMesa = () => Object.values(st.partidas || {}).filter(m => m.a === eu || m.b === eu).sort((a, b) => b.em - a.em)[0] || null;
    const ativaDe = id => Object.values(st.partidas || {}).find(m => !m.fim && (m.a === id || m.b === id));
    const esperaDe = id => Object.keys((st.praca && st.praca.espera) || {}).find(j => st.praca.espera[j] === id);
    const avSvg = (av, s, corpo) => P.avatar ? P.avatar.svg(av || P.avatar.PADRAO, s, !corpo) : "🙂";
    const mesaDef = id => MESAS.find(x => x.id === id);
    const pontosTx = () => { const [v, e, f] = J.PONTOS[cfg().pts] || J.PONTOS["532"]; return v ? `🏆 venceu <b>+${v}</b> · 🤝 empate <b>+${e}</b> para os dois · 💪 perdeu, mas jogou até o fim <b>+${f}</b>` : "🎈 Hoje as mesas são <b>só por diversão</b> (não valem pontos)."; };
    const tutVisto = j => { try { return localStorage.getItem("praca:tut:" + eu + ":" + j) === "1"; } catch (e) { return false; } };
    const marcarTut = j => { try { localStorage.setItem("praca:tut:" + eu + ":" + j, "1"); } catch (e) {} };

    /* ---------------- desenho ---------------- */
    function pintar() {
      if (!vivo || !box.isConnected) return fechar();
      const m = minhaMesa();
      if (m && (!m.fim || mesaVista === m.id)) { if (aba === "banco") trocarAba("mesinhas", true); return pintarMesa(m); }
      if (aba === "banco") return;   // a biblioteca de jogos sozinho já está montada
      if (aba === "grande" || aba === "coreto") return pintarEmBreve();
      pintarMesinhas();
    }
    function cabAbas() {
      return `<div class="pr-abas" role="tablist">${ABAS.map(([k, n, sub]) => `<button type="button" role="tab" class="pr-aba${aba === k ? " on" : ""}" data-aba="${k}" aria-selected="${aba === k}">${n}<small>${sub}</small></button>`).join("")}</div>`;
    }
    function ligarAbas() { corpo.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => trocarAba(b.dataset.aba)); }
    function trocarAba(k, quieto) {
      if (pararBanco) { pararBanco(); pararBanco = null; }
      aba = k;
      if (k === "banco") { corpo.innerHTML = cabAbas() + `<div class="pr-banco"><p class="pr-banco-tx">🌳 <b>Banquinho:</b> jogos para jogar sozinho e bater o seu recorde.</p><div class="pr-banco-box painel"></div></div>`; ligarAbas();
        const b = corpo.querySelector(".pr-banco-box"); if (P.jogosEspera && ctx.jogosOpts) pararBanco = P.jogosEspera.abrir(b, ctx.jogosOpts); else b.innerHTML = `<p>Os jogos de sozinho ficam na 🎮 Sala de jogos.</p>`; return; }
      if (!quieto) pintar();
    }
    function pintarEmBreve() {
      const g = aba === "grande";
      corpo.innerHTML = cabAbas() + `<div class="pr-breve"><p class="pr-breve-ic">${g ? "🪑🪑" : "🎪"}</p><h3>${g ? "A mesa grande está sendo montada!" : "O coreto está sendo montado!"}</h3>
        <p>${g ? "Aqui vão ficar os jogos de 2 a 4 colegas, como o <b>dominó</b> e o <b>ludo</b>." : "Aqui vão ficar os jogos da <b>turma toda</b>, como o quiz da turma, a forca e o torneio."} Eles chegam na próxima atualização da praça.</p>
        <p>Enquanto isso, jogue nas <button type="button" class="pr-link" data-aba="mesinhas">🪑 Mesinhas</button> ou no <button type="button" class="pr-link" data-aba="banco">🌳 Banquinho</button>.</p></div>`;
      ligarAbas();
    }
    function pintarMesinhas() {
      const c = cfg(), ok = aberta(), q = quem(), esp = (st.praca && st.praca.espera) || {}, mesas = Object.values(st.partidas || {}).filter(m => !m.fim);
      const lista = MESAS.filter(x => c.jogos[x.id] && (filtro === "todos" || x.tipo.includes(filtro)));
      if (escolhida && !lista.find(x => x.id === escolhida)) escolhida = lista[0] ? lista[0].id : null;
      const md = escolhida && mesaDef(escolhida), eS = escolhida ? esp[escolhida] : null, nomeQ = id => ((q.find(x => x.id === id) || {}).n || "colega");
      const colegas = q.filter(x => x.id !== eu && !ctx.ids.includes(x.id)).map(x => { const at = ativaDe(x.id), ee = esperaDe(x.id), s = at ? "jog" : x.st === "dnd" ? "dnd" : ee ? "esp" : "livre";
        return Object.assign({}, x, { s, txt: at ? `🪑 ${(mesaDef(at.jogo) || {}).nome || "mesa"}` : ee ? `⏳ esperando` : corSt[s][1] }); });
      if (alvo && !colegas.find(x => x.id === alvo && x.s === "livre")) alvo = null;
      const fechada = !ok ? `<div class="pr-fechada">${!servidorOn() ? "🪑 <b>As mesas estão fechadas agora.</b> Elas abrem na hora da aula, quando o professor libera. Enquanto isso, o 🌳 Banquinho está aberto para você jogar sozinho." : !st.liga ? "⏸️ <b>O professor pausou os jogos com os colegas por um momento.</b> Enquanto isso, o 🌳 Banquinho está aberto." : !c.liga ? "🪑 <b>Hoje as mesas não vão abrir.</b> O 🌳 Banquinho está aberto para você jogar sozinho." : ctx.onde === "jogos" ? "🪑 <b>Hoje as mesas abrem só na sala de espera</b>, antes da aula começar." : "🪑 <b>Hoje as mesas abrem só para quem terminar o Básico</b> da missão. Capriche!"}</div>` : "";
      corpo.innerHTML = cabAbas() + `<div class="pr-mesinhas">
        <div class="pr-esq">
          <div class="pr-filtros">Mostrar: ${FILTROS.map(([k, n]) => `<button type="button" class="pr-chip${filtro === k ? " on" : ""}" data-f="${k}">${n}</button>`).join("")}</div>
          ${fechada}
          <div class="pr-grade">${lista.map(x => { const jog = mesas.filter(m => m.jogo === x.id).length, quemE = esp[x.id];
            return `<button type="button" class="pr-mesa${escolhida === x.id ? " on" : ""}" data-m="${x.id}"><span class="pr-tampo"><span class="pr-mic">${x.ic}</span><b>${esc(x.nome)}</b>
              <span class="pr-tags"><i class="pr-selo ${x.tipo.includes("rapido") ? "azul" : "lar"}">${x.dur}</i><i class="pr-selo roxo">${x.id === "ppt" ? "⚔️ melhor de " + (c.ppt === 5 ? 5 : 3) : x.id === "montepc" ? "🤝 juntos" : "⚔️ contra"}</i></span></span>
              <span class="pr-lug">${jog ? `<i class="ocup">🪑 ${jog} jogando</i>` : ""}${quemE && quemE !== eu ? `<i class="vago">⏳ ${esc(nomeQ(quemE))} esperando</i>` : quemE === eu ? `<i class="vago">⏳ você está esperando</i>` : `<i class="vago">🟢 lugar vago</i>`}</span></button>`; }).join("") || `<p class="pr-vazio">${filtro === "juntos" ? "🤝 Nenhuma mesa de fazer <b>juntos</b> aberta hoje." : "Nenhuma mesa desse tipo aberta hoje."}</p>`}</div>
          ${md ? `<div class="pr-escolha"><div><h3>${md.ic} Mesa ${esc(md.da)}</h3>
            <p>${eS && eS !== eu ? `🪑 <b>Sente com ${esc(nomeQ(eS))}</b>, que já está esperando, ou chame um colega livre da lista.` : eS === eu ? `⏳ <b>Você está esperando um parceiro.</b> Quem tocar em "Sentar" nesta mesa joga com você.` : `Chame um colega <b>livre</b> da lista ou espere sentado: o primeiro que chegar joga com você.`}</p>
            <p class="pr-regras"><b>Como ganhar pontos:</b> ${pontosTx()}${c.dupla === "metade" && (J.PONTOS[c.pts] || [1])[0] ? `<br>🔁 Com o <b>mesmo colega</b>, os pontos valem cheio nas ${J.PARES_CHEIOS} primeiras partidas; depois, a metade. Varie de parceiro!` : ""}<br>⏱️ Você tem <b>${c.tempo} segundos</b> na sua vez; se o tempo acabar, você perde a vez.</p>
            <button type="button" class="pr-link pr-como" data-como="${md.id}">❓ Como joga</button></div>
            <div class="pr-bts">${aguardo ? `<p class="pr-aguardo">📨 Esperando ${esc(aguardo.n)} responder…</p>` : ""}
              ${eS && eS !== eu ? `<button type="button" class="btn btn-ok pr-sentar" ${ok ? "" : "disabled"}>🪑 Sentar com ${esc(nomeQ(eS))}</button>` : eS === eu ? `<button type="button" class="btn btn-sec pr-levantar">✕ Parar de esperar</button>` : `<button type="button" class="btn btn-ok pr-sentar" ${ok ? "" : "disabled"}>🪑 Sentar e esperar um parceiro</button>`}
              <button type="button" class="btn pr-chamar" ${ok && alvo && !aguardo ? "" : "disabled"}>📨 ${alvo ? "Chamar " + esc((colegas.find(x => x.id === alvo) || {}).n || "") : "Chamar um colega"}</button>
              ${alvo ? "" : `<p class="pr-passos">👉 <b>Para jogar com um colega:</b> 1️⃣ escolha a mesa · 2️⃣ toque no <b>nome de um colega livre</b> na lista ao lado · 3️⃣ toque em <b>📨 Chamar</b> e espere ele aceitar.</p>`}</div></div>` : ""}
        </div>
        <aside class="pr-col"><span class="pr-selo roxo">Colegas na praça · ${colegas.length}</span>
          <div class="pr-lista">${colegas.length ? colegas.map(x => `<button type="button" class="pr-cl${alvo === x.id ? " sel" : ""}" data-c="${esc(x.id)}" ${x.s === "livre" ? "" : "disabled"}><span class="pr-av">${avSvg(x.av, 46)}</span><b>${esc(x.n)}</b><span class="pr-st ${corSt[x.s][0]}">${esc(x.txt)}</span></button>`).join("") : `<p class="pr-vazio">Ninguém mais na praça ainda. Chame os colegas! 😉</p>`}</div>
          <button type="button" class="pr-dnd${dnd ? " on" : ""}">${dnd ? "🔔 Quero receber convites de novo" : "🔕 Não quero convites agora"}</button></aside>
        <div class="pr-mural"><span class="pr-selo azul">Mural</span><div class="pr-feed" aria-live="polite"></div></div></div>`;
      ligarAbas(); repintarFeed();
      corpo.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filtro = b.dataset.f; pintar(); });
      corpo.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { escolhida = b.dataset.m; pintar(); if (cfg().tutorial === "auto" && !tutVisto(escolhida)) tutorial(escolhida); });
      corpo.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { alvo = alvo === b.dataset.c ? null : b.dataset.c; pintar(); });
      const cm = corpo.querySelector(".pr-como"); if (cm) cm.onclick = () => tutorial(cm.dataset.como);
      const sn = corpo.querySelector(".pr-sentar"); if (sn) sn.onclick = () => { if (!aberta()) return; T.enviar("fila", { jogo: escolhida }); sn.disabled = true; sn.textContent = "⏳ Sentando…"; };
      const lv = corpo.querySelector(".pr-levantar"); if (lv) lv.onclick = () => { T.enviar("sai", { dados: { o: "fila" } }); lv.disabled = true; };
      const ch = corpo.querySelector(".pr-chamar"); if (ch) ch.onclick = () => { const c = colegas.find(x => x.id === alvo); if (!c || !aberta()) return;
        T.enviar("convite", { para: c.id, jogo: escolhida }); aguardo = { id: c.id, n: c.n, jogo: escolhida };
        feed(`📨 Você chamou <b>${esc(c.n)}</b> para a mesa ${esc(mesaDef(escolhida).da)}. Esperando a resposta…`);
        // 📡 P21 (04/12/2026): quem leva o convite é o painel do professor (o "servidor"); se ele parou de responder há mais de 1 min,
        //    o convite não chega — avisa logo, em vez de deixar "Esperando…" sem explicação
        const semServ = () => Date.now() - ((st.praca && st.praca.vivoEm) || 0) > 65000;
        const msgServ = `📡 O convite não chegou até <b>${esc(c.n)}</b>: o computador do professor não está levando os jogos agora (ele precisa deixar o painel na aba 🎤 Aula). Avise o professor e tente de novo.`;
        if (semServ()) setTimeout(() => { if (aguardo && aguardo.id === c.id) { aguardo = null; feed(msgServ); pintar(); } }, 8000);
        setTimeout(() => { if (aguardo && aguardo.id === c.id) { aguardo = null; feed(semServ() ? msgServ : `⏳ <b>${esc(c.n)}</b> não respondeu a tempo. Tente outro colega!`); pintar(); } }, J.ESPERA_CONVITE + 2000); alvo = null; pintar(); };
      const dd = corpo.querySelector(".pr-dnd"); dd.onclick = () => { dnd = !dnd; presenca(); P.toast && P.toast(dnd ? "🔕 Ninguém vai te chamar agora. Você ainda pode chamar e sentar nas mesas." : "🔔 Os colegas podem te chamar de novo."); pintar(); };
    }

    /* ---------------- 🪑 a mesa (partida) ---------------- */
    function pintarMesa(m) {
      if (mesaVista !== m.id) selMonte = null;
      const md = mesaDef(m.jogo), eA = m.a === eu, outro = eA ? m.b : m.a, nOutro = eA ? m.nb : m.na, c = cfg();
      const av = id => ((quem().find(x => x.id === id) || {}).av) || null, cor = id => id === m.a ? "a" : "b";
      const falta = m.prazo ? Math.max(0, Math.ceil((m.prazo - Date.now()) / 1000)) : 0;
      let faixa = "";
      if (!m.fim) {
        if (m.jogo === "ppt") faixa = m.feito && m.feito[eu] ? `⏳ Você já escolheu. Esperando <b>${esc(nOutro)}</b> escolher… <span class="pr-tempo">⏱️ ${falta} s</span>` : `👉 <b>ESCOLHA!</b> Rodada ${m.rod} <span class="pr-tempo">⏱️ ${falta} s</span>`;
        else if (m.jogo === "montepc") faixa = m.vez === eu ? `👉 <b>SUA VEZ!</b> Toque numa peça da sua mão e depois no lugar dela na bancada <span class="pr-tempo">⏱️ ${falta} s</span>` : `⏳ Vez de <b>${esc(nOutro)}</b>: está pensando na jogada… <span class="pr-tempo">⏱️ ${falta} s</span>`;
        else faixa = m.vez === eu ? `👉 <b>SUA VEZ!</b> ${m.jogo === "lig4" ? "Clique numa coluna" : "Clique num quadradinho"} <span class="pr-tempo">⏱️ ${falta} s</span>` : `⏳ Vez de <b>${esc(nOutro)}</b>: está pensando na jogada… <span class="pr-tempo">⏱️ ${falta} s</span>`;
      }
      const pulou = m.pulou && !m.fim ? `<p class="pr-pulou">⏭ ${m.pulou === eu ? "Você perdeu a vez" : esc(nOutro) + " perdeu a vez"} (o tempo acabou).</p>` : "";
      const lado = (id, n, k) => `<div class="pr-lado ${k}"><div class="pr-ped"><span class="pr-av-g">${avSvg(av(id), 150, true)}</span><i class="pr-base"></i></div><div class="pr-nm ${cor(id)}">${m.jogo === "lig4" ? (cor(id) === "a" ? "🔴 " : "🟡 ") : m.jogo === "velha" ? (cor(id) === "a" ? "❌ " : "⭕ ") : ""}${esc(n)}${id === eu ? " (você)" : ""}</div>
        <div class="pr-vit">${m.jogo === "montepc" ? `Montado: <b>${(m.colocadas || []).length}</b> de 8 peças` : m.jogo === "ppt" ? `Rodadas: <b>${(m.placar || {})[id] || 0}</b> de ${m.alvo}` : `Vitórias hoje: <b>${((st.praca || {}).vit || {})[id] || 0}</b>`}</div></div>`;
      let tab = "";
      if (m.jogo === "velha") tab = `<div class="pr-velha">${m.tab.map((v, i) => `<button type="button" class="pr-cel${v ? " v" + v : ""}${(m.linha || []).includes(i) ? " linha" : ""}${m.ult === i ? " ult" : ""}" data-i="${i}" ${!m.fim && m.vez === eu && !v ? "" : "disabled"} aria-label="casa ${i + 1}">${v === 1 ? "X" : v === 2 ? "O" : ""}</button>`).join("")}</div>`;
      else if (m.jogo === "lig4") tab = `<div class="pr-lig4${!m.fim && m.vez === eu ? " minha" : ""}">${[0, 1, 2, 3, 4, 5, 6].map(cn => `<button type="button" class="pr-col4" data-c="${cn}" ${!m.fim && m.vez === eu && !m.tab[cn] ? "" : "disabled"} aria-label="coluna ${cn + 1}">${[0, 1, 2, 3, 4, 5].map(r => { const i = r * 7 + cn, v = m.tab[i]; return `<i class="${v ? "f" + v : ""}${(m.linha || []).includes(i) ? " linha" : ""}${m.ult === i ? " ult" : ""}"></i>`; }).join("")}</button>`).join("")}</div>`;
      else if (m.jogo === "montepc") { const MC = J.MONTEPC, enc = (MC.ENCOMENDAS.find(e => e.id === m.encomenda) || MC.ENCOMENDAS[0]), prox = MC.ORDEM[(m.colocadas || []).length], minhaMao = (m.maos || {})[eu] || [], maoOutro = (m.maos || {})[outro] || [];
        tab = `<div class="pr-montepc">
          <p class="pr-enc">📦 <b>Encomenda:</b> ${enc.ic} <b>${esc(enc.nome)}</b> — ${esc(enc.txt)} ⭐ Peça em destaque: <b>${esc(MC.PECAS[enc.destaque].nome)}</b></p>
          <div class="pr-bancada">${MC.ORDEM.map(id => { const pc = MC.PECAS[id], feito = (m.colocadas || []).includes(id); return `<button type="button" class="pr-slot${feito ? " cheio" : ""}${!feito && id === prox ? " prox" : ""}" data-slot="${id}" ${feito || m.fim ? "disabled" : ""} aria-label="lugar da ${esc(pc.nome)}"><span>${pc.ic}</span><b>${esc(pc.nome)}</b>${feito ? "<i>✔ no lugar</i>" : id === prox ? "<i>👉 próxima</i>" : "<i>vazio</i>"}</button>`; }).join("")}</div>
          <p class="pr-mao-tit">🖐️ <b>Sua mão</b> (${minhaMao.length} peças) · ${esc(nOutro)} ainda tem <b>${maoOutro.length}</b> peças</p>
          <div class="pr-mao">${minhaMao.map(id => { const pc = MC.PECAS[id]; return `<button type="button" class="pr-peca${selMonte === id ? " sel" : ""}" data-peca="${id}" draggable="true" ${!m.fim && m.vez === eu ? "" : "disabled"}><span>${pc.ic}</span><b>${esc(pc.nome)}</b><small>${esc(pc.oque)}</small></button>`; }).join("") || `<p class="pr-vazio">Você já colocou todas as suas peças. Agora é ajudar o colega a pensar! 😉</p>`}</div>
          ${m.erro ? `<p class="pr-erro">⚠️ ${esc(m.erro.txt)}</p>` : ""}
          ${!m.fim && m.vez === eu ? `<button type="button" class="btn btn-sec pr-passar">⏭ Passar a vez</button>` : ""}
        </div>`; }
      else { const u = m.ultRod; tab = `<div class="pr-ppt">${u ? `<p class="pr-ppt-ult">Rodada ${u.rod}: você ${u[eu] ? PPT[u[eu]] : "⏱️ (não escolheu)"} × ${u[outro] ? PPT[u[outro]] : "⏱️ (não escolheu)"} ${esc(nOutro)} → ${u.ganha === eu ? "<b>ponto seu!</b> 🎉" : u.ganha ? `ponto de ${esc(nOutro)}` : "empate na rodada"}</p>` : ""}
        <div class="pr-ppt-bts">${Object.keys(PPT).map(k => `<button type="button" class="pr-ppt-b" data-e="${k}" ${!m.fim && !(m.feito || {})[eu] ? "" : "disabled"}><span>${PPT[k]}</span>${PPT_N[k]}</button>`).join("")}</div>
        <p class="pr-ppt-seg">🤫 ${(m.feito || {})[outro] ? esc(nOutro) + " já escolheu (em segredo)." : esc(nOutro) + " ainda não escolheu."}</p></div>`; }
      corpo.innerHTML = `<div class="pr-partida j-${m.jogo}">
        <div class="pr-mtopo"><b>${md.ic} Mesa ${esc(md.da)}</b><span class="pr-mtopo-n">${esc(m.na)} × ${esc(m.nb)}</span><button type="button" class="btn btn-sec btn-peq pr-como2">❓ Como joga</button>${m.fim ? "" : `<button type="button" class="btn btn-sec btn-peq pr-desistir">🏳️ Desistir</button>`}</div>
        ${m.fim ? "" : `<p class="pr-faixa${m.vez === eu || (m.jogo === "ppt" && !(m.feito || {})[eu]) ? " minha" : ""}">${faixa}</p>`}${pulou}
        <div class="pr-arena">${lado(eu, eA ? m.na : m.nb, "esq")}<div class="pr-tab-mesa">${tab}</div>${lado(outro, nOutro, "dir")}</div>
        <div class="pr-figs"><span>Figurinhas:</span>${J.FIGS.map(f => `<button type="button" class="pr-fig" data-fig="${f}">${f}</button>`).join("")}</div></div>`;
      corpo.querySelectorAll(".pr-cel[data-i]").forEach(b => b.onclick = () => { b.disabled = true; T.enviar("jogada", { jogo: m.jogo, dados: { pid: m.id, m: +b.dataset.i } }); b.classList.add("enviando"); });
      corpo.querySelectorAll(".pr-col4").forEach(b => b.onclick = () => { corpo.querySelectorAll(".pr-col4").forEach(x => x.disabled = true); T.enviar("jogada", { jogo: m.jogo, dados: { pid: m.id, m: +b.dataset.c } }); b.classList.add("enviando"); });
      corpo.querySelectorAll(".pr-ppt-b").forEach(b => b.onclick = () => { corpo.querySelectorAll(".pr-ppt-b").forEach(x => x.disabled = true); b.classList.add("escolhida"); T.enviar("jogada", { jogo: "ppt", dados: { pid: m.id, m: b.dataset.e } }); });
      const enviarPeca = slot => { if (!selMonte || m.fim || m.vez !== eu) return; const p = selMonte; selMonte = null; T.enviar("jogada", { jogo: m.jogo, dados: { pid: m.id, m: p + ":" + slot } }); };
      corpo.querySelectorAll(".pr-peca").forEach(b => { b.onclick = () => { if (m.fim || m.vez !== eu) return; selMonte = selMonte === b.dataset.peca ? null : b.dataset.peca; pintarMesa(m); };
        b.ondragstart = ev => { selMonte = b.dataset.peca; try { ev.dataTransfer.setData("text/plain", b.dataset.peca); } catch (e) {} }; });
      corpo.querySelectorAll(".pr-slot").forEach(b => { b.onclick = () => enviarPeca(b.dataset.slot);
        b.ondragover = ev => { if (selMonte) ev.preventDefault(); };
        b.ondrop = ev => { ev.preventDefault(); enviarPeca(b.dataset.slot); }; });
      const ps = corpo.querySelector(".pr-passar"); if (ps) ps.onclick = () => { T.enviar("jogada", { jogo: m.jogo, dados: { pid: m.id, m: "passar" } }); ps.disabled = true; };
      let ultFig = 0; corpo.querySelectorAll(".pr-fig").forEach(b => b.onclick = () => { if (Date.now() - ultFig < J.ESPERA_FIG) { b.classList.add("espera"); setTimeout(() => b.classList.remove("espera"), 400); return; } ultFig = Date.now(); T.enviar("fig", { fig: b.dataset.fig, para: outro }); balao("esq", b.dataset.fig); });
      corpo.querySelector(".pr-como2").onclick = () => tutorial(m.jogo);
      const ds = corpo.querySelector(".pr-desistir"); if (ds) ds.onclick = () => dobro(ds, "🏳️ Tem certeza? O colega vence. Toque de novo", () => T.enviar("sai", { dados: { o: "mesa" } }));
      if (!m.fim && mesaVista !== m.id) { mesaVista = m.id; if (c.tutorial === "auto" && !tutVisto(m.jogo)) tutorial(m.jogo); }
      if (m.fim && !fimVisto[m.id]) mostrarFim(m);
    }
    function balao(lado, txt) { const l = corpo.querySelector(".pr-lado." + lado + " .pr-ped"); if (!l) return; const b = document.createElement("span"); b.className = "pr-balao"; b.textContent = txt; l.appendChild(b); setTimeout(() => b.remove(), 2200); }
    function mostrarFim(m) {
      fimVisto[m.id] = 1; const f = m.fim, eA = m.a === eu, nOutro = eA ? m.nb : m.na, meus = (f.pts || {})[eu] || 0, ganhei = f.mot === "montou" ? true : f.venc === eu, md = mesaDef(m.jogo);
      const MC = J.MONTEPC, encFim = MC ? (MC.ENCOMENDAS.find(e => e.id === m.encomenda) || MC.ENCOMENDAS[0]) : null;
      const tit = f.mot === "montou" ? ["🎉", "VOCÊS MONTARAM O PC!"] : f.mot === "encerrada" ? ["⏹", "O professor encerrou esta mesa."] : f.mot === "largada" ? ["🏁", "A aula vai começar!"] : !f.venc ? ["🤝", "EMPATE!"] : ganhei ? ["🏆", "VOCÊ VENCEU!"] : ["💪", `Desta vez, ${esc(nOutro)} venceu!`];
      const sub = m.jogo === "montepc" && f.mot === "montou" ? `8 de 8 peças no lugar certo — a encomenda “${encFim ? esc(encFim.nome) : ""}” está pronta para o cliente!`
        : m.jogo === "montepc" && f.mot === "ausente" ? "O tempo acabou 3 vezes seguidas e a dupla saiu da mesa. Na próxima, combinem a jogada antes!"
        : m.jogo === "montepc" && f.mot === "desistiu" ? "Um dos dois desistiu e a dupla saiu da mesa."
        : m.jogo === "montepc" && f.mot === "saiu" ? "Um dos dois saiu da praça no meio da montagem."
        : f.mot === "linha" ? (ganhei ? (m.jogo === "lig4" ? "4 em linha!" : "3 em linha!") : "Na próxima, fique de olho nas linhas dele 😉") : f.mot === "placar" ? `Placar: ${(m.placar || {})[eu] || 0} × ${(m.placar || {})[eA ? m.b : m.a] || 0}`
        : f.mot === "ausente" ? (ganhei ? `${esc(nOutro)} perdeu a vez ${3} vezes seguidas e saiu da mesa.` : "Você perdeu a vez 3 vezes seguidas e saiu da mesa.") : f.mot === "desistiu" ? (ganhei ? `${esc(nOutro)} desistiu da partida.` : "Você desistiu da partida.")
        : f.mot === "saiu" ? (ganhei ? `${esc(nOutro)} saiu da praça.` : "Você saiu da praça no meio da partida.") : f.mot === "empate" ? "O tabuleiro encheu e ninguém fez linha." : "";
      const k = Object.keys(SABIA), sab = SABIA[m.jogo] && Math.random() < .5 ? SABIA[m.jogo] : SABIA.rede;
      sobre.innerHTML = `<div class="pr-veu"></div><div class="pr-fim" role="dialog" aria-label="Fim da partida"><p class="pr-fim-ic">${tit[0]}</p><h2>${tit[1]}</h2>${sub ? `<p class="pr-fim-sub">${sub}</p>` : ""}
        ${meus ? `<p class="pr-pts">⭐ +${meus}</p>` : (J.PONTOS[cfg().pts] || [0])[0] ? `<p class="pr-fim-sub">Sem pontos desta vez.</p>` : ""}
        ${f.meia ? `<p class="pr-aviso">🔁 Esta partida valeu <b>metade dos pontos</b>, porque vocês já jogaram ${J.PARES_CHEIOS} juntos. Chame outro colega para valer pontos cheios!</p>` : f.avisoMeia ? `<p class="pr-aviso">🔁 Vocês já jogaram <b>${J.PARES_CHEIOS} partidas juntos</b> hoje. A partir da próxima, os pontos valem <b>a metade</b>. Chame outro colega para valer pontos cheios!</p>` : ""}
        <div class="pr-sabia"><span>💡</span><p><b>Você sabia?</b> ${sab}</p></div>
        <div class="pr-fim-bts">${["encerrada", "largada"].includes(f.mot) ? "" : `<button type="button" class="btn pr-rev">🔁 Revanche <small>(${esc(nOutro)} também precisa tocar)</small></button>`}<button type="button" class="btn btn-sec pr-outra">🎮 Outra mesa</button><button type="button" class="btn btn-sec pr-outro">👥 Outro colega</button></div></div>`;
      void k;
      const voltar = () => { sobre.innerHTML = ""; mesaVista = null; aba = "mesinhas"; pintar(); };
      const rv = sobre.querySelector(".pr-rev"); if (rv) rv.onclick = () => { T.enviar("revanche", { jogo: m.jogo, dados: { pid: m.id } }); rv.disabled = true; rv.innerHTML = `⏳ Esperando ${esc(nOutro)} topar a revanche…`; };
      sobre.querySelector(".pr-outra").onclick = voltar;
      sobre.querySelector(".pr-outro").onclick = () => { escolhida = m.jogo; voltar(); };
    }
    function tutorial(j) {
      const md = mesaDef(j); if (!md || tutAberto) return; tutAberto = j; marcarTut(j);
      const div = document.createElement("div"); div.className = "pr-tut-wrap";
      div.innerHTML = `<div class="pr-veu"></div><div class="pr-tut" role="dialog" aria-label="Como joga"><div class="pr-tut-topo"><h2>❓ Como joga: ${esc(md.nome)}</h2><button type="button" class="btn btn-sec btn-peq pr-tut-x">✕ Fechar</button></div>
        <div class="pr-byte"><span>🤖</span><p>Oi! Eu sou o Byte. São só 3 passos. ${cfg().tutorial === "auto" ? "(Eu apareço sozinho só na 1ª vez; depois, fico no botão ❓ Como joga.)" : ""}</p></div>
        <div class="pr-passos">${md.como.map(([ic, tx]) => `<div class="pr-passo"><span>${ic}</span><p>${tx}</p></div>`).join("")}</div>
        <p class="pr-tut-tempo">⏱️ Você tem <b>${cfg().tempo} segundos</b> na sua vez. Jogou antes? Passa na hora para o colega. Se o tempo acabar, você <b>perde a vez</b>; perdeu 3 vezes seguidas, sai da mesa.</p>
        <div class="pr-tut-bts"><button type="button" class="btn btn-sec pr-tut-pula">⏭ Pular</button><button type="button" class="btn btn-ok pr-tut-ok">Entendi, bora jogar! ▶</button></div></div>`;
      sobre.appendChild(div);
      const fecha = () => { div.remove(); tutAberto = null; };
      div.querySelectorAll(".pr-tut-x, .pr-tut-pula, .pr-tut-ok").forEach(b => b.onclick = fecha); div.querySelector(".pr-veu").onclick = fecha;
    }

    /* ---------------- mural e convites ---------------- */
    let linhas = [];
    function feed(html) { linhas.unshift({ html, em: Date.now() }); linhas = linhas.slice(0, 4); repintarFeed(); }
    function repintarFeed() { const f = corpo.querySelector(".pr-feed"); if (f) f.innerHTML = linhas.map(l => `<p>${l.html}</p>`).join("") || `<p class="pr-vazio">As novidades da praça aparecem aqui.</p>`; }
    // várias pessoas sentando seguidas viram 1 linha só ("🪑 Ana, Davi e +2 sentaram nas mesas")
    function feedSentou(n1, n2) { const agora = Date.now();
      if (feedGrupo && agora - feedGrupo.em < 8000 && linhas[0] && linhas[0] === feedGrupo.l) { [n1, n2].forEach(n => { if (!feedGrupo.ns.includes(n)) feedGrupo.ns.push(n); }); feedGrupo.em = agora; const ns = feedGrupo.ns;
        feedGrupo.l.html = `🪑 <b>${ns.slice(0, 2).map(esc).join("</b>, <b>")}</b>${ns.length > 2 ? ` e <b>+${ns.length - 2}</b>` : ""} sentaram nas mesas`; repintarFeed(); return; }
      feed(`🪑 <b>${esc(n1)}</b> e <b>${esc(n2)}</b> sentaram numa mesa`); feedGrupo = { em: agora, ns: [n1, n2], l: linhas[0] }; }
    function evento(e, meu) {
      const jogo = mesaDef(e.jogo), dd = e.dados || {};
      if (e.ac === "convite" && e.para === eu && jogo) {
        if (ativaDe(eu)) return T.enviar("recusa", { para: e.de, jogo: e.jogo });
        mostrarConvite(e); return; }
      if (e.ac === "recusa" && e.para === eu && jogo) { if (aguardo && aguardo.id === e.de) aguardo = null; feed(`🙂 <b>${esc(e.nome || "O colega")}</b> não pode agora. Tente outro colega!`); pintar(); return; }
      if (e.ac === "pinicio") { if (e.de === eu || e.para === eu) { aguardo = null; tirarConvite(); sobre.innerHTML = ""; fimVisto = {}; mesaVista = null; } else feedSentou(e.nome || "", dd.nb || ""); return; }
      if (e.ac === "pfim" && (e.de === eu || e.para === eu)) { const pts = (dd.pts || {})[eu]; if (pts > 0 && ctx.ganhar) ctx.ganhar(pts, corpo.querySelector(".pr-lado.esq") || corpo); }
      if (e.ac === "pfim" && jogo && dd.mot !== "encerrada" && dd.mot !== "largada") { if (e.jogo === "montepc") { feed(dd.mot === "montou" ? `🎉 <b>${esc(e.nome || "")}</b> e <b>${esc(dd.nb || "")}</b> montaram o PC juntos ${esc(jogo.no)}!` : `💪 <b>${esc(e.nome || "")}</b> e <b>${esc(dd.nb || "")}</b> não conseguiram montar o PC desta vez ${esc(jogo.no)}.`); return; } feed(dd.venc ? `🏆 <b>${esc(e.nome || "")}</b> venceu ${esc(jogo.no)}!` : `🤝 <b>${esc(e.nome || "")}</b> e <b>${esc(dd.nb || "")}</b> empataram ${esc(jogo.no)}`); return; }
      if (e.ac === "fig" && e.para === eu) balao("dir", e.fig);
    }
    function tirarConvite() { if (convite) { convite.remove(); convite = null; } }
    function mostrarConvite(e) {
      tirarConvite(); const jg = mesaDef(e.jogo), div = document.createElement("div"); div.className = "pr-convite";
      div.innerHTML = `<span class="pr-selo lar">📨 Chamado para a mesa</span><p>${jg.ic} <b>${esc(e.nome || "Um colega")}</b> chamou você para a mesa ${esc(jg.da)}!</p>
        <div class="pr-conv-bts"><button type="button" class="btn btn-ok" data-r="sim">🪑 Sentar ✔</button><button type="button" class="btn btn-sec" data-r="nao">Agora não</button></div><small>⏳ O chamado some sozinho em 30 s.</small>`;
      tela.appendChild(div); convite = div;
      div.onclick = ev => { const b = ev.target.closest("button"); if (!b) return; tirarConvite();
        if (b.dataset.r === "sim") { T.enviar("aceita", { para: e.de, jogo: e.jogo, dados: { conv: e.id } }); feed(`🪑 Indo para a mesa com <b>${esc(e.nome || "")}</b>…`); }
        else T.enviar("recusa", { para: e.de, jogo: e.jogo }); };
      setTimeout(() => { if (convite === div) tirarConvite(); }, J.ESPERA_CONVITE);
    }

    // ⏱️ o relógio na tela anda sozinho (o tempo de verdade é o do servidor)
    const iv = setInterval(() => { if (!box.isConnected) return fechar(); const t = corpo.querySelector(".pr-tempo"), m = minhaMesa(); if (t && m && m.prazo && !m.fim) { const r = Math.max(0, Math.ceil((m.prazo - Date.now()) / 1000)); t.textContent = "⏱️ " + r + " s"; t.classList.toggle("pouco", r <= 5); } }, 500);
    // confirmação sem janela por cima (uma janela tiraria a praça da tela cheia): o 1º toque pergunta, o 2º confirma
    function dobro(b, pergunta, acao) { if (b.dataset.certeza) { delete b.dataset.certeza; return acao(); } const antes = b.innerHTML; b.dataset.certeza = "1"; b.innerHTML = pergunta; b.classList.add("certeza");
      setTimeout(() => { if (b.isConnected && b.dataset.certeza) { delete b.dataset.certeza; b.innerHTML = antes; b.classList.remove("certeza"); } }, 4000); }
    const bSair = tela.querySelector(".pr-sair");
    bSair.onclick = () => { const m = minhaMesa(), sai = () => { fechar(); if (ctx.sair) ctx.sair(); };
      if (m && !m.fim) return dobro(bSair, "✕ Sair no meio da partida? Toque de novo", sai); sai(); };
    pintar();
    function fechar() {
      if (!vivo) return; vivo = false; clearInterval(iv); try { vigia.disconnect(); } catch (e) {} if (pararBanco) { pararBanco(); pararBanco = null; }
      try { T.enviar("sai", { dados: { o: "praca" } }); T.praca(null); } catch (e) {} try { T.sair(); } catch (e) {} cheiaOff(); tirarConvite();
    }
    return fechar;
  }

  /* ---------------- 📽️ projetor: as mesas ao vivo, as vitórias e o mural (rota #/painel/pracatela/<turma>) ---------------- */
  function projetor(box, turma, rotulo) {
    const db = P.nuvem.app(0).db, hoje = P.nuvem.hoje();
    box.innerHTML = `<div class="pr-proj"><div class="pr-topo"><span class="pr-ic">🎲</span><h2>PRAÇA DAS MESAS · ${esc(rotulo || turma)} · AO VIVO</h2><span class="pr-sub pr-proj-n"></span><span class="pr-eu">Prof. Welington Laignier</span></div>
      <div class="pr-proj-corpo"><div class="pr-proj-mesas"></div><aside class="pr-proj-vit"></aside></div><div class="pr-mural"><span class="pr-selo azul">Mural</span><div class="pr-feed"></div></div></div>`;
    const tab = m => m.jogo === "velha" ? `<div class="pr-mini-v">${m.tab.map(v => `<i class="${v ? "v" + v : ""}">${v === 1 ? "X" : v === 2 ? "O" : ""}</i>`).join("")}</div>`
      : m.jogo === "lig4" ? `<div class="pr-mini-l">${m.tab.map(v => `<i class="${v ? "f" + v : ""}"></i>`).join("")}</div>`
      : m.jogo === "montepc" ? `<div class="pr-mini-pc">🖥️ ${(m.colocadas || []).length}/8 peças<small>${esc((((P.juntos.MONTEPC || {}).ENCOMENDAS || []).find(e => e.id === m.encomenda) || {}).nome || "")}</small></div>`
      : `<div class="pr-mini-p">❔ × ❔<small>${(m.placar || {})[m.a] || 0} × ${(m.placar || {})[m.b] || 0}</small></div>`;
    let feito = new Set();
    const un = db.collection("config").doc("juntos_" + turma).onSnapshot(sn => { if (!box.isConnected) return un();
      const x = sn.exists ? sn.data() : {}, ok = x.dia === hoje, pr = ok ? x.praca || {} : {}, c = P.juntos.cfgPraca(pr.cfg), mesas = ok ? Object.values(x.partidas || {}) : [];
      const ativas = mesas.filter(m => !m.fim).sort((a, b) => a.em - b.em).slice(0, 6);
      box.querySelector(".pr-proj-n").textContent = ativas.length ? `${ativas.length} ${ativas.length === 1 ? "mesa jogando" : "mesas jogando"}` : "nenhuma mesa jogando agora";
      const mb = box.querySelector(".pr-proj-mesas");
      if (c.proj === "esconder") mb.innerHTML = `<p class="pr-vazio pr-grande">🙈 O professor escondeu as mesas do projetor.</p>`;
      else mb.innerHTML = ativas.length ? ativas.map(m => { const md = MESAS.find(z => z.id === m.jogo) || {}; return `<div class="pr-mesa pr-mini"><span class="pr-tampo"><i class="pr-selo roxo">${md.ic || ""} ${esc(md.nome || "")}</i><b>${esc(m.na)} × ${esc(m.nb)}</b>${tab(m)}<small>${m.jogo === "ppt" ? `rodada ${m.rod}` : m.jogo === "montepc" ? `vez de ${esc(m.vez === m.a ? m.na : m.nb)} · ${(m.colocadas || []).length}/8 peças` : `vez de ${esc(m.vez === m.a ? m.na : m.nb)}`}</small></span></div>`; }).join("")
        : `<p class="pr-vazio pr-grande">🪑 As mesas estão vazias. Quem vai ser o primeiro a sentar?</p>`;
      // 🏆 vitórias de hoje: do 1º ao último (padrão do professor, 29/11/2026), ou só os 3 primeiros, ou escondido
      const vit = pr.vit || {}, jog = pr.jog || {}, nomes = {}; (pr.quem || []).forEach(q => { nomes[q.id] = q.n; }); mesas.forEach(m => { nomes[m.a] = nomes[m.a] || m.na; nomes[m.b] = nomes[m.b] || m.nb; });
      let rk = Object.keys(Object.assign({}, jog, vit)).filter(id => nomes[id]).map(id => [id, vit[id] || 0]).sort((a, b) => b[1] - a[1] || String(nomes[a[0]]).localeCompare(nomes[b[0]]));
      if (c.proj === "top3") rk = rk.slice(0, 3);
      const vb = box.querySelector(".pr-proj-vit");
      vb.hidden = c.proj === "esconder";
      vb.innerHTML = `<span class="pr-selo ama">🏆 Vitórias de hoje${c.proj === "top3" ? " · 3 primeiros" : ""}</span>${rk.length ? `<ol>${rk.map(([id, n], i) => `<li><span>${["🥇", "🥈", "🥉"][i] || (i + 1) + "º"}</span><b>${esc(nomes[id])}</b><i>${n}</i></li>`).join("")}</ol>` : `<p class="pr-vazio">Ainda ninguém jogou hoje.</p>`}`;
      // mural: as vitórias e os empates (nunca o nome de quem perdeu)
      const ls = (x.eventos || []).filter(e => e.ac === "pfim" && (e.dados || {}).mot !== "encerrada" && (e.dados || {}).mot !== "largada").slice(-4).reverse().map(e => { const md = MESAS.find(z => z.id === e.jogo) || {};
        if (e.jogo === "montepc") return (e.dados || {}).mot === "montou" ? `🎉 <b>${esc(e.nome)}</b> e <b>${esc((e.dados || {}).nb || "")}</b> montaram o PC juntos ${esc(md.no || "")}!` : `💪 <b>${esc(e.nome)}</b> e <b>${esc((e.dados || {}).nb || "")}</b> não conseguiram montar o PC ${esc(md.no || "")}.`;
        return (e.dados || {}).venc ? `🏆 <b>${esc(e.nome)}</b> venceu ${esc(md.no || "")}!` : `🤝 <b>${esc(e.nome)}</b> e <b>${esc((e.dados || {}).nb || "")}</b> empataram ${esc(md.no || "")}`; });
      box.querySelector(".pr-feed").innerHTML = ls.length ? ls.map(l => `<p>${l}</p>`).join("") : `<p class="pr-vazio">As vitórias aparecem aqui.</p>`;
      void feito;
    }, () => {});
    return () => { try { un(); } catch (e) {} };
  }

  P.praca = { abrir, projetor, MESAS };
})();

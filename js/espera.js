/* 🚦 SALA DE ESPERA + 🏁 DAR A LARGADA (20/11/2026, ideia do professor Welington Laignier)
   Problema: na hora de entrar, os mais rápidos saíam correndo e respondiam as tarefas de qualquer jeito, enquanto os mais
   lentos ainda digitavam o código. Solução:
   - ALUNO: depois do código, no dia e na hora da aula, cai na Sala de espera ("🎉 Parabéns, você entrou!") com 4 opções:
       🎮 Jogos de aquecimento (sem fim, autoexplicativos, nunca o mesmo jogo duas vezes seguidas): +5 por acerto, SEM teto (28/11/2026, pedido do professor: com motivo para ganhar pontos, o aluno fica no lugar jogando em vez de levantar; a largada fecha a sala de espera de qualquer forma);
       🧑‍🎨 Montar o meu avatar, sem pressa (até a largada): +10 na primeira vez que salvar no dia;
       👀 Espiar a missão de hoje (objetivo e "Onde eu uso isso?", só leitura);
       💡 Você sabia? (curiosidades de informática, todas conferidas).
     Recompensa a quem entra cedo e fica no lugar: os pontos entram no placar da aula (podio.js → ranking).
   - PROFESSOR: na aba 🎤 Aula, o quadro mostra quem já entrou e quem falta, com o botão 🏁 Dar a largada, que abre o vídeo
     ao mesmo tempo (23/11/2026: o vídeo e a leitura guiada vêm ANTES, pela 🎤 Aula ao vivo, js/palco.js).
   Dados (sem mudar as regras do Firebase):
   - config/hoje_<turma>: espera (true/false, gravado no ▶️ Iniciar a aula) e largadaEm (hora da largada; 0 = ainda não);
   - progresso/<alunoId>_espera: { tipo: "espera", alunoId, turma, dia, pontos, avatarBonus, atualizado }.
   Na casa 🏠 e nos dias sem Sala de espera, o avatar continua com os 4 minutos no login, como antes. */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const N = () => P.nuvem;
  /* 📢 AVISO DA SEMANA (30/11/2026, decisão do professor via recado da 🏭 Produção 2.0): "esta é a última semana de aulas de
     Informática". Faixa fixa no lobby (tela dos alunos e projetor) até o professor tocar o vídeo do aviso, que passa logo
     depois do lobby e antes do vídeo da aula. Controle no painel (🎤 Aula › 🚦 Sala de espera › 📢 Aviso da semana), salvo em
     config/geral.aviso; o padrão vale até a data "ate" (sex 04/12/2026) e depois some sozinho. Quando o aviso toca, config/hoje_<turma>.avisoEm = hora. */
  const AVISO_PADRAO = { liga: true, ate: "2026-12-04", video: true,
    faixa: "📢 Esta é a última semana de aulas de Informática. Depois dela, as aulas voltam só no ano que vem.",
    faixa9: "📢 Esta é a nossa última semana de aulas de Informática. Foi um prazer caminhar com vocês, 9º ano!",
    vid: "GWDywagN63s", vid9: "O5RX99b9-G4" };
  P.avisoSemana = {
    PADRAO: AVISO_PADRAO,
    cfg: c => Object.assign({}, AVISO_PADRAO, c || {}),
    // vale hoje? (ligado, dentro do prazo); "tocado" = o vídeo do aviso já passou hoje nesta turma (a faixa some)
    vale: c => { c = P.avisoSemana.cfg(c); return !!(c.liga && (!c.ate || P.nuvem.hoje() <= c.ate)); },
    tocado: h => !!(h && h.dia === P.nuvem.hoje() && h.avisoEm),
    texto: (c, serie) => { c = P.avisoSemana.cfg(c); return String(serie) === "9" && c.faixa9 ? c.faixa9 : c.faixa; },
    vid: (c, serie) => { c = P.avisoSemana.cfg(c); const v = String(serie) === "9" && c.vid9 ? c.vid9 : c.vid; return /^[\w-]{11}$/.test(v || "") ? v : ""; }
  };
  const hoje = () => N().hoje();
  const TETO = Infinity, PONTO = 5, BONUS_AVATAR = 10;   // ♾️ sem teto desde 28/11/2026
  const sorteio = n => Math.floor(Math.random() * n);
  const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = sorteio(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------------- quando a Sala de espera vale para esta sessão ---------------- */
  let memo = { k: "", em: 0, v: null };
  async function ativaPara(s) {
    if (!s || !s.nuvem || s.prof || !(s.alunoIds || []).length || !N() || !N().pronto) return null;
    const k = s.turma + "|" + s.entrou; if (memo.k === k && Date.now() - memo.em < 4000) return memo.v;
    const v = await calcular(s).catch(() => null); memo = { k, em: Date.now(), v }; return v;
  }
  /* 🏫 25/11/2026: aluno que frequenta a aula de OUTRA turma (config/liberar_<turma>.outra) também entra na Sala de espera
     da turma em que assiste à aula. Antes, só a turma do cadastro era olhada, e ele ficava de fora (ia direto às apostilas). */
  async function calcular(s) {
    const db = N().app(0).db;
    const [g, lib] = await Promise.all([db.collection("config").doc("geral").get().then(x => x.exists ? x.data() : {}).catch(() => ({})),
      db.collection("config").doc("liberar_" + s.turma).get().then(x => x.exists ? x.data() : {}).catch(() => ({}))]);
    if (g.modoAula === false || g.salaEspera === false) return null;
    if (P.trava && await P.trava.casaEh(s).catch(() => false)) return null;      // 🏠 em casa não tem sala de espera
    let outras = [...new Set((s.alunoIds || []).map(id => (lib.outra || {})[id]).filter(x => x && x !== s.turma))];
    // 🎒 5º ano: entra na Sala de espera da aula que estiver acontecendo (a iniciada mais recentemente hoje), de qualquer turma
    // 🎒 Agregados (26/11/2026): só entra na Sala de espera da aula em que o professor o incluiu (sem inclusão: sem sala de espera)
    if (P.agEh && P.agEh(s)) { const r = P.trava && P.trava.aulaDe ? await P.trava.aulaDe(s, lib).catch(() => null) : null; if (!r || r.tAula === s.turma) return null; const v = await calcularT(s, r.tAula, db); return v ? Object.assign(v, { _turma: r.tAula }) : null; }
    if (s.serie === "5" && P.trava && P.trava.aulaDe) { const r = await P.trava.aulaDe(s, lib).catch(() => null); outras = r && r.t && r.tAula !== s.turma ? [r.tAula] : []; }
    /* 🏫 01/12/2026 (relato do professor, 7º B → 7º A): a turma onde o aluno ASSISTE manda primeiro. Se a aula dela já foi
       iniciada hoje, vale o que ela diz (sala de espera até a largada; depois da largada, nada de sala). Antes, a janela de
       40 min antes da aula da turma DELE (7º B às 15h) prendia o aluno na sala de espera mesmo com a largada dada no 7º A. */
    for (const tid of outras) { const hs = await db.collection("config").doc("hoje_" + tid).get().then(x => x.exists ? x.data() : null).catch(() => null);
      if (hs && hs.dia === hoje() && hs.iniciadaDia === hoje()) return hs.espera && !hs.largadaEm ? Object.assign(hs, { _turma: tid }) : null; }
    for (const tid of [s.turma, ...outras]) { const v = await calcularT(s, tid, db); if (v) return Object.assign(v, { _turma: tid }); }
    return null;
  }
  async function calcularT(s, tid, db) {
    const hs = await db.collection("config").doc("hoje_" + tid).get().then(x => x.exists ? x.data() : null).catch(() => null);
    const d = hoje(), h = hs || {};
    if (h.dia === d && h.iniciadaDia === d) return h.espera && !h.largadaEm ? h : null;
    // ainda não iniciada: só na janela da aula da turma (de 40 min antes até o fim do horário) e se a aula não foi finalizada hoje
    if (h.finalizadaEm && new Date(h.finalizadaEm).toLocaleDateString("sv-SE") === d) return null;
    const t0 = P.turma && P.turma(tid); if (!t0 || !t0.aula || !t0.aula.ini) return null;
    if (P.remarcar) await P.remarcar.carregar();
    const t = P.remarcar ? P.remarcar.naData(t0, Date.now()) : t0;   // 📆 aula remarcada (30/11/2026): sala de espera no dia e na hora novos
    const agora = new Date(); if (agora.getDay() !== t.aula.dia) return null;
    const [H, M] = t.aula.ini.split(":").map(Number), ini = new Date(agora); ini.setHours(H, M, 0, 0);
    const dur = ((P.catalogo && P.catalogo.duracaoAula) || 75) * 60000;
    return agora >= ini.getTime() - 40 * 60000 && agora <= ini.getTime() + dur ? Object.assign({ antes: true }, h) : null;
  }
  const valendo = h => { const d = hoje(); return !!(h && h.dia === d && h.iniciadaDia === d && h.espera && !h.largadaEm); };

  /* ---------------- 💡 Você sabia? (fatos conferidos) ---------------- */
  const FATOS = [
    ["🏋️", "O ENIAC, um dos primeiros computadores eletrônicos (Estados Unidos, 1946), pesava cerca de 27 toneladas e ocupava uma sala inteira. Hoje, um celular faz muito mais coisa e cabe no bolso.", "img/fotos/curiosidades/eniac.webp", "O ENIAC ocupava uma sala inteira, cheia de armários com fios e válvulas.", "Foto: Exército dos Estados Unidos · Wikimedia Commons · domínio público"],
    ["🦋", "Por que um erro de programa se chama “bug” (inseto, em inglês)? Em 1947, a equipe da cientista Grace Hopper achou uma mariposa presa dentro do computador Harvard Mark II e colou o inseto no caderno de anotações.", "img/fotos/curiosidades/bug.webp", "A página do caderno com a mariposa colada. Em inglês, está escrito: “primeiro caso de bug (inseto) encontrado de verdade”.", "Foto: Naval Surface Warfare Center, Dahlgren (EUA) · Wikimedia Commons · domínio público"],
    ["⌨️", "O teclado QWERTY tem esse nome por causa das 6 primeiras letras da fileira de cima. Esse jeito de arrumar as letras foi criado para as máquinas de escrever, no século 19.", "img/fotos/curiosidades/qwerty.webp", "Máquina de escrever Remington Nº 1 (1873 a 1878): olhe a segunda fileira de teclas, Q W E R T Y.", "Foto: Daderot · Wikimedia Commons · CC0"],
    ["🖱️", "O primeiro mouse, inventado por Douglas Engelbart nos anos 1960, era uma caixinha de madeira com duas rodinhas embaixo.", "img/fotos/curiosidades/mouse.webp", "O primeiro mouse: uma caixinha de madeira com um botão vermelho e um fio.", "Foto: SRI International · Wikimedia Commons · licença CC BY-SA 3.0"],
    ["@", "O símbolo @ (arroba) foi escolhido em 1971 por Ray Tomlinson, que mandou o primeiro e-mail entre dois computadores. Ele separa o nome da pessoa do nome do provedor."],
    ["🌐", "O primeiro site da internet foi criado por Tim Berners-Lee em 1991, num laboratório na Suíça (o CERN). Ele ainda existe: info.cern.ch.", "img/fotos/curiosidades/web.webp", "O computador onde funcionou o primeiro site, exposto no CERN. O adesivo diz, em inglês: “Esta máquina é um servidor. NÃO DESLIGUE!”", "Foto: Coolcaesar · Wikimedia Commons · licença CC BY-SA 3.0"],
    ["🔢", "1 byte tem 8 bits. Cada bit é um 0 ou um 1, como uma lâmpada apagada ou acesa. Tudo no computador (fotos, músicas, textos) vira 0 e 1."],
    ["🟦", "Pixel vem do inglês “picture element”, que quer dizer elemento (pontinho) de imagem. A tela do computador é feita de milhões desses pontinhos coloridos."],
    ["🔳", "O QR Code foi inventado no Japão, em 1994, pela empresa Denso Wave, para controlar as peças nas fábricas de carros."],
    ["🇧🇷", "A internet comercial (para qualquer pessoa contratar em casa) chegou ao Brasil em 1995."],
    ["🗳️", "A urna eletrônica brasileira começou a ser usada nas eleições de 1996.", "img/fotos/curiosidades/urna.webp", "Uma urna eletrônica brasileira (modelo 2020): o eleitor digita o número e aperta CONFIRMA.", "Foto: TSE · Wikimedia Commons · domínio público"],
    ["💸", "O Pix, que manda dinheiro na hora, foi lançado pelo Banco Central do Brasil em novembro de 2020."],
    ["🌊", "Quase toda a internet que vai de um continente para outro passa por cabos no fundo do mar, e não por satélites.", "img/fotos/cabo-submarino-praia-crozet.webp", "Um cabo submarino chegando à praia: daqui, ele segue pelo fundo do mar.", "Foto: CTBTO Preparatory Commission · Wikimedia Commons · licença CC BY 2.0"],
    ["⌨️", "A barra de espaço é a maior tecla do teclado, porque é a mais usada: aparece entre todas as palavras."],
    ["💾", "O ícone de “Salvar” de muitos programas é um disquete, um jeito antigo de guardar arquivos que cabia na mão e guardava só 1,44 MB.", "img/fotos/curiosidades/disquete.webp", "Três disquetes de tamanhos diferentes. O menor (azul) guardava só 1,44 MB.", "Foto: George Chernilevsky · Wikimedia Commons · domínio público"],
    ["🤖", "Inteligência artificial aprende com exemplos: para reconhecer gatos, ela vê muitas e muitas fotos de gatos. Mas ela também erra, por isso a gente sempre confere."]
  ];

  /* ---------------- 🎮 jogos de aquecimento ---------------- */
  const PALAVRAS = ["MOUSE", "TECLADO", "MONITOR", "ARQUIVO", "PASTA", "JANELA", "INTERNET", "SENHA", "PIXEL", "BYTE", "CURSOR", "NAVEGADOR",
    "SITE", "PROGRAMA", "IMPRESSORA", "ROTEADOR", "CABO", "REDE", "DADOS", "NUVEM", "TELA", "CLIQUE", "LINK", "FOTO", "ALGORITMO", "GRAFO",
    "BLOCOS", "SALVAR", "COPIAR", "COLAR", "ABRIR", "FECHAR", "DIGITAR", "WEBCAM", "SOFTWARE", "HARDWARE", "MEMORIA", "PROCESSADOR"];
  const ARQS = [["foto-da-praia.jpg", "🖼️", "img"], ["selfie.png", "🖼️", "img"], ["desenho.jpg", "🖼️", "img"], ["meme.png", "🖼️", "img"],
    ["musica-favorita.mp3", "🎵", "mus"], ["forro.mp3", "🎵", "mus"], ["toque-do-celular.mp3", "🎵", "mus"],
    ["trabalho-de-escola.docx", "📄", "doc"], ["redacao.docx", "📄", "doc"], ["boletim.pdf", "📄", "doc"], ["receita-de-bolo.pdf", "📄", "doc"],
    ["video-da-festa.mp4", "🎬", "vid"], ["gol-do-jogo.mp4", "🎬", "vid"], ["tutorial.mp4", "🎬", "vid"]];
  const PASTAS = [["img", "🖼️ Imagens"], ["mus", "🎵 Músicas"], ["doc", "📄 Documentos"], ["vid", "🎬 Vídeos"]];
  const TECLAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("").map(c => [c, c]).concat([["Enter", "Enter ↵"], [" ", "Espaço"], ["Backspace", "Backspace ⟵"]]);
  const JOGOS = {
    alvo: { nome: "🎯 Acerte o alvo", dica: "Clique no alvo antes que ele mude de lugar!" },
    palavra: { nome: "⌨️ Digite a palavra", dica: "Digite a palavra que aparece e aperte Enter." },
    arquivo: { nome: "🗂️ Arquivo na pasta certa", dica: "Arraste o arquivo para a pasta certa (ou clique no arquivo e depois na pasta). Olhe o final do nome: .jpg, .mp3, .docx…" },
    tecla: { nome: "🔤 Ache a tecla", dica: "Aperte no teclado a tecla que aparece na tela." }
  };
  const RODADA = 5;   // 5 acertos e o jogo troca sozinho (nunca o mesmo duas vezes seguidas)

  function jogos(box, ganhar) {
    let tipo = null, feitos = 0, parar = () => {};
    const recentes = { palavra: [], arquivo: [], tecla: [] };
    const novo = (lista, chave, n) => { let x, k = 0; do { x = lista[sorteio(lista.length)]; k++; } while (recentes[chave].includes(x) && k < 50); recentes[chave].push(x); if (recentes[chave].length > n) recentes[chave].shift(); return x; };
    const proximo = () => { parar(); const op = Object.keys(JOGOS).filter(k => k !== tipo); tipo = op[sorteio(op.length)]; feitos = 0; montar(); };
    const acertou = (el) => { feitos++; ganhar(PONTO, el); if (feitos >= RODADA) { setTimeout(() => { if (box.isConnected) { box.querySelector(".es-jogo").innerHTML = `<p class="es-troca">✨ Muito bem! Próximo jogo…</p>`; setTimeout(() => box.isConnected && proximo(), 900); } }, 350); return true; } return false; };
    function montar() {
      const J = JOGOS[tipo];
      box.innerHTML = `<div class="es-jogo-topo"><h3>${J.nome}</h3><span class="es-rod">${"●".repeat(feitos)}${"○".repeat(RODADA - feitos)}</span><button type="button" class="btn btn-sec btn-peq" data-es="trocar">🔀 Trocar de jogo</button></div>
        <p class="es-dica">${J.dica}</p><div class="es-jogo es-j-${tipo}"></div>`;
      box.querySelector('[data-es="trocar"]').onclick = proximo;
      const area = box.querySelector(".es-jogo"), rod = () => { const r = box.querySelector(".es-rod"); if (r) r.textContent = "●".repeat(feitos) + "○".repeat(RODADA - feitos); };
      if (tipo === "alvo") {
        const alvo = document.createElement("button"); alvo.type = "button"; alvo.className = "es-alvo"; alvo.setAttribute("aria-label", "alvo"); area.appendChild(alvo);
        let tm;
        const mover = () => { const w = area.clientWidth - 70, h = area.clientHeight - 70; alvo.style.left = Math.max(0, sorteio(Math.max(1, w))) + "px"; alvo.style.top = Math.max(0, sorteio(Math.max(1, h))) + "px";
          clearTimeout(tm); tm = setTimeout(mover, 2600); };
        alvo.onclick = () => { alvo.classList.remove("pop"); void alvo.offsetWidth; alvo.classList.add("pop"); rod(); if (!acertou(alvo)) { mover(); rod(); } };
        requestAnimationFrame(mover); parar = () => clearTimeout(tm);
      } else if (tipo === "palavra") {
        const p = novo(PALAVRAS, "palavra", 12);
        area.innerHTML = `<p class="es-palavra">${esc(p)}</p><input type="text" class="es-campo" autocomplete="off" spellcheck="false" aria-label="Digite a palavra"><p class="es-msg" aria-live="polite"></p>`;
        const inp = area.querySelector("input"), msg = area.querySelector(".es-msg"); setTimeout(() => inp.focus(), 50);
        const conf = () => { if (inp.value.trim().toUpperCase() === p) { inp.classList.add("ok"); if (!acertou(inp)) setTimeout(() => box.isConnected && montar(), 350); rod(); } };
        inp.oninput = conf;
        inp.onkeydown = e => { if (e.key === "Enter") { if (inp.value.trim().toUpperCase() !== p) { msg.textContent = "Quase! Confira letra por letra 😉"; inp.classList.add("erro"); setTimeout(() => inp.classList.remove("erro"), 400); } } };
      } else if (tipo === "arquivo") {
        const [nome, ic, cert] = novo(ARQS, "arquivo", 6), ext = nome.slice(nome.lastIndexOf("."));
        area.innerHTML = `<div class="es-arq" tabindex="0" role="button" aria-label="Arquivo ${esc(nome)}"><span class="es-arq-ic">${ic}</span><span>${esc(nome.slice(0, -ext.length))}<b>${esc(ext)}</b></span></div>
          <div class="es-pastas">${embaralha(PASTAS).map(([k, r]) => `<button type="button" class="es-pasta" data-p="${k}"><span class="es-pasta-ic">📁</span>${r}</button>`).join("")}</div>`;
        const arq = area.querySelector(".es-arq"); let pego = false;
        const soltar = alvo => { const b = alvo && alvo.closest && alvo.closest(".es-pasta"); if (!b) return;
          if (b.dataset.p === cert) { b.classList.add("ok"); arq.classList.add("dentro"); rod(); if (!acertou(b)) setTimeout(() => box.isConnected && montar(), 450); rod(); }
          else { b.classList.add("erro"); setTimeout(() => b.classList.remove("erro"), 450); P.toast && P.toast(`Não é aí: arquivo ${ext} vai em outra pasta.`); } };
        area.querySelectorAll(".es-pasta").forEach(b => b.onclick = () => { if (pego) { pego = false; arq.classList.remove("pego"); soltar(b); } });
        arq.onpointerdown = e => { if (e.button) return; e.preventDefault(); const r = arq.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; let andou = false;
          const mv = ev => { if (!andou && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 6) return; andou = true; arq.classList.add("arrastando");
            arq.style.left = (ev.clientX - dx) + "px"; arq.style.top = (ev.clientY - dy) + "px"; arq.style.width = r.width + "px"; };
          const up = ev => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up);
            if (!andou) return;
            arq.style.visibility = "hidden"; const sob = document.elementFromPoint(ev.clientX, ev.clientY); arq.style.visibility = "";
            arq.classList.remove("arrastando"); arq.style.left = arq.style.top = arq.style.width = ""; soltar(sob); };
          addEventListener("pointermove", mv); addEventListener("pointerup", up); };
        arq.onclick = () => { pego = !pego; arq.classList.toggle("pego", pego); };
      } else if (tipo === "tecla") {
        const [k, r] = novo(TECLAS, "tecla", 15);
        area.innerHTML = `<div class="es-tecla${r.length > 2 ? " larga" : ""}">${esc(r)}</div><p class="es-msg" aria-live="polite">Aperte essa tecla no teclado do computador.</p>`;
        const msg = area.querySelector(".es-msg");
        const ouvir = e => { if (!box.isConnected) return removeEventListener("keydown", ouvir);
          if (e.target && /input|textarea/i.test(e.target.tagName)) return;
          if (e.key === " " || e.key === "Backspace") e.preventDefault();
          const ok = k.length === 1 && k !== " " ? (e.key || "").toUpperCase() === k : e.key === k;
          if (ok) { removeEventListener("keydown", ouvir); area.querySelector(".es-tecla").classList.add("ok"); rod(); if (!acertou(area.querySelector(".es-tecla"))) setTimeout(() => box.isConnected && montar(), 350); rod(); }
          else if (e.key && e.key.length <= 9 && !["Shift", "Control", "Alt", "Meta", "CapsLock", "Tab"].includes(e.key)) { msg.textContent = `Você apertou “${e.key === " " ? "Espaço" : e.key}”. Procure a tecla da tela!`; } };
        addEventListener("keydown", ouvir); parar = () => removeEventListener("keydown", ouvir);
      }
    }
    proximo();
    return () => parar();
  }

  /* ---------------- 🎮 lobby vivo (Etapa 1) ---------------- */
  const VIVO = (() => {
    const V = { on: false, prontos: false, J: null, el: null, ids: [], nomes: [], cb: null, desafio: null, metaVista: 0, dancaModo: "vitoria", fichas: 0, ultDanca: 0, dancando: 0, grupoDanca: null };
    const FIG_NOME = { "👏": "palmas", "🔥": "fogo", "😂": "risada", "⭐": "estrela", "🤝": "parceria", "🎉": "festa", "👋": "oi" };
    V.feed = (html, cls) => { const f = V.el && V.el.querySelector(".es-feed"); if (!f) return; const p = document.createElement("p"); p.className = "es-feed-i " + (cls || ""); p.innerHTML = html; f.prepend(p);
      [...f.children].slice(4).forEach(x => x.remove()); setTimeout(() => p.classList.add("sai"), 6000); setTimeout(() => p.remove(), 6800); return p; };
    const bolha = (id, txt) => { const c = V.el && V.el.querySelector(`.es-colegas [data-cid="${CSS.escape(id)}"], .es-colegas [data-eu="${CSS.escape(id)}"]`) || (V.ids.includes(id) ? V.el.querySelector(".es-avs") : null); if (!c) return;
      const b = document.createElement("span"); b.className = "es-bolha"; b.textContent = txt; c.appendChild(b); setTimeout(() => b.remove(), 2200); };
    /* 🕺 anti-bagunça (29/11/2026): no máximo 2 bonecos dançando ao mesmo tempo na tela; comemorações seguidas viram 1 linha só no mural */
    const danca = (id, sempre) => { const c = V.ids.includes(id) ? V.el.querySelector(".es-avs") : V.el.querySelector(`.es-colegas [data-cid="${CSS.escape(id)}"]`); if (!c) return;
      if (!sempre && V.dancando >= 2) return; V.dancando++; setTimeout(() => { V.dancando = Math.max(0, V.dancando - 1); }, 1900);
      c.classList.remove("es-danca"); void c.offsetWidth; c.classList.add("es-danca"); };
    const feedDanca = nome => { const G = V.grupoDanca, agora = Date.now();
      if (G && G.p.isConnected && agora - G.em < 5000) { if (!G.nomes.includes(nome)) G.nomes.push(nome); G.em = agora; const ns = G.nomes;
        G.p.innerHTML = `🕺 <b>${ns.slice(0, 2).join("</b>, <b>")}</b>${ns.length > 2 ? ` e <b>+${ns.length - 2}</b>` : ""} estão comemorando!`; return; }
      const p = V.feed(`🕺 <b>${nome}</b> está comemorando!`); V.grupoDanca = p ? { p, em: agora, nomes: [nome] } : null; };
    /* 🕺 modo do comemorar (painel): "vitoria" = só depois de uma conquista (vencer desafio, toca aqui, medalha da meta); "livre"; "off". Sempre 1 por minuto. */
    const pintarDanca = () => { const b = V.el && V.el.querySelector(".es-comemora"); if (!b) return; const m = V.dancaModo;
      b.hidden = m === "off"; const falta = Math.ceil((V.ultDanca + P.juntos.ESPERA_DANCA - Date.now()) / 1000), espera = falta > 0, trava = m === "vitoria" && V.fichas < 1;
      b.classList.toggle("trava", espera || trava);
      b.textContent = espera ? "🕺 Daqui a pouco" : trava ? "🕺 Comemorar 🔒" : m === "vitoria" && V.fichas > 1 ? `🕺 Comemorar ×${V.fichas}` : "🕺 Comemorar";
      b.title = espera ? "Você já comemorou! Dá para comemorar de novo em 1 minuto." : trava ? "Comemoração é prêmio: vença um desafio relâmpago, troque um toca aqui ou ajude a turma a bater uma medalha da meta!" : "Seu boneco dança na tela da turma"; };
    V.ganharFicha = () => { if (V.dancaModo !== "vitoria") return; const antes = V.fichas; V.fichas = Math.min(3, V.fichas + 1); if (!antes && V.fichas) V.feed("🕺 <b>Comemoração liberada!</b> Toque em 🕺 para dançar na tela da turma.", "ok"); pintarDanca(); };
    V.ligarColegas = () => { if (!V.on || !V.el) return; V.el.querySelectorAll(".es-colegas [data-cid]").forEach(b => { b.classList.add("toca"); b.setAttribute("role", "button"); b.tabIndex = 0;
      b.onclick = () => menu(b); b.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); menu(b); } }; }); };
    function menu(b) {
      V.el.querySelectorAll(".es-menu").forEach(x => x.remove());
      const m = document.createElement("div"); m.className = "es-menu"; m.innerHTML = `<b>${esc(b.dataset.cn)}</b><button type="button" data-m="toca">🙌 Toca aqui <small>+1 para os dois</small></button><button type="button" data-m="desafio">⚡ Desafio relâmpago <small>20 segundos</small></button><button type="button" data-m="x" class="es-menu-x">✕</button>`;
      b.after(m);
      m.onclick = ev => { const k = ev.target.closest("button"); if (!k) return; m.remove();
        if (k.dataset.m === "toca") { V.J.enviar("toca", { para: b.dataset.cid }); V.feed(`🙌 Você mandou um toca aqui para <b>${esc(b.dataset.cn)}</b>…`); }
        if (k.dataset.m === "desafio") { if (V.desafio) return P.toast && P.toast("Termine o desafio de agora primeiro!"); V.J.enviar("convite", { para: b.dataset.cid, jogo: "relampago" }); V.feed(`⚡ Você desafiou <b>${esc(b.dataset.cn)}</b>! Esperando a resposta…`); } };
    }
    /* ⚡ desafio relâmpago 1×1: os dois clicam no alvo por 20 s, cada um na sua tela; quem acertar mais ganha +5 (empate: +3 cada) */
    function jogarRelampago(rival, partida) {
      if (V.desafio) return; const ar = V.el.querySelector(".es-palco"); if (!ar) return;
      V.desafio = { rival, partida, meu: null, dele: null };
      ar.hidden = false; ar.innerHTML = `<div class="es-rel"><h3>⚡ Desafio relâmpago contra <b>${esc(rival.n)}</b></h3><p class="es-rel-info">Clique no alvo o máximo de vezes em <b>20 segundos</b>!</p>
        <p class="es-rel-placar">🎯 <b class="es-rel-n">0</b> <span class="es-rel-t">20 s</span></p><div class="es-jogo es-j-alvo es-rel-area"><button type="button" class="es-alvo" aria-label="alvo"></button></div></div>`;
      ar.scrollIntoView({ behavior: "smooth", block: "nearest" });
      const area = ar.querySelector(".es-rel-area"), alvo = ar.querySelector(".es-alvo"), nEl = ar.querySelector(".es-rel-n"), tEl = ar.querySelector(".es-rel-t"); let n = 0, fim = Date.now() + 20000;
      const mover = () => { const w = area.clientWidth - 70, hh = area.clientHeight - 70; alvo.style.left = Math.max(0, Math.floor(Math.random() * Math.max(1, w))) + "px"; alvo.style.top = Math.max(0, Math.floor(Math.random() * Math.max(1, hh))) + "px"; };
      alvo.onclick = () => { if (Date.now() > fim) return; n++; nEl.textContent = n; mover(); }; requestAnimationFrame(mover);
      const iv = setInterval(() => { const r = Math.max(0, Math.ceil((fim - Date.now()) / 1000)); tEl.textContent = r + " s"; if (r > 0 && ar.isConnected) return; clearInterval(iv);
        V.desafio.meu = n; V.J.enviar("jogada", { para: rival.id, jogo: "relampago", dados: { partida, pts: n } }); ar.querySelector(".es-rel-info").textContent = "⏳ Tempo! Esperando o resultado de " + rival.n + "…"; alvo.disabled = true; resultado(); }, 250);
    }
    function resultado() { const D = V.desafio; if (!D || D.meu == null || D.dele == null) return; const ar = V.el.querySelector(".es-palco");
      const ganhei = D.meu > D.dele, empate = D.meu === D.dele, pts = ganhei ? 5 : empate ? 3 : 0;
      if (ar) ar.innerHTML = `<div class="es-rel fim"><p class="es-rel-ic">${ganhei ? "🏆" : empate ? "🤝" : "💪"}</p><h3>${ganhei ? "Você venceu o desafio!" : empate ? "Empate!" : `${esc(D.rival.n)} venceu desta vez!`}</h3>
        <p>Você: <b>${D.meu}</b> × ${esc(D.rival.n)}: <b>${D.dele}</b></p><p>${pts ? `<b>+${pts} pontos</b> para você!` : "Bora treinar nos jogos e pedir revanche! 😉"}</p></div>`;
      if (pts) V.cb.ganhar(pts, ar); if (ganhei) V.ganharFicha(); V.desafio = null; }
    function evento(e) {
      const eu = V.ids.includes(e.de), paraMim = V.ids.includes(e.para), nome = esc(e.nome || "Alguém");
      if (e.ac === "fig") { bolha(e.de, e.fig); if (!eu) V.feed(`${e.fig} <b>${nome}</b> mandou ${FIG_NOME[e.fig] || "uma figurinha"}`); }
      else if (e.ac === "comemora") { if (!eu) { danca(e.de); feedDanca(nome); } }
      else if (e.ac === "toca") { const outro = paraMim ? nome : null;
        if (eu || paraMim) { V.cb.ganhar(1, V.el.querySelector(".es-avs")); V.ganharFicha(); V.feed(paraMim ? `🙌 <b>${outro}</b> mandou um toca aqui para você! <b>+1</b>` : `🙌 Toca aqui confirmado! <b>+1</b>`, "ok"); }
        else V.feed(`🙌 <b>${nome}</b> mandou um toca aqui para um colega`); bolha(e.de, "🙌"); if (e.para) bolha(e.para, "🙌"); }
      else if (e.ac === "convite" && paraMim && e.jogo === "relampago") {
        if (V.desafio) { V.J.enviar("recusa", { para: e.de, jogo: "relampago" }); return; }
        V.el.querySelectorAll(".es-convite").forEach(x => x.remove());
        const c = document.createElement("div"); c.className = "es-convite"; c.innerHTML = `<p>⚡ <b>${nome}</b> desafiou você para um desafio relâmpago (20 s clicando no alvo)!</p><div class="row-btns"><button type="button" class="btn btn-ok" data-r="sim">Aceitar ⚡</button><button type="button" class="btn btn-sec" data-r="nao">Agora não</button></div>`;
        V.el.querySelector(".es-vivo").prepend(c);
        c.onclick = ev => { const b = ev.target.closest("button"); if (!b) return; c.remove(); if (b.dataset.r === "sim") { const partida = e.id + "-" + Date.now().toString(36); V.J.enviar("aceita", { para: e.de, jogo: "relampago", dados: { partida } }); jogarRelampago({ id: e.de, n: e.nome || "colega" }, partida); } else V.J.enviar("recusa", { para: e.de, jogo: "relampago" }); };
        setTimeout(() => c.remove(), 30000); }
      else if (e.ac === "aceita" && paraMim && e.jogo === "relampago") jogarRelampago({ id: e.de, n: e.nome || "colega" }, (e.dados || {}).partida);
      else if (e.ac === "recusa" && paraMim) V.feed(`🙂 <b>${nome}</b> não pode agora. Tente outro colega!`);
      else if (e.ac === "jogada" && paraMim && V.desafio && (e.dados || {}).partida === V.desafio.partida) { V.desafio.dele = +(e.dados || {}).pts || 0; resultado(); }
    }
    function pintarMeta(m) { const box = V.el && V.el.querySelector(".es-meta"); if (!box) return; if (!m || !m.degraus) { box.hidden = true; return; } box.hidden = false;
      const topo = m.degraus[m.degraus.length - 1], pct = Math.min(100, Math.round(100 * m.soma / topo));
      box.querySelector(".es-meta-barra").innerHTML = `<i style="width:${pct}%"></i>${m.degraus.map((g, k) => `<b class="${m.soma >= g ? "ok" : ""}" style="left:${Math.round(100 * g / topo)}%">${["🥉", "🥈", "🥇"][k] || "⭐"}</b>`).join("")}`;
      const prox = m.degraus.find(g => m.soma < g); box.querySelector(".es-meta-n").innerHTML = prox ? `A turma tem <b>${m.soma}</b> pontos · faltam <b>${prox - m.soma}</b> para a próxima medalha (+5 para todos!)` : `🏆 <b>A turma bateu todas as metas!</b>`;
      const at = m.degraus.filter(g => m.soma >= g).length, ja = V.cb.premioMeta();
      if (at > ja) { V.cb.setPremioMeta(at); V.cb.ganhar(5 * (at - ja), box); V.ganharFicha(); V.feed(`🎉 <b>A turma bateu a meta ${["🥉", "🥈", "🥇"][at - 1] || ""}!</b> +5 para todo mundo!`, "ok"); if (P.podio && P.podio.confete) try { P.podio.confete(); } catch (x) {} } }
    V.liga = async (ids, nomes, turma, el, cb) => {
      V.parar(); V.ids = ids; V.nomes = nomes; V.el = el; V.cb = cb; V.prontos = false;
      const g = await N().app(0).db.collection("config").doc("geral").get().then(x => x.exists ? x.data() : {}).catch(() => ({}));
      if (g.lobbyVivo === false || !P.juntos || !el.isConnected) return;   // 🎮 padrão: ligado (o professor mandou ligar em 29/11, 23h40); só "false" desliga
      V.on = true; el.querySelector(".es-vivo").hidden = false; el.classList.add("es-vivo-on");
      const rc = el.querySelector(".es-reacoes"); let ult = 0;
      rc.innerHTML = P.juntos.FIGS.map(f => `<button type="button" class="es-fig" data-f="${f}" title="Mandar ${FIG_NOME[f] || "figurinha"} para a turma">${f}</button>`).join("") + `<button type="button" class="es-fig es-comemora" data-c="1">🕺 Comemorar</button>`;
      rc.onclick = ev => { const b = ev.target.closest("button"); if (!b) return;
        if (b.dataset.c) { const espera = Date.now() - V.ultDanca < P.juntos.ESPERA_DANCA, trava = V.dancaModo === "vitoria" && V.fichas < 1;
          if (V.dancaModo === "off" || espera || trava) { b.classList.add("espera"); setTimeout(() => b.classList.remove("espera"), 400); if (trava && !espera && P.toast) P.toast("🔒 " + b.title); return; }
          if (V.dancaModo === "vitoria") V.fichas--; V.ultDanca = Date.now(); V.J.enviar("comemora"); danca(ids[0], true); pintarDanca(); setTimeout(pintarDanca, P.juntos.ESPERA_DANCA + 200); return; }
        if (Date.now() - ult < P.juntos.ESPERA_FIG) { b.classList.add("espera"); setTimeout(() => b.classList.remove("espera"), 400); return; } ult = Date.now();
        rc.classList.add("recarga"); setTimeout(() => rc.classList.remove("recarga"), P.juntos.ESPERA_FIG);
        V.J.enviar("fig", { fig: b.dataset.f }); bolha(ids[0], b.dataset.f); };
      V.J = P.juntos.entrar({ turma, ids, nomes, onEvento: e => { try { evento(e); } catch (x) { console.warn("lobby", x); } }, onEstado: st => { el.classList.toggle("es-vivo-pausa", !st.liga); V.dancaModo = st.danca || "vitoria"; pintarDanca(); pintarMeta(st.meta); } });
      V.ligarColegas(); pintarDanca();
    };
    V.parar = () => { try { V.J && V.J.sair(); } catch (e) {} V.J = null; V.on = false; V.desafio = null; V.fichas = 0; V.ultDanca = 0; V.dancando = 0; V.grupoDanca = null; };
    return V;
  })();

  /* ---------------- tela do aluno ---------------- */
  let vivo = null;   // { sair } da sala aberta
  async function tela(mount, s) {
    if (vivo) vivo.sair(true);
    if (!s || !s.nuvem) { location.replace("#/apostilas"); return; }
    let h = await ativaPara(s);
    if (!h) { location.replace("#/apostilas"); return; }
    const ids = s.alunoIds, d = hoje(), nomes = (s.nomes || []).map(n => (n || "").split(" ")[0]);
    const refs = ids.map((id, i) => N().app(i).db.collection("progresso").doc(id + "_espera"));
    // pontos de hoje (cada aluno da sessão tem o seu documento; em dupla, os dois ganham juntos)
    const docs = await Promise.all(refs.map(r => r.get().then(x => x.exists ? x.data() : {}).catch(() => ({}))));
    const recordes = {}; docs.forEach(x => Object.entries(x.recordes || {}).forEach(([k, v]) => { recordes[k] = Math.max(recordes[k] || 0, v || 0); }));
    let pontos = Math.max(0, ...docs.map(x => x.dia === d ? x.pontos || 0 : 0)), bonus = Math.max(0, ...docs.map(x => x.dia === d ? x.avatarBonus || 0 : 0)), metaPremio = Math.max(0, ...docs.map(x => x.dia === d ? x.metaPremio || 0 : 0));
    let gravarTm = null;
    const gravar = () => { clearTimeout(gravarTm); gravarTm = setTimeout(() => refs.forEach((r, i) => r.set({ tipo: "espera", alunoId: ids[i], turma: s.turma, dia: d, pontos, avatarBonus: bonus, metaPremio, atualizado: Date.now() }, { merge: true }).catch(e => console.warn("espera", e))), 800); };
    /* 🏟️ LOBBY "ARENA CÉU" (28/11/2026, estilo A1 escolhido pelo professor): avatar no pedestal com raios, nome, botão de
       trocar o visual, pontos da sala de espera em destaque (quanto mais pontos, mais perto do pódio), dias no portal, jornada
       das missões, botões dizendo quanto vale cada um e a faixa dos colegas que já entraram (publicada pelo painel). */
    const tAula0 = (h && h._turma) || s.turma, tCat = ((P.catalogo && P.catalogo.series) || []).flatMap(x => x.turmas || []).find(x => x.id === tAula0),   // 🏷️ P38 (04/12/2026): o nome do catálogo ("🧪 9º Teste"), não "9º T"
      rot = tCat && tCat.nome && !tCat.livre ? tCat.nome : /^\d[A-Z]$/.test(tAula0) ? tAula0[0] + "º " + tAula0[1] : tAula0;
    const avsSess = ((P.sess.get() || {}).avatares || []).slice();
    const el = mount(`<section class="tela es-tela es-lobby">
      <div class="es-arena">
        <div class="es-nuvem n1" aria-hidden="true"></div><div class="es-nuvem n2" aria-hidden="true"></div><div class="es-nuvem n3" aria-hidden="true"></div>
        <aside class="es-eu">
          <div class="es-pedestal"><div class="es-raios" aria-hidden="true"></div><div class="es-avs${ids.length > 1 ? " dupla" : ""}"></div><div class="es-base" aria-hidden="true"></div></div>
          <div class="es-nome">${nomes.map(esc).join(" & ")}</div>
          <div class="es-conq" hidden></div>
          <button type="button" class="es-card es-skin" data-op="avatar"><span class="es-card-ic">🎨</span><b>Trocar meu visual</b><small>${bonus ? "✅ bônus já ganho hoje" : `<i class="es-vale">+${BONUS_AVATAR} pontos</i> ao salvar`}</small></button>
        </aside>
        <div class="es-dir">
          <p class="es-aviso-semana" role="status" hidden></p>
          <div class="es-topo"><h1 class="es-titulo">🏟️ Sala de espera · ${esc(rot)}</h1>
            <p class="es-sub">🎉 Parabéns, você${ids.length > 1 ? "s entraram" : " entrou"}! Aguarde todos entrarem: a aula já vai começar.</p></div>
          <div class="es-placar" title="Pontos de aquecimento: entram no placar da aula">
            <div class="es-placar-n"><span class="es-estrela" aria-hidden="true">⭐</span><span class="es-pts">0</span><small>pontos na sala de espera</small></div>
            <p class="es-placar-tx">🏆 <b>Quanto mais pontos você juntar aqui, mais chances de subir no pódio no fim da aula:</b> estes pontos entram no placar, e você já começa na frente!</p>
            <i><b style="width:${pontos % 100}%"></b></i></div>
          <p class="es-status" aria-live="polite">${h.antes || !valendo(h) ? "⏳ Esperando o professor iniciar a aula…" : "🚦 Aula iniciada: esperando o professor dar a 🏁 largada…"}</p>
          <div class="es-bloco es-jornada" hidden><span class="es-selo azul">Sua jornada</span><div class="es-trilha"></div></div>
          <div class="es-cards">
            <button type="button" class="es-card c-jogos" data-op="jogos"><span class="es-card-ic">🎮</span><b>Jogos de aquecimento</b><small><i class="es-vale">+${PONTO} por acerto</i> sem limite!</small></button>
            <button type="button" class="es-card c-espiar" data-op="espiar"><span class="es-card-ic">👀</span><b>Espiar a missão</b><small>o que vamos aprender</small></button>
            <button type="button" class="es-card c-sabia" data-op="sabia"><span class="es-card-ic">💡</span><b>Você sabia?</b><small>curiosidades de informática</small></button>
            <button type="button" class="es-card c-praca" data-op="praca" hidden><span class="es-card-ic">🎲</span><b>Praça das Mesas</b><small>jogue com os colegas · <i class="es-vale">vale pontos</i></small></button>
          </div>
        </div>
        <div class="es-bloco es-turma"><span class="es-selo roxo">Turma</span><span class="es-turma-n">esperando os colegas…</span><div class="es-colegas"></div>
          <div class="es-vivo" hidden>
            <div class="es-meta" hidden><span class="es-meta-t">🎯 Meta da turma</span><div class="es-meta-barra"><i></i></div><small class="es-meta-n"></small></div>
            <div class="es-reacoes" role="group" aria-label="Figurinhas para a turma"></div>
            <p class="es-vivo-dica">👆 Toque num colega para mandar um 🙌 <b>toca aqui</b> (+1 para os dois) ou um ⚡ <b>desafio relâmpago</b>.</p>
            <div class="es-feed" aria-live="polite"></div>
          </div></div>
      </div>
      <div class="painel es-palco" hidden></div>
      <p class="ajuda es-rodape">Quando o professor der a 🏁 largada, a missão abre para todos ao mesmo tempo.</p>
    </section>`);
    // 🙂 avatar(es) no pedestal: os da sessão; se faltar, o salvo na nuvem; se não houver, um sorteado (só para mostrar)
    const pintarAvs = avs => { const b = el.querySelector(".es-avs"); if (b && P.avatar) b.innerHTML = avs.map(a => P.avatar.svg(a || P.avatar.PADRAO, ids.length > 1 ? 150 : 200)).join(""); };
    pintarAvs(ids.map((_, i) => avsSess[i] || null));
    Promise.all(ids.map((id, i) => avsSess[i] ? avsSess[i] : N().app(i).db.collection("progresso").doc(id + "_avatar").get().then(x => (x.exists && x.data().avatar) || null).catch(() => null)))
      .then(avs => { if (el.isConnected && avs.some(Boolean)) pintarAvs(avs); });
    // 🏆 conquistas de verdade (Etapa 1): pódios e vezes rei, pelo histórico que o painel grava ao finalizar cada aula
    N().app(0).db.collection("config").doc("historico_" + s.turma).get().then(x => { const pd = (x.exists && x.data().porDia) || {}, c = el.querySelector(".es-conq"); if (!c) return;
      let pod = 0, rei = 0; Object.values(pd).forEach(dia => { const pos = Math.min(...ids.map(id => dia[id] || 9)); if (pos <= 3) pod++; if (pos === 1) rei++; });
      if (!pod) return; c.hidden = false; c.innerHTML = `🏆 <b>${pod}</b> ${pod === 1 ? "pódio" : "pódios"}${rei ? ` · 👑 <b>${rei}</b> ${rei === 1 ? "vez" : "vezes"} no 1º lugar` : ""}`; }).catch(() => {});
    // 🔢 números sobem do 0 até o valor ao entrar
    const contar = (node, alvo, ms) => { if (!node) return; const t0 = performance.now(), rm = matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (rm || !alvo) { node.textContent = alvo; return; }
      const f = t => { const k = Math.min(1, (t - t0) / ms); node.textContent = Math.round(alvo * (1 - Math.pow(1 - k, 3))); if (k < 1 && node.isConnected && node.dataset.contando === "1") requestAnimationFrame(f); else delete node.dataset.contando; };
      node.dataset.contando = "1"; requestAnimationFrame(f); };
    contar(el.querySelector(".es-pts"), pontos + bonus, 1100);
    // 🗺️ jornada das missões da apostila de hoje: ✔ = já tem tarefa feita · ⭐ = missão de hoje · ○ = vem aí
    (async () => { try {
      if (!h || !h.aid) return; await P.carregarApostila(h.aid); const C = P.conteudo && P.conteudo[h.aid]; if (!C || !el.isConnected) return;
      const ms = C.missoes.filter(m => /^m\d+$/.test(m.id)).slice(0, 10); if (!ms.length) return;
      const feitos = await Promise.all(ms.map(m => N().app(0).db.collection("progresso").doc(ids[0] + "_" + h.aid + "_" + m.id).get().then(x => { if (!x.exists) return false; let a = x.data().atv; try { a = typeof a === "string" ? JSON.parse(a) : (a || {}); } catch (e) { a = {}; } return Object.values(a).some(v => v && v.status); }).catch(() => false)));
      const iHoje = ms.findIndex(m => m.id === h.mid);
      const tr = el.querySelector(".es-trilha"); if (!tr) return;
      tr.innerHTML = ms.map((m, k) => `${k ? `<span class="es-fio${feitos[k] || k <= iHoje ? " ok" : ""}"></span>` : ""}<span class="es-m${k === iHoje ? " hoje" : feitos[k] ? " ok" : ""}" title="${esc(m.titulo || "")}${k === iHoje ? " (hoje)" : feitos[k] ? " (você já fez tarefa)" : ""}">M${m.id.slice(1)}</span>`).join("");
      el.querySelector(".es-jornada").hidden = false;
    } catch (e) { console.warn("jornada", e); } })();
    const palco = el.querySelector(".es-palco"), pts = el.querySelector(".es-pts"), barraP = el.querySelector(".es-placar b"), st = el.querySelector(".es-status");
    let pararJogo = null, largou = false, emAvatar = false;
    const pintar = () => { delete pts.dataset.contando; pts.textContent = pontos + bonus; pts.classList.remove("pula"); void pts.offsetWidth; pts.classList.add("pula"); barraP.style.width = (pontos % 100) + "%"; /* a barrinha enche a cada 100 pontos */ };
    const ganhar = (n, alvoEl) => {
      if (pontos >= TETO) { if (!el.querySelector(".es-teto")) palco.insertAdjacentHTML("afterbegin", `<p class="es-teto">🏆 Você chegou ao máximo de ${TETO} pontos de aquecimento! Pode continuar jogando só por diversão.</p>`); return; }
      pontos = Math.min(TETO, pontos + n); pintar(); gravar();
      if (alvoEl && alvoEl.getBoundingClientRect) { const r = alvoEl.getBoundingClientRect(), f = document.createElement("span"); f.className = "es-mais"; f.textContent = "+" + n;
        f.style.left = (r.left + r.width / 2) + "px"; f.style.top = (r.top) + "px"; document.body.appendChild(f); setTimeout(() => f.remove(), 900); }
    };
    const abrir = op => {
      if (pararJogo) { pararJogo(); pararJogo = null; }
      el.querySelectorAll(".es-card").forEach(b => b.classList.toggle("on", b.dataset.op === op));
      palco.hidden = false;
      if (op === "jogos") { const b = document.createElement("div"); palco.innerHTML = ""; palco.appendChild(b);
        // 🎮 biblioteca de jogos (js/jogos-base.js): menu do dia, tutorial animado, recorde pessoal; sem ela, os 4 jogos simples
        pararJogo = P.jogosEspera ? P.jogosEspera.abrir(b, { turma: s.turma, serie: s.serie, ganhar, recordes, eu: ids, nome: nomes.join(" e "), avatar: (P.sess.get() || {}).avatares ? P.sess.get().avatares[0] : null,
          salvarRecorde: (id, v) => refs.forEach(r => r.set({ recordes: { [id]: v } }, { merge: true }).catch(() => {})) }) : jogos(b, ganhar); }
      else if (op === "sabia") {
        let ordem = embaralha(FATOS), i = 0;
        const mostra = () => { const [ic, tx, foto, leg, cred] = ordem[i % ordem.length];
          palco.innerHTML = `<div class="es-fato"><span class="es-fato-ic">${esc(ic)}</span><p>${esc(tx)}</p></div>
            ${foto ? `<figure class="es-foto"><img src="${esc(foto)}" alt="${esc(leg)}" loading="lazy"><figcaption>${esc(leg)}<br><small>📷 ${esc(cred)}</small></figcaption></figure>` : ""}
            <div class="row-btns"><button type="button" class="btn" data-es="mais">💡 Outra curiosidade</button></div>`;
          palco.querySelector('[data-es="mais"]').onclick = () => { i++; if (i % ordem.length === 0) ordem = embaralha(FATOS); mostra(); }; };
        mostra();
      } else if (op === "praca" && P.praca) {   // 🎲 Praça das Mesas (Etapa 2 do lobby multijogador, 29/11/2026)
        const b = document.createElement("div"); palco.innerHTML = ""; palco.appendChild(b);
        pararJogo = P.praca.abrir(b, { turma: tAula0, ids, nomes, onde: "espera", ganhar,
          jogosOpts: P.jogosEspera ? { turma: s.turma, serie: s.serie, ganhar, recordes, eu: ids, nome: nomes.join(" e "), avatar: (P.sess.get() || {}).avatares ? P.sess.get().avatares[0] : null,
            salvarRecorde: (id, v) => refs.forEach(r => r.set({ recordes: { [id]: v } }, { merge: true }).catch(() => {})) } : null,
          sair: () => { pararJogo = null; palco.hidden = true; palco.innerHTML = ""; el.querySelectorAll(".es-card").forEach(x => x.classList.remove("on")); } });
      } else if (op === "espiar") espiar(palco, h);
      else if (op === "avatar") montarAvatar();
      palco.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    el.querySelectorAll(".es-card").forEach(b => b.onclick = () => abrir(b.dataset.op));
    // 🎲 o cartão da Praça das Mesas aparece quando o professor deixa (🎤 Aula › Sala de espera › 🎲 Praça das Mesas; padrão: ligada; o professor mandou ligar em 29/11, 23h40)
    if (P.praca && P.juntos) N().app(0).db.collection("config").doc("geral").get().then(x => { const c = P.juntos.cfgPraca(x.exists && x.data().praca); const b = el.querySelector(".c-praca");
      if (b && el.isConnected) b.hidden = !(c.liga && c.onde !== "jogos"); }).catch(() => {});

    // 🧑‍🎨 avatar sem pressa: abre o editor dentro do palco; tempo só até a largada
    async function montarAvatar() {
      if (largou || emAvatar) return;
      emAvatar = true; el.querySelector(".es-cards").hidden = true;
      const subMount = html => { palco.innerHTML = html; return palco.firstElementChild; };
      for (let i = 0; i < ids.length; i++) {
        const ref = N().app(i).db.collection("progresso").doc(ids[i] + "_avatar");
        let anterior = null; try { const sn = await ref.get(); if (sn.exists) anterior = sn.data().avatar || null; } catch (e) {}
        if (ids.length > 1) P.toast && P.toast(`🧑‍🎨 Vez de ${nomes[i]} montar o avatar!`);
        const sexo = P.avatar.garantirUm ? await P.avatar.garantirUm(i, ids[i], String(nomes[i] || "").split(" ")[0], s.turma) : null;   // 👦👧 obrigatório, uma vez só
        const r = await P.avatar.editor(subMount, { nome: nomes[i], anterior, sexo, segundos: 3600, espera: { parar: () => largou } });
        if (r && r.salvo) {
          try { await ref.set({ alunoId: ids[i], turma: s.turma, tipo: "avatar", usadoEm: d, avatar: r.avatar, atualizado: Date.now() }, { merge: true }); } catch (e) { console.warn("avatar", e); }
          const ss = P.sess.get(); if (ss) { const avs = (ss.avatares || ids.map(() => null)).slice(); avs[i] = r.avatar; P.sess.set(Object.assign({}, ss, { avatares: avs })); avsSess[i] = r.avatar; pintarAvs(ids.map((_, k) => avsSess[k] || null)); }
        }
      }
      emAvatar = false;
      if (!bonus) { bonus = BONUS_AVATAR; pintar(); gravar(); P.toast && P.toast(`🧑‍🎨 Avatar salvo! +${BONUS_AVATAR} pontos.`); }
      if (largou || !el.isConnected) return;
      el.querySelector(".es-cards").hidden = false;
      el.querySelector('[data-op="avatar"] small').textContent = "✅ bônus já ganho hoje";
      palco.hidden = true; palco.innerHTML = ""; el.querySelectorAll(".es-card").forEach(b => b.classList.remove("on"));
    }

    // 🏁 largada (ou o professor iniciou sem sala de espera): fecha o avatar de quem não montou e vai para a missão
    async function sair(silencioso) {
      if (largou) return; largou = true; vivo = null; VIVO.parar();
      if (pararJogo) pararJogo(); clearInterval(iv); unsub && unsub(); unsubT && unsubT(); clearTimeout(gravarTm);
      if (pontos || bonus) refs.forEach((r, i) => r.set({ tipo: "espera", alunoId: ids[i], turma: s.turma, dia: d, pontos, avatarBonus: bonus, atualizado: Date.now() }, { merge: true }).catch(() => {}));
      if (silencioso === true) return;
      // 🏁 todo mundo "sai de campo": animação curtinha antes de ir para a missão
      if (el.isConnected) { el.classList.add("es-sai"); await new Promise(r => setTimeout(r, 650)); }
      // quem não montou: fica com o da última vez (ou um sorteado com o uniforme, na primeira vez); o avatar trava até o fim da aula
      if (emAvatar) await new Promise(r => setTimeout(r, 600));
      await Promise.all(ids.map(async (id, i) => { const ref = N().app(i).db.collection("progresso").doc(id + "_avatar");
        try { const sn = await ref.get(), x = sn.exists ? sn.data() : {};
          await ref.set(Object.assign({ alunoId: id, turma: s.turma, tipo: "avatar", usadoEm: d }, x.avatar ? {} : { avatar: P.avatar.sortear(x.sexo), atualizado: Date.now() }), { merge: true }); } catch (e) {} }));
      const hh = await N().app(0).db.collection("config").doc("hoje_" + ((h && h._turma) || s.turma)).get().then(x => x.exists ? x.data() : {}).catch(() => ({}));
      if (P.trava && P.trava.limpar) P.trava.limpar();
      memo = { k: "", em: 0, v: null };
      if (hh.dia === d && hh.iniciadaDia === d && hh.mid) { try { sessionStorage.setItem("portalJK:hoje", hh.aid + "/" + hh.mid); sessionStorage.setItem("portalJK:hojeIr:" + hh.dia + ":" + hh.mid, 1); } catch (e) {}
        P.toast && P.toast("🏁 Valendo! A aula começou."); location.hash = "#/missao/" + hh.aid + "/" + hh.mid; }
      else location.hash = "#/apostilas";
    }
    vivo = { sair };
    // 👥 colegas que já entraram (o painel do professor publica 1º nome + avatar em config/espera_<turma>; alunos não leem o progresso dos colegas)
    let unsubT = null; const vistos = new Set();
    try { unsubT = N().app(0).db.collection("config").doc("espera_" + tAula0).onSnapshot(sn => { const x = sn.exists ? sn.data() : {};
      const q = x.dia === d ? (x.quem || []) : [], box = el.querySelector(".es-colegas"), nn = el.querySelector(".es-turma-n"); if (!box) return;
      nn.innerHTML = q.length ? `<b>${q.length}</b> ${q.length === 1 ? "pessoa já entrou" : "já entraram"}` : "esperando os colegas…";
      const chegaram = q.filter(c => !vistos.has(c.n + "|" + c.k) && c.id !== ids[0]);
      box.innerHTML = q.map(c => `<span ${c.id && !ids.includes(c.id) ? `data-cid="${esc(c.id)}" data-cn="${esc(c.n)}"` : c.id ? `data-eu="${esc(c.id)}"` : ""} class="es-colega${vistos.has(c.n + "|" + c.k) ? "" : " novo"}" title="${esc(c.n)}">${P.avatar ? P.avatar.svg(c.av || P.avatar.PADRAO, 52, true) : ""}<small>${esc(c.n)}</small></span>`).join("");
      if (VIVO.on && VIVO.prontos) chegaram.slice(0, 3).forEach(c => VIVO.feed(`⚽ <b>${esc(c.n)}</b> entrou em campo!`, "entra"));
      VIVO.prontos = true; VIVO.ligarColegas();
      q.forEach(c => vistos.add(c.n + "|" + c.k)); }, () => {}); } catch (e) {}
    /* 🎮 LOBBY VIVO (Etapa 1 do lobby multijogador, 29/11/2026; plano em docs/LOBBY-MULTIJOGADOR.md): figurinhas, 🙌 toca aqui,
       🕺 comemorar, ⚽ entrada em campo, ⚡ desafio relâmpago 1×1 e 🎯 meta da turma. Tudo passa pelo "carteiro" do painel
       (js/juntos.js); nada de texto livre. Liga em config/geral.lobbyVivo (botão no quadro da Sala de espera do painel). */
    VIVO.liga(ids, nomes, tAula0, el, { ganhar: (n, alvo) => { pontos += n; pintar(); gravar(); if (alvo) { const f = document.createElement("span"); f.className = "es-mais"; f.textContent = "+" + n; const r = alvo.getBoundingClientRect(); f.style.left = (r.left + r.width / 2) + "px"; f.style.top = r.top + "px"; document.body.appendChild(f); setTimeout(() => f.remove(), 900); } },
      premioMeta: () => metaPremio, setPremioMeta: v => { metaPremio = v; gravar(); } });
    // ouve a missão de hoje da turma: quando o professor der a largada (ou iniciar sem sala de espera), a sala fecha sozinha
    let unsub = null;
    const tAula = (h && h._turma) || s.turma;   // 🏫 a turma em que o aluno assiste à aula (a dele ou a outra turma)
    // 📢 faixa do aviso da semana: aparece até o professor tocar o vídeo do aviso
    let avisoCfg = null; const faixaAv = el.querySelector(".es-aviso-semana");
    const pintarAviso = () => { if (!faixaAv) return; const ok = avisoCfg && P.avisoSemana.vale(avisoCfg) && !P.avisoSemana.tocado(h); faixaAv.hidden = !ok; if (ok) faixaAv.textContent = P.avisoSemana.texto(avisoCfg, s.serie); };
    N().app(0).db.collection("config").doc("geral").get().then(x => { avisoCfg = P.avisoSemana.cfg(x.exists ? x.data().aviso : null); pintarAviso(); }).catch(() => {});
    try { unsub = N().app(0).db.collection("config").doc("hoje_" + tAula).onSnapshot(sn => { const x = sn.exists ? sn.data() : {};
      const iniHoje = x.dia === d && x.iniciadaDia === d;
      if (iniHoje && !valendo(x)) return sair();
      if (iniHoje) { h = Object.assign(x, { _turma: tAula }); st.textContent = "🚦 Aula iniciada: esperando o professor dar a 🏁 largada…"; pintarAviso(); } }, () => {}); } catch (e) {}
    // e, a cada 20 s, confere se ainda está na janela da aula (sem início, a sala não fica aberta para sempre)
    const iv = setInterval(async () => { if (!el.isConnected) { if (!largou) sair(true); return clearInterval(iv); }
      memo = { k: "", em: 0, v: null }; const v = await ativaPara(P.sess.get()); if (!v) sair(); }, 20000);
    addEventListener("hashchange", function fora() { if (!/^#\/espera/.test(location.hash)) { removeEventListener("hashchange", fora); if (!largou) { largou = true; VIVO.parar(); if (pararJogo) pararJogo(); clearInterval(iv); unsub && unsub(); unsubT && unsubT(); } } });
  }

  async function espiar(palco, h) {
    palco.innerHTML = `<p>Carregando…</p>`;
    if (!h || !h.mid || !h.aid) { palco.innerHTML = `<p class="es-fato">👀 O professor ainda não escolheu a missão de hoje. Volte aqui daqui a pouquinho!</p>`; return; }
    try { await P.carregarApostila(h.aid); } catch (e) {}
    const C = P.conteudo && P.conteudo[h.aid], m = C && C.missoes.find(x => x.id === h.mid);
    if (!m) { palco.innerHTML = `<p class="es-fato">👀 ${esc(h.titulo || "Missão de hoje")}</p>`; return; }
    const md = x => esc(String(x || "").replace(/<[^>]+>/g, "").replace(/\*\*/g, ""));
    palco.innerHTML = `<div class="es-espiar"><h3>${esc(m.icone || "📌")} ${esc(m.titulo)}</h3>
      ${m.objetivo ? `<p><b>🎯 Hoje você vai aprender a</b> ${md(m.objetivo)}</p>` : ""}
      ${m.ondeUso && (m.ondeUso.itens || []).length ? `<h4>🌎 Onde eu uso isso?</h4><ul>${m.ondeUso.itens.map(x => `<li>${typeof x === "string" ? x : md(x.texto || "")}</li>`).join("")}</ul>` : ""}
      <p class="ajuda">👀 Só para espiar: as tarefas abrem na largada.</p></div>`;
  }

  /* ---------------- quadro do professor (aba 🎤 Aula) ---------------- */
  function painel(depoisDe, ctx) {
    const { t, C, ap, rotulo } = ctx, db = N().app(0).db, hRef = db.collection("config").doc("hoje_" + t.id);
    const box = document.createElement("div"); box.className = "painel es-prof"; box.hidden = true; depoisDe.after(box);
    box.addEventListener("click", ev => { if (ev.target.closest("[data-vis-abrir]") && P.visitante) { ev.preventDefault(); P.visitante.abrir(t).then(ok => { if (ok) setTimeout(() => window.dispatchEvent(new HashChangeEvent("hashchange")), 600); }); } });   // redesenha a aba para o visitante entrar nas listas
    if (P.foraAula) { P.foraAula.ligar(box, t, id => alunos.find(a => a.id === id)); P.foraAula.ouvir(t.id, () => { if (box.isConnected) try { desenhar(); } catch (e) {} }); }   // 🚪 tirar o aluno da aula
    let h = {}, alunos = [], prog = [], desligar = null;
    const carteiro = P.juntos ? P.juntos.carteiro(t.id) : null;   // 🎮 sala ao vivo (Etapa 0): o painel confere e repassa as interações dos alunos
    let salaLiga = true, geral = {};   // geral.lobbyVivo (🎮 Etapa 1) e geral.metaTurma ([40, 60, 80] pontos por aluno)
    const DANCAS = { vitoria: "🕺 Comemorar: só na vitória", livre: "🕺 Comemorar: livre", off: "🕺 Comemorar: desligado" }, dancaDe = () => (DANCAS[geral.danca] ? geral.danca : "vitoria");
    const METAS = [[30, 45, 60], [40, 60, 80], [60, 90, 120]], metaDe = () => (Array.isArray(geral.metaTurma) && geral.metaTurma.length === 3 ? geral.metaTurma : METAS[1]);
    db.collection("config").doc("geral").get().then(x => { geral = x.exists ? x.data() : {}; desenhar(); }).catch(() => {});
    const fmt = ms => new Date(ms).toTimeString().slice(0, 5);
    const nome = a => esc((a.nome || "").split(" ").slice(0, 2).join(" "));
    /* 🏆 RECORDES DA TURMA E DA SÉRIE (20/11/2026, "pode fazer o recorde… como você julgar necessário"):
       os alunos não leem o progresso dos colegas, então o painel do professor (aberto na aula) junta o recorde pessoal de
       cada um e publica o melhor de cada jogo em config/recordes_<turma> e config/recordes_s<série> (só 1º nome, como o pódio). */
    let recPub = "";
    const publicarRecordes = async () => {
      const nomeDe = {}; alunos.forEach(a => { nomeDe[a.id] = (a.nome || "").split(" ")[0]; });
      const melhor = {};
      prog.forEach(p => { if (p.tipo !== "espera" || !p.recordes || !nomeDe[p.alunoId]) return;
        Object.entries(p.recordes).forEach(([j, v]) => { v = +v || 0; if (v > 0 && (!melhor[j] || v > melhor[j].pts)) melhor[j] = { pts: v, nome: nomeDe[p.alunoId], id: p.alunoId }; }); });
      const chave = JSON.stringify(melhor); if (!Object.keys(melhor).length || chave === recPub) return; recPub = chave;
      try {
        const rT = db.collection("config").doc("recordes_" + t.id), sT = (await rT.get()).data() || {}, jT = { ...(sT.jogos || {}) };
        Object.entries(melhor).forEach(([j, r]) => { if (!jT[j] || r.pts > jT[j].pts) jT[j] = { ...r, em: Date.now() }; });
        await rT.set({ jogos: jT, atualizado: Date.now() });
        const serie = (t.serie && t.serie.id) || String(t.id).replace(/\D/g, ""), rS = db.collection("config").doc("recordes_s" + serie), sS = (await rS.get()).data() || {}, jS = { ...(sS.jogos || {}) };
        Object.entries(jT).forEach(([j, r]) => { if (!jS[j] || r.pts > jS[j].pts) jS[j] = { ...r, turma: rotulo || t.id }; });
        await rS.set({ jogos: jS, atualizado: Date.now() });
      } catch (e) { recPub = ""; console.warn("recordes", e); }
    };
    // 👥 faixa da turma no lobby do aluno: 1º nome + avatar de quem já entrou (como o pódio), em config/espera_<turma>
    let salaPub = "";
    const publicarSala = (dentro, d) => {
      const av = {}; prog.forEach(p => { if (p.tipo === "avatar" && p.avatar) av[p.alunoId] = p.avatar; });
      const quem = dentro.slice(0, 40).map((a, k) => ({ n: (a.nome || "").split(" ")[0], k, av: av[a.id] || null, id: a.id }));   // id: para o 🙌 toca aqui e o ⚡ desafio (Etapa 1)
      const chave = d + JSON.stringify(quem); if (chave === salaPub) return; salaPub = chave;
      db.collection("config").doc("espera_" + t.id).set({ dia: d, quem, atualizado: Date.now() }).catch(e => { salaPub = ""; console.warn("sala", e); });
    };
    /* 🗄️ CONTROLES EM GAVETAS (29/11/2026, pedido do professor: "abas de esconder, com um nome que diz o que tem dentro"):
       cada gaveta abre ao clicar no título; a que ele abriu continua aberta quando o quadro se redesenha. */
    const abertas = new Set();
    const gav = (g, titulo, resumo, corpo) => `<details class="es-gav" data-g="${g}"${abertas.has(g) ? " open" : ""}><summary>${titulo} <small>${resumo}</small></summary><div class="es-gav-in">${corpo}</div></details>`;
    const gavetasLobby = () => !carteiro ? "" : gav("interacoes", "🎉 Interações entre os alunos", salaLiga ? "ligadas · figurinhas, toca aqui e jogos com colegas" : "🔕 desligadas",
        `<p class="ajuda">Desligue para pausar na hora tudo o que aparece na tela dos colegas (figurinhas, toca aqui, desafios e as mesas da praça).</p><button type="button" class="btn btn-sec btn-peq es-sala-liga" title="Figurinhas, toca aqui e jogos juntos entre os alunos">${salaLiga ? "🎉 Interações: ligadas" : "🔕 Interações: desligadas"}</button>`)
      + gav("lobby", "🎮 Lobby vivo", geral.lobbyVivo !== false ? `ligado · meta ${metaDe().join("/")} · ${DANCAS[dancaDe()].replace("🕺 Comemorar: ", "comemorar ")}` : "desligado",
        `<p class="ajuda">Figurinhas, 🙌 toca aqui, ⚡ desafio relâmpago, 🕺 comemorar e 🎯 meta da turma na sala de espera.</p><p class="es-chips"><button type="button" class="btn btn-sec btn-peq es-lobby-vivo" title="Etapa 1 do lobby: figurinhas, toca aqui, comemorar, entrada em campo, desafio relâmpago e meta da turma">${geral.lobbyVivo !== false ? "🎮 Lobby vivo: ligado" : "🎮 Lobby vivo: desligado"}</button>${geral.lobbyVivo !== false ? `<button type="button" class="btn btn-sec btn-peq es-meta-tg" title="Pontos por aluno para cada medalha da meta da turma (mínimo de 120 no 1º degrau)">🎯 Meta: ${metaDe().join("/")} por aluno</button><button type="button" class="btn btn-sec btn-peq es-danca-tg" title="Quando o aluno pode fazer o boneco dançar na tela da turma (sempre no máximo 1 vez por minuto e 2 bonecos dançando por vez). Só na vitória = depois de vencer um desafio, trocar um toca aqui ou a turma bater uma medalha.">${DANCAS[dancaDe()]}</button>` : ""}</p>`);
    // 🎲 Praça das Mesas: os controles (config/geral.praca; vale para todas as turmas) — ⭐ = o padrão já escolhido
    const pracaCfg = () => P.juntos ? P.juntos.cfgPraca(geral.praca) : {};
    const OPC = [
      ["liga", "🎲 Praça das Mesas", [[true, "Ligada"], [false, "Desligada"]]],
      ["onde", "📍 Quem pode jogar", [["ambos", "Sala de espera + quem terminou o Básico"], ["espera", "Só a sala de espera"], ["jogos", "Só quem terminou o Básico"]]],
      ["tempo", "⏱️ Tempo de cada vez", [[15, "15 s"], [20, "20 s"], [30, "30 s"], [45, "45 s"]]],
      ["pts", "⭐ Pontos (venceu · empate · jogou até o fim)", [["532", "5 · 3 · 2"], ["1053", "10 · 5 · 3"], ["0", "Só diversão (0)"]]],
      ["dupla", "🔁 Mesma dupla", [["metade", "Cheio nas 3 primeiras, depois metade"], ["livre", "Sem limite"]]],
      ["ppt", "✊ Pedra, papel e tesoura", [[3, "Melhor de 3"], [5, "Melhor de 5"]]],
      ["proj", "🏆 Vitórias no projetor", [["todos", "Todos, do 1º ao último"], ["top3", "Só os 3 primeiros"], ["esconder", "Esconder"]]],
      ["tutorial", "❓ Tutorial dos jogos", [["auto", "Abre sozinho na 1ª vez"], ["botao", "Só no botão ❓"]]]];
    const gavetasPraca = () => { if (!carteiro || !P.juntos || !P.praca) return ""; const c = pracaCfg(), pd = P.juntos.CFG_PADRAO, M = P.praca.MESAS;
      const linha = ([k, rot, ops]) => `<div class="es-pc-lin"><span>${rot}</span>${ops.map(([v, n]) => `<button type="button" class="es-pc-op${c[k] === v ? " on" : ""}" data-pc="${k}" data-v='${JSON.stringify(v)}'>${n}${pd[k] === v ? " ⭐" : ""}</button>`).join("")}</div>`;
      const nAt = carteiro.mesas().filter(m => !m.fim).length;
      return gav("praca", "🎲 Praça das Mesas", c.liga ? `ligada · ${({ ambos: "sala de espera + quem terminou o Básico", espera: "só a sala de espera", jogos: "só quem terminou o Básico" })[c.onde]} · ${c.tempo} s · pontos ${({ "532": "5·3·2", "1053": "10·5·3", "0": "só diversão" })[c.pts]}` : "desligada",
          `<p class="ajuda">Jogos com os colegas (mesas de dupla). ⭐ = padrão. Tudo fica salvo e vale para todas as turmas.</p>${linha(OPC[0])}${linha(OPC[1])}
          <div class="es-pc-lin"><span>🎲 Mesas abertas</span>${M.map(x => `<button type="button" class="es-pc-op${c.jogos[x.id] ? " on" : ""}" data-pj="${x.id}">${x.ic} ${esc(x.nome)}</button>`).join("")}</div>${OPC.slice(2).map(linha).join("")}`)
        + gav("mesas", "📡 Mesas jogando agora", `<b class="es-mesas-n">${nAt}</b> · encerrar · fila · projetor`, `<div class="es-mesas-in"></div>`); };
    const pintarMesas = () => { const b = box.querySelector(".es-mesas-in"); if (!b || !carteiro) return; const ms = carteiro.mesas(), at = ms.filter(m => !m.fim), M = (P.praca && P.praca.MESAS) || [];
      const n = box.querySelector(".es-mesas-n"); if (n) n.textContent = at.length;
      const k = JSON.stringify(at.map(m => [m.id, m.vez, m.rod, (m.tab || []).join("")])); if (b.dataset.k === k && b.innerHTML) return; b.dataset.k = k;
      b.innerHTML = `<p class="es-chips"><button type="button" class="btn btn-sec btn-peq es-proj-praca">📽️ Abrir a praça no projetor</button>${at.length ? `<button type="button" class="btn btn-sec btn-peq es-enc-todas">⏹ Encerrar todas</button>` : ""}</p>
        ${at.length ? `<div class="es-mesas-l">${at.map(m => `<div><b>${(M.find(x => x.id === m.jogo) || {}).ic || ""} ${esc(m.na)} × ${esc(m.nb)}</b><br><small>${esc((M.find(x => x.id === m.jogo) || {}).nome || "")} · ${m.jogo === "ppt" ? "rodada " + m.rod : "vez de " + esc(m.vez === m.a ? m.na : m.nb)}</small><br><button type="button" class="btn btn-sec btn-peq" data-enc="${esc(m.id)}">⏹ Encerrar</button></div>`).join("")}</div>` : `<p class="ajuda">Nenhuma mesa jogando agora.</p>`}
        <p class="ajuda">⏹ Encerrar dá os pontos de "jogou até o fim" para os dois. 🏁 Na largada, as mesas da sala de espera acabam sozinhas. A praça só funciona com este painel aberto na aba Aula.</p>`;
      b.querySelector(".es-proj-praca").onclick = () => window.open("#/painel/pracatela/" + t.id, "pracatela-" + t.id, "popup,width=1280,height=720");
      const et = b.querySelector(".es-enc-todas"); if (et) et.onclick = () => { et.disabled = true; carteiro.encerrar().then(() => { P.toast && P.toast("⏹ Todas as mesas encerradas (+ pontos de participação)"); pintarMesas(); }); };
      b.querySelectorAll("[data-enc]").forEach(x => x.onclick = () => { x.disabled = true; carteiro.encerrar(x.dataset.enc).then(() => pintarMesas()); }); };
    // 📢 gaveta do aviso da semana (faixa no lobby + vídeo do aviso antes do vídeo da aula)
    const gavetaAviso = () => { if (!P.avisoSemana) return ""; const c = P.avisoSemana.cfg(geral.aviso), vale = P.avisoSemana.vale(c), tocou = P.avisoSemana.tocado(h), pd = P.avisoSemana.PADRAO;
      const op = (k, v, n) => `<button type="button" class="es-pc-op${c[k] === v ? " on" : ""}" data-av="${k}" data-v='${JSON.stringify(v)}'>${n}${pd[k] === v ? " ⭐" : ""}</button>`;
      return gav("aviso", "📣 Avisos para os alunos · 📢 da semana", !c.liga ? "desligado" : !vale ? `encerrado (valia até ${c.ate.split("-").reverse().join("/")})` : tocou ? `✅ o vídeo do aviso já passou hoje (${fmt(h.avisoEm)}); a faixa saiu do lobby` : `faixa no lobby até tocar o aviso · vale até ${c.ate.split("-").reverse().join("/")}`,
        `<p class="ajuda">A faixa aparece no lobby (tela dos alunos e projetor) até você tocar o vídeo do aviso. Com "vídeo antes" ligado, o 🎬 Começar pelo vídeo passa primeiro o aviso e, quando ele acaba, o vídeo da aula começa sozinho. ⭐ = padrão.</p>
        <div class="es-pc-lin"><span>📢 Aviso</span>${op("liga", true, "Ligado")}${op("liga", false, "Desligado")}</div>
        <div class="es-pc-lin"><span>🎬 Vídeo do aviso antes do vídeo da aula</span>${op("video", true, "Sim")}${op("video", false, "Não")}</div>
        <div class="es-pc-lin"><span>🗓️ Vale até</span><input type="date" class="es-av-in" data-k="ate" value="${esc(c.ate)}"></div>
        <div class="es-pc-lin"><span>✏️ Texto da faixa</span><input type="text" class="es-av-in es-av-txt" data-k="faixa" value="${esc(c.faixa)}" maxlength="160"></div>
        <div class="es-pc-lin"><span>✏️ Texto do 9º ano</span><input type="text" class="es-av-in es-av-txt" data-k="faixa9" value="${esc(c.faixa9)}" maxlength="160"></div>
        <div class="es-pc-lin"><span>🎬 Vídeo (6º ao 8º) · 9º ano</span><input type="text" class="es-av-in" data-k="vid" value="${esc(c.vid)}" maxlength="11" size="12"><input type="text" class="es-av-in" data-k="vid9" value="${esc(c.vid9)}" maxlength="11" size="12"><small>código do YouTube (11 letras)</small></div>
        <p class="es-chips"><button type="button" class="btn btn-sec btn-peq es-av-outros" title="Avisos de uma vez: para todos, só presenciais, só os de casa ou um aluno, com data para sumir">📣 Outros avisos (uma vez, por data, para um aluno)</button></p>
        <p class="es-chips"><button type="button" class="btn btn-sec btn-peq es-av-salvar">💾 Salvar textos, data e vídeos</button>${tocou ? `<button type="button" class="btn btn-sec btn-peq es-av-volta">↩ Mostrar a faixa de novo nesta turma</button>` : ""}</p>`); };
    const salvarAviso = async mud => { const c = Object.assign(P.avisoSemana.cfg(geral.aviso), mud); geral.aviso = c; await db.collection("config").doc("geral").set({ aviso: c }, { merge: true }).catch(() => {}); desenhar(); };
    const salvarPraca = async mud => { const c = Object.assign(pracaCfg(), mud); geral.praca = c;
      await db.collection("config").doc("geral").set({ praca: c }, { merge: true }).catch(() => {}); if (carteiro) await carteiro.praca(c).catch(() => {}); desenhar(); };
    const ligarGavetas = () => {
      box.querySelectorAll(".es-gav").forEach(d => { if (abertas.has(d.dataset.g)) d.open = true; d.addEventListener("toggle", () => { if (d.open) abertas.add(d.dataset.g); else abertas.delete(d.dataset.g); if (d.open && d.dataset.g === "mesas") pintarMesas(); }); });
      box.querySelectorAll("[data-pc]").forEach(b => b.onclick = () => { const k = b.dataset.pc, v = JSON.parse(b.dataset.v); b.disabled = true;
        salvarPraca({ [k]: v }).then(() => P.toast && P.toast("🎲 Praça das Mesas: " + (OPC.find(o => o[0] === k) || [])[1] + " → " + b.textContent.replace(" ⭐", ""))); });
      box.querySelectorAll("[data-av]").forEach(b => b.onclick = () => { b.disabled = true; salvarAviso({ [b.dataset.av]: JSON.parse(b.dataset.v) }).then(() => P.toast && P.toast("📢 Aviso da semana: salvo")); });
      const avO = box.querySelector(".es-av-outros"); if (avO) avO.onclick = () => P.avisosAlunos && P.avisosAlunos(t, alunos.filter(a => a.turma === t.id));   // 📣 P16 (04/12/2026)
      const avS = box.querySelector(".es-av-salvar"); if (avS) avS.onclick = () => { const m = {}; box.querySelectorAll(".es-av-in").forEach(i => { m[i.dataset.k] = i.value.trim(); });
        if ((m.vid && !/^[\w-]{11}$/.test(m.vid)) || (m.vid9 && !/^[\w-]{11}$/.test(m.vid9))) return P.toast && P.toast("O código do vídeo do YouTube tem 11 letras (ex.: GWDywagN63s).");
        avS.disabled = true; salvarAviso(m).then(() => P.toast && P.toast("📢 Aviso da semana: textos salvos")); };
      const avV = box.querySelector(".es-av-volta"); if (avV) avV.onclick = () => { avV.disabled = true; hRef.set({ avisoEm: 0 }, { merge: true }).catch(() => {}); };
      box.querySelectorAll("[data-pj]").forEach(b => b.onclick = () => { const c = pracaCfg(), j = Object.assign({}, c.jogos, { [b.dataset.pj]: !c.jogos[b.dataset.pj] }); b.disabled = true; salvarPraca({ jogos: j }); });
      // os botões de sempre (agora dentro das gavetas)
      const bl0 = box.querySelector(".es-sala-liga"); if (bl0 && !bl0.onclick) bl0.onclick = async () => { bl0.disabled = true; try { await carteiro.ligar(!salaLiga); salaLiga = !salaLiga; P.toast && P.toast(salaLiga ? "🎉 Interações ligadas" : "🔕 Interações desligadas: figurinhas e jogos juntos pausados"); } catch (e) { P.toast && P.toast("Não deu: " + (e.message || e)); } desenhar(); };
      pintarMesas();
    };
    const desenhar = () => {
      if (!box.isConnected) { desligar && desligar(); return; }
      const d = hoje(), iniHoje = h.dia === d && h.iniciadaDia === d;
      if (carteiro) carteiro.praca(pracaCfg()).catch(e => console.warn("praça", e));
      if (!iniHoje) { box.hidden = true; return; }
      box.hidden = false;
      // 🎲 depois da largada (ou aula sem sala de espera): ficam só as gavetas da Praça das Mesas, para quem terminou o Básico
      // 🚪 depois da largada (ou sem sala de espera) a lista de quem foi tirado da aula continua aqui, com ↩️ Trazer de volta
      const blocoFora = () => (P.foraAula && P.foraAula.ids(t.id).size ? P.foraAula.bloco(t.id) : "") + btVis();
      // 🎟️ aluno de outra turma (qualquer série) entra nesta aula, só hoje (04/12/2026, P1)
      const btVis = () => P.visitante && P.visitante.liga() ? `<p class="es-vis"><button type="button" class="btn btn-sec btn-peq" data-vis-abrir>🎟️ Chegou aluno de outra turma</button></p>` : "";
      if (!h.espera) { box.className = "painel es-prof dada"; box.innerHTML = `<p>🎲 <b>Praça das Mesas · ${esc(rotulo)}</b></p>${blocoFora()}${gavetasPraca()}`; ligarGavetas(); return; }
      if (h.largadaEm) { box.className = "painel es-prof dada"; box.innerHTML = `<p>🏁 <b>Largada dada às ${fmt(h.largadaEm)}.</b> As tarefas estão abertas para a turma.</p>${blocoFora()}${gavetasPraca()}`; ligarGavetas(); return; }
      const ent = new Set(prog.filter(p => p.tipo === "entrada" && p.dias && p.dias[d]).map(p => p.alunoId));
      const pe = {}; prog.forEach(p => { if (p.tipo === "espera" && p.dia === d) pe[p.alunoId] = Math.min(TETO, p.pontos || 0) + Math.min(BONUS_AVATAR, p.avatarBonus || 0); });
      const tirados = P.foraAula ? P.foraAula.ids(t.id) : new Set(), tirar = P.foraAula && P.foraAula.cfg().liga !== false;   // 🚪 tirados da aula (03/12/2026)
      const dentro = alunos.filter(a => ent.has(a.id) && !tirados.has(a.id)), fora = alunos.filter(a => !ent.has(a.id) && !a.casa && !tirados.has(a.id));
      const vid = (() => { const v = ((P.videosMissao || {})[ap.base || ap.id] || {})[h.mid]; const l = (Array.isArray(v) ? v : [v]).filter(x => x && /^[\w-]{11}$/.test(x.id || x)); return l.length ? (l[0].id || l[0]) : null; })();
      const mm = C.missoes.find(m => m.id === h.mid);
      publicarSala(dentro, d);
      // 🎯 meta da turma: degraus = pontos por aluno × quem entrou (mínimo 120 no 1º); soma = pontos da sala de espera de quem entrou
      if (carteiro && geral.lobbyVivo !== false && dentro.length) { const mt = metaDe(), n = dentro.length;
        carteiro.danca(dancaDe()).catch(e => console.warn("danca", e));
        carteiro.meta({ degraus: mt.map(x => Math.max(x * n, Math.round(120 * x / mt[0]))), soma: dentro.reduce((a, al) => a + (pe[al.id] || 0), 0) }).catch(e => console.warn("meta", e)); }
      box.className = "painel es-prof";
      box.innerHTML = `<div class="es-prof-topo"><h2>🚦 Sala de espera · ${esc(rotulo)}</h2><span class="es-prof-n"><b>${dentro.length}</b> de ${dentro.length + fora.length} já entraram</span></div>
        <div class="es-prof-listas">
          <div><p class="es-prof-t">✅ Já entraram (${dentro.length})</p><p class="es-chips">${dentro.length ? dentro.map(a => `<span class="es-chip ok">${nome(a)}${pe[a.id] ? ` <small>${pe[a.id]} pts</small>` : ""}${tirar ? `<button type="button" class="es-tirar" data-fora-tirar="${esc(a.id)}" title="🚪 Tirar da aula" aria-label="Tirar ${nome(a)} da aula">🚪</button>` : ""}</span>`).join("") : `<span class="ajuda">ninguém ainda</span>`}</p></div>
          <div><p class="es-prof-t">⏳ Ainda não entraram (${fora.length})</p><p class="es-chips">${fora.length ? fora.map(a => `<span class="es-chip">${nome(a)}</span>`).join("") : `<span class="ajuda">todo mundo entrou 🎉</span>`}</p></div></div>
        ${btVis()}${P.foraAula && (tirados.size || tirar) ? P.foraAula.bloco(t.id) : ""}
        ${(() => { const JE = P.jogosEspera; if (!JE) return ""; const lib = JE.liberados(), prox = JE.proximos();
          return `${gavetaAviso()}${gavetasLobby()}<details class="es-prof-jogos es-gav" data-g="sozinho"><summary>🌳 Jogos de sozinho (Banquinho): <b>${lib.length}</b> liberados${prox[0] ? ` · próximo: ${esc(prox[0].ic + " " + prox[0].nome)} em ${prox[0].estreia.slice(8, 10)}/${prox[0].estreia.slice(5, 7)}/${prox[0].estreia.slice(0, 4)}` : ""}</summary>
            <p class="ajuda">Os jogos estreiam sozinhos, pelo calendário. Se quiser, solte um antes da hora:</p>
            <p class="es-chips">${prox.map(j => `<button type="button" class="btn btn-sec btn-peq" data-lib="${esc(j.id)}" title="Estreia prevista: ${j.estreia.split("-").reverse().join("/")}">${esc(j.ic + " " + j.nome)} · ${j.estreia.slice(8, 10)}/${j.estreia.slice(5, 7)} → 🔓 liberar agora</button>`).join("") || "todos já estão liberados 🎉"}</p></details>${gavetasPraca()}`; })()}
        <div class="es-prof-acao">${P.aulaAoVivo ? `<button type="button" class="btn btn-grande es-aovivo" data-m="video" ${vid ? "" : "disabled title=\"Esta missão ainda não tem vídeo\""}>🎬 Começar pelo vídeo</button><button type="button" class="btn btn-grande es-aovivo" data-m="leitura">📖 Começar pela leitura</button>` : ""}<button type="button" class="btn btn-grande btn-ok es-largada">🏁 Dar a largada</button>
          <p class="ajuda">🎬 e 📖 aparecem em todas as telas ao mesmo tempo; ao fechar, todos voltam para cá. A 🏁 largada abre as tarefas para todos juntos (cada um no seu ritmo). Quem chegar depois da largada entra direto na missão.</p></div>`;
      ligarGavetas();
      box.querySelectorAll(".es-aovivo").forEach(b => b.onclick = () => P.aulaAoVivo(t, b.dataset.m));
      const bv = box.querySelector(".es-lobby-vivo"); if (bv) bv.onclick = async () => { bv.disabled = true; geral.lobbyVivo = geral.lobbyVivo === false;
        await db.collection("config").doc("geral").set({ lobbyVivo: geral.lobbyVivo }, { merge: true }).catch(() => {}); P.toast && P.toast(geral.lobbyVivo !== false ? "🎮 Lobby vivo ligado: vale para quem entrar ou recarregar a sala de espera" : "🎮 Lobby vivo desligado"); desenhar(); };
      const bm = box.querySelector(".es-meta-tg"); if (bm) bm.onclick = async () => { const i0 = METAS.findIndex(x => x.join() === metaDe().join()), nv = METAS[(i0 + 1) % METAS.length]; geral.metaTurma = nv;
        await db.collection("config").doc("geral").set({ metaTurma: nv }, { merge: true }).catch(() => {}); P.toast && P.toast("🎯 Meta da turma: " + nv.join("/") + " pontos por aluno"); desenhar(); };
      const bd = box.querySelector(".es-danca-tg"); if (bd) bd.onclick = async () => { const ks = Object.keys(DANCAS), nv = ks[(ks.indexOf(dancaDe()) + 1) % ks.length]; geral.danca = nv; bd.disabled = true;
        await db.collection("config").doc("geral").set({ danca: nv }, { merge: true }).catch(() => {}); if (carteiro) await carteiro.danca(nv).catch(() => {});
        P.toast && P.toast(DANCAS[nv] + (nv === "vitoria" ? " (depois de vencer um desafio, toca aqui ou medalha)" : nv === "livre" ? " (1 vez por minuto)" : "")); desenhar(); };
      const bl = box.querySelector(".es-sala-liga"); if (bl) bl.onclick = async () => { bl.disabled = true; try { await carteiro.ligar(!salaLiga); salaLiga = !salaLiga; P.toast && P.toast(salaLiga ? "🎉 Interações ligadas" : "🔕 Interações desligadas: figurinhas e jogos juntos pausados"); } catch (e) { P.toast && P.toast("Não deu: " + (e.message || e)); } desenhar(); };
      box.querySelectorAll("[data-lib]").forEach(b => b.onclick = async () => { b.disabled = true;
        try { const g = db.collection("config").doc("geral"), sn = await g.get(), at = (sn.exists && sn.data().jogosLiberados) || [];
          await g.set({ jogosLiberados: [...new Set([...at, b.dataset.lib])] }, { merge: true }); b.textContent = "✅ liberado"; P.toast && P.toast("🎮 Jogo liberado! Os alunos veem na próxima vez que abrirem os jogos."); }
        catch (e) { b.disabled = false; P.toast && P.toast("Não foi possível liberar: " + (e.message || e)); } });
      box.querySelector(".es-largada").onclick = async ev => {
        const b = ev.currentTarget; b.disabled = true; b.textContent = "🏁 Valendo!";
        try { await hRef.set({ largadaEm: Date.now() }, { merge: true }); if (carteiro) carteiro.largada().catch(() => {});   // 23/11/2026 (pedido do professor): a largada NÃO abre mais o vídeo; o vídeo é antes, pela Aula ao vivo
          if (P.palco && P.palco.aberto()) P.palco.aberto().fechar(true);
          P.toast && P.toast("🏁 Largada! A turma começou junta.");
        } catch (e) { b.disabled = false; b.textContent = "🏁 Dar a largada"; P.toast && P.toast("Não foi possível dar a largada: " + (e.message || e)); }
      };
    };
    (async () => {
      try { const pt = await ctx.participantes(); alunos = pt.alunos;
        const uP = ctx.ouvirProg(pt.turmasProg, p => { prog = p; desenhar(); publicarRecordes();
          if (carteiro) { const nd = {}, avs = {}; alunos.forEach(a => { nd[a.id] = (a.nome || "").split(" ")[0]; }); prog.forEach(p => { if (p.tipo === "avatar" && p.avatar) avs[p.alunoId] = p.avatar; });
            carteiro.processar(prog, nd, avs).catch(e => console.warn("sala", e)); } }, () => {});
        if (carteiro) carteiro.ligada().then(v => { salaLiga = v; desenhar(); }).catch(() => {});
        const uH = hRef.onSnapshot(sn => { h = sn.exists ? sn.data() : {}; desenhar(); }, () => {});
        desligar = () => { try { uP(); uH(); } catch (e) {} try { carteiro && carteiro.parar(); } catch (e) {} clearInterval(ivMesas); };
        const ivMesas = setInterval(() => { if (box.isConnected) pintarMesas(); }, 3000);
        const iv = setInterval(() => { if (!box.isConnected) { clearInterval(iv); desligar(); } }, 3000);
      } catch (e) { console.warn("espera painel", e); }
    })();
  }

  P.espera = { ativaPara, tela, painel, _jogos: jogos, FATOS };
})();

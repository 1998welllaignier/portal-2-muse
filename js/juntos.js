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
  const ACOES = { fig: 1, toca: 1, comemora: 1, boasvindas: 1, convite: 1, aceita: 1, recusa: 1, fila: 1, jogada: 1, sai: 1, revanche: 1 };
  const FIGS = ["👏", "🔥", "😂", "⭐", "🤝", "🎉", "👋"];
  const ESPERA_FIG = 5000, ESPERA_DANCA = 60000;   // 🕺 comemorar: 1 por minuto por aluno (29/11/2026)
  const FILAS = {};   // fila de pedidos de cada aluno (compartilhada entre o lobby vivo e a praça)
  const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);


  /* 🎲 PRAÇA DAS MESAS (Etapa 2 do lobby multijogador, 29/11/2026; plano em docs/LOBBY-MULTIJOGADOR.md)
     Regras dos jogos de dupla. Quem manda é o painel do professor (o "servidor"): ele confere a vez, o tempo e a jogada,
     e só publica o resultado. O aluno só desenha o que o servidor publicou. */
  const JOGOS = {
    velha: { nome: "Jogo da velha", ic: "⭕❌", cel: 9 },
    lig4: { nome: "Lig 4", ic: "🔴🟡", cel: 42 },
    ppt: { nome: "Pedra, papel e tesoura", ic: "✊✋✌️" },
    montepc: { nome: "Monte o PC", ic: "🖥️" }
  };
  const LINHAS3 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function venceuVelha(t) { for (const l of LINHAS3) if (t[l[0]] && t[l[0]] === t[l[1]] && t[l[1]] === t[l[2]]) return { v: t[l[0]], l }; return null; }
  function venceuLig4(t) { const at = (c, r) => (c >= 0 && c < 7 && r >= 0 && r < 6) ? t[r * 7 + c] : 0;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const v = at(c, r); if (!v) continue;
      for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) if (at(c + dc, r + dr) === v && at(c + 2 * dc, r + 2 * dr) === v && at(c + 3 * dc, r + 3 * dr) === v) return { v, l: [0, 1, 2, 3].map(k => (r + k * dr) * 7 + c + k * dc) }; }
    return null; }
  const PPT_GANHA = { pedra: "tesoura", tesoura: "papel", papel: "pedra" };
  /* 🖥️ MONTE O PC (cooperativo, 05/12/2026): os dois alunos montam juntos um computador numa bancada.
     Ordem lógica de montagem: gabinete → placa-mãe → processador → cooler → memória RAM → SSD → fonte → placa de vídeo.
     Cada peça traz o que ela é (em português simples) e por que ela entra naquela hora. */
  const MONTEPC_PECAS = {
    gabinete: { art: "o", nome: "Gabinete", ic: "🗄️", oque: "A caixa do computador, onde todas as peças são montadas e protegidas.", porque: "Tudo é montado dentro do gabinete, então ele é a base: sem a caixa, não há onde fixar as peças.", porqueCurto: "a caixa é a base de tudo" },
    placamae: { art: "a", nome: "Placa-mãe", ic: "🟩", oque: "A placa grande que liga todas as peças do computador.", porque: "A placa-mãe é fixada dentro do gabinete, por isso a caixa vem primeiro.", porqueCurto: "ela é fixada dentro do gabinete" },
    cpu: { art: "o", nome: "Processador (CPU)", ic: "🧠", oque: "O cérebro do computador: faz as contas e manda em tudo. CPU quer dizer Unidade Central de Processamento.", porque: "O processador é encaixado na placa-mãe, no lugar chamado soquete, antes das outras peças.", porqueCurto: "ele é encaixado na placa-mãe" },
    cooler: { art: "o", nome: "Cooler", ic: "🌀", oque: "O ventilador que esfria o processador para ele não esquentar demais.", porque: "O cooler fica em cima do processador, esfriando ele enquanto trabalha.", porqueCurto: "ele esfria o processador" },
    ram: { art: "a", nome: "Memória RAM", ic: "🧩", oque: "A memória de curto prazo: guarda o que o computador está usando agora.", porque: "A memória RAM é encaixada nos espaços da placa-mãe, depois que o processador já está no lugar.", porqueCurto: "ela é encaixada na placa-mãe" },
    ssd: { art: "o", nome: "SSD", ic: "💾", oque: "Onde os arquivos ficam guardados, mesmo com o computador desligado. O SSD é mais rápido que o HD.", porque: "O SSD é ligado à placa-mãe e guardado dentro do gabinete.", porqueCurto: "ele é ligado à placa-mãe" },
    fonte: { art: "a", nome: "Fonte de alimentação", ic: "🔌", oque: "Ela transforma a energia da tomada na energia que o computador pode usar.", porque: "A fonte é fixada no gabinete e ligada à placa-mãe e às outras peças.", porqueCurto: "ela alimenta a placa-mãe e as peças" },
    gpu: { art: "a", nome: "Placa de vídeo", ic: "🎮", oque: "Ela desenha as imagens, os vídeos e os jogos na tela.", porque: "A placa de vídeo é grande e entra por último na placa-mãe, para não atrapalhar a montagem das outras peças.", porqueCurto: "ela é grande e entra por último" }
  };
  const MONTEPC_ORDEM = ["gabinete", "placamae", "cpu", "cooler", "ram", "ssd", "fonte", "gpu"];
  const MONTEPC_ENCOMENDAS = [
    { id: "escola", ic: "🏫", nome: "PC para a escola", txt: "O cliente quer um computador para estudar, pesquisar e fazer os trabalhos da turma.", destaque: "ssd" },
    { id: "jogos", ic: "🎮", nome: "PC para jogos", txt: "O cliente quer um computador para jogar com os amigos depois da aula.", destaque: "gpu" },
    { id: "videos", ic: "🎬", nome: "PC para editar vídeos", txt: "O cliente quer um computador para gravar e editar os vídeos da turma.", destaque: "ram" }
  ];
  // pontos de cada fim (venceu · empate · jogou até o fim), escolhidos no painel
  const PONTOS = { "532": [5, 3, 2], "1053": [10, 5, 3], "0": [0, 0, 0] };
  const CFG_PADRAO = { liga: true, onde: "ambos", jogos: { velha: true, lig4: true, ppt: true, montepc: true }, tempo: 20, pts: "532", dupla: "metade", ppt: 3, proj: "todos", tutorial: "auto" };
  const cfgPraca = c => { const x = Object.assign({}, CFG_PADRAO, c || {}); x.jogos = Object.assign({}, CFG_PADRAO.jogos, (c || {}).jogos || {}); return x; };
  const ESPERA_CONVITE = 30000, MAX_CONVITES_MIN = 3, RECUSAS_BLOQUEIO = 2, AUSENCIAS_FIM = 3, PARES_CHEIOS = 3;

  /* ---------------- lado do ALUNO ---------------- */
  function entrar({ turma, ids, nomes, onEvento, onEstado }) {
    const d = hoje(), eu = ids[0], meuNome = String((nomes || [])[0] || "").split(" ")[0];
    const ref = N().app(0).db.collection("progresso").doc(eu + "_juntos");
    // 🎲 29/11/2026: o lobby vivo e a Praça das Mesas usam o mesmo documento; a fila é UMA só por aluno (senão um apagava o pedido do outro)
    const F = FILAS[eu] = FILAS[eu] && FILAS[eu].dia === d ? FILAS[eu] : { dia: d, fila: [] };
    let unsub = null, vistos = new Set(), primeira = true;
    const enviar = (ac, extra) => {
      if (!ACOES[ac]) return null;
      const it = Object.assign({ id: novoId(), ac, em: Date.now() }, extra || {});
      F.fila = F.fila.concat([it]).slice(-MAX_FILA);
      ref.set({ tipo: "juntos", alunoId: eu, turma, dia: d, nome: meuNome, fila: F.fila }, { merge: true }).catch(e => console.warn("sala", e));
      return it.id;
    };
    // 🎲 presença na Praça das Mesas: { st: "livre" | "dnd" | null, onde: "espera" | "jogos", em, dia } (null = saiu da praça)
    const praca = st => ref.set({ tipo: "juntos", alunoId: eu, turma, dia: d, nome: meuNome, praca: st ? Object.assign({ dia: d, em: Date.now() }, st) : null }, { merge: true }).catch(e => console.warn("praça", e));
    try {
      unsub = N().app(0).db.collection("config").doc("juntos_" + turma).onSnapshot(sn => {
        const x = sn.exists ? sn.data() : {}; const valeHoje = x.dia === d;
        onEstado && onEstado({ liga: valeHoje ? x.liga !== false : true, meta: valeHoje ? x.meta || null : null, danca: x.danca || "vitoria", partidas: valeHoje ? x.partidas || {} : {}, praca: valeHoje ? x.praca || null : null, hoje: valeHoje });
        const evs = valeHoje ? x.eventos || [] : [];
        // na 1ª leitura, o que já aconteceu antes de eu entrar só é marcado como visto (não pipoca tudo de novo na tela)
        evs.forEach(e => { if (vistos.has(e.id)) return; vistos.add(e.id); if (!primeira && onEvento) onEvento(e, e.de === eu || e.para === eu); });
        primeira = false;
      }, () => {});
    } catch (e) {}
    return { enviar, praca, eu, sair: () => { try { unsub && unsub(); } catch (e) {} } };
  }

  /* ---------------- lado do PAINEL (o "carteiro") ---------------- */
  // processa os pedidos novos de todos os alunos e publica os eventos; chamado a cada mudança no progresso da turma
  function carteiro(turmaId) {
    const db = N().app(0).db, ref = db.collection("config").doc("juntos_" + turmaId);
    let estado = null, carregando = null, gravando = Promise.resolve(), relogio = null, vivoPub = 0;
    const PR0 = () => ({ cfg: cfgPraca(null), quem: {}, conv: {}, convEm: {}, espera: {}, rec: {}, pares: {}, vit: {}, jog: {}, esc: {} });
    const novo = (d, x) => ({ dia: d, liga: x.liga !== false, eventos: [], vistos: {}, tocas: {}, ultFig: {}, ultDanca: {}, danca: x.danca || "vitoria", meta: null, partidas: {}, pr: PR0() });
    const carregar = () => carregando || (carregando = ref.get().then(sn => {
      const x = sn.exists ? sn.data() : {}, d = hoje();
      if (x.dia === d) { estado = { dia: d, liga: x.liga !== false, eventos: x.eventos || [], vistos: x.vistos || {}, tocas: x.tocas || {}, ultFig: {}, ultDanca: {}, danca: x.danca || "vitoria", meta: x.meta || null, partidas: x.partidas || {}, pr: PR0() };
        const pp = (x.praca && x.praca._p) || {}; Object.assign(estado.pr, { espera: (x.praca && x.praca.espera) || {}, rec: pp.rec || {}, pares: pp.pares || {}, vit: (x.praca && x.praca.vit) || {}, jog: (x.praca && x.praca.jog) || {}, cfg: cfgPraca(x.praca && x.praca.cfg) }); }
      else estado = novo(d, x);
    }).catch(() => { estado = novo(hoje(), {}); }));
    // o que vai para a tela dos alunos: as escolhas secretas do pedra, papel e tesoura NUNCA saem daqui antes de os dois escolherem
    const pracaPub = () => { const r = estado.pr; return { cfg: r.cfg, quem: Object.entries(r.quem).map(([id, q]) => ({ id, n: q.n, av: q.av || null, st: q.st, onde: q.onde })),
      espera: r.espera, vit: r.vit, jog: r.jog, vivoEm: Date.now(), _p: { rec: r.rec, pares: r.pares } }; };
    const publicar = () => { const e = estado; vivoPub = Date.now(); gravando = gravando.then(() => ref.set({ dia: e.dia, liga: e.liga, eventos: e.eventos.slice(-MAX_EVENTOS), vistos: e.vistos, tocas: e.tocas, meta: e.meta, danca: e.danca || "vitoria", partidas: e.partidas, praca: pracaPub(), atualizado: Date.now() }).catch(err => console.warn("sala painel", err))); return gravando; };
    const evento = ev => { estado.eventos.push(Object.assign({ id: novoId(), em: Date.now() }, ev)); };

    /* ---------- 🎲 Praça das Mesas: as mesas (partidas) ---------- */
    const ativa = id => Object.values(estado.partidas).find(m => !m.fim && (m.a === id || m.b === id));
    const nomeDe = id => (estado.pr.quem[id] || {}).n || "";
    const par = (a, b) => [a, b].sort().join("+");
    function abrirMesa(jogo, a, b) {
      const r = estado.pr, pid = jogo + "-" + novoId(), comeca = Math.random() < .5 ? a : b;
      const m = { id: pid, jogo, a: comeca, b: comeca === a ? b : a, em: Date.now(), vez: comeca, prazo: Date.now() + r.cfg.tempo * 1000, perde: {}, fim: null };
      m.na = nomeDe(m.a); m.nb = nomeDe(m.b);
      if (jogo === "velha") m.tab = Array(9).fill(0);
      else if (jogo === "lig4") m.tab = Array(42).fill(0);
      else if (jogo === "montepc") { m.encomenda = MONTEPC_ENCOMENDAS[Math.floor(Math.random() * MONTEPC_ENCOMENDAS.length)].id; m.colocadas = []; m.erro = null;
        m.maos = {}; m.maos[m.a] = MONTEPC_ORDEM.filter((p, i) => i % 2 === 0); m.maos[m.b] = MONTEPC_ORDEM.filter((p, i) => i % 2 === 1); }
      else { m.vez = null; m.rod = 1; m.placar = { [m.a]: 0, [m.b]: 0 }; m.alvo = Math.ceil((r.cfg.ppt === 5 ? 5 : 3) / 2); m.feito = {}; r.esc[pid] = {}; }
      m.perde[m.a] = 0; m.perde[m.b] = 0;
      estado.partidas[pid] = m; [a, b].forEach(id => { Object.keys(r.espera).forEach(j => { if (r.espera[j] === id) delete r.espera[j]; }); delete r.conv[id]; });
      evento({ ac: "pinicio", de: m.a, para: m.b, jogo, nome: m.na, dados: { pid, nb: m.nb } });
      // só as 12 mesas mais novas ficam guardadas (as que já acabaram saem primeiro)
      const ks = Object.keys(estado.partidas).sort((x, y) => estado.partidas[x].em - estado.partidas[y].em); while (ks.length > 12) { const k = ks.find(z => estado.partidas[z].fim) || ks[0]; delete estado.partidas[k]; ks.splice(ks.indexOf(k), 1); }
      return m;
    }
    function fecharMesa(m, venc, mot) {
      if (m.fim) return; const r = estado.pr, [pv, pe, pf] = PONTOS[r.cfg.pts] || PONTOS["532"], k = par(m.a, m.b), ja = r.pares[k] || 0;
      const meia = r.cfg.dupla === "metade" && ja >= PARES_CHEIOS, aj = v => meia ? Math.round(v / 2) : v, pts = {};
      if (m.jogo === "montepc" && (mot === "ausente" || mot === "desistiu" || mot === "saiu")) venc = null;   // 🖥️ no cooperativo, perder é em dupla: ninguém vence sozinho
      if (m.jogo === "montepc" && mot === "montou") { pts[m.a] = aj(pv); pts[m.b] = aj(pv); r.vit[m.a] = (r.vit[m.a] || 0) + 1; r.vit[m.b] = (r.vit[m.b] || 0) + 1; }
      else if (m.jogo === "montepc" && (mot === "ausente" || mot === "desistiu" || mot === "saiu")) { pts[m.a] = 0; pts[m.b] = 0; }
      else if (mot === "encerrada" || mot === "largada") { pts[m.a] = aj(pf); pts[m.b] = aj(pf); }
      else if (!venc) { pts[m.a] = aj(pe); pts[m.b] = aj(pe); }
      else { const perd = venc === m.a ? m.b : m.a; pts[venc] = aj(pv); pts[perd] = mot === "desistiu" || mot === "ausente" || mot === "saiu" ? 0 : aj(pf); }
      if (venc && !["encerrada", "largada"].includes(mot)) r.vit[venc] = (r.vit[venc] || 0) + 1;
      [m.a, m.b].forEach(id => { r.jog[id] = (r.jog[id] || 0) + 1; }); r.pares[k] = ja + 1;
      m.fim = { venc: venc || null, mot, pts, meia, avisoMeia: r.cfg.dupla === "metade" && ja + 1 === PARES_CHEIOS, em: Date.now() }; m.vez = null; m.rev = {};
      delete r.esc[m.id];
      evento({ ac: "pfim", de: venc || m.a, para: venc ? (venc === m.a ? m.b : m.a) : m.b, jogo: m.jogo, nome: venc ? nomeDe(venc) : m.na, dados: { pid: m.id, venc: venc || null, mot, pts, nb: m.nb } });
    }
    function jogar(m, de, mv) {
      const r = estado.pr, outro = de === m.a ? m.b : m.a, k = de === m.a ? 1 : 2;
      if (m.jogo === "montepc") return jogarMontepc(m, de, mv);
      if (m.jogo === "ppt") { if (!PPT_GANHA[mv] || m.feito[de]) return false; r.esc[m.id] = r.esc[m.id] || {}; r.esc[m.id][de] = mv; m.feito[de] = 1; m.perde[de] = 0; resolverPpt(m); return true; }
      if (m.vez !== de) return false;
      if (m.jogo === "velha") { const i = +mv; if (!(i >= 0 && i < 9) || m.tab[i]) return false; m.tab[i] = k; m.ult = i; }
      else { const c = +mv; if (!(c >= 0 && c < 7)) return false; let rr = -1; for (let y = 5; y >= 0; y--) if (!m.tab[y * 7 + c]) { rr = y; break; } if (rr < 0) return false; m.tab[rr * 7 + c] = k; m.ult = rr * 7 + c; }
      m.perde[de] = 0;
      const v = m.jogo === "velha" ? venceuVelha(m.tab) : venceuLig4(m.tab);
      if (v) { m.linha = v.l; fecharMesa(m, de, "linha"); return true; }
      if (m.tab.every(Boolean)) { fecharMesa(m, null, "empate"); return true; }
      m.vez = outro; m.prazo = Date.now() + r.cfg.tempo * 1000; return true;
    }
    /* 🖥️ MONTE O PC: a jogada é "peca:slot" (ex.: "cpu:cpu") ou "passar".
       Peça no lugar errado ou fora de hora não entra: fica uma explicação curta em m.erro e a vez passa. */
    function jogarMontepc(m, de, mv) {
      const r = estado.pr, outro = de === m.a ? m.b : m.a, P = MONTEPC_PECAS;
      if (m.vez !== de) return false;
      const passarVez = () => { m.vez = outro; m.prazo = Date.now() + r.cfg.tempo * 1000; m.perde[de] = 0; };
      if (mv === "passar") { m.erro = null; passarVez(); return true; }
      const partes = String(mv || "").split(":"), peca = partes[0], slot = partes[1];
      if (!P[peca] || !(m.maos[de] || []).includes(peca)) return false;
      const prox = MONTEPC_ORDEM[m.colocadas.length], art = a => a === "a" ? "a" : "o";
      if (peca !== prox) { m.erro = { de, txt: "Ainda não é a vez d" + art(P[peca].art) + " " + P[peca].nome + ". Antes vem " + art(P[prox].art) + " " + P[prox].nome + ", porque " + P[prox].porqueCurto + "." }; passarVez(); return true; }
      if (slot !== peca) { m.erro = { de, txt: "A " + P[peca].nome + " vai no lugar d" + art(P[peca].art) + " " + P[peca].nome + ", não no lugar d" + art((P[slot] || {}).art || "a") + " " + (P[slot] ? P[slot].nome : "outra peça") + "." }; passarVez(); return true; }
      m.maos[de] = m.maos[de].filter(p => p !== peca); m.colocadas.push(peca); m.ult = peca; m.erro = null; m.perde[de] = 0;
      if (m.colocadas.length >= MONTEPC_ORDEM.length) { fecharMesa(m, null, "montou"); return true; }
      m.vez = outro; m.prazo = Date.now() + r.cfg.tempo * 1000; return true;
    }
    function resolverPpt(m, tempo) {
      const r = estado.pr, e = r.esc[m.id] || {}, A = e[m.a], B = e[m.b];
      if (!tempo && !(A && B)) return;
      let ganha = null;
      if (A && B) { if (PPT_GANHA[A] === B) ganha = m.a; else if (PPT_GANHA[B] === A) ganha = m.b; }
      else if (A || B) ganha = A ? m.a : m.b;                                              // quem não escolheu a tempo perde a rodada
      [m.a, m.b].forEach(id => { if (!e[id]) m.perde[id] = (m.perde[id] || 0) + 1; });
      m.ultRod = { [m.a]: A || null, [m.b]: B || null, ganha, rod: m.rod };
      if (ganha) m.placar[ganha]++;
      r.esc[m.id] = {}; m.feito = {}; m.rod++;
      const quemSaiu = [m.a, m.b].find(id => m.perde[id] >= AUSENCIAS_FIM);
      if (quemSaiu) return fecharMesa(m, quemSaiu === m.a ? m.b : m.a, "ausente");
      const camp = [m.a, m.b].find(id => m.placar[id] >= m.alvo);
      if (camp) return fecharMesa(m, camp, "placar");
      m.prazo = Date.now() + r.cfg.tempo * 1000;
    }
    // ⏱️ o relógio do servidor: quem não joga a tempo perde a vez; 3 vezes seguidas = sai da mesa (o colega vence)
    function tick() {
      if (!estado) return; const agora = Date.now(), r = estado.pr; let mudou = false;
      Object.values(estado.partidas).forEach(m => { if (m.fim || !m.prazo || agora < m.prazo) return; mudou = true;
        if (m.jogo === "ppt") return resolverPpt(m, true);
        m.perde[m.vez] = (m.perde[m.vez] || 0) + 1;
        if (m.perde[m.vez] >= AUSENCIAS_FIM) return fecharMesa(m, m.vez === m.a ? m.b : m.a, "ausente");
        m.pulou = m.vez; if (m.jogo === "montepc") m.erro = null; m.vez = m.vez === m.a ? m.b : m.a; m.prazo = agora + r.cfg.tempo * 1000; });
      Object.keys(r.conv).forEach(de => { if (agora - r.conv[de].em > ESPERA_CONVITE) { delete r.conv[de]; mudou = true; } });
      Object.values(estado.partidas).forEach(m => { if (m.fim && m.rev && Object.keys(m.rev).length && agora - m.fim.em > 60000) { m.rev = {}; mudou = true; } });
      if (mudou || (r.cfg.liga && agora - vivoPub > 60000)) publicar();
    }
    const ligarRelogio = () => { if (!relogio) relogio = setInterval(() => { try { tick(); } catch (e) { console.warn("praça relógio", e); } }, 1000); };
    const podeJogar = id => { const q = estado.pr.quem[id], c = estado.pr.cfg; return !!(q && q.st && c.liga && estado.liga && (c.onde === "ambos" || c.onde === q.onde)); };
    // a praça de cada pedido: devolve true quando o pedido era da praça (e já foi tratado aqui)
    function pedidoPraca(de, it) {
      const r = estado.pr, jogo = it.jogo, dd = it.dados || {};
      if (it.ac === "convite" && JOGOS[jogo]) {
        if (!podeJogar(de) || !podeJogar(it.para) || !r.cfg.jogos[jogo] || ativa(de) || ativa(it.para)) return true;
        if ((r.quem[it.para] || {}).st === "dnd") return true;                          // 🔕 "não quero convites agora"
        if (r.conv[de] && Date.now() - r.conv[de].em < ESPERA_CONVITE) return true;     // 1 convite esperando por vez
        const ult = (r.convEm[de] || []).filter(t => Date.now() - t < 60000); if (ult.length >= MAX_CONVITES_MIN) return true;   // 3 por minuto
        if ((r.rec[de + ">" + it.para] || 0) >= RECUSAS_BLOQUEIO) return true;          // disse "agora não" 2 vezes: não recebe mais deste colega hoje (sem aviso)
        r.convEm[de] = ult.concat(Date.now()); const id = String(it.id || novoId()).slice(0, 20);
        r.conv[de] = { para: it.para, jogo, em: Date.now(), id };
        evento({ ac: "convite", id, de, para: it.para, jogo, nome: nomeDe(de) }); return true;
      }
      if (it.ac === "aceita" && JOGOS[jogo]) {
        const c = r.conv[it.para]; if (!c || c.para !== de || c.jogo !== jogo || Date.now() - c.em > ESPERA_CONVITE + 3000) return true;
        if (!podeJogar(de) || !podeJogar(it.para) || ativa(de) || ativa(it.para) || !r.cfg.jogos[jogo]) { delete r.conv[it.para]; return true; }
        abrirMesa(jogo, it.para, de); return true;
      }
      if (it.ac === "recusa" && JOGOS[jogo]) {
        const c = r.conv[it.para]; if (c && c.para === de) { delete r.conv[it.para]; r.rec[it.para + ">" + de] = (r.rec[it.para + ">" + de] || 0) + 1; }
        evento({ ac: "recusa", de, para: it.para, jogo, nome: nomeDe(de) }); return true;
      }
      if (it.ac === "fila" && JOGOS[jogo]) {
        if (!podeJogar(de) || ativa(de) || !r.cfg.jogos[jogo]) return true;
        const outro = r.espera[jogo];
        if (outro && outro !== de && podeJogar(outro) && !ativa(outro) && (r.quem[outro] || {}).st) { delete r.espera[jogo]; abrirMesa(jogo, outro, de); }
        else { Object.keys(r.espera).forEach(j => { if (r.espera[j] === de) delete r.espera[j]; }); r.espera[jogo] = de; }
        return true;
      }
      if (it.ac === "jogada" && JOGOS[jogo]) { const m = estado.partidas[dd.pid]; if (m && !m.fim && (m.a === de || m.b === de) && m.jogo === jogo) jogar(m, de, dd.m); return true; }
      if (it.ac === "revanche" && JOGOS[jogo]) {
        const m = estado.partidas[dd.pid]; if (!m || !m.fim || (m.a !== de && m.b !== de) || Date.now() - m.fim.em > 60000) return true;
        m.rev = m.rev || {}; m.rev[de] = 1; const outro = de === m.a ? m.b : m.a;
        if (m.rev[outro] && podeJogar(de) && podeJogar(outro) && !ativa(de) && !ativa(outro) && r.cfg.jogos[m.jogo]) { m.rev = {}; const n = abrirMesa(m.jogo, de, outro);
          if (n.a === m.a) { [n.a, n.b, n.na, n.nb] = [n.b, n.a, n.nb, n.na]; n.vez = n.jogo === "ppt" ? null : n.a;
            if (n.jogo === "montepc") { const mh = n.maos[n.a]; n.maos[n.a] = n.maos[n.b]; n.maos[n.b] = mh; } }   // na revanche, começa quem não começou
        }
        return true;
      }
      if (it.ac === "sai" && (dd.o === "fila" || dd.o === "mesa" || dd.o === "praca")) {
        Object.keys(r.espera).forEach(j => { if (r.espera[j] === de) delete r.espera[j]; });
        if (dd.o !== "fila") { const m = ativa(de); if (m) fecharMesa(m, de === m.a ? m.b : m.a, dd.o === "mesa" ? "desistiu" : "saiu"); delete r.conv[de]; }
        return true;
      }
      return false;
    }
    // presença: quem está na praça agora (o painel lê o campo "praca" do documento de cada aluno)
    function lerPresenca(prog, nomes, avs) {
      const r = estado.pr, d = hoje(), q = {};
      prog.forEach(p => { if (p.tipo !== "juntos" || p.dia !== d || !p.praca || !p.praca.st || p.praca.dia !== d) return;
        if (Date.now() - (p.praca.em || 0) > 30 * 60000) return;
        q[p.alunoId] = { n: (nomes && nomes[p.alunoId]) || p.nome || "", av: (avs && avs[p.alunoId]) || null, st: p.praca.st === "dnd" ? "dnd" : "livre", onde: p.praca.onde === "jogos" ? "jogos" : "espera" }; });
      const antes = JSON.stringify(r.quem); r.quem = q;
      // quem saiu da praça: sai da espera e, se estava numa mesa, o colega vence
      Object.keys(r.espera).forEach(j => { if (!q[r.espera[j]]) delete r.espera[j]; });
      Object.values(estado.partidas).forEach(m => { if (!m.fim && (!q[m.a] || !q[m.b])) fecharMesa(m, q[m.a] ? m.a : m.b, "saiu"); });
      return antes !== JSON.stringify(q);
    }

    async function processar(prog, nomeDe, avDe) {
      await carregar(); const d = hoje(); if (estado.dia !== d) { const c = estado.pr.cfg; estado = novo(d, estado); estado.pr.cfg = c; }
      let mudou = lerPresenca(prog, nomeDe, avDe);
      prog.forEach(p => {
        if (p.tipo !== "juntos" || p.dia !== d || !Array.isArray(p.fila)) return;
        const de = p.alunoId, ult = estado.vistos[de] || 0;
        p.fila.filter(it => it && it.em > ult).sort((a, b) => a.em - b.em).forEach(it => {
          estado.vistos[de] = Math.max(estado.vistos[de] || 0, it.em); mudou = true;
          if (!estado.liga && it.ac !== "sai") return;                                   // 🔕 professor desligou as interações
          if (!ACOES[it.ac]) return;
          if (pedidoPraca(de, it)) return;                                               // 🎲 pedidos da Praça das Mesas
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
      if (estado.pr.cfg.liga) ligarRelogio();
    }
    async function ligar(v) { await carregar(); estado.liga = !!v; await publicar(); }
    // 🎯 meta da turma (Etapa 1): { degraus: [a, b, c], soma } — só números, calculados pelo painel com os pontos da sala de espera
    async function meta(m) { await carregar(); if (JSON.stringify(estado.meta) === JSON.stringify(m)) return; estado.meta = m; await publicar(); }
    // 🕺 modo do comemorar: "vitoria" (padrão: só depois de uma conquista), "livre" ou "off"
    async function danca(m) { await carregar(); m = ["vitoria", "livre", "off"].includes(m) ? m : "vitoria"; if (estado.danca === m) return; estado.danca = m; await publicar(); }
    async function ligada() { await carregar(); return estado.liga; }
    // 🎲 controles da praça (config/geral.praca, escolhidos no painel) e ações do professor
    async function praca(cfg) { await carregar(); const c = cfgPraca(cfg); if (JSON.stringify(c) === JSON.stringify(estado.pr.cfg)) return; estado.pr.cfg = c;
      if (!c.liga) Object.values(estado.partidas).forEach(m => { if (!m.fim) fecharMesa(m, null, "encerrada"); });
      Object.keys(estado.pr.espera).forEach(j => { if (!c.jogos[j]) delete estado.pr.espera[j]; });
      await publicar(); if (c.liga) ligarRelogio(); }
    async function encerrar(pid) { await carregar(); Object.values(estado.partidas).forEach(m => { if (!m.fim && (!pid || m.id === pid)) fecharMesa(m, null, "encerrada"); }); await publicar(); }
    async function tirarDaFila(id) { await carregar(); Object.keys(estado.pr.espera).forEach(j => { if (estado.pr.espera[j] === id) delete estado.pr.espera[j]; }); await publicar(); }
    // 🏁 na largada, as mesas de quem estava na sala de espera acabam sozinhas (+ os pontos de "jogou até o fim" para os dois)
    async function largada() { await carregar(); let n = 0; Object.values(estado.partidas).forEach(m => { const q = estado.pr.quem; if (!m.fim && (q[m.a] || {}).onde !== "jogos" && (q[m.b] || {}).onde !== "jogos") { fecharMesa(m, null, "largada"); n++; } });
      Object.keys(estado.pr.espera).forEach(j => { if ((estado.pr.quem[estado.pr.espera[j]] || {}).onde !== "jogos") delete estado.pr.espera[j]; }); if (n) await publicar(); }
    const mesas = () => estado ? Object.values(estado.partidas) : [];
    const parar = () => { clearInterval(relogio); relogio = null; };
    return { processar, ligar, ligada, meta, danca, praca, encerrar, tirarDaFila, largada, mesas, parar, _tick: tick };
  }

  P.juntos = { entrar, carteiro, FIGS, ESPERA_FIG, ESPERA_DANCA, JOGOS, PONTOS, CFG_PADRAO, cfgPraca, venceuVelha, venceuLig4, ESPERA_CONVITE, PARES_CHEIOS, MONTEPC: { PECAS: MONTEPC_PECAS, ORDEM: MONTEPC_ORDEM, ENCOMENDAS: MONTEPC_ENCOMENDAS } };
})();

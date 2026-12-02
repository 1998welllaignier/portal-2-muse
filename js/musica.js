/* ============================================================
   🎵 MÚSICA AMBIENTE DO PORTAL — Prof. Welington Laignier (20/11/2026)
   Pedido do professor: a caixinha de som da sala desliga sozinha quando
   fica muito tempo sem som. Esta música ambiente, bem baixinha, mantém a
   caixinha "acordada" sem atrapalhar a aula.

   • Música ORIGINAL e ANIMADA, criada na hora pelo navegador (Web Audio):
     acordes alegres, baixo saltitante, chocalho e melodia que muda sozinha.
     Nenhum arquivo de áudio, nenhum direito autoral de terceiros.
   • Só toca no PAINEL DO PROFESSOR (inclui o placar ao vivo): em nenhum outro lugar.
   • Botão 🎵 no canto de baixo: liga/desliga e volume, com a marca
     "ambiente" (o volume padrão). Tudo fica memorizado neste computador.
   • Abaixa sozinha e volta depois: enquanto a roleta gira, na festa do
     sorteio e do pódio, enquanto um vídeo do YouTube toca no portal,
     com o vídeo aberto em outra aba e quando o professor clica dentro do vídeo.
   ============================================================ */
(function () {
  "use strict";
  const P = window.PORTAL = window.PORTAL || {};
  const AMB = 22;                                   // posição "ambiente" do volume (0 a 100)
  const lerLS = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const gravarLS = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let ligada = lerLS("portal:musica", "1") === "1", vol = +lerLS("portal:musica:vol", AMB);
  let ctx = null, mestre = null, abafo = null, filtro = null, eco = null, prox = 0, acorde = 0, iv = null, abafarAte = 0, tocando = false;
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  // só no PAINEL DO PROFESSOR, nunca no placar/relatório (23/11/2026: tocava uma por cima da outra com várias abas abertas)
  const ehProf = () => /^#\/painel/.test(location.hash) && !/^#\/painel\/(placar|relatorio)/.test(location.hash);
  /* 🎵 UMA ABA SÓ (23/11/2026): a primeira aba do painel que tocar fica "dona" da música; as outras ficam caladas.
     Se a dona for fechada, outra aba do painel assume em poucos segundos. */
  const MEU_ID = Math.random().toString(36).slice(2), DONO = "portal:musica:dono";
  let ultDono = 0;
  function souDono() { try { const d = JSON.parse(localStorage.getItem(DONO) || "null"), agora = Date.now();
    // 🩺 23/11/2026: aba escondida (minimizada ou atrás de outra) não segura a música: solta para a aba que está à vista
    if (document.hidden) { if (d && d.id === MEU_ID) localStorage.removeItem(DONO); return false; }
    if (!d || d.id === MEU_ID || agora - d.ts > 5000) { if (agora - ultDono > 1000) { localStorage.setItem(DONO, JSON.stringify({ id: MEU_ID, ts: agora })); ultDono = agora; } return true; }
    return false; } catch (e) { return true; } }
  addEventListener("beforeunload", () => { try { const d = JSON.parse(localStorage.getItem(DONO) || "null"); if (d && d.id === MEU_ID) localStorage.removeItem(DONO); } catch (e) {} });

  /* 🎶 ESTILOS (20/11/2026). "animada" é a escolhida pelo professor ("gostei muito… acho que vai ser essa").
     A pedido dele, outros estilos para comparar, todos originais e criados na hora pelo navegador:
     🥁 pagodinho · ☕ lo-fi · 📺 programa de TV (auditório) · 👾 videogame 8 bits.
     Cada estilo toca em semicolcheias (16 por compasso) e escolhe os acordes da sua sequência. */
  const ESTILOS = {
    animada:   { nome: "🎉 Animada (a escolhida)", bpm: 112, acordes: [{ b: 36, n: [60, 64, 67] }, { b: 43, n: [59, 62, 67] }, { b: 45, n: [57, 60, 64] }, { b: 41, n: [57, 60, 65] }], melo: [72, 74, 76, 79, 81, 84] },
    pagodinho: { nome: "🥁 Pagodinho", bpm: 96, acordes: [{ b: 36, n: [64, 67, 72] }, { b: 45, n: [64, 67, 73] }, { b: 38, n: [65, 69, 74] }, { b: 43, n: [65, 71, 74] }], melo: [72, 74, 76, 79, 81] },
    lofi:      { nome: "☕ Lo-fi (calminha)", bpm: 76, acordes: [{ b: 36, n: [59, 64, 67, 71] }, { b: 45, n: [60, 64, 67, 72] }, { b: 38, n: [60, 65, 69, 72] }, { b: 43, n: [59, 62, 65, 69] }], melo: [76, 79, 81, 83, 84, 86] },
    tv:        { nome: "📺 Programa de TV", bpm: 128, acordes: [{ b: 36, n: [60, 64, 67] }, { b: 41, n: [60, 65, 69] }, { b: 43, n: [62, 67, 71] }, { b: 36, n: [64, 67, 72] }], melo: [72, 76, 79, 84, 79, 76] },
    oitobits:  { nome: "👾 Videogame 8 bits", bpm: 140, acordes: [{ b: 36, n: [60, 64, 67] }, { b: 45, n: [57, 60, 64] }, { b: 41, n: [57, 60, 65] }, { b: 43, n: [59, 62, 67] }], melo: [72, 74, 76, 79, 81, 84] },
  };
  /* 🥁 10 VERSÕES DE PAGODINHO (20/11/2026: "gostei desse estilo, faça 10 versões diferentes"). Todas originais:
     cada uma muda o andamento, o tom, a sequência de acordes, o desenho do cavaquinho/banjo, o surdo, o baixo e a melodia. */
  const QUAL = { M: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 6: [0, 4, 7, 9] };
  const ac = (raiz, q) => { const r = 36 + ((raiz % 12) + 12) % 12, base = 60 + ((raiz % 12) + 12) % 12; return { b: r > 43 ? r - 12 : r, n: QUAL[q].map(i => { const m = base + i; return m > 74 ? m - 12 : m; }).sort((x, y) => x - y) }; };
  const pent = (tom, menor) => (menor ? [0, 3, 5, 7, 10, 12] : [0, 2, 4, 7, 9, 12]).map(i => 72 + ((tom % 12) + 12) % 12 - (tom % 12 > 4 ? 12 : 0) + i);
  const PAGODES = [
    ["Pagode 1 · Roda clássica",          { bpm: 96,  ac: [[0, "M"], [9, "7"], [2, "m"], [7, "7"]], tom: 0, cav: [0, 3, 6, 10, 12], surdo: [8], baixo: "roda", mel: "triangle", melBarras: 3 }],
    ["Pagode 2 · Partido-alto",           { bpm: 100, ac: [[5, "M"], [2, "7"], [7, "m"], [0, "7"]], tom: 5, cav: [0, 3, 5, 8, 11, 14], surdo: [8], baixo: "partido", mel: "square", melBarras: 2 }],
    ["Pagode 3 · Samba de quintal",       { bpm: 84,  ac: [[7, "M"], [4, "m7"], [9, "m7"], [2, "7"]], tom: 7, cav: [0, 6, 10], surdo: [8], baixo: "roda", mel: "sine", melBarras: 4, flauta: true }],
    ["Pagode 4 · Romântico anos 90",      { bpm: 90,  ac: [[2, "maj7"], [11, "m7"], [4, "m7"], [9, "7"]], tom: 2, cav: [0, 6, 12], surdo: [8], baixo: "longo", mel: "sine", melBarras: 4, pad: true }],
    ["Pagode 5 · Festa acelerada",        { bpm: 112, ac: [[0, "M"], [5, "M"], [7, "7"], [0, "M"]], tom: 0, cav: [0, 2, 4, 6, 8, 10, 12, 14], surdo: [8], baixo: "roda", mel: "square", melBarras: 3, palmas: true }],
    ["Pagode 6 · Bossa no pagode",        { bpm: 92,  ac: [[9, "m7"], [2, "7"], [7, "maj7"], [0, "maj7"]], tom: 7, cav: [0, 3, 7, 10, 13], surdo: [8], baixo: "bossa", mel: "sine", melBarras: 4, pad: true }],
    ["Pagode 7 · Escola de samba",        { bpm: 120, ac: [[9, "M"], [6, "m"], [11, "m"], [4, "7"]], tom: 9, cav: [0, 3, 6, 10, 12], surdo: [0, 8], baixo: "roda", mel: "square", melBarras: 3, repique: true, palmas: true }],
    ["Pagode 8 · Pagode de mesa (tantã)", { bpm: 94,  ac: [[4, "M"], [1, "m"], [6, "m"], [11, "7"]], tom: 4, cav: [0, 3, 6, 10, 12], surdo: [], baixo: "roda", mel: "triangle", melBarras: 3, tanta: true }],
    ["Pagode 9 · Samba-rock",             { bpm: 104, ac: [[9, "m7"], [2, "7"], [9, "m7"], [4, "7"]], tom: 9, menor: true, cav: [2, 6, 10, 14], surdo: [8], baixo: "rock", mel: "square", melBarras: 2, palmas: true }],
    ["Pagode 10 · Banjo na roda",         { bpm: 98,  ac: [[10, "M"], [7, "7"], [0, "m"], [5, "7"]], tom: 10, cav: [0, 2, 3, 6, 8, 10, 11, 14], surdo: [8], baixo: "partido", mel: "triangle", melBarras: 3, banjo: true }],
  ];
  PAGODES.forEach(([nome, v], i) => { ESTILOS["pagode" + (i + 1)] = { nome: "🥁 " + nome, bpm: v.bpm, acordes: v.ac.map(([r, q]) => ac(r, q)), melo: pent(v.tom, v.menor), v, toca: "pagodeV" }; });
  /* 👾 10 VERSÕES DE VIDEOGAME 8 BITS (20/11/2026: "agora 10 no estilo oitobits"). Originais: cada "fase" muda o andamento,
     o tom, os acordes, o arpejo (sobe, desce, sobe-e-desce, quebrado), o timbre, o baixo e a bateria. */
  const OITOS = [
    ["8 bits 1 · Aventura no castelo", { bpm: 140, ac: [[0, "M"], [9, "m"], [5, "M"], [7, "M"]], tom: 0, arp: "sobe", arpOit: 12, arpTipo: "square", baixo: "oitava", kick: [0, 8], caixa: [4, 12], chimbal: 2, lead: "square", melBarras: 6 }],
    ["8 bits 2 · Fase da floresta",    { bpm: 120, ac: [[7, "M"], [4, "m"], [0, "M"], [2, "M"]], tom: 7, arp: "sobedesce", arpOit: 12, arpTipo: "triangle", baixo: "pulso", kick: [0, 10], caixa: [4, 12], chimbal: 2, lead: "triangle", eco: true, melBarras: 6 }],
    ["8 bits 3 · Corrida turbo",       { bpm: 168, ac: [[9, "M"], [6, "m"], [2, "M"], [4, "M"]], tom: 9, arp: "sobe", arpOit: 24, arpTipo: "square", baixo: "oito", kick: [0, 4, 8, 12], caixa: [4, 12], chimbal: 1, lead: "square", melBarras: 7 }],
    ["8 bits 4 · Chefão final",        { bpm: 150, ac: [[9, "m"], [5, "M"], [7, "M"], [4, "7"]], tom: 9, menor: true, arp: "quebrado", arpOit: 12, arpTipo: "sawtooth", baixo: "oito", kick: [0, 6, 8, 14], caixa: [4, 12], chimbal: 2, lead: "sawtooth", melBarras: 6 }],
    ["8 bits 5 · Fase submarina",      { bpm: 96,  ac: [[5, "M"], [2, "m"], [10, "M"], [0, "M"]], tom: 5, arp: "sobedesce", arpOit: 12, arpTipo: "triangle", arpLento: true, baixo: "lento", kick: [0], caixa: [8], chimbal: 4, lead: "sine", eco: true, melBarras: 4 }],
    ["8 bits 6 · Quebra-cabeça",       { bpm: 110, ac: [[2, "maj7"], [11, "m7"], [7, "maj7"], [9, "7"]], tom: 2, arp: "quebrado", arpOit: 12, arpTipo: "square", baixo: "pulso", kick: [0, 8], caixa: [12], chimbal: 2, lead: "square", curto: true, melBarras: 4 }],
    ["8 bits 7 · Lojinha do jogo",     { bpm: 104, ac: [[3, "M"], [0, "m"], [8, "M"], [10, "7"]], tom: 3, arp: "desce", arpOit: 12, arpTipo: "square", baixo: "oitava", kick: [0, 7, 8], caixa: [4, 12], chimbal: 2, lead: "triangle", balanco: true, melBarras: 6 }],
    ["8 bits 8 · Fase da neve",        { bpm: 112, ac: [[4, "M"], [1, "m"], [9, "M"], [11, "M"]], tom: 4, arp: "sobe", arpOit: 24, arpTipo: "sine", baixo: "lento", kick: [0, 8], caixa: [12], chimbal: 4, lead: "sine", eco: true, melBarras: 6 }],
    ["8 bits 9 · Tela de vitória",     { bpm: 132, ac: [[0, "M"], [5, "M"], [7, "M"], [0, "M"]], tom: 0, arp: "sobedesce", arpOit: 12, arpTipo: "square", baixo: "oitava", kick: [0, 8], caixa: [4, 12], chimbal: 2, lead: "square", melBarras: 8, palmas: true }],
    ["8 bits 10 · Fase espacial",      { bpm: 124, ac: [[10, "M"], [7, "m"], [3, "M"], [5, "M"]], tom: 10, arp: "desce", arpOit: 24, arpTipo: "triangle", baixo: "pulso", kick: [0, 8, 11], caixa: [4, 12], chimbal: 2, lead: "sawtooth", eco: true, pad: true, melBarras: 5 }],
  ];
  OITOS.forEach(([nome, v], i) => { ESTILOS["oito" + (i + 1)] = { nome: "👾 " + nome, bpm: v.bpm, acordes: v.ac.map(([r, q]) => ac(r, q)), melo: pent(v.tom, v.menor), v, toca: "oitoV" }; });
  /* ☕ 10 VERSÕES DE LO-FI (28/11/2026, para o 📝 Modo prova: música calma para a concentração). Originais, criadas na hora
     pelo navegador: cada uma muda o andamento, o tom, os acordes, o "piano", o balanço, a bateria, o baixo e o chiado de disco. */
  const LOFIS = [
    ["Lo-fi 1 · Estudando à tarde",      { bpm: 74, ac: [[0, "maj7"], [9, "m7"], [2, "m7"], [7, "7"]], tom: 0, sw: 0.18, piano: "sine", strum: 0.03, sust: 2.4, comp: [10], kick: [0, 7, 10], caixa: [4, 12], hat: 2, baixo: [[0, 0], [8, 0]], melDe: 2, vinil: true }],
    ["Lo-fi 2 · Chuva na janela",        { bpm: 68, ac: [[5, "maj7"], [4, "m7"], [2, "m7"], [7, "7"]], tom: 5, sw: 0.22, piano: "triangle", strum: 0.05, sust: 2.8, comp: [], kick: [0, 10], caixa: [8], hat: 4, baixo: [[0, 0]], bxDur: 2.2, melDe: 3, chuva: true }],
    ["Lo-fi 3 · Biblioteca",             { bpm: 72, ac: [[2, "m7"], [7, "7"], [0, "maj7"], [9, "m7"]], tom: 2, menor: true, sw: 0.15, piano: "sine", strum: 0.02, sust: 2.2, comp: [6, 14], kick: [0, 8], caixa: [4, 12], hat: 2, baixo: [[0, 0], [6, 7], [8, 0]], melDe: 2 }],
    ["Lo-fi 4 · Café da manhã",          { bpm: 80, ac: [[7, "maj7"], [4, "m7"], [9, "m7"], [2, "7"]], tom: 7, sw: 0.2, piano: "triangle", strum: 0.03, sust: 1.9, comp: [10], kick: [0, 3, 8], caixa: [4, 12], hat: 2, baixo: [[0, 0], [3, 0], [8, 7]], melDe: 2, vinil: true }],
    ["Lo-fi 5 · Noite estrelada",        { bpm: 66, ac: [[9, "m7"], [5, "maj7"], [0, "maj7"], [7, "6"]], tom: 9, menor: true, sw: 0.12, piano: "sine", strum: 0.06, sust: 3.0, comp: [], kick: [0], caixa: [8], hat: 4, baixo: [[0, 0]], bxDur: 2.4, melDe: 2, pad: true }],
    ["Lo-fi 6 · Ônibus da escola",       { bpm: 84, ac: [[4, "m7"], [9, "7"], [2, "maj7"], [7, "maj7"]], tom: 4, menor: true, sw: 0.2, piano: "triangle", strum: 0.02, sust: 1.6, comp: [6, 10], kick: [0, 7, 8], caixa: [4, 12], hat: 1, baixo: [[0, 0], [7, 0], [10, 7]], melDe: 3, vinil: true }],
    ["Lo-fi 7 · Caderno e lápis",        { bpm: 76, ac: [[10, "maj7"], [7, "m7"], [0, "m7"], [5, "7"]], tom: 10, sw: 0.16, piano: "sine", strum: 0.04, sust: 2.3, comp: [12], kick: [0, 10], caixa: [4, 12], hat: 2, baixo: [[0, 0], [10, 7]], melDe: 2 }],
    ["Lo-fi 8 · Pôr do sol",             { bpm: 70, ac: [[3, "maj7"], [8, "maj7"], [10, "6"], [0, "m7"]], tom: 3, sw: 0.24, piano: "triangle", strum: 0.05, sust: 2.6, comp: [], kick: [0, 6, 10], caixa: [8], hat: 2, baixo: [[0, 0], [6, 0]], melDe: 2, pad: true, chuva: true }],
    ["Lo-fi 9 · Jardim tranquilo",       { bpm: 78, ac: [[5, "6"], [2, "m7"], [7, "m7"], [0, "7"]], tom: 5, sw: 0.14, piano: "sine", strum: 0.03, sust: 2.0, comp: [6], kick: [0, 7], caixa: [4, 12], hat: 2, baixo: [[0, 0], [8, 7], [14, 0]], melDe: 3, vinil: true }],
    ["Lo-fi 10 · Foco total",            { bpm: 82, ac: [[11, "m7"], [7, "maj7"], [2, "maj7"], [9, "6"]], tom: 11, menor: true, sw: 0.18, piano: "triangle", strum: 0.02, sust: 1.8, comp: [10, 14], kick: [0, 8, 11], caixa: [4, 12], hat: 2, baixo: [[0, 0], [11, 0]], melDe: 2 }],
  ];
  LOFIS.forEach(([nome, v], i) => { ESTILOS["lofi" + (i + 1)] = { nome: "☕ " + nome, bpm: v.bpm, acordes: v.ac.map(([r, q]) => ac(r, q)), melo: pent(v.tom, v.menor), v, toca: "lofiV" }; });
  /* 🎄 10 CLÁSSICOS DE NATAL EM VERSÃO INSTRUMENTAL (01/12/2026, pedido do professor). Melodias antigas, em DOMÍNIO PÚBLICO,
     conferidas nota por nota em partitura de fonte confiável (Mutopia Project; coleção de carols de Benjamin Bloomfield, em
     LilyPond; Jingle Bells com o refrão moderno, como é cantado hoje). Só a melodia: nenhuma letra aparece na tela.
     O arranjo (acordes, baixo, guizos, sininhos, caixinha de música, celesta) é original, feito para o portal.
     NÃO ficam presas ao Natal nem à data: são mais uma família do 🎵 (🔀 todas, 🔀 só 🎄 Natal ou uma música à mão).
     Notação: "nota:duração", duração em semicolcheias (4 = semínima, 2 = colcheia, 6 = semínima pontuada); "r" = pausa.
     Acordes: "acorde:duração". A anacruse (nota antes do 1º compasso) vai para o fim, para a música dar a volta sem tropeço. */
  const NATAIS = [
    ["Noite Feliz",                { bpm: 72,  comp: 12, inst: ["caixinha", "celesta"], acomp: "harpa", guizos: 0, sino: true,
      mel: "F4:3 G4:1 F4:2 D4:6 F4:3 G4:1 F4:2 D4:6 C5:4 C5:2 A4:6 Bb4:4 Bb4:2 F4:6 G4:4 G4:2 Bb4:3 A4:1 G4:2 F4:3 G4:1 F4:2 D4:6 G4:4 G4:2 Bb4:3 A4:1 G4:2 F4:3 G4:1 F4:2 D4:6 C5:4 C5:2 Eb5:3 C5:1 A4:2 Bb4:6 D5:6 Bb4:3 F4:1 D4:2 F4:3 Eb4:1 C4:2 Bb3:12",
      ac: "Bb:12 Bb:12 F7:12 Bb:12 Eb:12 Bb:12 Eb:12 Bb:12 F7:12 Bb:12 Bb:6 F7:6 Bb:12" }],
    ["Jingle Bells (Bate o Sino)", { bpm: 150, comp: 16, inst: ["glock", "celesta"], acomp: "polca", guizos: 2, bumbo: true,
      mel: "G4:4 E5:4 D5:4 C5:4 G4:12 G4:2 G4:2 G4:4 E5:4 D5:4 C5:4 A4:16 A4:4 F5:4 E5:4 D5:4 B4:16 G5:4 G5:4 F5:4 D5:4 E5:16 " +
           "G4:4 E5:4 D5:4 C5:4 G4:16 G4:4 E5:4 D5:4 C5:4 A4:12 A4:4 A4:4 F5:4 E5:4 D5:4 G5:4 G5:4 G5:6 G5:2 A5:4 G5:4 F5:4 D5:4 C5:8 G5:8 " +
           "E5:4 E5:4 E5:8 E5:4 E5:4 E5:8 E5:4 G5:4 C5:6 D5:2 E5:16 F5:4 F5:4 F5:6 F5:2 F5:4 E5:4 E5:4 E5:2 E5:2 E5:4 D5:4 D5:4 E5:4 D5:8 G5:8 " +
           "E5:4 E5:4 E5:8 E5:4 E5:4 E5:8 E5:4 G5:4 C5:6 D5:2 E5:16 F5:4 F5:4 F5:6 F5:2 F5:4 E5:4 E5:4 E5:2 E5:2 G5:4 G5:4 F5:4 D5:4 C5:16",
      ac: "C:16 C:16 C:16 F:16 Dm:16 G:16 G7:16 C:16 C:16 C:16 C:16 F:16 Dm:16 G:16 G7:16 C:16 " +
          "C:16 C:16 C:16 C:16 F:16 C:16 D7:16 G:16 C:16 C:16 C:16 C:16 F:16 C:16 G7:16 C:16" }],
    ["We Wish You a Merry Christmas", { bpm: 144, comp: 12, inst: ["glock", "caixinha"], acomp: "valsa", guizos: 1, bumbo: true,
      mel: "Ab4:4 Ab4:2 Bb4:2 Ab4:2 G4:2 F4:4 F4:4 F4:4 Bb4:4 Bb4:2 C5:2 Bb4:2 Ab4:2 G4:4 Eb4:4 Eb4:4 C5:4 C5:2 Db5:2 C5:2 Bb4:2 Ab4:4 F4:4 Eb4:2 Eb4:2 F4:4 Bb4:4 G4:4 Ab4:8 Eb4:4 " +
           "Ab4:4 Ab4:4 Ab4:4 G4:8 G4:4 Ab4:4 G4:4 F4:4 Eb4:8 Bb4:4 C5:4 Bb4:4 Ab4:4 Eb5:4 Eb4:4 Eb4:2 Eb4:2 F4:4 Bb4:4 G4:4 Ab4:8 Eb4:4",
      ac: "Ab:12 Db:12 Bb7:12 Eb:12 C7:12 Fm:12 Db:4 Eb7:8 Ab:12 Ab:12 Eb:12 Db:4 Eb7:8 Ab:12 Ab:12 Fm:12 Db:4 Eb7:8 Ab:12" }],
    ["Deck the Halls",             { bpm: 132, comp: 16, inst: ["glock", "celesta"], acomp: "marcha", guizos: 2, bumbo: true,
      mel: "C5:6 Bb4:2 A4:4 G4:4 F4:4 G4:4 A4:4 F4:4 G4:2 A4:2 Bb4:2 G4:2 A4:6 G4:2 F4:4 E4:4 F4:8 " +
           "C5:6 Bb4:2 A4:4 G4:4 F4:4 G4:4 A4:4 F4:4 G4:2 A4:2 Bb4:2 G4:2 A4:6 G4:2 F4:4 E4:4 F4:8 " +
           "G4:6 A4:2 Bb4:4 G4:4 A4:6 Bb4:2 C5:4 G4:4 A4:2 B4:2 C5:4 D5:2 E5:2 F5:4 E5:4 D5:4 C5:8 " +
           "C5:6 Bb4:2 A4:4 G4:4 F4:4 G4:4 A4:4 F4:4 D5:2 D5:2 D5:2 D5:2 C5:6 Bb4:2 A4:4 G4:4 F4:8",
      ac: "F:16 F:16 C7:8 F:8 F:4 C7:4 F:8 F:16 F:16 C7:8 F:8 F:4 C7:4 F:8 C7:16 F:8 C:8 F:4 C:4 Dm:4 Bb:4 C:4 G7:4 C:8 F:16 F:16 Bb:8 F:8 F:4 C7:4 F:8" }],
    ["Ó Pinheirinho (O Tannenbaum)", { bpm: 100, comp: 12, inst: ["caixinha", "glock"], acomp: "valsa", guizos: 0, sino: true,
      mel: "G4:3 G4:1 G4:4 A4:4 B4:3 B4:1 B4:6 B4:2 A4:2 B4:2 C5:4 F#4:4 A4:4 G4:4 r:2 D4:2 " +
           "G4:3 G4:1 G4:4 A4:4 B4:3 B4:1 B4:6 B4:2 A4:2 B4:2 C5:4 F#4:4 A4:4 G4:4 r:2 D5:2 " +
           "D5:2 B4:2 E5:6 D5:2 D5:2 C5:2 C5:6 C5:2 C5:2 A4:2 D5:6 C5:2 C5:2 B4:2 B4:4 D4:4 " +
           "G4:3 G4:1 G4:4 A4:4 B4:3 B4:1 B4:6 B4:2 A4:2 B4:2 C5:4 F#4:4 A4:4 G4:4 r:2 D4:2",
      ac: "G:12 G:12 D7:12 D:4 G:8 G:12 G:12 D7:12 D:4 G:8 G:4 C:8 D7:12 D7:12 G:12 G:12 G:12 D7:12 D:4 G:8" }],
    ["Alegria para o Mundo (Joy to the World)", { bpm: 120, comp: 8, inst: ["glock", "celesta"], acomp: "marcha", guizos: 1, sino: true,
      mel: "D5:4 C#5:3 B4:1 A4:6 G4:2 F#4:4 E4:4 D4:6 A4:2 B4:6 B4:2 C#5:6 C#5:2 D5:6 D5:2 D5:2 C#5:2 B4:2 A4:2 A4:3 G4:1 F#4:2 D5:2 " +
           "D5:2 C#5:2 B4:2 A4:2 A4:3 G4:1 F#4:2 F#4:2 F#4:2 F#4:2 F#4:2 F#4:1 G4:1 A4:6 G4:1 F#4:1 E4:2 E4:2 E4:2 E4:1 F#4:1 G4:6 F#4:1 E4:1 " +
           "D4:2 D5:4 B4:2 A4:3 G4:1 F#4:2 G4:2 F#4:4 E4:4 D4:8",
      ac: "D:8 D:6 G:2 D:4 A:4 D:8 G:8 A:8 D:8 D:8 D:8 D:8 D:8 D:8 D:8 A7:8 A7:8 D:4 G:4 D:6 A7:2 D:4 A7:4 D:8" }],
    ["The First Noel",             { bpm: 96,  comp: 12, inst: ["celesta", "caixinha"], acomp: "harpa", guizos: 0, sino: true,
      mel: "D4:6 E4:2 F#4:2 G4:2 A4:8 B4:2 C#5:2 D5:4 C#5:4 B4:4 A4:8 B4:2 C#5:2 D5:4 C#5:4 B4:4 A4:4 B4:4 C#5:4 D5:4 A4:4 G4:4 F#4:8 F#4:2 E4:2 " +
           "D4:6 E4:2 F#4:2 G4:2 A4:8 B4:2 C#5:2 D5:4 C#5:4 B4:4 A4:8 B4:2 C#5:2 D5:4 C#5:4 B4:4 A4:4 B4:4 C#5:4 D5:4 A4:4 G4:4 F#4:8 F#4:2 E4:2 " +
           "D4:6 E4:2 F#4:2 G4:2 A4:8 D5:2 C#5:2 B4:8 B4:4 A4:8 A4:4 D5:4 C#5:4 B4:4 A4:4 B4:4 C#5:4 D5:4 A4:4 G4:4 F#4:8 F#4:2 E4:2",
      ac: "D:12 D:8 G:2 A:2 G:4 A:4 Bm:4 D:8 G:2 A:2 G:4 A:4 Bm:4 D:4 G:4 A:4 Bm:4 D:4 A7:4 D:12 " +
          "D:12 D:8 G:2 A:2 G:4 A:4 Bm:4 D:8 G:2 A:2 G:4 A:4 Bm:4 D:4 G:4 A:4 Bm:4 D:4 A7:4 D:12 " +
          "D:12 D:10 A:2 G:12 D:12 G:4 A:4 Bm:4 D:4 G:4 A:4 Bm:4 D:4 A7:4 D:12" }],
    ["Vinde, Fiéis (Adeste Fideles)", { bpm: 96, comp: 16, inst: ["celesta", "glock"], acomp: "hino", guizos: 0, sino: true,
      mel: "G4:8 D4:4 G4:4 A4:8 D4:8 B4:4 A4:4 B4:4 C5:4 B4:8 A4:4 G4:4 G4:8 F#4:4 E4:4 F#4:4 G4:4 A4:4 B4:4 F#4:8 E4:6 D4:2 D4:16 " +
           "D5:8 C5:4 B4:4 C5:8 B4:8 A4:4 B4:4 G4:4 A4:4 F#4:6 E4:2 D4:4 B4:4 B4:4 A4:4 B4:4 C5:4 B4:8 A4:4 B4:4 " +
           "B4:4 A4:4 B4:4 C5:4 B4:8 A4:4 B4:4 C5:4 B4:4 A4:4 G4:4 F#4:8 G4:4 C5:4 B4:8 A4:6 G4:2 G4:12 G4:4",
      ac: "G:8 D:4 G:4 D:16 G:4 D:4 G:4 C:4 G:8 D:4 Em:4 Em:8 D:4 C:4 D:4 Em:4 D:4 G:4 D:8 A7:8 D:16 " +
          "G:8 Am:4 G:4 C:8 G:8 D:4 G:4 C:4 D:4 D:8 G:8 G:4 D:4 G:4 C:4 G:8 D:4 G:4 " +
          "G:4 D:4 G:4 C:4 G:8 D:4 G:4 C:4 G:4 D:4 Em:4 D:8 Em:4 C:4 G:8 D:8 G:16" }],
    ["God Rest Ye Merry, Gentlemen", { bpm: 132, comp: 16, inst: ["glock", "caixinha"], acomp: "marcha", guizos: 1, menor: true,
      mel: "E4:4 B4:4 B4:4 A4:4 G4:4 F#4:4 E4:4 D4:4 E4:4 F#4:4 G4:4 A4:4 B4:12 E4:4 " +
           "E4:4 B4:4 B4:4 A4:4 G4:4 F#4:4 E4:4 D4:4 E4:4 F#4:4 G4:4 A4:4 B4:8 r:4 B4:4 " +
           "C5:4 A4:4 B4:4 C5:4 D5:4 E5:4 B4:4 A4:4 G4:4 E4:4 F#4:4 G4:4 A4:8 G4:4 A4:4 " +
           "B4:8 C5:4 B4:4 B4:4 A4:4 G4:4 F#4:4 E4:8 G4:2 F#4:2 E4:4 A4:8 G4:4 A4:4 B4:4 C5:4 D5:4 E5:4 B4:4 A4:4 G4:4 F#4:4 E4:12 E4:4",
      ac: "Em:12 D:4 Em:4 B7:4 Em:4 D:4 Em:4 B7:4 C:4 D:4 G:12 Em:4 Em:12 D:4 Em:4 B7:4 Em:4 D:4 Em:4 B7:4 C:4 D:4 G:16 " +
          "Am:8 G:4 C:4 G:4 C:4 Em:4 D:4 Em:8 B7:4 Em:4 D:8 Em:4 D:4 " +
          "G:8 C:4 G:4 G:4 D:4 Em:4 B7:4 Em:16 Am:8 Em:4 D:4 G:4 Am:4 G:4 C:4 G:4 D:4 Em:4 B7:4 Em:16" }],
    ["Hark! The Herald Angels Sing", { bpm: 104, comp: 16, inst: ["celesta", "glock"], acomp: "hino", guizos: 1, sino: true,
      mel: "D4:4 G4:4 G4:6 F#4:2 G4:4 B4:4 B4:4 A4:4 D5:4 D5:4 D5:6 C5:2 B4:4 A4:4 B4:8 D4:4 G4:4 G4:6 F#4:2 G4:4 B4:4 B4:4 A4:4 D5:4 A4:4 A4:6 F#4:2 F#4:4 E4:4 D4:8 " +
           "D5:4 D5:4 D5:4 G4:4 C5:4 B4:4 B4:4 A4:4 D5:4 D5:4 D5:4 G4:4 C5:4 B4:4 B4:4 A4:4 E5:4 E5:4 E5:4 D5:4 C5:4 B4:4 C5:8 " +
           "A4:4 B4:2 C5:2 D5:6 G4:2 G4:4 A4:4 B4:8 E5:6 E5:2 E5:4 D5:4 C5:4 B4:4 C5:8 A4:4 B4:2 C5:2 D5:6 G4:2 G4:4 A4:4 G4:8",
      ac: "G:16 G:12 D:4 G:8 D7:8 G:4 D:4 G:8 G:16 G:4 Em:8 A:4 D:8 A7:8 D:4 A7:4 D:8 " +
          "G:16 C:4 G:8 D:4 G:16 C:4 G:8 D:4 C:12 G:4 Am:4 G:4 C:8 " +
          "D:4 G:12 C:4 D:4 G:8 C:12 G:4 Am:4 G:4 C:8 D:4 G:12 G:4 D7:4 G:8" }],
  ];
  const NOME_NOTA = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midiDe = s => { const r = /^([A-G])(#|b)?(-?\d)$/.exec(s); return r ? NOME_NOTA[r[1]] + (r[2] === "#" ? 1 : r[2] === "b" ? -1 : 0) + (+r[3] + 1) * 12 : null; };
  const acordeDe = s => { const r = /^([A-G])(#|b)?(.*)$/.exec(s), q = r[3] === "" ? "M" : r[3]; return ac(NOME_NOTA[r[1]] + (r[2] === "#" ? 1 : r[2] === "b" ? -1 : 0), QUAL[q] ? q : "M"); };
  function montarNatal(v) {   // transforma as notas e os acordes numa "partitura" passo a passo (1 passo = 1 semicolcheia)
    const notas = [], acordes = []; let p = 0;
    v.mel.trim().split(/\s+/).forEach(tk => { const [n, d] = tk.split(":"); const m = n === "r" ? null : midiDe(n); if (m != null) notas[p] = { m, d: +d }; p += +d; });
    const total = p; p = 0;
    v.ac.trim().split(/\s+/).forEach(tk => { const [n, d] = tk.split(":"); const A = acordeDe(n); for (let k = 0; k < +d; k++) acordes[p + k] = { A, ini: k === 0, d: +d, nome: n }; p += +d; });
    return { notas, acordes, total, totalAc: p };
  }
  NATAIS.forEach(([nome, v], i) => { v.part = montarNatal(v); ESTILOS["natal" + (i + 1)] = { nome: "🎄 " + nome, bpm: v.bpm, acordes: [ac(0, "M")], melo: [72], v, toca: "natalV" }; });
  let estilo = ESTILOS[lerLS("portal:musica:estilo", "animada")] ? lerLS("portal:musica:estilo", "animada") : "animada";
  const E = () => ESTILOS[estilo];
  /* 🔀 MODOS (20/11/2026, pedido do professor): manual (sempre a mesma) · aleatório misto (alterna 1 pagode e 1 de 8 bits)
     · aleatório só pagodinho · aleatório só 8 bits. No aleatório, troca a cada X MINUTOS DE USO, escolhidos no painel (padrão 5; era 1 hora até 25/11/2026): o relógio só anda enquanto
     a música está ligada no painel (computador desligado ou portal fechado não conta). */
  const GRUPO = { pagode: Object.keys(ESTILOS).filter(k => /^pagode\d+$/.test(k)), oito: Object.keys(ESTILOS).filter(k => /^oito\d+$/.test(k)), lofi: Object.keys(ESTILOS).filter(k => /^lofi\d+$/.test(k)), natal: Object.keys(ESTILOS).filter(k => /^natal\d+$/.test(k)) };
  /* 🔀 20/11/2026 (2º pedido): o aleatório também com os OUTROS estilos, e uma variante de cada estilo tocando EM DUPLA com
     cada um dos outros (todas as duplas possíveis), além de "todos os estilos" e "um estilo só". */
  const FAM = { pagode: { nome: "🥁 Pagodinho", L: [...GRUPO.pagode, "pagodinho"] }, oito: { nome: "👾 8 bits", L: [...GRUPO.oito, "oitobits"] },
    animada: { nome: "🎉 Animada", L: ["animada"] }, lofi: { nome: "☕ Lo-fi", L: [...GRUPO.lofi, "lofi"] }, tv: { nome: "📺 Programa de TV", L: ["tv"] },
    natal: { nome: "🎄 Natal", L: GRUPO.natal } };   // 🎄 01/12/2026: mais uma família, sem ligação com data (o professor escolhe)
  const FK = Object.keys(FAM);
  const famDe = k => FK.find(f => FAM[f].L.includes(k));
  const MODOS = { nenhuma: "🔇 Nenhuma música (só os efeitos sonoros)", manual: "✋ Manual: sempre a que eu escolher", todos: "🔀 Aleatório: todos os estilos, um de cada vez" };
  const DUPLAS = [], SOS = [];
  FK.forEach((a, x) => FK.slice(x + 1).forEach(b => { const k = "par:" + a + "+" + b; MODOS[k] = `🔀 ${FAM[a].nome} + ${FAM[b].nome}`; DUPLAS.push(k); }));
  FK.forEach(a => { const k = "so:" + a; MODOS[k] = `🔀 Só ${FAM[a].nome}`; SOS.push(k); });
  /* ▶️ PLAYLISTS (01/12/2026, pedido do professor): músicas escolhidas que tocam EM ORDEM, uma depois da outra, e dão a volta.
     Cada música toca pelo menos 1 minuto e só passa para a próxima quando termina a volta dela (nunca corta no meio).
     Aqui o ⏱️ "trocar a cada" não vale. Para criar outra playlist, é só acrescentar uma linha em PLAYLISTS. */
  const PLAYLISTS = { natalAnimado: { nome: "🎄 Natal animado", L: ["natal2", "natal4", "natal6", "natal9", "natal3"] } };
  const LISTAS = [], MIN_LISTA = 60;
  Object.keys(PLAYLISTS).forEach(a => { const k = "lista:" + a; MODOS[k] = `▶️ Playlist ${PLAYLISTS[a].nome} (${PLAYLISTS[a].L.length} músicas, em ordem)`; LISTAS.push(k); });
  const listaDoModo = m => m.startsWith("lista:") && PLAYLISTS[m.slice(6)] ? PLAYLISTS[m.slice(6)].L : null;
  const ANTIGO = { misto: "par:pagode+oito", pagode: "so:pagode", oito: "so:oito" };
  const famsDoModo = m => m === "todos" ? FK : m.startsWith("par:") ? m.slice(4).split("+") : m.startsWith("so:") ? [m.slice(3)] : [];
  /* ⏱️ 25/11/2026 (pedido do professor): no aleatório, troca a cada X MINUTOS de uso. Padrão: 5 min (era 10; antes, 1 hora).
     O próprio professor escolhe o tempo no painel da música (⏱️ Trocar a cada…), e fica memorizado neste computador. */
  const TEMPOS = [1, 2, 3, 5, 10, 15, 20, 30, 60];
  let trocaMin = +lerLS("portal:musica:troca", 5) || 5; if (!TEMPOS.includes(trocaMin)) trocaMin = 5;
  let HORA = trocaMin * 60000;
  const txtTempo = m => m === 60 ? "1 hora" : m + (m === 1 ? " minuto" : " minutos");
  function mudarTempo(m) { m = +m; if (!TEMPOS.includes(m)) return; trocaMin = m; HORA = m * 60000; gravarLS("portal:musica:troca", String(m)); if (usado >= HORA) usado = HORA - 1000; }
  let modo = lerLS("portal:musica:modo", "manual"); modo = ANTIGO[modo] || modo; if (!MODOS[modo] || modo === "nenhuma") modo = "manual";
  let usado = +lerLS("portal:musica:usado", 0) || 0, ultTick = 0, ultGrava = 0;
  function sortearDe(fam, fora) { const L = FAM[fam].L.filter(k => k !== fora); return L.length ? L[Math.floor(Math.random() * L.length)] : FAM[fam].L[0]; }
  function proximaAleatoria() {   // passa para o PRÓXIMO estilo da lista do modo (revezando) e sorteia uma música dele
    const F = famsDoModo(modo); if (!F.length) return estilo;
    const i = F.indexOf(famDe(estilo)); return sortearDe(F[(i + 1) % F.length], estilo);
  }
  function contarUso(tocandoMesmo) {   // chamado 4× por segundo: soma o tempo de uso e troca de música depois do tempo escolhido
    const ag = Date.now(), dt = ultTick ? Math.min(2000, ag - ultTick) : 0; ultTick = ag;
    if (modo === "manual" || listaDoModo(modo) || !tocandoMesmo) return;   // ▶️ a playlist troca sozinha no fim de cada música (em agendar)
    usado += dt;
    if (usado >= HORA) { usado = 0; trocarEstilo(proximaAleatoria()); pintar(true); }
    if (ag - ultGrava > 5000) { ultGrava = ag; gravarLS("portal:musica:usado", String(Math.round(usado))); }
  }
  function mudarModo(m) {
    m = ANTIGO[m] || m; if (!MODOS[m]) return;
    if (m === "nenhuma") { ligada = false; gravarLS("portal:musica", "0"); return; }   // os efeitos (roleta, pódio…) continuam
    if (!ligada) { ligada = true; gravarLS("portal:musica", "1"); }
    modo = m; gravarLS("portal:musica:modo", m); usado = 0; gravarLS("portal:musica:usado", "0");
    const F = famsDoModo(m); if (F.length && !F.includes(famDe(estilo))) trocarEstilo(sortearDe(F[0]));
    const L = listaDoModo(m); if (L) trocarEstilo(L[0]);   // ▶️ playlist começa sempre pela 1ª música
  }
  const semi = () => 15 / E().bpm;                                // duração de uma semicolcheia (s)
  let passo = 0, motivo = [];
  function montar() {
    if (ctx) return true;
    const c = P.sons && P.sons.ctx ? P.sons.ctx() : null; if (!c) return false;
    ligarNos(c); return true;
  }
  function ligarNos(c) {   // monta a "mesa de som" (também usada para gravar as amostras)
    ctx = c; mestre = ctx.createGain(); mestre.gain.value = 0;
    abafo = ctx.createGain(); abafo.gain.value = 1;
    filtro = ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 4200;
    eco = ctx.createDelay(1.5); eco.delayTime.value = 0.4; const fb = ctx.createGain(); fb.gain.value = 0.22; const ecoV = ctx.createGain(); ecoV.gain.value = 0.25;
    eco.connect(fb).connect(eco); eco.connect(ecoV).connect(filtro);
    filtro.connect(mestre).connect(abafo).connect(ctx.destination);
  }
  const ganho = () => Math.pow(Math.max(0, Math.min(100, vol)) / 100, 2) * 0.9;
  function toque(m, t, d, v, tipo, comEco, ataque) {     // nota curta
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || "triangle"; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (ataque || 0.012)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(filtro); if (comEco) g.connect(eco); o.start(t); o.stop(t + d + 0.05);
  }
  function metal(m, t, d, v) {   // "metais" de programa de auditório: duas ondas dente-de-serra levemente desafinadas, abafadas
    [-6, 6].forEach(dt => { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = "sawtooth"; o.frequency.value = hz(m); o.detune.value = dt;
      f.type = "lowpass"; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.05); f.frequency.exponentialRampToValueAtTime(1200, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(f).connect(g).connect(filtro); o.start(t); o.stop(t + d + 0.05); });
  }
  function ruido(t, v, dur, corte, tipo) {
    const n = Math.floor(ctx.sampleRate * (dur || 0.05)), bf = ctx.createBuffer(1, n, ctx.sampleRate), d = bf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = bf; f.type = tipo || "highpass"; f.frequency.value = corte || 6000; g.gain.value = v;
    s.connect(f).connect(g).connect(filtro); s.start(t);
  }
  const chocalho = (t, v) => ruido(t, v, 0.05, 6000);
  function bumbo(t, v, de, ate) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
    o.frequency.setValueAtTime(de || 140, t); o.frequency.exponentialRampToValueAtTime(ate || 48, t + 0.12);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22); o.connect(g).connect(filtro); o.start(t); o.stop(t + 0.25);
  }
  /* 🎄 timbres do Natal: sininho (glockenspiel), celesta e caixinha de música, montados com "parciais" (frequências que
     soam juntas, como num sino de verdade); os guizos são vários chiadinhos agudos quase juntos. Vão direto para o volume
     geral (sem o filtro que abafa os agudos), para o brilho dos sinos aparecer. */
  const TIMBRE = { glock: [[1, 1, 1], [2.756, 0.22, 0.18], [5.404, 0.07, 0.08]], celesta: [[1, 1, 1], [2, 0.3, 0.45], [3, 0.08, 0.2]], caixinha: [[1, 1, 1], [2, 0.16, 0.35], [4.2, 0.12, 0.07]] };
  function natalNota(tipo, m, t, dur, vv) {
    const P0 = TIMBRE[tipo] || TIMBRE.glock, f = hz(m + 12), dec = Math.min(1.8, Math.max(0.5, dur * (tipo === "caixinha" ? 1.3 : 1.6))), v = vv || 0.075;
    P0.forEach(([r, a, fr]) => { if (f * r > 16000) return; const o = ctx.createOscillator(), gg = ctx.createGain(); o.type = "sine"; o.frequency.value = f * r;
      const d = dec * fr; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(v * a, t + 0.004); gg.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(gg); gg.connect(mestre); if (r === 1) gg.connect(eco); o.start(t); o.stop(t + d + 0.05); });
  }
  let ruidoG = null;
  function guizo(t, v) {
    if (!ruidoG || ruidoG.c !== ctx) { const n = Math.floor(ctx.sampleRate * 0.06), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); ruidoG = { c: ctx, b }; }
    for (let k = 0; k < 3; k++) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = ruidoG.b;
      f.type = "bandpass"; f.frequency.value = 6200 + Math.random() * 2600; f.Q.value = 2.5; g.gain.value = v * (1 - k * 0.28) * 1.6;
      s.connect(f).connect(g).connect(mestre); s.start(t + k * 0.012 + Math.random() * 0.004); }
  }
  function novoMotivo(n) {   // pedacinho de melodia que muda sozinho (pausas + passos pela escala do estilo)
    const M = E().melo; let i = Math.floor(Math.random() * 3); motivo = [];
    for (let k = 0; k < (n || 8); k++) { if (Math.random() < 0.42) { motivo.push(null); continue; } i = Math.max(0, Math.min(M.length - 1, i + [-1, 1, 1, 2, -2][Math.floor(Math.random() * 5)])); motivo.push(M[i]); }
  }
  // cada estilo diz o que toca em cada semicolcheia s (0 a 15) do compasso
  const TOCA = {
    animada(s, t, A, barra) {
      if (s % 2) return; const naBarra = s / 2;
      if (naBarra === 0 && (barra % 2 === 0 || !motivo.length)) novoMotivo(8);
      if (naBarra % 2 === 0) { const b = naBarra / 2; toque(A.b + (b % 2 ? 12 : 0), t, 0.28, 0.16, "triangle"); if (b === 0 || b === 2) bumbo(t, 0.22); chocalho(t, 0.035); }
      else { A.n.forEach(m => toque(m, t, 0.16, 0.045, "square")); chocalho(t, 0.06); }
      const nota = motivo[naBarra]; if (nota && barra % 8 < 6) toque(nota, t, 0.22, 0.06, "sine", true);
    },
    pagodinho(s, t, A, barra) {   // pandeiro em todas as semicolcheias, surdo no 2º tempo, cavaquinho sincopado, baixo de 7 cordas
      if (s === 0 && barra % 2 === 0) novoMotivo(8);
      ruido(t, [0.07, 0.03, 0.045, 0.03][s % 4], 0.04, 5000);                                      // pandeiro (platinelas)
      if (s % 4 === 0) ruido(t, 0.05, 0.08, 700, "lowpass");                                       // pandeiro (pele)
      if (s === 8) bumbo(t, 0.26, 95, 50); if (s === 0 || s === 14) bumbo(t, 0.1, 90, 55);         // surdo
      if ([0, 3, 6, 10, 12].includes(s)) A.n.forEach(m => toque(m, t, 0.1, 0.04, "square"));      // cavaquinho
      if ([0, 6, 8, 14].includes(s)) toque(A.b + (s === 6 ? 7 : s === 14 ? 4 : s === 8 ? 12 : 0), t, 0.3, 0.15, "triangle");
      const nota = s % 2 ? null : motivo[s / 2]; if (nota && barra % 4 < 3) toque(nota, t, 0.2, 0.05, "triangle", true);
    },
    pagodeV(s, t, A, barra) {     // as 10 versões de pagodinho (os detalhes vêm de E().v)
      const v = E().v;
      if (s === 0 && barra % 2 === 0) novoMotivo(8);
      ruido(t, [0.07, 0.03, 0.045, 0.03][s % 4], 0.04, 5000);                                      // pandeiro (platinelas)
      if (s % 4 === 0) ruido(t, 0.05, 0.08, 700, "lowpass");                                       // pandeiro (pele)
      v.surdo.forEach(k => { if (s === k) bumbo(t, k === 8 ? 0.26 : 0.16, 95, 50); });
      if (v.surdo.length && (s === 0 || s === 14) && !v.surdo.includes(s)) bumbo(t, 0.09, 90, 55);
      if (v.tanta && [0, 3, 8, 11, 14].includes(s)) bumbo(t, s === 8 ? 0.24 : 0.12, s % 2 ? 160 : 120, 70); // tantã
      if (v.repique && s % 2 === 0 && barra % 2) ruido(t, 0.04, 0.05, 2500, "bandpass");
      if (v.palmas && (s === 4 || s === 12)) { ruido(t, 0.07, 0.06, 1500, "bandpass"); ruido(t + 0.012, 0.05, 0.06, 1100, "bandpass"); }
      if (v.cav.includes(s)) A.n.forEach(m => v.banjo ? toque(m + 12, t, 0.08, 0.035, "square") : toque(m, t, 0.1, 0.04, "square"));
      if (v.pad && s === 0) A.n.forEach(m => toque(m, t, semi() * 15, 0.025, "sine", false, 0.2));
      const B = { roda: [[0, 0], [6, 7], [8, 12], [14, 4]], partido: [[0, 0], [3, 7], [6, 12], [8, 0], [11, 7], [14, 4]], longo: [[0, 0], [8, 7]], bossa: [[0, 0], [6, 7], [8, 7], [14, 0]], rock: [[0, 0], [3, 0], [6, 12], [10, 7], [12, 10], [14, 12]] }[v.baixo] || [];
      B.forEach(([k, iv]) => { if (s === k) toque(A.b + iv, t, v.baixo === "longo" ? 0.7 : 0.3, 0.15, "triangle"); });
      const nota = s % 2 ? null : motivo[s / 2]; if (nota && barra % 4 < v.melBarras) toque(nota, t, v.flauta ? 0.35 : 0.2, v.flauta ? 0.06 : 0.05, v.mel, true, v.flauta ? 0.03 : 0.012);
    },
    natalV(s, t, A0, barra) {      // 🎄 os 10 clássicos de Natal (a "partitura" vem de E().v.part)
      const v = E().v, Pt = v.part, sm = semi(), g = barra * 16 + s, volta = Math.floor(g / Pt.total), p = g % Pt.total, pb = p % v.comp, bt = v.beat || 4;
      const ci = Pt.acordes[p], A = ci ? ci.A : A0, n = Pt.notas[p];
      if (n) natalNota(v.inst[volta % v.inst.length], n.m, t, n.d * sm);                          // a melodia
      const bx = (iv, d, vv) => toque(A.b + iv, t, d, vv || 0.13, "triangle", false, 0.02);        // baixo suave
      const stab = (d, vv, tipo) => A.n.forEach(m => toque(m, t, d, vv, tipo || "triangle", false, 0.01));
      if (v.acomp === "polca") { if (pb % 8 === 0) bx(pb % 16 ? 7 : 0, sm * 3); if (pb % 8 === 4) stab(sm * 1.6, 0.026); }
      if (v.acomp === "valsa") { if (pb === 0) bx(0, sm * 6); if (pb === 4 || pb === 8) stab(sm * 1.8, 0.022, "sine"); }
      if (v.acomp === "marcha") { if (pb % 4 === 0) bx((pb / 4) % 2 ? 7 : 0, sm * 2.5); if (pb % 4 === 2) stab(sm * 1.2, 0.02); }
      if (v.acomp === "harpa") {
        if (pb % 2 === 0) { const T = [...A.n, A.n[0] + 12, A.n[1] + 12]; toque(T[(pb / 2) % T.length], t, sm * 7, 0.026, "sine", true, 0.006); }
        if (pb === 0 || (ci && ci.ini)) toque(A.b, t, sm * bt * 2, 0.12, "sine", false, 0.05);
      }
      if (v.acomp === "hino" && ci && ci.ini) { A.n.forEach(m => toque(m, t, ci.d * sm, 0.02, "triangle", false, 0.18)); toque(A.b, t, ci.d * sm, 0.12, "sine", false, 0.06); }
      if (v.guizos === 2 && pb % 2 === 0) guizo(t, pb % 4 === 0 ? 0.05 : 0.03);                    // guizos (sleigh bells)
      if (v.guizos === 1 && pb % bt === 0) guizo(t, pb === 0 ? 0.04 : 0.028);
      if (v.bumbo && (pb === 0 || (v.comp === 16 && pb === 8))) bumbo(t, 0.13, 120, 50);
      if (v.sino && pb === 0 && barra % 2 === 0) natalNota("glock", A.n[A.n.length - 1] + 12, t, sm * 8, 0.022);  // sininho no 1º tempo
    },
    oitoV(s, t, A, barra) {        // as 10 versões de 8 bits (os detalhes vêm de E().v)
      const v = E().v; if (v.balanco && s % 2) t += semi() * 0.2;
      if (s === 0 && barra % 2 === 0) novoMotivo(8);
      const nt = [...A.n, A.n[0] + 12], ORD = { sobe: [0, 1, 2, 3], desce: [3, 2, 1, 0], sobedesce: [0, 1, 2, 3, 2, 1], quebrado: [0, 2, 1, 3] }[v.arp];
      if (!v.arpLento || s % 2 === 0) { const k = v.arpLento ? s / 2 : s; toque(nt[ORD[k % ORD.length]] + v.arpOit - 12, t, v.arpLento ? 0.16 : 0.07, 0.03, v.arpTipo, v.eco); }
      const BX = { oitava: [[0, 0], [2, 12], [4, 0], [6, 12], [8, 0], [10, 12], [12, 0], [14, 12]], oito: [[0, 0], [2, 0], [4, 0], [6, 0], [8, 0], [10, 0], [12, 0], [14, 0]], pulso: [[0, 0], [3, 0], [6, 0], [8, 7], [11, 7], [14, 12]], lento: [[0, 0], [8, 7]] }[v.baixo];
      BX.forEach(([k, iv]) => { if (s === k) toque(A.b + 12 + iv, t, v.baixo === "lento" ? 0.6 : 0.12, 0.14, "triangle"); });
      if (v.kick.includes(s)) bumbo(t, 0.2, 160, 50);
      if (v.caixa.includes(s)) ruido(t, 0.07, 0.07, 2500);
      if (s % v.chimbal === 0) ruido(t, 0.02, 0.02, 9000);
      if (v.palmas && (s === 4 || s === 12)) ruido(t + 0.01, 0.05, 0.05, 1400, "bandpass");
      if (v.pad && s === 0) A.n.forEach(m => toque(m, t, semi() * 15, 0.02, "sawtooth", false, 0.3));
      const nota = s % 2 ? null : motivo[s / 2]; if (nota && barra % 8 < v.melBarras) toque(nota, t, v.curto ? 0.08 : 0.15, 0.05, v.lead, v.eco);
    },
    lofiV(s, t, A, barra) {        // as 10 versões de lo-fi (os detalhes vêm de E().v)
      const v = E().v; t += s % 2 ? semi() * v.sw : 0;                                             // balanço (swing)
      if (s === 0) { novoMotivo(8); A.n.forEach((m, k) => toque(m, t + k * v.strum, v.sust, 0.045, v.piano, false, 0.04)); }
      if (v.comp.includes(s)) A.n.slice(1).forEach(m => toque(m, t, 0.9, 0.026, v.piano, false, 0.04));
      if (v.kick.includes(s)) bumbo(t, 0.17, 105, 45);
      if (v.caixa.includes(s)) ruido(t, 0.042, 0.12, 1800, "bandpass");                            // caixa abafada
      if (s % v.hat === 0) ruido(t, 0.013, 0.03, 8000);
      if (v.vinil && s % 4 === 1) ruido(t, 0.006, 0.02, 3500);                                     // chiado de disco
      if (v.chuva && s % 2 === 0) ruido(t, 0.009, 0.25, 1200, "lowpass");                          // chuvinha
      if (v.pad && s === 0) A.n.forEach(m => toque(m - 12, t, semi() * 15, 0.016, "triangle", false, 0.5));
      v.baixo.forEach(([k, iv]) => { if (s === k) toque(A.b + iv, t, v.bxDur || 1.1, 0.12, "sine"); });
      const nota = s % 2 ? null : motivo[s / 2]; if (nota && barra % 4 >= v.melDe) toque(nota, t, 0.5, 0.03, "sine", true, 0.03);
    },
    lofi(s, t, A, barra) {         // piano elétrico macio, batida preguiçosa, poucas notas
      const sw = s % 2 ? semi() * 0.18 : 0; t += sw;                                               // balanço (swing)
      if (s === 0) { novoMotivo(8); A.n.forEach((m, k) => toque(m, t + k * 0.03, 2.4, 0.05, "sine", false, 0.04)); }
      if (s === 10) A.n.slice(1).forEach(m => toque(m, t, 1.1, 0.03, "sine", false, 0.04));
      if (s === 0 || s === 7 || s === 10) bumbo(t, 0.2, 110, 45);
      if (s === 4 || s === 12) ruido(t, 0.05, 0.12, 1800, "bandpass");                              // caixa abafada
      if (s % 2 === 0) ruido(t, 0.018, 0.03, 8000);
      if (s === 0 || s === 8) toque(A.b, t, 1.2, 0.13, "sine");
      const nota = s % 2 ? null : motivo[s / 2]; if (nota && barra % 4 >= 2) toque(nota, t, 0.5, 0.035, "sine", true, 0.03);
    },
    tv(s, t, A, barra) {           // auditório: metais em "pá-pá-pá", palmas no 2 e no 4, baixo em oitavas
      if (s === 0 && barra % 2 === 0) novoMotivo(8);
      if (s % 4 === 0) bumbo(t, 0.22);
      if (s === 4 || s === 12) { ruido(t, 0.09, 0.06, 1500, "bandpass"); ruido(t + 0.012, 0.07, 0.06, 1100, "bandpass"); }   // palmas
      if (s % 2 === 0) ruido(t, 0.03, 0.03, 8000);
      if (s % 2 === 0) toque(A.b + (s % 4 ? 12 : 0), t, 0.18, 0.14, "triangle");
      if ([0, 3, 6].includes(s) && barra % 2 === 0) A.n.forEach(m => metal(m, t, 0.16, 0.03));
      if (s === 14 && barra % 4 === 3) A.n.forEach(m => metal(m + 12, t, 0.3, 0.025));
      const nota = s % 2 ? null : motivo[s / 2]; if (nota && barra % 2) toque(nota, t, 0.16, 0.05, "square", true);
    },
    oitobits(s, t, A, barra) {     // videogame antigo: arpejo rápido, baixo triangular, "chiado" de bateria
      if (s === 0 && barra % 2 === 0) novoMotivo(8);
      const arp = [...A.n, A.n[0] + 12]; toque(arp[s % 4] + 12, t, 0.07, 0.03, "square");
      if (s % 4 === 0) toque(A.b + 12, t, 0.2, 0.15, "triangle"); if (s % 4 === 2) toque(A.b + 24, t, 0.1, 0.1, "triangle");
      if (s % 8 === 4) ruido(t, 0.07, 0.07, 2500); if (s % 2 === 0) ruido(t, 0.02, 0.02, 9000);
      const nota = s % 2 ? null : motivo[s / 2]; if (nota && barra % 8 < 6) toque(nota, t, 0.14, 0.05, "square");
    },
  };
  function agendar(ate) {
    if (!ctx || !tocando) return;
    if (prox < ctx.currentTime) prox = ctx.currentTime + 0.1;
    const lim = ate != null ? ate : ctx.currentTime + 1.5;
    while (prox < lim) {
      const L = listaDoModo(modo), vt = L && E().v && E().v.part ? E().v.part.total : 64;   // ▶️ playlist: no fim da volta (depois de 1 min), passa para a próxima
      if (L && passo > 0 && passo % vt === 0 && passo * semi() >= MIN_LISTA) {
        const i = L.indexOf(estilo); estilo = L[(i + 1) % L.length]; gravarLS("portal:musica:estilo", estilo); passo = 0; motivo = []; prox += 0.6; setTimeout(() => pintar(true), 0);
      }
      const s = passo % 16, barra = Math.floor(passo / 16), A = E().acordes[barra % E().acordes.length];
      try { TOCA[E().toca || estilo](s, prox, A, barra); } catch (e) {}
      prox += semi(); passo++;
    }
  }
  /* 🎧 grava uns segundos de um estilo num arquivo de som (para o professor comparar os estilos) */
  async function renderizar(qual, seg) {
    const salvo = { ctx, mestre, abafo, filtro, eco, estilo, prox, passo, tocando, motivo };
    const off = new OfflineAudioContext(2, Math.ceil(44100 * seg), 44100);
    ligarNos(off); mestre.gain.value = 0.6; estilo = qual; prox = 0.05; passo = 0; motivo = []; tocando = true;
    agendar(seg - 0.6);
    ({ ctx, mestre, abafo, filtro, eco, estilo, prox, passo, tocando, motivo } = salvo);
    return off.startRendering();
  }
  /* ---------- quando abaixar: vídeo tocando, vídeo em outra aba, festa da roleta/pódio ---------- */
  const ytTocando = new Set();
  // avisa as outras janelas deste computador (a aba dona da música ouve pelo evento "storage")
  function avisarCalar(ms) { const ate = Date.now() + ms; if ((+lerLS("portal:musica:calar", 0) || 0) < ate - 400) gravarLS("portal:musica:calar", String(ate)); }
  setInterval(() => { limparYt(); if (ytTocando.size > 0) avisarCalar(1500); }, 1000);
  addEventListener("storage", e => { if (e.key === "portal:musica:calar") { aplicar(); setTimeout(aplicar, Math.max(0, (+e.newValue || 0) - Date.now()) + 80); } });
  addEventListener("message", e => {
    if (!/youtube(-nocookie)?\.com$/.test((e.origin || "").replace(/^https?:\/\/(www\.)?/, ""))) return;
    let d = e.data; try { d = typeof d === "string" ? JSON.parse(d) : d; } catch (x) { return; }
    const st = d && (d.event === "onStateChange" ? d.info : d.info && d.info.playerState);
    if (st == null) return; const src = e.source;
    if (st === 1 || st === 3) ytTocando.add(src); else ytTocando.delete(src);
    aplicar();
  });
  // pede ao YouTube para avisar quando o vídeo toca/pausa (vale para os vídeos com enablejsapi=1)
  setInterval(() => { document.querySelectorAll('iframe[src*="youtube"]').forEach(f => { if (!/enablejsapi=1/.test(f.src) || /widgetid=/.test(f.src) || f.id || f.dataset.ytApi || !f.contentWindow) return;   // 🩺 23/11/2026: player criado pela API (vídeo em sincronia, telão) já avisa sozinho; mandar "listening" de novo trocava o canal dele e o vídeo travava preto, sem play/pausa
    try { f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: f.dataset.ytId || (f.dataset.ytId = Math.random().toString(36).slice(2)), channel: "widget" }), "*"); } catch (e) {} }); }, 2000);
  // 🩺 23/11/2026: player que já saiu da tela (vídeo encerrado, telão que mudou de fase) não conta mais como "vídeo tocando"
  const limparYt = () => { if (!ytTocando.size) return; const vivos = new Set([...document.querySelectorAll("iframe")].map(f => f.contentWindow)); [...ytTocando].forEach(w => { if (!vivos.has(w)) ytTocando.delete(w); }); };
  const videoAtivo = () => { limparYt(); const a = document.activeElement; return ytTocando.size > 0 || !!(a && a.tagName === "IFRAME" && /youtube/.test(a.src || "")) || document.hidden; };
  function aplicar() {
    // 🔇 23/11/2026: efeito ou vídeo em OUTRA janela (placar/telão no projetor) também abaixa a música, que toca numa aba só
    limparYt(); if (ytTocando.size > 0) avisarCalar(1500);
    if (!ctx || !mestre) return;
    const outra = +lerLS("portal:musica:calar", 0) || 0;
    const deveTocar = ligada && ehProf() && souDono(), calar = !deveTocar || videoAtivo() || Date.now() < abafarAte || Date.now() < outra;
    const agora = ctx.currentTime;
    mestre.gain.cancelScheduledValues(agora); mestre.gain.setTargetAtTime(deveTocar ? ganho() : 0, agora, 0.3);
    abafo.gain.cancelScheduledValues(agora); abafo.gain.setTargetAtTime(calar ? 0 : 1, agora, calar ? 0.12 : 0.9);
    if (deveTocar && !tocando) { tocando = true; prox = 0; agendar(); }
    if (!deveTocar && tocando) tocando = false;
    pintar();
  }
  function iniciar() {
    if (!montar()) return;
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    clearInterval(iv); iv = setInterval(() => { agendar(); aplicar(); contarUso(ligada && ehProf() && ctx && ctx.state === "running" && !document.hidden); }, 250);
    aplicar();
  }
  // o navegador só deixa tocar som depois de um clique: o primeiro clique em qualquer lugar liga a música
  ["pointerdown", "keydown"].forEach(t => addEventListener(t, () => { if (ehProf()) iniciar(); }, { capture: true, passive: true }));
  document.addEventListener("visibilitychange", aplicar);
  addEventListener("hashchange", () => { aplicar(); pintar(); });
  addEventListener("focus", aplicar); addEventListener("blur", () => setTimeout(aplicar, 50));

  /* ---------- botão 🎵 (só no computador do professor) ---------- */
  let ui = null, aberto = false;
  /* 🎛️ Janela da música (20/11/2026, pedido do professor): abre compacta, com cada opção escondida (Volume, Modo, Música);
     clicando no título, ela abre (uma de cada vez). Cada título já mostra o que está escolhido. */
  const OUTROS = () => Object.keys(ESTILOS).filter(k => !GRUPO.pagode.includes(k) && !GRUPO.oito.includes(k) && !GRUPO.lofi.includes(k) && !GRUPO.natal.includes(k));
  const opc = (tipo, k, txt) => `<button type="button" class="mus-op" data-${tipo}="${k}">${txt}</button>`;
  function pintar(forcar) {
    if (!ehProf()) { if (ui) { ui.remove(); ui = null; } return; }
    if (!ui || !ui.isConnected) {
      ui = document.createElement("div"); ui.className = "mus-ui";
      ui.innerHTML = `<button type="button" class="mus-bt" title="Música ambiente (mantém a caixinha de som acordada)"></button>
        <div class="mus-pn" hidden><p class="mus-tit">🎵 Música ambiente</p><p class="mus-sub">Bem baixinha, só para a caixinha de som não desligar sozinha.</p>
          <p class="mus-agora"></p>
          <button type="button" class="mus-liga"></button>
          <details class="mus-sec" data-s="vol"><summary>🔊 Volume: <b class="mus-r-vol"></b></summary>
            <label class="mus-vol"><input type="range" min="0" max="100" step="1" list="mus-marcas" aria-label="Volume da música ambiente"><output></output></label>
            <datalist id="mus-marcas"><option value="${AMB}" label="ambiente"></option></datalist>
            <div class="mus-regua" aria-hidden="true"><span style="left:${AMB}%">▲ ambiente</span></div>
            <button type="button" class="mus-amb">↺ Voltar ao volume ambiente</button></details>
          <details class="mus-sec" data-s="modo"><summary>🔀 Modo: <b class="mus-r-modo"></b></summary>
            <div class="mus-lista">${["nenhuma", "manual", "todos"].map(k => opc("m", k, MODOS[k])).join("")}
              <p class="mus-gr">🔀 Aleatório em dupla (revezando os dois)</p>${DUPLAS.map(k => opc("m", k, MODOS[k])).join("")}
              <p class="mus-gr">🔀 Aleatório com um estilo só</p>${SOS.map(k => opc("m", k, MODOS[k])).join("")}
              <p class="mus-gr">▶️ Playlists (em ordem, uma depois da outra)</p>${LISTAS.map(k => opc("m", k, MODOS[k])).join("")}
              <p class="mus-dica">▶️ <b>Natal animado</b>: Jingle Bells → Deck the Halls → Alegria para o Mundo → God Rest Ye Merry, Gentlemen → We Wish You a Merry Christmas, e recomeça. Cada uma toca pelo menos 1 minuto e só troca quando termina (o ⏱️ “trocar a cada” não vale aqui).</p></div></details>
          <details class="mus-sec" data-s="tempo"><summary>⏱️ Trocar a cada: <b class="mus-r-tempo"></b></summary>
            <div class="mus-lista">${TEMPOS.map(m => opc("t", m, txtTempo(m))).join("")}</div>
            <p class="mus-dica">Vale para os modos 🔀 Aleatório. O tempo só conta enquanto a música está tocando.</p></details>
          <details class="mus-sec" data-s="qual"><summary>🎵 Música: <b class="mus-r-qual"></b></summary>
            <div class="mus-lista"><p class="mus-gr">🥁 Pagodinho</p>${GRUPO.pagode.map(k => opc("e", k, ESTILOS[k].nome.replace(/^🥁 /, ""))).join("")}
              <p class="mus-gr">👾 Videogame 8 bits</p>${GRUPO.oito.map(k => opc("e", k, ESTILOS[k].nome.replace(/^👾 /, ""))).join("")}
              <p class="mus-gr">☕ Lo-fi (calminhas, para a prova)</p>${GRUPO.lofi.map(k => opc("e", k, ESTILOS[k].nome.replace(/^☕ /, ""))).join("")}
              <p class="mus-gr">🎄 Natal (clássicos instrumentais)</p>${GRUPO.natal.map(k => opc("e", k, ESTILOS[k].nome.replace(/^🎄 /, ""))).join("")}
              <p class="mus-gr">🎵 Outros estilos</p>${OUTROS().map(k => opc("e", k, ESTILOS[k].nome)).join("")}</div>
            <p class="mus-dica">Escolher uma música aqui deixa no modo ✋ Manual (ela não troca).</p>
            <p class="mus-dica">🎄 <b>Natal</b>: 10 clássicos instrumentais (melodias antigas, de domínio público). Não dependem da data: entram no 🔀 Aleatório com todos, no 🔀 Só 🎄 Natal, em dupla com outro estilo ou escolhidos aqui.</p></details>
          <p class="mus-pe">Ela abaixa sozinha durante vídeos, a roleta e as comemorações, e volta depois. Fica memorizado neste computador.</p></div>`;
      document.body.appendChild(ui);
      const pn = ui.querySelector(".mus-pn"), rg = ui.querySelector("input[type=range]");
      // abre no "apertar" do mouse (o rótulo do botão muda quando a música começa, e isso fazia o clique se perder)
      const alterna = () => { aberto = !aberto; pn.hidden = !aberto; if (!aberto) pn.querySelectorAll("details[open]").forEach(d => d.open = false); iniciar(); };
      const bt0 = ui.querySelector(".mus-bt"); bt0.addEventListener("pointerdown", e => { if (e.button === 0) alterna(); }); bt0.onclick = e => { if (e.detail === 0) alterna(); };
      ui.querySelector(".mus-liga").onclick = () => { ligada = !ligada; gravarLS("portal:musica", ligada ? "1" : "0"); iniciar(); aplicar(); pintar(true); };
      rg.oninput = () => { vol = +rg.value; gravarLS("portal:musica:vol", String(vol)); if (!ligada) { ligada = true; gravarLS("portal:musica", "1"); } iniciar(); aplicar(); };
      ui.querySelector(".mus-amb").onclick = () => { vol = AMB; gravarLS("portal:musica:vol", String(vol)); iniciar(); aplicar(); pintar(true); };
      pn.querySelectorAll("details").forEach(d => d.addEventListener("toggle", () => { if (d.open) { pn.querySelectorAll("details[open]").forEach(o => { if (o !== d) o.open = false; }); const sel = d.querySelector(".mus-op.sel"); if (sel) sel.scrollIntoView({ block: "nearest" }); } }));
      pn.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mudarModo(b.dataset.m); iniciar(); aplicar(); pintar(true); });
      pn.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { mudarTempo(b.dataset.t); pintar(true); });
      pn.querySelectorAll("[data-e]").forEach(b => b.onclick = () => { trocarEstilo(b.dataset.e); if (modo !== "manual" || !ligada) mudarModo("manual"); iniciar(); aplicar(); pintar(true); });   // escolher uma música à mão = modo manual
      document.addEventListener("pointerdown", e => { if (aberto && ui && !ui.contains(e.target)) { aberto = false; pn.hidden = true; } }, true);
    }
    ui.querySelector(".mus-pn").hidden = !aberto;
    const mAtual = ligada ? modo : "nenhuma";
    ui.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("sel", b.dataset.m === mAtual));
    ui.querySelectorAll("[data-e]").forEach(b => b.classList.toggle("sel", b.dataset.e === estilo));
    ui.querySelector(".mus-r-modo").textContent = MODOS[mAtual].replace(/^\S+\s/, "");
    ui.querySelector(".mus-r-qual").textContent = ESTILOS[estilo].nome.replace(/^\S+\s/, "");
    ui.querySelectorAll("[data-t]").forEach(b => b.classList.toggle("sel", +b.dataset.t === trocaMin));
    ui.querySelector(".mus-r-tempo").textContent = txtTempo(trocaMin);
    ui.querySelector(".mus-r-vol").textContent = vol === AMB ? "ambiente (padrão)" : vol + "%";
    const falta = Math.max(0, Math.ceil((HORA - usado) / 60000));
    ui.querySelector(".mus-agora").innerHTML = !ligada ? "🔇 Sem música ambiente. Os efeitos sonoros continuam funcionando." : `▶ Tocando agora: <b>${esc(ESTILOS[estilo].nome)}</b>${modo === "manual" ? " <small>(fixa)</small>" : `<br><small>🔀 Troca daqui a ${falta} min de uso</small>`}`;
    const tocandoAgora = ligada && ctx && ctx.state === "running";
    const htmlBt = !ligada ? "🔇 <small>música desligada</small>" : tocandoAgora ? (videoAtivo() || Date.now() < abafarAte ? "🎵 <small>pausa (vídeo/festa)</small>" : `🎵 <small>${esc(ESTILOS[estilo].nome.replace(/^\S+\s/, ""))}${modo !== "manual" ? " 🔀" : ""}</small>`) : "🎵 <small>toque para ligar a música</small>";
    const bt = ui.querySelector(".mus-bt"); if (bt.dataset.h !== htmlBt) { bt.dataset.h = htmlBt; bt.innerHTML = htmlBt; }   // só troca se mudou (trocar no meio do clique faz o clique se perder)
    ui.classList.toggle("off", !ligada);
    ui.querySelector(".mus-liga").textContent = ligada ? "⏸ Desligar a música" : "▶ Ligar a música";
    const rg = ui.querySelector("input[type=range]"); if (document.activeElement !== rg) rg.value = vol;
    ui.querySelector("output").textContent = vol === AMB ? "ambiente" : vol + "%";
  }
  function trocarEstilo(k) { if (!ESTILOS[k]) return; estilo = k; gravarLS("portal:musica:estilo", k); passo = 0; motivo = []; if (ctx) prox = ctx.currentTime + 0.1; }
  /* 📝 MODO PROVA (28/11/2026): a tela da prova no projetor já escolhe sozinha o aleatório só de ☕ lo-fi; as outras músicas
     continuam no 🎵 (o professor troca quando quiser). Ao sair da tela da prova, volta a música que estava antes. */
  const ANTES = "portal:musica:antesProva";
  function entrarProva() {
    if (!lerLS(ANTES, "")) gravarLS(ANTES, JSON.stringify({ ligada, modo, estilo }));
    ligada = true; gravarLS("portal:musica", "1"); mudarModo("so:lofi");
    if (!GRUPO.lofi.includes(estilo)) trocarEstilo(GRUPO.lofi[Math.floor(Math.random() * GRUPO.lofi.length)]);
    iniciar(); aplicar(); pintar(true);
  }
  function sairProva() {
    let a = null; try { a = JSON.parse(lerLS(ANTES, "") || "null"); } catch (e) {}
    try { localStorage.removeItem(ANTES); } catch (e) {}
    if (!a) return;
    if (MODOS[a.modo]) { modo = a.modo; gravarLS("portal:musica:modo", a.modo); }
    if (ESTILOS[a.estilo]) trocarEstilo(a.estilo);
    ligada = !!a.ligada; gravarLS("portal:musica", ligada ? "1" : "0"); aplicar(); pintar(true);
  }
  P.musica = {
    mudarModo, entrarProva, sairProva, get modo() { return modo; },
    estilos: Object.fromEntries(Object.entries(ESTILOS).map(([k, v]) => [k, v.nome])), trocarEstilo, renderizar, get estilo() { return estilo; },
    abafar(ms) { abafarAte = Math.max(abafarAte, Date.now() + (ms || 2000)); avisarCalar(ms || 2000); aplicar(); setTimeout(aplicar, (ms || 2000) + 60); },
    get ligada() { return ligada; }, AMB
  };
  setTimeout(pintar, 1500); setInterval(pintar, 3000);
})();

/* ============================================================================
   Xº ano · Missão N · TÍTULO — animação em código (modelo)
   MUNDO DO VÍDEO: <a metáfora única deste vídeo, nascida do assunto>
   MAPA (aprovado pelo professor em dd/mm): uma linha por cena, igual ao docs/CARDAPIO-ANIMACAO.md
   Regras: tudo marcado pela palavra (wt), nada parado, nada importante abaixo de y = 940 na tela.
   ============================================================================ */
const CENAS = [];
const HEROI = { camisa: "#8b5cf6", cabelo: "#5a2e17", tipo: "longo", enfeite: "estrela" };   // personagem fixo da série
const heroi = (x, y, s, P, t, parte, pernas) => personagem(HEROI, x, y, s, P, t, parte, pernas);

/* cena 0 — ABERTURA de Oscar: mini cena do mundo + título + problema em amarelo + nome do professor em faixa */
CENAS[0] = { chip: "",
  sons() { return [[.05, "whoosh"], [wt(0, "PALAVRA-DO-TITULO"), "festa"]]; },
  draw(t) {
    const [cx, cy, z] = camAt(t, [[0, 960, 540, 1.3], [FIMC[0], 960, 540, 1, "out"]]); aplicaCam(cx, cy, z, t);
    g.fillStyle = "#0b1a3a"; g.fillRect(-2000, -2000, 6000, 6000);
    /* … a mini cena do mundo … */
    g.setTransform(1, 0, 0, 1, 0, 0);
    palavra("PROBLEMA EM AMARELO", 960, 560, seg(t, wt(0, "PALAVRA"), wt(0, "PALAVRA") + .4), 100);
    // faixa com o nome do professor (regra da abertura)
    const kf = eout(seg(t, .4, 1)); g.save(); g.globalAlpha = kf; g.fillStyle = YEL; rr(560, 820, 800, 84, 42); g.fill(); txt("Prof. Welington Laignier", 960, 864, 46, 900, NAVY); g.restore();
  } };

/* cena k — exemplo de cena com PERSONAGEM ATUANDO (tipo "virada": problema, susto, descoberta) */
CENAS[1] = { chip: "O PROBLEMA",
  sons() { return [[INI[1] + .05, "whoosh"], [wt(1, "palavra"), "pop"]]; },
  draw(t) {
    const [cx, cy, z] = camAt(t, [[INI[1], 960, 540, 1], [wt(1, "palavra"), 1100, 420, 1.6]]); aplicaCam(cx, cy, z, t);
    g.fillStyle = "#fde9c8"; g.fillRect(-2000, -2000, 6000, 6000);
    const P = pose(t, [[INI[1], "foco"], [wt(1, "palavra") - .05, "surpresa"]]);
    heroi(1100, 700, 1, P, t);
    marca("!", 1250, 300, seg(t, wt(1, "palavra"), wt(1, "palavra") + .3), t);
  } };

iniciarVideo(CENAS);

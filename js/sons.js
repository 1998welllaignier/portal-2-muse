/* 🔊 Efeitos sonoros do placar (só no computador do professor, que tem som).
   Tudo é gerado na hora pelo navegador (Web Audio): nenhum arquivo de áudio para baixar, não pesa o site.
   O navegador só deixa tocar som depois de um clique na página: por isso o botão 🔊 no placar. */
(function () {
  const P = window.PORTAL = window.PORTAL || {};
  let ctx = null, ligado = true;
  try { ligado = localStorage.getItem("pp-som") !== "0"; } catch (e) {}
  const AC = window.AudioContext || window.webkitAudioContext;
  function c() { if (!AC) return null; if (!ctx) ctx = new AC(); return ctx; }
  const pronto = () => !!(ligado && ctx && ctx.state === "running");
  function destravar() { const x = c(); if (x && x.state !== "running") return x.resume().catch(() => {}); return Promise.resolve(); }
  function setLigado(v) { ligado = !!v; try { localStorage.setItem("pp-som", ligado ? "1" : "0"); } catch (e) {} if (ligado) destravar(); }

  // nota com envelope suave (t = segundos a partir de agora)
  function nota(freq, t, dur, vol, tipo) {
    const x = ctx, o = x.createOscillator(), g = x.createGain(), t0 = x.currentTime + t;
    o.type = tipo || "triangle"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(x.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function ruido(t, dur, vol, corte) {
    const x = ctx, n = Math.floor(x.sampleRate * dur), b = x.createBuffer(1, n, x.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain(), t0 = x.currentTime + t;
    s.buffer = b; f.type = "bandpass"; f.frequency.value = corte || 1800; g.gain.value = vol || 0.15;
    s.connect(f).connect(g).connect(x.destination); s.start(t0);
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12); // número MIDI → frequência
  const N = { C4: 261.6, E4: 329.6, G4: 392, C5: 523.3, E5: 659.3, G5: 784, C6: 1046.5, A4: 440, F4: 349.2 };

  // 🥁 rufar de tambor (suspense do pódio)
  function rufar(t, dur) { for (let s = 0; s < dur; s += 0.055) ruido(t + s, 0.06, 0.05 + 0.1 * (s / dur), 900); }
  // 🔔 ding (3º e 2º lugar aparecendo)
  function ding(t, alto) { const b = alto ? 76 : 72; [b, b + 7].forEach((m, i) => nota(hz(m), t + i * 0.07, 0.25, 0.1, "square")); }
  // 🎺 tcharam! no estilo videogame antigo (8 bits: ondas quadradas). Melodia própria, criada para o portal.
  function tcharam(t) {
    const q = 0.075, sq = (m, at, d, v) => nota(hz(m), at, d, v || 0.11, "square");
    // 1) três subidas rápidas
    let k = 0; [[55, 59, 62, 67], [64, 67, 72], [65, 69, 74]].forEach((fr, j) => { fr.forEach(m => { sq(m, t + k * q, q * 1.6); k++; }); k += j < 2 ? 1 : 0; });
    let at = t + k * q + 0.08;
    // 2) enfeite "tu-ru-rum, tu-ru-rum" (sobe um degrau a cada vez)
    [[74, 76, 78, 79], [76, 78, 79, 81]].forEach(fr => { fr.forEach((m, i) => sq(m, at + i * q, i < 3 ? q * 1.4 : 0.32, i < 3 ? 0.1 : 0.12)); [43, 50].forEach(b => nota(hz(b + (fr[0] - 74)), at + 3 * q, 0.32, 0.1, "triangle")); at += 3 * q + 0.36; });
    // 3) escadinha final + "ta-dá"
    [79, 81, 83, 84, 86].forEach((m, i) => sq(m, at + i * 0.06, 0.1, 0.09)); at += 5 * 0.06 + 0.06;
    sq(83, at, 0.12, 0.11); const fim = at + 0.16;
    // 4) acorde final longo, com tremidinho no agudo
    [67, 71, 74, 79].forEach(m => nota(hz(m), fim, 1.7, 0.08, "square"));
    for (let i = 0; i < 10; i++) sq(i % 2 ? 86 : 83, fim + i * 0.07, 0.07, 0.05);
    [43, 55].forEach(m => nota(hz(m), fim, 1.7, 0.12, "triangle"));
    ruido(fim, 0.14, 0.2, 4000); ruido(fim + 0.3, 0.1, 0.1, 5000);
    return fim + 1.7 - t;
  }
  // 🎉 estalinhos do confete
  function estalos(t, dur) { for (let i = 0; i < 26; i++) ruido(t + Math.random() * dur, 0.04, 0.12, 2500 + Math.random() * 2500); }

  // 🎵 a música ambiente (js/musica.js) abaixa sozinha enquanto um efeito toca, e volta depois
  const abafa = ms => { try { P.musica && P.musica.abafar(ms); } catch (e) {} };
  const S = {
    get ligado() { return ligado; }, pronto, destravar, setLigado, ctx: c,
    // pódio: 3º (0 s) → 2º (1,4 s) → 1º (2,8 s) → confete (3 s)
    podio() { abafa(9000); if (!pronto()) return; rufar(0, 2.75); ding(0); ding(1.4, true); const d = tcharam(2.8); estalos(3.1, d); },
    // 👑 alguém novo pegou a coroa
    coroa() { abafa(1800); if (!pronto()) return; [72, 76, 79, 84].forEach((m, i) => nota(hz(m), i * 0.06, 0.18, 0.09, "square")); },
    // 🤫 placar congelou (últimos 5 min)
    congelou() { abafa(2200); if (!pronto()) return; [69, 68, 67, 66].forEach((m, i) => nota(hz(m), i * 0.22, 0.2, 0.09, "square")); },
    teste() { abafa(3500); if (!pronto()) return; tcharam(0); estalos(0.4, 1.2); },
    // 🎡 roleta: o "clec" de cada fatia que passa no ponteiro, e a festa quando para
    clec() { abafa(1500); if (!pronto()) return; ruido(0, 0.03, 0.35, 3200); nota(hz(96), 0, 0.025, 0.05, "square"); },
    // 🥁 "tan-dam!" curtinho (≈1 s): resultado da pergunta relâmpago (23/11/2026, pedido do professor: mais curto que a comemoração do pódio)
    // 🎮 "tan-dam!" da pergunta relâmpago (23/11/2026, escolhido pelo professor: a versão 2 "videogame", ≈1,6 s):
    // escadinha 8 bits + "tan… DAM!" com brilho no agudo. Mais curto que a comemoração do pódio.
    tandam() { abafa(2600); if (!pronto()) return; const sq = (m, t, d, v) => nota(hz(m), t, d, v || 0.1, "square");
      [67, 71, 74, 79].forEach((m, i) => sq(m, i * 0.065, 0.09, 0.09));            // tu-ru-ru-rum (sobe)
      sq(74, 0.34, 0.12, 0.11); nota(hz(43), 0.34, 0.12, 0.12, "triangle"); ruido(0.34, 0.05, 0.12, 1200);   // tan…
      [79, 83, 86].forEach(m => sq(m, 0.56, 0.95, 0.07)); nota(hz(43), 0.56, 0.95, 0.13, "triangle"); ruido(0.56, 0.1, 0.18, 3800);   // DAM!
      for (let i = 0; i < 8; i++) sq(i % 2 ? 91 : 88, 0.62 + i * 0.07, 0.07, 0.04); },   // brilho no agudo
    // 🤔 "pling-plong" de atenção quando entra um slide de PERGUNTA (28/11/2026, pedido do professor: o aluno desatento percebe que mudou)
    pergunta() { abafa(1600); if (!pronto()) return; const sq = (m, t, d, v) => nota(hz(m), t, d, v || 0.09, "square");
      sq(76, 0, 0.12, 0.1); sq(83, 0.13, 0.12, 0.1); sq(88, 0.26, 0.32, 0.09); nota(hz(52), 0.26, 0.32, 0.12, "triangle"); },
    // 📝 aviso suave do modo prova (faltam 10 / 5 min): "ding… dong" macio, sem assustar quem está concentrado (28/11/2026)
    avisoProva() { abafa(3200); if (!pronto()) return; nota(hz(81), 0, 1.2, 0.07, "sine"); nota(hz(76), 0.45, 1.6, 0.07, "sine"); nota(hz(69), 0.45, 1.6, 0.04, "triangle"); },
    sorteado() { abafa(5500); if (!pronto()) return; const d = tcharam(0); estalos(0.3, d); }
  };
  P.sons = S;
})();

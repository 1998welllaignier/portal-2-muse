/* 🧪 Roteiro (30/11/2026): 📢 AVISO DA SEMANA. Faixa fixa no lobby (aluno e projetor) até o professor tocar o vídeo do aviso;
   o 🎬 Começar pelo vídeo toca primeiro o aviso e, quando ele acaba, o vídeo da aula começa sozinho; gaveta 📢 no painel. */
const { chromium } = require("playwright"); const T = require("./turma.js");
let falhas = 0; const conf = (ok, msg) => { console.log((ok ? "✅ " : "❌ ") + msg); if (!ok) falhas++; };
const espera = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  await T.semear({ "config/geral": { modoAula: true, salaEspera: true, aviso: { liga: true, ate: "2099-12-31" } } });
  const prof = await T.professor(b, "#/painel/aula/9A"); await prof.waitForTimeout(2500);
  const al = await T.aluno(b, 0); await espera(4000);
  const fx = await al.locator(".es-aviso-semana:not([hidden])").innerText().catch(() => "");
  conf(/nossa última semana/.test(fx) && /9º ano/.test(fx), "lobby do aluno (9º): faixa do aviso com o texto do 9º → " + fx);
  conf(await prof.locator('.es-gav[data-g="aviso"]').count() === 1, "painel: gaveta 📢 Aviso da semana");
  await prof.locator('.es-gav[data-g="aviso"] > summary').click(); await espera(400);
  conf(await prof.locator('[data-av="liga"].on').innerText().then(t => /Ligado ⭐/.test(t)), "padrão: ligado ⭐");
  await prof.locator(".es-prof").screenshot({ path: "/tmp/aviso-painel.png" });
  await al.screenshot({ path: "/tmp/aviso-lobby.png" });
  // 🎬 Começar pelo vídeo: primeiro o aviso
  await prof.locator('.es-aovivo[data-m="video"]').click(); await espera(9000);
  const vids = await prof.evaluate(() => (window.__ytPlayers || []).map(p => p.videoId));
  conf(vids.includes("O5RX99b9-G4"), "o 1º vídeo é o do aviso do 9º (O5RX99b9-G4) → " + vids.join(","));
  const lj = await T.loja(); conf(!!(lj["config/hoje_9A"] || {}).avisoEm, "config/hoje_9A.avisoEm gravado (o aviso já passou)");
  await espera(3000);
  conf(await al.locator(".es-aviso-semana:not([hidden])").count() === 0, "a faixa sai do lobby quando o aviso toca");
  // o aviso acaba: o vídeo da aula começa sozinho
  await prof.evaluate(() => { const p = window.__ytPlayers.find(x => x.videoId === "O5RX99b9-G4"); p.seekTo(118); p.playVideo(); });
  await espera(12000);
  const depois = await prof.evaluate(() => (window.__ytPlayers || []).map(p => [p.videoId, p.getPlayerState()]));
  conf(depois.some(([v, s]) => v !== "O5RX99b9-G4" && s === 1), "depois do aviso, o vídeo da aula começa sozinho → " + JSON.stringify(depois));
  await prof.screenshot({ path: "/tmp/aviso-video-aula.png" });
  const erros = [prof, al].flatMap(p => p.erros || []); conf(!erros.length, "sem erros de JavaScript " + JSON.stringify(erros).slice(0, 300));
  console.log(falhas ? "❌ " + falhas + " falha(s)" : "✅ Tudo certo"); await b.close(); process.exit(falhas ? 1 : 0); })();

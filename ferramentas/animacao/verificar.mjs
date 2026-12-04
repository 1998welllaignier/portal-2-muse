// 🔎 Verificador da animação em código (antes de gravar):
//   node verificar.mjs <pasta_do_video> [inicio] [fim] [passo=0.1]
// Percorre o vídeo e lista: texto da cena embaixo da LEGENDA, do SELO ou da ETIQUETA da etapa,
// texto CORTADO na borda e palavras marcadas com wt() que NÃO existem na fala (marcação errada).
// Precisa do puppeteer-core (vem com o mg-styles-15): rode a partir da pasta copiada para mg-styles-15/demos/.
import puppeteer from "puppeteer-core";
import path from "node:path";
const [pasta, a0, b0, p0] = process.argv.slice(2);
const CHROME = process.env.MG_CHROME || "/usr/bin/google-chrome";
const br = await puppeteer.launch({ executablePath: CHROME, args: ["--no-sandbox", "--allow-file-access-from-files"], headless: true });
const pg = await br.newPage(); await pg.setViewport({ width: 1920, height: 1080 });
const erros = []; pg.on("pageerror", e => erros.push(String(e)));
await pg.goto("file://" + path.resolve(pasta, "index.html")); await pg.waitForFunction("window.__ready === true", { timeout: 60000 });
const FIM = await pg.evaluate("FIM"), ini = +(a0 || 0), fim = Math.min(+(b0 || FIM), FIM), passo = +(p0 || .1);
const achados = new Map();
for (let t = ini; t < fim; t += passo) {
  const r = await pg.evaluate(async t => { await window.renderAt(t); return window.conferir(); }, t);
  for (const [tipo, s] of r) { const k = tipo + " · " + s; if (!achados.has(k)) achados.set(k, [t, t]); else achados.get(k)[1] = t; }
}
const faltou = await pg.evaluate("window.__faltou || []");
await br.close();
let n = 0, av = 0;
for (const [k, [t1, t2]] of achados) { if (k.startsWith("cortado")) { console.log(`⚠️ ${k}  (${t1.toFixed(1)}–${t2.toFixed(1)} s) — texto passando pela borda: conferir no quadro se é de propósito (câmera passeando)`); av++; continue; }
  console.log(`❌ ${k}  (${t1.toFixed(1)}–${t2.toFixed(1)} s)`); n++; }
for (const [k, w] of faltou) { console.log(`❌ palavra "${w}" não existe na fala da cena ${k} (wt marcado errado)`); n++; }
for (const e of erros) { console.log("❌ erro na página:", e); n++; }
if (av) console.log(`(${av} aviso(s) ⚠️: não reprovam, mas olhe esses quadros)`);
console.log(n ? `\n${n} problema(s) entre ${ini.toFixed(1)} e ${fim.toFixed(1)} s. Corrija antes de gravar.` : `✅ OK: nada embaixo da legenda, do selo ou da etapa; nenhuma palavra marcada errada (${ini.toFixed(1)}–${fim.toFixed(1)} s).`);
process.exit(n ? 1 : 0);

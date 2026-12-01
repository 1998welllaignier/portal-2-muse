// 🎄 Confere as 10 músicas de Natal de js/musica.js: compassos fechados, acordes do tamanho da melodia e notas dentro do acorde
// nos tempos fortes (aviso, não erro). Uso: node ferramentas/musica-natal/conferir_natal.js
const fs = require("fs"), src = fs.readFileSync(__dirname + "/../../js/musica.js", "utf8");
const pega = (de, ate) => src.slice(src.indexOf(de), src.indexOf(ate));
const codigo = pega("  const QUAL =", "  const PAGODES") + pega("  const NATAIS =", "  NATAIS.forEach") + "return { NATAIS, montarNatal, midiDe };";
const { NATAIS, montarNatal } = new Function(codigo)();
let erros = 0;
NATAIS.forEach(([nome, v], i) => {
  const P = montarNatal(v), barras = P.total / v.comp, prob = [];
  if (P.total % v.comp) prob.push(`melodia com ${P.total} passos não fecha compassos de ${v.comp}`);
  if (P.totalAc !== P.total) prob.push(`acordes (${P.totalAc}) ≠ melodia (${P.total})`);
  let p = 0; v.mel.trim().split(/\s+/).forEach(tk => { const [n, d] = tk.split(":"); if (n !== "r" && P.notas[p] == null) prob.push("nota inválida " + n); p += +d; });
  const avisos = [];
  P.notas.forEach((n, k) => { if (!n || k % (v.beat || 4)) return; const A = P.acordes[k] && P.acordes[k].A; if (!A) return;
    const pcs = [...A.n, A.b].map(m => m % 12); if (!pcs.includes(n.m % 12)) avisos.push(`c${Math.floor(k / v.comp) + 1}:${["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"][n.m % 12]}/${P.acordes[k].nome}`); });
  if (prob.length) erros++;
  console.log(`${prob.length ? "❌" : "✅"} ${i + 1}. ${nome}: ${barras} compassos, ${(P.total * 15 / v.bpm).toFixed(1)} s por volta${prob.length ? " · " + prob.join(" · ") : ""}${avisos.length ? " · (nota de passagem no tempo forte: " + avisos.join(", ") + ")" : ""}`);
});
process.exit(erros ? 1 : 0);

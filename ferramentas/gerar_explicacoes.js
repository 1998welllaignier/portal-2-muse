/* Gera dados/provas-explicacoes/<apostila>.js: a explicação (💡) de cada questão da prova, para a 🧾 correção comentada do
   📒 Boletim. Cada explicação vai EMBARALHADA com a resposta certa daquela questão (só se abre com ela), a mesma proteção
   da prova: o aluno não lê a explicação (nem descobre a resposta) abrindo o código antes da prova.
   Uso: node ferramentas/gerar_explicacoes.js /caminho/explicacoes.json   ({ "<apostila>": { "<questão>": "texto" } })
        node ferramentas/gerar_explicacoes.js --listar <apostila>        (mostra questões, resposta certa e a explicação atual) */
const fs = require("fs"), vm = require("vm"), path = require("path");
const RAIZ = path.join(__dirname, ".."), hash = require(path.join(RAIZ, "js", "prova-hash.js"));
function prova(aid) { const P = { registrarProva: (i, d) => P.d = d }; const ctx = { PORTAL: P }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(RAIZ, "dados/provas", aid + ".js"), "utf8"), ctx); return P.d; }
function atuais(aid) { const f = path.join(RAIZ, "dados/provas-explicacoes", aid + ".js"); if (!fs.existsSync(f)) return {};
  const P = { registrarExplicacoes: (i, d) => P.d = d }; const ctx = { PORTAL: P }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(f, "utf8"), ctx); return P.d || {}; }
const certa = (aid, q) => q.opcoes.find(o => hash(aid, q.id, o) === q.h);
const ks = (aid, qid, c, n) => { let s = ""; for (let k = 0; s.length < n; k++) s += hash(aid, qid + "#" + k, c); return s; };
const cifra = (aid, qid, c, txt) => { const b = Buffer.from("OK|" + txt, "utf8"), k = ks(aid, qid, c, b.length); return Buffer.from(b.map((x, i) => x ^ k.charCodeAt(i))).toString("base64"); };
const decifra = (aid, qid, c, cf) => { const b = Buffer.from(cf, "base64"), k = ks(aid, qid, c, b.length); const t = Buffer.from(b.map((x, i) => x ^ k.charCodeAt(i))).toString("utf8"); return t.startsWith("OK|") ? t.slice(3) : ""; };
if (process.argv[2] === "--listar") {
  const aid = process.argv[3], d = prova(aid), ex = atuais(aid);
  d.questoes.forEach(q => { const c = certa(aid, q); console.log(JSON.stringify({ id: q.id, m: q.m, p: q.p, opcoes: q.opcoes, certa: c, exp: ex[q.id] ? decifra(aid, q.id, c, ex[q.id]) : "", pista: ex[q.id + "#pista"] ? decifra(aid, q.id + "#pista", c, ex[q.id + "#pista"]) : "" })); });
  process.exit(0);
}
const spec = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
for (const [aid, porQ] of Object.entries(spec)) {
  const d = prova(aid), ex = atuais(aid);
  // "<questão>" = explicação (💡, depois da resposta); "<questão>#pista" = pista (🔦, antes de responder, sem entregar a resposta)
  for (const [qid, txt] of Object.entries(porQ)) { const q = d.questoes.find(x => x.id === qid.split("#")[0]); if (!q) { console.error("sem questão", aid, qid); continue; } ex[qid] = cifra(aid, qid, certa(aid, q), txt); }
  const falta = d.questoes.filter(q => !ex[q.id]).map(q => q.id), faltaP = d.questoes.filter(q => !ex[q.id + "#pista"]).map(q => q.id);
  fs.writeFileSync(path.join(RAIZ, "dados/provas-explicacoes", aid + ".js"),
    `/* Explicações da correção comentada — ${aid}. Gerado por ferramentas/gerar_explicacoes.js (não edite à mão).\n   Cada explicação só se abre com a resposta certa da questão. */\nPORTAL.registrarExplicacoes(${JSON.stringify(aid)}, ${JSON.stringify(ex)});\n`);
  console.log(aid, "explicações:", falta.length ? "faltam " + falta.join(",") : "completas", "· pistas:", faltaP.length ? "faltam " + faltaP.length : "completas");
}

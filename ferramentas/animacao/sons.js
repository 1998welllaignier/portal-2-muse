// 🔊 Lista de efeitos sonoros do vídeo (sem abrir o navegador): node sons.js <pasta_do_video> > sons.json
// Lê os <script> do index.html na ordem (arquivos e trechos) e chama window.listaSons(), que junta o sons() de cada cena.
const fs = require("fs"), vm = require("vm"), path = require("path");
const d = process.argv[2], html = fs.readFileSync(path.join(d, "index.html"), "utf8");
const nada = new Proxy(function () {}, { get: (o, k) => k === Symbol.toPrimitive ? () => 0 : nada, apply: () => nada, construct: () => nada });
const ctx = { console, Math, JSON, Set, Map, Promise, Proxy, Symbol, Number, String, Array, Object, parseFloat, isNaN };
ctx.window = ctx; ctx.document = { getElementById: () => ({ getContext: () => nada }), fonts: { load: () => new Promise(() => {}) } };
vm.createContext(ctx);
for (const m of html.matchAll(/<script(?:\s+src="([^"]+)")?\s*>([\s\S]*?)<\/script>/g))
  vm.runInContext(m[1] ? fs.readFileSync(path.join(d, m[1]), "utf8") : m[2], ctx, { filename: m[1] || "index.html" });
console.log(JSON.stringify(vm.runInContext("listaSons()", ctx)));

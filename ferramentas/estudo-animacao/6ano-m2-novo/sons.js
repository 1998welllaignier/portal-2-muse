// lê a lista de sons da página sem abrir o navegador
const fs=require('fs'),vm=require('vm');const d=process.argv[2];
const ctx={console,Math,JSON,Set,window:{},document:{getElementById:()=>({getContext:()=>new Proxy({}, {get:()=>()=>({})})}),fonts:{load:()=>Promise.resolve()}}};
ctx.window=ctx;vm.createContext(ctx);
for(const f of ['palavras.js','base.js','cenas.js'])vm.runInContext(fs.readFileSync(d+'/'+f,'utf8'),ctx);
console.log(JSON.stringify(vm.runInContext('listaSons()',ctx)));

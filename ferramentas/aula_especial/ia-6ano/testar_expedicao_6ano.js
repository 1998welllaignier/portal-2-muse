/* 🧪 Teste da 🧭 Aula Expedição (6º, "Quem inventou a IA?" · as peças perdidas) no modo 🎒 Por conta própria.
   Abre o portal de verdade (file://, sem servidor), entra como aluno de teste do 9º e percorre:
   voto do gancho → 9 estações (vídeo → plaquinha → interação, com um erro de propósito → figurinha) → voto de novo → revelação → Grande final do museu.
   Tira prints em prints-teste/. Uso: node ferramentas/aula_especial/ia-leitura-desenho/testar_expedicao.js */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "../../.."), OUT = path.join(__dirname, "prints-teste"), AID = "informatica-6ano-ia";
const BASE = process.env.PORTAL_URL || "file://" + path.join(RAIZ, "index.html");
fs.mkdirSync(OUT, { recursive: true });
const falhas = []; const ok = (c, m) => { if (!c) { falhas.push(m); console.log("❌ " + m); } else console.log("✔ " + m); };
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
  await p.route(/gstatic|youtube|ytimg|firestore|googleapis/, r => r.abort());
  const erros = []; p.on("pageerror", e => erros.push(e.message));
  await p.goto(BASE); await p.waitForFunction(() => window.PORTAL && PORTAL.montarMissao, null, { timeout: 20000 });
  await p.evaluate(() => { sessionStorage.setItem("portalJK:sessao", JSON.stringify({ serie: "6", turma: "6A", modo: "sozinho", nuvem: false, alunoIds: ["teste"], nomes: ["Aluno Teste"], apelidos: ["Teste"], avatares: [{ tipo: "f" }], entrou: 1 })); localStorage.clear(); });
  let n = 0; const foto = async nome => { n++; await p.screenshot({ path: path.join(OUT, `${String(n).padStart(2, "0")}-${nome}.png`), fullPage: false }); };
  const vai = async pid => { await p.goto(`${BASE}?v=${Date.now()}#/missao/${AID}/ae/${pid}`); await p.waitForTimeout(1500); await p.evaluate(() => document.querySelectorAll(".modal, [role=dialog]").forEach(x => { const bt = x.querySelector("button"); if (bt && !x.closest(".exp-modal")) bt.click(); })); };
  const exp = i => p.locator(".exp").nth(i);
  const ver = async sel => { const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded().catch(() => {}); return el; };
  const tirarLeitura = async () => { await p.evaluate(() => document.querySelectorAll(".atv-ler-ok").forEach(b => b.click())); await p.waitForTimeout(200); };

  // 📖 Para começar (texto curto da leitura guiada)
  await vai("comecar"); await tirarLeitura(); await foto("para-comecar"); await p.evaluate(() => window.scrollBy(0, 560)); await p.waitForTimeout(300); await foto("para-comecar-2");
  // 🎣 voto
  await vai("pratica"); await tirarLeitura();
  await (await ver(".exp-voto button")).scrollIntoViewIfNeeded(); await foto("voto-antes");
  await p.locator(".exp-voto button").nth(2).click(); await p.waitForTimeout(400);
  ok(await p.locator(".atv.concluida, .concluida").count() > 0, "voto do gancho concluído");

  // 🏛️ Básico: estações
  await vai("basico"); await tirarLeitura();
  const total = await p.locator(".exp").count(); ok(total === 11, `11 cartões da expedição no Básico (achou ${total})`);
  for (let s = 0; s < 9; s++) {
    const e = exp(s); await e.scrollIntoViewIfNeeded();
        const placa = await e.locator(".exp-placa").innerText(); ok(placa.length > 120 && !/não encontrada/.test(placa), `sala ${s + 1}: plaquinha veio da apostila`);
    await e.scrollIntoViewIfNeeded(); await foto(`sala${s + 1}-plaquinha`);
    await e.locator(".exp-seg").click(); await p.waitForTimeout(250); await e.scrollIntoViewIfNeeded();
    await foto(`sala${s + 1}-desafio`);
    const tipo = await p.evaluate(([aid, s]) => PORTAL.atividades[aid].ae.basico[s].int, [AID, s]);
    if (tipo.tipo === "descobrir") { for (let k = 0; k < tipo.itens.length; k++) { await e.locator(".exp-hot .q").nth(k).click(); await p.waitForTimeout(200); if (k === 1) await foto(`sala${s + 1}-vocesabia`); await p.locator(".exp-modal button").click(); await p.waitForTimeout(200); } }
    if (tipo.tipo === "lampada") { await e.locator(".exp-ok").click(); await p.waitForTimeout(300); ok(await p.locator(".fb-erro").count() > 0, "sala 2: conferir com a lâmpada apagada dá erro");
      await e.locator(".exp-ent button").nth(0).click(); await e.locator(".exp-ent button").nth(1).click(); await foto(`sala${s + 1}-lampada-acesa`); await e.locator(".exp-ok").click(); await p.waitForTimeout(300);
      await e.locator(".exp-ent button").nth(1).click(); await e.locator(".exp-ent button").nth(2).click(); await e.locator(".exp-ok").click(); await p.waitForTimeout(300); }
    if (tipo.tipo === "escolher") { if (tipo.layout === "linha") { const vc = tipo.linha.slice(0, tipo.certo).filter(x => x === "?").length, nv = tipo.linha.filter(x => x === "?").length; await e.locator(".exp-vaga").nth(vc === 0 ? nv - 1 : 0).click(); await p.waitForTimeout(300); await foto(`sala${s + 1}-erro`); await p.waitForTimeout(1000); await e.locator(`.exp-vaga`).nth(vc).click(); }
      else { const certo = tipo.opcoes.findIndex(o => o.ok), errado = tipo.opcoes.findIndex(o => !o.ok);
        await e.locator(".exp-op").nth(errado).click(); await p.waitForTimeout(300); if (s === 2) await foto(`sala${s + 1}-erro`); await p.waitForTimeout(1000); await e.locator(".exp-op").nth(certo).click(); }
      await p.waitForTimeout(1200); }
    if (tipo.tipo === "ensinar") { for (let k = 0; k < tipo.cartoes.length; k++) { const c = tipo.cartoes[k]; await e.locator(".exp-cartao").nth(k).locator(c.palpite === c.nome ? ".s" : ".n").click(); await p.waitForTimeout(200); } }
    if (tipo.tipo === "etiquetar") { for (let k = 0; k < tipo.itens.length; k++) await e.locator("select").nth(k).selectOption(tipo.itens[k].r); await e.locator(".exp-ok").click(); await p.waitForTimeout(1000); }
    await p.waitForTimeout(500); await e.scrollIntoViewIfNeeded();
    const figOk = await e.locator(".exp-card").count(); ok(figOk === 1, `sala ${s + 1}: figurinha apareceu`);
    if (s === 0 || s === 8) await foto(`sala${s + 1}-figurinha`);
  }
  // 🎣 voto de novo + ❓ revelação
  await exp(9).scrollIntoViewIfNeeded(); await exp(9).locator(".exp-voto button").nth(0).click(); await p.waitForTimeout(300);
  await exp(10).scrollIntoViewIfNeeded(); for (let k = 0; k < 8; k++) { await exp(10).locator(".exp-rev button").nth(k).click(); await p.waitForTimeout(120); }
  await p.waitForTimeout(400); await exp(10).scrollIntoViewIfNeeded(); await foto("revelacao");
  ok(await exp(10).locator(".exp-fim").count() === 1, "revelação: o fecho apareceu");
  ok((await exp(10).locator(".exp-mapa span.ok").count()) === 9, "mapa: as 9 salas aparecem visitadas no fim");
  // 🏆 Grande final do museu
  const df = p.locator(".atv").filter({ hasText: "Grande final do museu" }).first(); await df.scrollIntoViewIfNeeded(); await foto("desafio-final");
  const st = await p.evaluate(aid => { const pr = PORTAL.getProg(aid); return Object.entries(pr.atv).map(([k, v]) => [k, v.status]); }, AID);
  ok(st.filter(([k, v]) => v).length >= 12, `progresso salvo: ${st.filter(([k, v]) => v).length} atividades concluídas`);
  const xp = await p.evaluate(aid => { const atv = PORTAL.getProg(aid).atv; const z = PORTAL.podio.xpPartes(aid, "ae", atv); const bar = (document.querySelector(".xp-bar, .barra-xp, [class*=xp]") || {}).innerText || ""; return [z, bar.slice(0, 80)]; }, AID);
  await vai("basico"); const bar2 = await p.locator(".xp-cab").first().innerText().catch(() => ""); console.log("barra depois de recarregar:", bar2.replace(/\s+/g, " "));
  ok(new RegExp(xp[0].total + " / 1000").test(bar2.replace(/\s+/g, " ")), "a barra do aluno mostra o mesmo XP do placar");
  console.log("XP:", JSON.stringify(xp[0]), "| barra:", xp[1].replace(/\s+/g, " ")); ok(xp[0].tarefas > 300, `XP das estações conta no placar (${xp[0].tarefas})`);
  const nt = await p.evaluate(aid => { const A = PORTAL.avaliativa, G = A.atividades(aid, "ae"); return { lista: G.lista.map(x => x.id), final: G.final.map(x => x.id), nota: A.nota(aid, "ae", PORTAL.getProg(aid).atv) }; }, AID);
  console.log("📝 aula avaliativa:", JSON.stringify(nt));
  ok(nt.final.length === 1 && nt.lista.length === 11, "📝 nota: 9 salas + simulador (50%) e o Grande final (50%); voto e revelação fora");
  ok(nt.nota && nt.nota.n10 > 0 && nt.nota.n10 < 10, `📝 nota parcial coerente (salas com 1 erro cada, simulador e final sem fazer): ${nt.nota && nt.nota.n10}`);
  ok(!erros.length, "sem erro de JavaScript" + (erros.length ? ": " + erros.join(" | ") : ""));
  await b.close(); console.log(falhas.length ? `\n❌ ${falhas.length} falha(s)` : "\n✅ tudo certo"); process.exit(falhas.length ? 1 : 0);
})();

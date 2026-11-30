/* 🧪 Roteiro (29/11/2026): 🎙️ Duelo do Microfone na leitura guiada.
   1) ✊ pedra, papel e tesoura: 2 roletas, 2 nomes diferentes; os dois escolhem escondido; os outros assistem; o projetor
      (janela #/telao) mostra o duelo; quem vence lê (+10) e quem perde ganha +2.
   2) ✌️ par ou ímpar: a soma decide (2 + 3 = 5, vence o ÍMPAR).
   3) ☝️ zerinho ou um com 3 roletas: quem fica diferente sai; sobrando 2, par ou ímpar.
   4) número mínimo: com 2 alunos, o zerinho vira pedra, papel e tesoura.
   5) 🙋 zerinho ou um com a turma toda (5 alunos).
   6) empate no pedra, papel e tesoura: joga de novo (rodada 2). */
const { chromium } = require("playwright"); const T = require("./turma.js");
const sh = (pg, n) => pg.screenshot({ path: "/tmp/duelo-" + n + ".png" });
const bt = (pg, txt) => pg.locator(".pc-b", { hasText: txt }).first().click();
const espera = ms => new Promise(r => setTimeout(r, ms));
const R = { CONFERE: {} }, C = R.CONFERE, erros = [];
async function cena(b, nAl, duelo, fn, extra) {
  await T.semear(Object.assign({ "config/geral": { modoAula: true, salaEspera: true, duelo } }, extra || {}));
  const prof = await T.professor(b, "#/painel/aula/9A");
  const al = []; for (let i = 0; i < nAl; i++) al.push(await T.aluno(b, i));
  await prof.waitForTimeout(1500);
  await prof.locator(".pp-cx-b", { hasText: "Aula ao vivo" }).click(); await prof.waitForTimeout(2500);
  await bt(prof, "Começar pela leitura"); await prof.waitForTimeout(2000);
  for (const pg of al) await pg.evaluate(async id => { const app = window.PORTAL.nuvem.app(0); await app.db.collection("progresso").doc(id + "_sessao").set({ ping: Date.now() }, { merge: true }); }, pg.aluno.id);
  // cada um com o avatar escolhido, menos o último (para conferir o avatar padrão no lugar da letra)
  for (const pg of al.slice(0, -1)) await pg.evaluate(async id => { const P = window.PORTAL; await P.nuvem.app(0).db.collection("progresso").doc(id + "_avatar").set({ alunoId: id, turma: "9A", tipo: "avatar", avatar: P.avatar.sortear() }, { merge: true }); }, pg.aluno.id);
  await bt(prof, "Sortear quem lê"); await prof.waitForTimeout(2000);
  try { await fn(prof, al); } finally { erros.push(...prof.erros, ...al.flatMap(a => a.erros)); await Promise.all([prof, ...al].map(p => p.context().close())); }
}
const jogadores = async (al, n) => { let j = []; for (let k = 0; k < (n ? 20 : 1); k++) { j = []; for (const pg of al) if (await pg.locator(".du-op:not([disabled])").count()) j.push(pg); if (!n || j.length >= n) break; await espera(500); } return j; };   // n: espera até n jogadores (a tela de cada aluno chega em tempos diferentes)
const escolher = (pg, v) => pg.locator(`.du-op[data-v="${v}"]`).click();
const ateFim = async prof => { for (let i = 0; i < 30; i++) { if (await prof.locator(".rl-nome h1").count()) return; await prof.waitForTimeout(500); } };

// ⏱️ o testar-tudo.sh dá 240 s para cada roteiro: as cenas 1–3 rodam aqui e as 4–6 no roteiro-duelo-2.js (PARTE=2)
const P2 = process.env.DUELO_PARTE === "2";
(async () => { const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  if (!P2) {
  // 1) ✊ pedra, papel e tesoura + o projetor
  await cena(b, 3, { liga: true, jogo: "ppt", tempo: 15 }, async (prof, al) => {
    const tel = await T.professor(b, "#/telao/9A"); await tel.waitForTimeout(1500);
    C.ppt_botao = /2 roletas/.test(await prof.locator(".rl-girar").innerText());
    await prof.locator(".rl-girar").click(); await prof.waitForTimeout(2500);
    await sh(prof, "1-prof-roletas"); await sh(al[0], "1-aluno-roletas"); await sh(tel, "1-telao-roletas");
    C.ppt_duasRodasProf = await prof.locator(".du-roda").count() === 2; C.ppt_duasRodasAluno = await al[0].locator(".du-roda").count() === 2; C.ppt_duasRodasTelao = await tel.locator(".du-roda").count() === 2;
    await prof.waitForTimeout(7500);
    const J = await jogadores(al, 2); C.ppt_doisJogam = J.length === 2;
    const nomesJ = (await prof.locator(".du-jog h3").allInnerTexts()); C.ppt_nomesDiferentes = nomesJ.length === 2 && nomesJ[0] !== nomesJ[1];
    const fora = al.find(p => !J.includes(p));
    await sh(J[0], "2-sorteado"); await sh(fora, "2-assiste"); await sh(tel, "2-telao-duelo"); await sh(prof, "2-prof-duelo");
    C.ppt_assisteSemBotao = await fora.locator(".du-op").count() === 0 && await fora.locator(".du-palco").count() === 1;
    C.ppt_telaoDuelo = await tel.locator(".du-jog").count() === 2;
    C.ppt_avatarNoLugarDaLetra = await tel.locator(".du-av svg").count() === 2 && await tel.locator(".du-ini").count() === 0;
    await escolher(J[0], "pedra"); await prof.waitForTimeout(1500);
    C.ppt_segredo = await tel.locator(".du-mao").count() === 0 && /Já escolheu/.test(await prof.locator(".du-palco").innerText());
    await sh(J[0], "3-escolheu"); await sh(tel, "3-telao-um-escolheu");
    await escolher(J[1], "tesoura"); await prof.waitForTimeout(3200); await sh(tel, "4-telao-revela"); await sh(prof, "4-prof-revela");
    C.ppt_revelou = await tel.locator(".du-mao").count() === 2;
    await ateFim(prof); await sh(prof, "5-prof-vence"); await prof.waitForTimeout(600);
    const venc = J[0].aluno.nome, perd = J[1].aluno.nome;
    R.ppt_vence = await prof.locator(".rl-nome h1").innerText().catch(() => "—");
    C.ppt_pedraVence = R.ppt_vence === venc;
    await J[0].waitForTimeout(1200); await sh(J[0], "6-vencedor"); R.ppt_vencVe = await J[0].locator(".rol-aluno").innerText().catch(() => "—"); C.ppt_vencedorSabe = /VOCÊ/.test(R.ppt_vencVe);
    await prof.locator(".rl-vai").click(); await prof.waitForTimeout(1500);
    await bt(prof, "Leu!"); await prof.waitForTimeout(2000);
    const L = await T.loja(), xp = (L["config/palco_9A"] || {}).xp || {}; R.ppt_xp = xp;
    C.ppt_pontosVencedor = xp[J[0].aluno.id] === 10; C.ppt_pontosPerdedor = xp[J[1].aluno.id] === 2; void perd;
    const rl = L["config/roleta_9A"] || {}; C.ppt_rodizioSalvo = rl.rodizio === 1; C.ppt_soVencedorLeu = (rl.ja || []).includes(J[0].aluno.id) && !(rl.ja || []).includes(J[1].aluno.id);
    erros.push(...tel.erros); await tel.context().close();
  });
  // 2) ✌️ par ou ímpar
  await cena(b, 3, { liga: true, jogo: "pi", tempo: 15 }, async (prof, al) => {
    await prof.locator(".rl-girar").click(); await prof.waitForTimeout(10000);
    const J = await jogadores(al, 2); C.pi_doisJogam = J.length === 2;
    const papel = [await J[0].locator(".du-top h2").innerText(), await J[1].locator(".du-top h2").innerText()];
    C.pi_papeis = papel.some(x => /PAR/.test(x) && !/ÍMPAR/.test(x)) && papel.some(x => /ÍMPAR/.test(x));
    C.pi_seisOpcoes = await J[0].locator(".du-op").count() === 6; await sh(J[0], "7-par-impar");
    await escolher(J[0], 2); await escolher(J[1], 3); await ateFim(prof);
    const impar = /ÍMPAR/.test(papel[0]) ? J[0] : J[1];
    R.pi_vence = await prof.locator(".rl-nome h1").innerText().catch(() => "—"); C.pi_imparVence = R.pi_vence === impar.aluno.nome;
  });
  // 3) ☝️ zerinho ou um (3 roletas) → par ou ímpar
  await cena(b, 4, { liga: true, jogo: "zou", tempo: 15 }, async (prof, al) => {
    C.zou_botao = /3 roletas/.test(await prof.locator(".rl-girar").innerText());
    await prof.locator(".rl-girar").click(); await prof.waitForTimeout(2500); C.zou_tresRodas = await prof.locator(".du-roda").count() === 3; await sh(prof, "8-tres-roletas");
    await prof.waitForTimeout(8500);
    const J = await jogadores(al, 3); C.zou_tresJogam = J.length === 3; C.zou_duasOpcoes = await J[0].locator(".du-op").count() === 2;
    await sh(J[0], "9-zerinho");
    await escolher(J[0], 0); await escolher(J[1], 0); await escolher(J[2], 1); await prof.waitForTimeout(4000);
    await sh(prof, "10-zerinho-saiu"); C.zou_saiu = /saiu/.test(await prof.locator(".du-palco").innerText());
    await prof.waitForTimeout(3500);
    await sh(J[2], "11-quem-saiu"); C.zou_quemSaiuVe = /saiu desta disputa/.test(await J[2].locator(".du-cobre").innerText().catch(() => ""));
    const J2 = await jogadores(al, 2); C.zou_viraParOuImpar = J2.length === 2 && await J2[0].locator(".du-op").count() === 6 && !J2.includes(J[2]);
    await escolher(J2[0], 1); await escolher(J2[1], 1); await ateFim(prof);
    const par = /ÍMPAR/.test(await J2[0].locator(".du-top h2").innerText().catch(() => "")) ? J2[1] : J2[0];
    R.zou_vence = await prof.locator(".rl-nome h1").innerText().catch(() => "—"); C.zou_parVence = [J2[0].aluno.nome, J2[1].aluno.nome].includes(R.zou_vence);
    void par;
  });
  } else {
  // 4) número mínimo: 2 alunos e "só zerinho ou um" → pedra, papel e tesoura
  await cena(b, 2, { liga: true, jogo: "zou", tempo: 15 }, async (prof) => {
    R.min_botao = await prof.locator(".rl-girar").innerText(); C.min_viraDois = /2 roletas/.test(R.min_botao);
    R.min_info = await prof.locator(".rl-info").innerText(); C.min_info = /Pedra, papel e tesoura/.test(R.min_info);
  });
  // 5) 🙋 zerinho ou um com a turma toda
  await cena(b, 5, { liga: true, jogo: "zou", quem: "turma", tempoTurma: 8 }, async (prof, al) => {
    C.turma_botao = /turma toda/.test(await prof.locator(".rl-girar").innerText());
    await prof.locator(".rl-girar").click(); await prof.waitForTimeout(2000);
    const J = await jogadores(al, 5); C.turma_todosJogam = J.length === 5; await sh(prof, "12-turma-toda");
    C.turma_avatares = await prof.locator(".du-av svg").count() === 5;
    await escolher(J[0], 0); await escolher(J[1], 0); await escolher(J[2], 0); await escolher(J[3], 1); await escolher(J[4], 1); await prof.waitForTimeout(4200);
    C.turma_saemOsDiferentes = /saíram/.test(await prof.locator(".du-palco").innerText()); await sh(prof, "13-turma-saem");
    await prof.waitForTimeout(3500); const J2 = await jogadores(al, 3); C.turma_ficam3 = J2.length === 3;
    // deixa o tempo acabar: a sorte escolhe por eles e o duelo continua até alguém vencer
    await ateFim(prof); for (let i = 0; i < 40 && !(await prof.locator(".rl-nome h1").count()); i++) { const J3 = await jogadores(al); for (const p of J3) await escolher(p, p === J3[0] ? 1 : 0).catch(() => {}); await prof.waitForTimeout(1500); }
    R.turma_vence = await prof.locator(".rl-nome h1").innerText().catch(() => "—"); C.turma_temVencedor = T.ALUNOS.some(a => a.nome === R.turma_vence);
  });
  // 6) empate: joga de novo
  await cena(b, 2, { liga: true, jogo: "ppt", tempo: 15 }, async (prof, al) => {
    await prof.locator(".rl-girar").click(); await prof.waitForTimeout(10000);
    const J = await jogadores(al, 2); await escolher(J[0], "papel"); await escolher(J[1], "papel"); await prof.waitForTimeout(3500);
    C.empate_msg = /empate/i.test(await prof.locator(".du-palco").innerText()); await sh(prof, "14-empate");
    await prof.waitForTimeout(3500); C.empate_rodada2 = /rodada 2/.test(await prof.locator(".du-palco").innerText());
    const J2 = await jogadores(al, 2); C.empate_botoesDeNovo = J2.length === 2;
    await escolher(J2[0], "tesoura"); await escolher(J2[1], "papel"); await ateFim(prof);
    C.empate_vence = (await prof.locator(".rl-nome h1").innerText().catch(() => "")) === J2[0].aluno.nome;
  });
  }
  console.log(R); console.log("erros", erros); await b.close(); })();

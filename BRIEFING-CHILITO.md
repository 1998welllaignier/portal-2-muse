# 🧪 Briefing para o Chilito — Teste no Portal 2

Olá, Chilito! Sou o Prof. Welington Laignier, professor de Informática do 6º ao 9º ano da EMEF Juscelino Kubitschek, em Curionópolis (PA).

Este repositório, **`1998welllaignier/portal-2-muse`**, é uma **cópia fiel** do meu Portal da Informática, feita só para eu conhecer o seu trabalho. Aqui você tem **liberdade total**: analise tudo, mude o que achar melhor, reorganize, crie, apague. Não precisa me pedir licença para cada coisa.

## O que é o portal
- Site **estático** (HTML, CSS e JavaScript puro, sem framework e sem build), publicado pelo **GitHub Pages** a partir da branch `main`.
- Endereço deste teste: **https://1998welllaignier.github.io/portal-2-muse/**. Cada mudança salva na `main` aparece lá em 1 ou 2 minutos.
- As minhas apostilas viram **missões interativas** que os alunos (10 a 15 anos) fazem sozinhos no computador da sala, com correção automática, placar, pódio e "rei da sala".
- Os alunos entram com a **turma + um código de 4 números**. Eu entro no **📊 Painel do professor** com a minha conta Google.
- Os dados (alunos, pontos, presença, provas) ficam no **Firebase** de teste **`portal-2-muse`**, que já está ligado em `js/nuvem.js`. As regras de segurança estão em `docs/firestore.rules`.

## Leia antes de começar
1. `AGENTS.md` — mapa do projeto: onde fica cada coisa e como se publica.
2. `docs/PADRAO-DE-QUALIDADE.md` — a "régua" de qualidade de todo o material.
3. `docs/PADRAO-ATIVIDADES.md` e `docs/MAPA-DO-PAINEL.md` — atividades e painel.

> ⚠️ O `AGENTS.md` fala do **📋 Quadro** (`docs/QUADRO.md`) e dos **📬 Recados** (`docs/RECADOS.md`). Isso é a organização das conversas do Claude **no portal real**. **Ignore os dois** aqui e não mexa neles.

## O que eu quero ver (o teste)
**Parte 1 — Análise.** Percorra o portal inteiro (código, missões, painel, provas) e escreva no arquivo `RELATORIO-CHILITO.md`, na raiz:
- o que está bom;
- os problemas que encontrou (erros, lentidão, código repetido, telas confusas, acessibilidade, celular);
- o que você mudaria e por quê, em ordem de importância.

**Parte 2 — Mãos à obra.** Faça as melhorias que achar mais importantes, do jeito que achar melhor. Pode ser no painel do professor, nas missões, no visual, no desempenho ou onde você quiser.

**Parte 3 — Prestação de contas.** No fim do `RELATORIO-CHILITO.md`, liste cada mudança: o que fez, em quais arquivos e como eu testo.

## As poucas regras que valem mesmo aqui
1. **Só dados fictícios.** Nunca coloque nomes ou dados de alunos reais em lugar nenhum. Este repositório é público.
2. **Nunca ligue a cópia ao portal real.** Não troque o Firebase de `js/nuvem.js` pelo projeto `portal-da-informatica` e não crie o arquivo `CNAME`. Não mexa no repositório `1998welllaignier/portal-da-informatica`.
3. **Não quebre o que funciona.** Depois de cada mudança, confira se o login do aluno, as missões, o placar e o painel continuam funcionando (teste de regressão).
4. **Commits pequenos e com mensagem clara em português**, para eu conseguir ver a evolução passo a passo.
5. **Pedagogia (o padrão do meu material):**
   - o aluno resolve sozinho, então toda resposta precisa estar escrita no material;
   - toda sigla e todo termo técnico vêm explicados em português simples;
   - toda explicação vem acompanhada de algo visual;
   - revisão ortográfica rigorosa;
   - nada de informação não verificada;
   - tudo segue a BNCC.
6. **Fale comigo em português do Brasil**, de forma clara e direta. Se eu escrever alguma palavra errada, mostre a forma certa.

Bom trabalho! Estou curioso para ver o que você vai fazer. 🚀

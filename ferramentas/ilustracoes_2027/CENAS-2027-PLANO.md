# 🎬 Cenas de abertura de 2027 — plano e passo a passo (🎨 Ilustrações)

Regra de ouro 4 (`docs/PADRAO-DE-QUALIDADE.md`): toda missão abre com uma cena feita no ChatGPT (ficha da turma, sem letras) e a camada que ensina por código.

## Situação (30/11/2026)
| Bimestre | 6º | 7º | 8º | 9º |
|---|---|---|---|---|
| 1º | ✅ M1–M8 | ✅ M1–M8 | ✅ M1–M8 | ✅ M1–M8 |
| 2º | ✅ M1–M8 | ✅ M1–M2 · faltam M3–M8 (ideias aprovadas) | ideias aprovadas (M3 fica só com a foto real do cabo) | ideias aprovadas |
| 3º | falta | falta | falta | falta |
| 4º | falta | falta | falta | falta |

Trilhas: usam as mesmas imagens (`trilha.py` puxa as figuras de âncora vazia).

## Ideias aprovadas pelo professor (30/11/2026, 18h40) — 2º bimestre
**7º:** M1 Grafos = Davi liga lugares de um mapa com alfinetes e barbante · M2 Caminho mais curto = turma atrasada escolhe entre dois caminhos do bairro · M3 Amizades = mural de cortiça com desenhos da turma ligados por fios, Bia no centro com muitas ligações · M4 Estrutura certa = pilha de livros, fila da cantina, gaveteiro colorido · M5 Planejar = turma em volta de uma cartolina com post-its, cada um com um papel · M6 Construir e apresentar = turma mostra um mapa-grafo da escola a um aluno novo de mochila · M7 Mapa da cidade = praça com igreja e feira, turma com um mapa com fios · M8 Labirintos = labirinto de cerca viva, turma num cruzamento, Yara marca o caminho com giz.

**8º:** M1 Pacotes = Kauã manda uma foto que se corta em pedacinhos e viaja como envelopes por cabos até o celular da Lara · M2 DNS = Bia não consegue decorar um número enorme e Davi mostra a agenda de contatos · M3 = só a foto real (decisão do professor) · M4 Nuvem = celular da Yara lotado, as fotos sobem para um prédio de data center; Kauã aponta para o céu e Lara mostra o prédio · M5 Paralelismo = Davi sozinho e exausto arrumando a sala × 4 colegas, cada um com uma parte · M6 Estrutura certa = turma planejando um app num quadro com lista, tabela e fila desenhadas · M7 Sistemas distribuídos = pesquisa enorme na biblioteca, cada um numa estante · M8 Velocidade = Kauã esperando um download lento com ampulheta; Yara compara dois canos de água de larguras diferentes.

**9º:** M1 Malwares = computador "doente" com bichinhos saindo da tela e a turma com um escudo · M2 Engenharia social = Lara recebe mensagem de alguém de máscara fingindo ser a mãe, com um anzol saindo da tela; Davi avisa · M3 Cifra de César = Yara gira um disco de cifra de papelão (sem letras) sobre um bilhete secreto dobrado · M4 HTTPS = um site distribui cadeados abertos e a Bia fecha uma caixa com um deles para enviar · M5 Senhas = bilhetinho rabiscado colado na tela, um cofre e a Yara pensando numa frase · M6 Eventos = porta automática com sensor que acende quando a turma passa · M7 Ransomware = cadeado gigante prendendo as pastas na tela e Davi sorrindo com um HD externo de backup · M8 Esteganografia = luz especial revelando um desenho escondido dentro de uma pintura.

## Passo a passo que funcionou
1. Chrome **pessoal** do computador de casa, aba própria (não fechar as da 🏭 Produção 2.0). Conversa nova do ChatGPT a cada 3–4 imagens (a conversa pesada trava a aba).
2. Anexar a ficha (`ferramentas/ilustracoes/referencia/ia/ficha_da_turma_IA.png`; cópia em `Downloads\Referencias Ilustracoes (Claude)`, enviada por `device_stage_files` e depois `file_upload` com o caminho de `/mnt/user-data/uploads/...`). Antes de digitar, limpar a caixa (Ctrl+A, Delete): o ChatGPT às vezes guarda um rascunho antigo.
3. Pedido em **um parágrafo só** (Enter envia): estilo linha clara, os 5 alunos da ficha com roupas e tênis, sem o professor, a cena, e as regras (nenhuma letra/número, mãos com 5 dedos, sem chapéu/capa, parede lisa livre no alto à esquerda e à direita).
4. Baixar pela própria página: `fetch(img.src)` → `<a download>` → arquivo no Downloads → `device_stage_files`.
5. Conferir mãos, roupas e letras; WebP 1536 × 1024 qualidade 55 em `img/cenas/<apostila>/<missão>.webp`.
6. Camada em `cenas_<série>_<bim>.py` (etiqueta com pergunta, contorno, seta; texto de uma linha precisa de largura ~25 px por letra), ligada no `i<série>_<bim>.py` (`F[:0] = CENAS`), rodar `i<série>_<bim>.py` e `trilha.py <série> <bim>`, conferir que só entraram as cenas novas, testar no navegador e subir a versão.

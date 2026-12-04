# 🎨 Estudo de animação em código (começou em 03/12/2026)

> O professor viu um reel com 8 repositórios do GitHub que mostram vídeos feitos pelo Claude escrevendo código, sem modelo de vídeo, e pediu para ter todos à mão.
> **Nada daqui entra nos vídeos oficiais sem a aprovação dele.** As regras dos vídeos continuam em `docs/PADRAO-VIDEOS-2D.md`.

## Os 8 repositórios (todos com licença aberta; conferidos em 03/12/2026)

| Repositório | O que tem | Para nós |
|---|---|---|
| `Vincentwei1021/mg-styles-15` | 15 estilos de *motion graphics* (animação de formas, textos e ícones), cada um com prompt, código e um renderizador que transforma a página em vídeo (`harness/render.mjs`) | ⭐ É o que usamos nos testes. O renderizador funciona aqui. |
| `lemomo-ai/lemo-opuscar` | 99 estilos de filme em 15 categorias, cada um com prompt e demonstração | Ideias de estilos de abertura, vinheta e transição |
| `JohnHeibel/ClaudeAnimationBase` | Kit para animar personagem: 31 emoções "atuadas", traço de pincel e um guia de animação (`ANIMATION_GUIDE.md`) | ⭐ Usar a **técnica** nos nossos personagens. Nunca usar o boneco dele, que é mascote de marca. |
| `JohnHeibel/PDoomVideo` | Código do videoclipe que deu origem ao kit acima | Referência |
| `mexicat/pdoom-video` | Outro videoclipe da mesma música, feito em código, com letra sincronizada estilo karaokê | Referência para legenda sincronizada |
| `joeseesun/opus-video-prompts` | 18 prompts completos e 54 casos | Biblioteca de prompts |
| `yihui-dev/awesome-opus5-5-videos` | Mais de 700 prompts de vídeos virais | Biblioteca de prompts |
| `athemeroy/awesome-claude-5-5-videos` | Guia de campo para fazer vídeo com o Claude | Leitura |

**Para baixar de novo em qualquer conversa** (rápido e quase sem gasto de limite):
```
git clone --depth 1 --filter=blob:limit=8m https://github.com/<repositório>.git
```
Para renderizar com o `mg-styles-15`, use estes comandos, trocando `<pasta>` pela pasta da demonstração:
```
npm install
MG_CHROME=/usr/bin/google-chrome MG_GPU_ARGS="--no-sandbox" node harness/render.mjs demos/<pasta> --noaudio --workers 4
```

## Testes já feitos (o código está nesta pasta; para renderizar, copie a pasta para `mg-styles-15/demos/`)
1. `pt-dentro-pc/`: estilo **adesivo explicativo** ("O que tem DENTRO do computador?", 10 s). Professor: gostou.
2. `pt-cidade-teclado/`: estilo **isométrico 2.5D** ("Cidade Teclado", 10 s). Professor: "isso ficou bom".
3. `cronobo-emocoes/`: o **Cronobô atuando 3 emoções** (confuso → tive uma ideia! → feliz, 7 s), com a técnica do ClaudeAnimationBase:
   - **antecipação:** encolhe e aperta os olhos antes de mudar;
   - **reação:** estica, dá um pulinho e se acomoda com "passa e volta";
   - **movimento próprio de cada emoção**, sem nunca parar;
   - **enfeite que salta** na troca (❓, 💡, ⭐).

   O `cronobo.js` foi copiado do vídeo do 9º (`ferramentas/video2d/especial-ia-9ano/cenas.js`).

## Próximos passos (esperando o professor)
- Escolher em quais vídeos usar cada estilo. Adesivo e isométrico podem conviver, cada um para um tipo de assunto.
- Montar uma **folha de emoções** do Cronobô e dos outros personagens, como a do kit.
- Testar o som feito em código, que o `mg-styles-15` faz com um `audio.py` em cada filme.

## Vídeo "8 ferramentas" (03/12/2026)
- Vídeo de estudo do professor, de 1 min 59 s, com a voz do Charon: os 8 repositórios, cada um com o que é e um exemplo. A fala e o script de montagem estão em `video-8-ferramentas/`; os exemplos nossos são `v8-karaoke/` e `v8-aquarela/`.
- O crivo apontou 2 diferenças que não são erro de fala: o Whisper escreveu "700" em números, e "Laignier" saiu com outra grafia. O professor ouve e confere a pronúncia do nome.

## ✅ Virou padrão (03/12/2026)
O teste do 6º M2 aprovou a técnica ("que salto gigantesco"). Agora: régua em `docs/CARDAPIO-ANIMACAO.md`, peças prontas e scripts em `ferramentas/animacao/`, vídeo de referência em `ferramentas/animacao/videos/6ano-m2/`.

## Próximo teste aprovado (03/12/2026): recriar o vídeo do 6º ano 2027 M2
- O vídeo é "Entrada, processamento e saída: a viagem do dois mais três", com 3 min 26 s e 15 cenas.
- O roteiro fica o mesmo, com o mesmo áudio. O áudio está no computador de casa do professor, em `Downloads\Videos-Missoes-2027\vozes-gemini-parte2.zip`, dentro do zip: `2027-6ano-m2/voz/voz_gemini.mp3` e `cortes.json` (cortes das cenas).
- O roteiro e as cenas atuais estão em `ferramentas/video2d/2027-6ano-m2/`.
- Estilos a testar: o isométrico (o computador por dentro vira uma cidadezinha, e o "2 + 3" viaja do teclado ao processador e à tela), o adesivo (cartões entrada/processamento/saída) e a Lara com emoções atuadas.
- O professor compara antes × depois e decide o que vira padrão.
- Atenção: o `duracao.txt` da pasta `2027-6ano-m2` é de um rascunho antigo (72 s) e não vale.

## Ideia para 2027: "cidade digital" em mundo aberto (04/12/2026)
- **Referência:** uma reportagem da Gazeta Carajás (reel de 04/12/2026) sobre um jogo de alunos de ADS da Faculdade Serra Dourada (Canaã dos Carajás, prof. Matheus S. D. Araujo). É um jogo "ao estilo GTA", em pixel art e visão isométrica, com a cidade real como cenário: o Lago da Prefeitura, com cena de abertura, placa do lugar ("fim de tarde") e botão Pular/Esc.
- **Ideia para o portal:** o lobby ou as missões viram um mapa de **mundo aberto** de uma cidade, com lugares que guardam missões (escola: rede; banco: golpe do Pix; prefeitura: dados pessoais), aproveitando a **educação baseada no lugar**.
  - **Sem** violência e **sem** marca de jogo.
  - Se for usar lugares reais de Curionópolis, conferir com o professor antes.
- **Teste:** `pixel-cidade/` é um sobrevoo de 10 s em pixel art (320×180 ampliado 6×) de uma cidadezinha **genérica**. Tem a placa do lugar digitando, as luzes acendendo, os carros, a bandeira tremulando e o reflexo no lago.

## Para avaliar em 2027: 3D (04/12/2026, pedido do professor)
- **three.js** (biblioteca em JavaScript que desenha 3D no navegador): caminho para uma "cidade digital" em 3D dentro do portal. **Antes de adotar, testar o peso nos computadores da sala**, que têm Windows 10/11 e máquinas mais fracas.
- **Blender + Claude (Blender MCP, grátis):** para criar personagens 3D, como o Cronobô em 3D. Precisa do Blender instalado no computador de casa. O caminho visto no reel "Faz um Prompt" foi:
  1. gerar uma imagem de referência, de preferência em "pose T";
  2. transformar a imagem em 3D (Hunyuan3D-2);
  3. o Claude pinta e coloca o esqueleto (*rig*);
  4. reaproveitar uma animação feita à mão (*retargeting*).
- **Custo de cada ferramenta:**
  - **Dinheiro:** todas são grátis.
  - **Limite do Claude:** o 3D gasta bem mais que o 2D, porque exige muitas idas e vindas.
  - **Peso no computador:** renderizar vídeo 3D pesa no computador que faz o vídeo, e um jogo 3D pesa no computador do aluno.

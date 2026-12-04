# 🎬 Animação em código — biblioteca e passo a passo

A régua de **que estilo usar em cada cena** está em `docs/CARDAPIO-ANIMACAO.md`. Aqui ficam as peças e os comandos.
Toda conversa de vídeo segue a skill **"diretor-de-animacao"**.

## Vídeo novo, em 8 passos
```bash
R=ferramentas/animacao; V=$R/videos/<serie>-<missao>        # ex.: videos/7ano-m3
cp -r $R/modelo $V
cp ferramentas/video2d/<pasta-do-video>/falas.txt $V/         # o texto da voz (um parágrafo por cena)
mkdir -p $V/voz && cp <voz.mp3> $V/voz/voz.mp3 && cp <cortes.json> $V/voz/cortes.json   # a voz que passou no crivo (fora do git)
python3 $R/tempos.py $V                                        # → palavras.js (tempo de cada palavra)
# escrever o mapa (docs/CARDAPIO-ANIMACAO.md, seção 6) → professor aprova → escrever as cenas em $V/cenas.js
bash $R/montar.sh $V --de 0 --ate 25 --saida /tmp/amostra.mp4  # amostra (estilo novo ou mundo novo)
bash $R/montar.sh $V --vinheta "MISSÃO 3" "TÍTULO" "7º ANO"    # vídeo completo, com vinheta e conferências
```
- Os `cortes.json` (onde começa cada cena) vêm da voz: `ferramentas/video2d/finalizar.py --so-alinhar` ou do zip de vozes do professor.
- Se a voz não tem cortes, `python3 ferramentas/video2d/alinhar_frases.py <pasta>` também gera `voz/cortes.json` (precisa de `voz/voz.mp3` e `falas.txt`).

## Como uma cena é escrita
```js
CENAS[3] = { chip: "1 · ENTRADA",                               // etiqueta da etapa (canto superior esquerdo)
  sons() { return [[INI[3] + .05, "whoosh"], [wt(3, "teclas"), "click"]]; },   // um som para cada ação
  draw(t) {                                                     // t = segundos do áudio (o vídeo inteiro)
    const [cx, cy, z] = camAt(t, [[INI[3], 0, 160, .9], [wt(3, "trem"), 300, 140, 1.2]]);   // câmera marcada na palavra
    aplicaCam(cx, cy, z, t);                                    // deriva leve: a câmera nunca para
    /* … desenho do mundo … */
    const P = pose(t, [[INI[3], "curiosa"], [wt(3, "embarcaram") - .05, "animada"]]);
    personagem(HEROI, 400, 600, .5, P, t);
  } };
```
- **Tudo marcado pela palavra:** `wt(cena, "palavra", ocorrência)` dá o segundo exato em que a voz começa a palavra. O verificador acusa palavra que não existe na fala.
- `INI[k]` e `FIMC[k]` = começo e fim da cena k. `seg(t, a, b)` = 0→1 entre a e b. `back`, `eio`, `eout` = suavizações.
- Desenhe em **pixels do mundo** com a câmera aplicada; no fim do `draw`, `g.setTransform(1,0,0,1,0,0)` se for desenhar algo fixo na tela.
- Nada importante abaixo de **y = 940** na tela (faixa da legenda) nem embaixo do selo (canto superior direito) ou da etapa (canto superior esquerdo).
- Cada quadro é função **só de t** (pode ser desenhado em qualquer ordem): nada de `Math.random()` (use `hash(n)`), nada de variável que muda de um quadro para outro.

## Arquivos
| Arquivo | O que tem |
|---|---|
| `nucleo.js` | tempo, legenda, selo, etapa, `palavra`, `balao`, `etiqueta`, `marca`, `confete`, câmera, transições, adesivos, `termoIngles`, verificador interno, `iniciarVideo` |
| `personagem.js` | 13 emoções atuadas, `pose`, `personagem` (cabelo longo ou curto, com ou sem pernas, braços por cima da mesa) |
| `isometrico.js` | projeção 2:1, caixas, ilha, trilhas, pulsos, capacitores, engrenagens, LEDs, céu |
| `tempos.py` | `palavras.js` a partir da voz |
| `sons.js`, `audio.py` | lista de efeitos + música e efeitos sintetizados |
| `verificar.mjs` | conferência de legenda, selo, etapa, bordas e palavras |
| `montar.sh` | tudo num comando, com congelamentos, telas pretas, volume e folha de contato |
| `modelo/` | ponto de partida |
| `videos/6ano-m2/` | primeiro vídeo (referência: Lara atuando, cidade isométrica, tela grande dos adesivos) |

O renderizador é o `harness/render.mjs` do `mg-styles-15` (`/home/claude/mg-styles-15`; o `montar.sh` baixa e instala sozinho se faltar).

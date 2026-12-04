#!/bin/bash
# 🎬 Monta um vídeo de animação em código, do começo ao fim, com todas as conferências.
#
# uso:  bash ferramentas/animacao/montar.sh <pasta_do_video> [opções]
#   --de 7.0 --ate 37.2        só um trecho (amostra); sem isso, o vídeo inteiro
#   --saida arquivo.mp4        onde gravar (padrão: <pasta>/out/video.mp4)
#   --vinheta "MISSÃO 2" "TÍTULO" "6º ANO"   cola a vinheta pixel de 10 s antes (ferramentas/video2d/vinheta)
#   --pular-verificador        (não use para entregar)
#
# A pasta do vídeo tem: index.html, cenas.js, falas.txt, palavras.js (de tempos.py) e voz/voz.mp3 (fora do git).
# Passos: 1) copia a biblioteca para o mg-styles-15  2) verificador (legenda/selo/etapa/cortes/palavras)
#         3) grava a imagem  4) música + efeitos (audio.py) + voz  5) conferências: congelamentos (freezedetect),
#         telas pretas (blackdetect), volume (ebur128)  6) folha de contato (um quadro a cada 2 s) para olhar.
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); PASTA=$(cd "$1" && pwd); shift; NOME=$(basename "$PASTA")
MG=${MG:-/home/claude/mg-styles-15}
DE=""; ATE=""; SAIDA="$PASTA/out/video.mp4"; VIN=(); PULA=0
while [ $# -gt 0 ]; do case "$1" in
  --de) DE=$2; shift 2;; --ate) ATE=$2; shift 2;; --saida) SAIDA=$2; shift 2;;
  --vinheta) VIN=("$2" "$3" "$4"); shift 4;; --pular-verificador) PULA=1; shift;; *) echo "opção desconhecida: $1"; exit 2;; esac; done
[ -f "$PASTA/voz/voz.mp3" ] || { echo "falta $PASTA/voz/voz.mp3 (a voz já aprovada no crivo)"; exit 2; }
[ -f "$PASTA/palavras.js" ] || { echo "falta palavras.js: rode  python3 $AQUI/tempos.py $PASTA"; exit 2; }
if [ ! -f "$MG/harness/render.mjs" ]; then
  echo "baixando o mg-styles-15 (renderizador)…"; git clone -q --depth 1 --filter=blob:limit=8m https://github.com/Vincentwei1021/mg-styles-15.git "$MG"; (cd "$MG" && npm install --no-audit --no-fund >/dev/null); fi
# 1) biblioteca + vídeo dentro do mg-styles-15 (o renderizador serve os arquivos de lá)
rm -rf "$MG/demos/animacao"; mkdir -p "$MG/demos/animacao/videos"
( cd "$AQUI" && find . -maxdepth 1 -type f -exec cp {} "$MG/demos/animacao/" \; ); cp -r "$PASTA" "$MG/demos/animacao/videos/$NOME"; rm -rf "$MG/demos/animacao/videos/$NOME/out"
FIM=$(node -e "const s=require('fs').readFileSync('$PASTA/palavras.js','utf8');console.log(s.match(/FIM=([0-9.]+)/)[1])")
DE=${DE:-0}; ATE=${ATE:-$FIM}
mkdir -p "$PASTA/out"; TMP=$(mktemp -d)
# 2) verificador
if [ $PULA = 0 ]; then (cd "$MG" && node demos/animacao/verificar.mjs "demos/animacao/videos/$NOME" "$DE" "$ATE" 0.1) || { echo "⛔ verificador reprovou: nada foi gravado."; exit 1; }; fi
# 3) imagem
(cd "$MG" && MG_CHROME=${MG_CHROME:-/usr/bin/google-chrome} MG_GPU_ARGS="--no-sandbox" node harness/render.mjs "demos/animacao/videos/$NOME" --from "$DE" --to "$ATE" --noaudio --workers ${WORKERS:-4} --out "$TMP/mudo.mp4" | tail -1)
# 4) som: efeitos e música sintetizados + a voz, cortados no mesmo trecho
node "$AQUI/sons.js" "$PASTA" > "$TMP/sons.json"; python3 "$AQUI/audio.py" "$TMP/sons.json" "$FIM" "$TMP/fundo.wav" >/dev/null
ffmpeg -loglevel error -y -ss "$DE" -to "$ATE" -i "$PASTA/voz/voz.mp3" -ss "$DE" -to "$ATE" -i "$TMP/fundo.wav" -i "$TMP/mudo.mp4" \
  -filter_complex "[0:a]aresample=44100,pan=stereo|c0=c0|c1=c0[v];[v][1:a]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.85[a]" \
  -map 2:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "$TMP/final.mp4"
if [ ${#VIN[@]} = 3 ]; then
  python3 "$AQUI/../video2d/vinheta/gerar_vinheta.py" "${VIN[0]}" "${VIN[1]}" "${VIN[2]}" "$TMP/vin.mp4" >/dev/null
  ffmpeg -loglevel error -y -i "$TMP/vin.mp4" -i "$TMP/final.mp4" -filter_complex "[0:v]scale=1920:1080:flags=neighbor,fps=30,setsar=1[v0];[1:v]fps=30,setsar=1[v1];[0:a]aresample=44100[a0];[1:a]aresample=44100[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
    -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$TMP/com_vinheta.mp4"
  mv "$TMP/com_vinheta.mp4" "$TMP/final.mp4"; fi
mv "$TMP/final.mp4" "$SAIDA"
# 5) conferências do arquivo final
CONG=$(ffmpeg -i "$SAIDA" -vf "freezedetect=n=0.0005:d=0.4" -map 0:v -f null - 2>&1 | grep -c freeze_start || true)
PRETO=$(ffmpeg -i "$SAIDA" -vf "blackdetect=d=0.3:pix_th=0.05" -an -f null - 2>&1 | grep -c black_start || true)
LUFS=$(ffmpeg -i "$SAIDA" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$SAIDA")
# 6) folha de contato (um quadro a cada 2 s)
python3 - "$SAIDA" "$PASTA/out/folha.png" <<'PY'
import sys, subprocess, tempfile, os, glob
from PIL import Image, ImageDraw
v, out = sys.argv[1:3]; d = tempfile.mkdtemp()
subprocess.run(["ffmpeg", "-loglevel", "error", "-i", v, "-vf", "fps=1/2,scale=480:-1", f"{d}/q%04d.png"], check=True)
fs = sorted(glob.glob(f"{d}/q*.png")); cols = 6; w, h = 480, 270
im = Image.new("RGB", (w * cols, h * ((len(fs) + cols - 1) // cols)), "white")
for n, f in enumerate(fs):
    a = Image.open(f).convert("RGB"); ImageDraw.Draw(a).text((6, 6), f"{n*2}s", fill="red"); im.paste(a, ((n % cols) * w, (n // cols) * h))
im.save(out)
PY
echo "────────────────────────────────────────"
echo "🎬 $SAIDA  ($(printf %.1f "$DUR") s)"
echo "   congelamentos (freezedetect): $CONG   ← tem de ser 0"
echo "   trechos pretos: $PRETO   ← tem de ser 0 (ou só os de propósito)"
echo "   volume integrado: $LUFS LUFS"
echo "   folha de contato: $PASTA/out/folha.png  ← OLHE antes de entregar"
rm -rf "$TMP"
[ "$CONG" = "0" ] || { echo "⛔ há congelamento: corrija (algo tem de se mexer sempre)"; exit 1; }

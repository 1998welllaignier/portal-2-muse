#!/bin/bash
# 🚂 Trem da Revisão: junta as peças (helpers-revisao.js) com o corpo da parte e gera o video.html.
# uso: bash revisao-2026/montar.sh rev-2026-6ano-m1 "6º ano" "Missão 1"
cd "$(dirname "$0")/.." || exit 1
p="$1"; extra=""; [ -f "revisao-2026/comum-$(echo $p | sed -E 's/rev-2026-([0-9]ano).*/\1/').js" ] && extra="revisao-2026/comum-$(echo $p | sed -E 's/rev-2026-([0-9]ano).*/\1/').js"; cat revisao-2026/helpers-revisao.js $extra "$p/corpo.js" > "$p/cenas.js"; rm -f "$p/falas.txt"
python3 novo_video.py "$p" "Trem da Revisão · $3" "$2" 2>/dev/null

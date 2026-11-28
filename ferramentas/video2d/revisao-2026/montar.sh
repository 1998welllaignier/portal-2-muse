#!/bin/bash
# 🚂 Trem da Revisão: junta as peças (helpers-revisao.js) com o corpo da parte e gera o video.html.
# uso: bash revisao-2026/montar.sh rev-2026-6ano-m1 "6º ano" "Missão 1"
cd "$(dirname "$0")/.." || exit 1
p="$1"; cat revisao-2026/helpers-revisao.js "$p/corpo.js" > "$p/cenas.js"; rm -f "$p/falas.txt"
python3 novo_video.py "$p" "Trem da Revisão · $3" "$2" 2>/dev/null

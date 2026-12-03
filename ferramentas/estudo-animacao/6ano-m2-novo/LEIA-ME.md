# 6º ano 2027 · M2 refeito com as técnicas novas (estudo, 03/12/2026)
Mesmo roteiro e mesmo áudio (voz_gemini.mp3 + cortes.json do zip `vozes-gemini-parte2.zip`, fora do git).
- `tempos.py`: tempo de cada palavra (cópia do `fala_sync.py`, mas grava `palavras.json` em segundos absolutos) → `palavras.js`.
- `base.js`: legenda de uma linha na palavra exata, selo, a Lara com emoções atuadas (antecipação → reação → acomodação), isométrico e adesivo.
- `cenas.js`: as cenas. `sons.js` tira a lista de efeitos para o `audio.py` do 2027-6ano-m2.
- Render: copiar a pasta para `mg-styles-15/demos/` e rodar `node harness/render.mjs demos/<pasta> --noaudio --workers 4` (com `--from/--to` para trechos).
- Situação: amostra das cenas 1 e 2 (30 s) enviada ao professor; NÃO substitui o vídeo atual (`oLgO5Zz0Bbg`) sem a aprovação dele.

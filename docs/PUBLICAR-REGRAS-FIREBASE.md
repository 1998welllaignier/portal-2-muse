# Publicar as regras do Firebase (passo a passo para o professor)

Quando o Claude muda `docs/firestore.rules` (ex.: 29/11/2026, bloco `boletins` do 📒 Meu boletim), as regras novas só valem
depois de publicadas no console do Firebase. Leva uns 5 minutos.

1. No computador, abra **console.firebase.google.com** e entre com a conta **professorwelingtonlaignier@gmail.com**.
2. Clique no projeto do Portal da Informática.
3. No menu da esquerda: **Firestore Database** → aba **Regras** (Rules).
4. Abra o arquivo `docs/firestore.rules` do portal (o Claude manda o texto pronto ou o link do GitHub), selecione tudo e copie.
5. No console, apague o texto que está lá (Ctrl+A, Delete), cole o novo (Ctrl+V) e clique em **Publicar** (Publish).
6. Avise o Claude: ele confere se o 📒 Boletim passou a gravar (no painel, 📝 Prova › 📒 Boletim dos alunos › 🔄 Atualizar o Boletim dos alunos).

Se aparecer erro vermelho ao publicar, não publique: tire um print e mande para o Claude.

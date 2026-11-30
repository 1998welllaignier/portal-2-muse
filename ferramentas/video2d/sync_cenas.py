"""🎯 Sincronia fina da legenda e dos efeitos DENTRO de cada cena (29/11/2026, aula especial IA).
uso: python3 sync_cenas.py <pasta> [PA=0.9]   (depois do narrar.py: precisa de voz/voz.mp3, voz/cortes.json e falas.txt)

Por quê: o motor v4 acende a legenda num ritmo igual do começo ao fim da cena (com 8% de folga) e os efeitos
usam 2,55 palavras/s; a voz Gemini fala ~2 palavras/s e respira nas pontuações, então numa cena de 30 a 40 s
a legenda chegava a ficar 4 a 5 s adiantada.
Como: as fronteiras de cena são exatas (cada cena é um áudio separado, cortes.json). Dentro de cada cena,
acha as pausas da voz e alinha as frases (quebradas na pontuação) aos pedaços de fala, por sílabas
(programação dinâmica, como o alinhar_frases.py, mas cena por cena — não escorrega de uma cena para outra).
Grava no video.html: window.SYNC[i] = [[tempo_local_s, palavra], …] (âncoras no começo e no fim de cada grupo
de frases). O render() usa a SYNC quando ela existe: legenda e efeitos seguem a voz real; sem SYNC, nada muda."""
import sys, re, json, math, subprocess, os
pasta = sys.argv[1]; PA = float(sys.argv[2]) if len(sys.argv) > 2 else .9
mp3 = f"{pasta}/voz/voz.mp3"
END = float(subprocess.run(f"ffprobe -v error -show_entries format=duration -of csv=p=0 {mp3}", shell=True, capture_output=True, text=True).stdout)
cortes = json.load(open(f"{pasta}/voz/cortes.json"))
par = [p.strip() for p in open(f"{pasta}/falas.txt").read().split("\n\n") if p.strip()]
assert len(par) == len(cortes) + 1, "falas.txt e cortes.json não batem"
err = subprocess.run(f"ffmpeg -i {mp3} -af silencedetect=noise=-35dB:d=0.15 -f null -", shell=True, capture_output=True, text=True).stderr
SIL, a = [], None
for k, v in re.findall(r"silence_(start|end): ([0-9.]+)", err):
    if k == "start": a = float(v)
    elif a is not None: SIL.append((a, float(v))); a = None
syl = lambda s: max(1, len(re.findall(r"[aeiouáéíóúâêôãõàüy]+", s.lower())) + 2 * len(re.findall(r"\d", s)))

def cena(i):
    ini = 0.0 if i == 0 else cortes[i - 1][1]; fim = END if i == len(par) - 1 else cortes[i][0]
    S = [(max(a, ini), min(b, fim)) for a, b in SIL if b > ini + .05 and a < fim - .05 and a > ini and b < fim]
    ch, c0 = [], ini
    for a, b in S: ch.append((c0, a)); c0 = b
    ch.append((c0, fim)); ch = [c for c in ch if c[1] - c[0] > .04]
    fr = [x for x in re.split(r"(?<=[.,:;?!…])\s+", par[i]) if x.strip()]
    nw = [len(f.split()) for f in fr]; sy = [syl(f) for f in fr]
    P, C = len(fr), len(ch); fala = sum(b - a for a, b in ch); R = sum(sy) / max(fala, .1)
    cum = [0]; scum = [0]
    for x in sy: cum.append(cum[-1] + x)
    for a, b in ch: scum.append(scum[-1] + b - a)
    def custo(j1, j2, c1, c2):
        d = scum[c2] - scum[c1]; e = (cum[j2] - cum[j1]) / R
        return (math.log(max(d, .05) / e)) ** 2 * 2 + .25 * (c2 - c1 - 1) + .15 * (j2 - j1 - 1)
    INF = 1e18; dp = {(0, 0): (0.0, None)}
    for j in range(1, P + 1):
        for c in range(1, C + 1):
            best = (INF, None)
            for j1 in range(max(0, j - 5), j):
                for c1 in range(max(0, c - 10), c):
                    if (j1, c1) not in dp: continue
                    v = dp[(j1, c1)][0] + custo(j1, j, c1, c)
                    if v < best[0]: best = (v, (j1, c1))
            if best[1] is not None: dp[(j, c)] = best
    st = (P, C)
    if st not in dp: return None, ini
    gr = []
    while st != (0, 0): pr = dp[st][1]; gr.append((pr[0], st[0], pr[1], st[1])); st = pr
    gr.reverse()
    wcum = [0]
    for x in nw: wcum.append(wcum[-1] + x)
    # tempo local da cena: a cena i (i>0) começa no meio do respiro inserido → local = original − meio do corte + PA/2
    base = 0.0 if i == 0 else (cortes[i - 1][0] + cortes[i - 1][1]) / 2 - PA / 2
    anc = []
    for j1, j2, c1, c2 in gr:
        # dentro do grupo, as frases se repartem pelo tempo de fala proporcional às sílabas
        segs = ch[c1:c2]; tot = sum(b - a for a, b in segs); acc = 0
        def pos(frac):  # fração do tempo de fala do grupo → tempo original
            alvo = frac * tot; s = 0
            for a, b in segs:
                if s + (b - a) >= alvo - 1e-9: return a + (alvo - s)
                s += b - a
            return segs[-1][1]
        anc.append([round(segs[0][0] - base, 3), wcum[j1]])
        for j in range(j1 + 1, j2): anc.append([round(pos((cum[j] - cum[j1]) / (cum[j2] - cum[j1])) - base, 3), wcum[j]])
        anc.append([round(segs[-1][1] - base, 3), wcum[j2]])
    return anc, base

SYNC = []
for i in range(len(par)):
    a, _ = cena(i); SYNC.append(a)
    print(f"cena {i:2d}: {'sem solução' if a is None else f'{len(a)} âncoras, fala de {a[0][0]:.1f}s a {a[-1][0]:.1f}s, {a[-1][1]} palavras'}")
h = open(f"{pasta}/video.html", encoding="utf-8").read()
linha = "window.SYNC = " + json.dumps(SYNC, separators=(",", ":")) + ";   // 🎯 gerado por sync_cenas.py"
if "window.SYNC = " in h: h = re.sub(r"window\.SYNC = .*?;   // 🎯 gerado por sync_cenas\.py", lambda m: linha, h)
else: h = h.replace("function render(t) {", linha + "\nfunction render(t) {", 1)
open(f"{pasta}/video.html", "w", encoding="utf-8").write(h)
print("SYNC gravado em", f"{pasta}/video.html")

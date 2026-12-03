"""Monta o vídeo "8 ferramentas" (estudo do professor): painel com texto + exemplo no quadro + narração por cena."""
import subprocess, glob, os
from PIL import Image, ImageDraw, ImageFont
AQ = "/home/claude/estudo-animacao"; V = f"{AQ}/video-8"; OUT = f"{V}/seg"; os.makedirs(OUT, exist_ok=True)
FB = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"
FBL = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf" if os.path.exists("/usr/share/fonts/opentype/inter/InterDisplay-Black.otf") else FB
FM = "/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf"
f = lambda p, s: ImageFont.truetype(p, s)
dur = lambda p: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout)
voz = [sorted(glob.glob(f"{V}/voz/cenas/{i:02d}-*.mp3"), key=os.path.getmtime)[-1] for i in range(10)]
MG = f"{AQ}/mg-styles-15"
SEG = [  # (numero, nome, o que é, selo, conteúdo)
 (None, "8 ferramentas", "para fazer vídeos com o Claude escrevendo código", "", ("abertura",)),
 (1, "lemo-opuscar", "Um cardápio com 99 estilos de filme. Você escolhe o estilo, conta a história e o Claude faz o filme em código.", "✅ real: os pôsteres dos 99 estilos", ("pan", f"{V}/assets/lemo-grade.jpg")),
 (2, "mg-styles-15", "15 estilos de motion graphics (animação de formas, ícones e textos), cada um com filme, pedido e código.", "✅ real: trechos dos filmes dele", ("filmes", [f"{MG}/videos/{n}.mp4" for n in ["03-isometric", "19-paperclip", "05-cel-boil", "22-hud"]])),
 (3, "ClaudeAnimationBase", "Um kit para dar vida a personagens: 31 emoções atuadas (encolhe, reage e se acomoda).", "⚠️ nosso: o Cronobô com a técnica do kit", ("loop", "/tmp/anim/teste-cronobo-emocoes.mp4")),
 (4, "opus-video-prompts", "Uma coleção de pedidos prontos (prompts) para copiar e adaptar.", "✅ real: a página do repositório", ("rola", f"{V}/assets/opus-video-prompts.png")),
 (5, "awesome-opus5-5-videos", "Uma galeria com mais de 700 vídeos de sucesso, cada um com o pedido que o criador usou.", "✅ real: a página do repositório", ("rola", f"{V}/assets/awesome-opus5-5-videos.png")),
 (6, "awesome-claude-5-5-videos", "Um manual de campo: o caminho completo, do roteiro ao vídeo pronto.", "✅ real: a página do repositório", ("rola", f"{V}/assets/awesome-claude-5-5-videos.png")),
 (7, "pdoom-video", "Um videoclipe feito só com código, em 4K, com a letra acendendo no ritmo, como no karaokê.", "⚠️ nosso, no mesmo estilo (a música tem dono)", ("loop", f"{MG}/demos/v8-karaoke/out/video.mp4")),
 (8, "PDoomVideo", "Outro videoclipe da mesma música, pintado com pincel e aquarela digitais. Dele nasceu o kit de emoções.", "⚠️ nosso, no mesmo estilo (a música tem dono)", ("loop", f"{MG}/demos/v8-aquarela/out/video.mp4")),
 (None, "Prof. Welington Laignier", "Ferramentas para aprender a fazer vídeos cada vez melhores.", "", ("abertura",)),
]
def quebra(d, txt, fonte, larg):
    linhas, l = [], ""
    for p in txt.split():
        t = (l + " " + p).strip()
        if d.textlength(t, font=fonte) > larg: linhas.append(l); l = p
        else: l = t
    return linhas + [l]
def painel(i, n, nome, oque, selo):
    im = Image.new("RGB", (1920, 1080), "#0f172a"); d = ImageDraw.Draw(im)
    if n is None:
        d.text((960, 430), nome, font=f(FBL, 110), fill="#f8fafc", anchor="mm")
        for k, l in enumerate(quebra(d, oque, f(FM, 46), 1500)): d.text((960, 560 + k * 60), l, font=f(FM, 46), fill="#94a3b8", anchor="mm")
        d.text((960, 1010), "Estudo · Prof. Welington Laignier", font=f(FM, 28), fill="#475569", anchor="mm")
        return im
    d.rounded_rectangle((60, 220, 200, 330), 22, fill="#f97316"); d.text((130, 275), f"{n}/8", font=f(FBL, 56), fill="#fff", anchor="mm")
    fn = f(FBL, 50 if len(nome) < 20 else 38); y = 380
    for l in quebra(d, nome, fn, 470): d.text((60, y), l, font=fn, fill="#f8fafc"); y += 62
    y += 20
    for l in quebra(d, oque, f(FM, 34), 470): d.text((60, y), l, font=f(FM, 34), fill="#cbd5e1"); y += 46
    if selo:
        cor = "#22c55e" if selo.startswith("✅") else "#f59e0b"; s = selo[2:].strip()
        y += 30; d.rounded_rectangle((60, y, 530, y + 18 + 40 * len(quebra(d, s, f(FB, 28), 420))), 14, outline=cor, width=3)
        for k, l in enumerate(quebra(d, s, f(FB, 28), 420)): d.text((80, y + 12 + 40 * k), l, font=f(FB, 28), fill=cor)
    d.rounded_rectangle((570, 170, 1870, 910), 24, fill="#1e293b")
    d.text((1220, 1000), "github.com", font=f(FM, 26), fill="#475569", anchor="mm")
    return im
def run(a): subprocess.run(a, check=True, capture_output=True)
partes = []
for i, (n, nome, oque, selo, cont) in enumerate(SEG):
    D = round(dur(voz[i]) + 0.6, 2); pn = f"{OUT}/painel{i}.png"; painel(i, n, nome, oque, selo).save(pn)
    clip = f"{OUT}/conteudo{i}.mp4"; tipo = cont[0]
    if tipo == "pan":
        run(["ffmpeg", "-y", "-loop", "1", "-i", cont[1], "-t", str(D), "-vf",
             f"scale=4320:-1,crop=2560:1440:x='(iw-2560)*t/{D}':y='(ih-1440)*(0.5-0.5*cos(PI*t/{D}))',scale=1280:720,fps=30", "-pix_fmt", "yuv420p", clip])
    elif tipo == "rola":
        run(["ffmpeg", "-y", "-loop", "1", "-i", cont[1], "-t", str(D), "-vf",
             f"crop=1280:720:0:'min(ih-720,max(0,(t-1)*170))',fps=30", "-pix_fmt", "yuv420p", clip])
    elif tipo == "loop":
        run(["ffmpeg", "-y", "-stream_loop", "-1", "-i", cont[1], "-t", str(D), "-vf", "scale=1280:720,fps=30", "-an", "-pix_fmt", "yuv420p", clip])
    elif tipo == "filmes":
        q = D / len(cont[1]); ins = []; fc = ""
        for k, p in enumerate(cont[1]): ins += ["-ss", "2", "-t", f"{q:.3f}", "-i", p]; fc += f"[{k}:v]scale=1280:720,fps=30,setsar=1[v{k}];"
        fc += "".join(f"[v{k}]" for k in range(len(cont[1]))) + f"concat=n={len(cont[1])}:v=1[o]"
        run(["ffmpeg", "-y", *ins, "-filter_complex", fc, "-map", "[o]", "-an", "-pix_fmt", "yuv420p", clip])
    else:
        run(["ffmpeg", "-y", "-loop", "1", "-i", f"{V}/assets/lemo-grade.jpg", "-t", str(D), "-vf",
             f"scale=-2:1080,crop=1280:720:'(iw-1280)*t/{D}':180,eq=brightness=-0.25,fps=30", "-pix_fmt", "yuv420p", clip])
    seg = f"{OUT}/seg{i}.mp4"
    if n is None:   # abertura/fecho: o mosaico apagado ao fundo e o painel por cima com transparência
        run(["ffmpeg", "-y", "-i", clip, "-loop", "1", "-i", pn, "-i", voz[i], "-filter_complex",
             f"[0:v]scale=1920:1080,boxblur=8[bg];[1:v]format=rgba,colorchannelmixer=aa=0.86[p];[bg][p]overlay=0:0:shortest=1,fade=in:0:12,fade=out:st={D-0.4}:d=0.4[v];[2:a]adelay=300|300,apad[a]",
             "-map", "[v]", "-map", "[a]", "-t", str(D), "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-ar", "48000", "-ac", "2", seg])
    else:
        run(["ffmpeg", "-y", "-loop", "1", "-i", pn, "-i", clip, "-i", voz[i], "-filter_complex",
             f"[0:v][1:v]overlay=580:180:shortest=1,fade=in:0:8,fade=out:st={D-0.3}:d=0.3[v];[2:a]adelay=300|300,apad[a]",
             "-map", "[v]", "-map", "[a]", "-t", str(D), "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "aac", "-ar", "48000", "-ac", "2", seg])
    partes.append(seg); print(i, nome, D)
open(f"{OUT}/lista.txt", "w").write("".join(f"file '{p}'\n" for p in partes))
run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", f"{OUT}/lista.txt", "-c", "copy", f"{V}/8-ferramentas-video-com-codigo.mp4"])
print("ok", dur(f"{V}/8-ferramentas-video-com-codigo.mp4"))

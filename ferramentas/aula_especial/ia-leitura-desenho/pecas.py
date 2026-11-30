"""Gera as figuras do desenho da leitura guiada (Museu da IA, 9º) com as MESMAS funções de desenho do vídeo
(ferramentas/video2d/especial-ia-9ano/video.html), para os personagens ficarem iguais no vídeo e na leitura.
uso: python3 pecas.py   → pecas/*.png"""
import asyncio, base64, os
from playwright.async_api import async_playwright
AQUI = os.path.dirname(os.path.abspath(__file__))
VIDEO = os.path.join(AQUI, "../../video2d/especial-ia-9ano/video.html")
P = 'pioneiro(Object.assign({x:640,y:600,s:2.2,braco:-1.2},'
FIG = {
 "cronobo0": "cronobo(640,640,1.6,0.4,{pecas:0,olhos:'normal'})",
 "cronobo3": "cronobo(640,640,1.6,0.4,{pecas:3,olhos:'feliz'})",
 "cronobo8": "cronobo(640,640,1.6,0.4,{pecas:8,olhos:'feliz',bracoD:-2.6})",
 "cronoboSusto": "cronobo(640,640,1.6,0.4,{pecas:8,olhos:'susto'})",
 "ada": P + "ADA))", "babbage": P + "BABB))", "turing": P + "TURING))", "mccarthy": P + "MCCARTHY))",
 "rosenblatt": P + "ROSEN))", "kasparov": P + "KASPAROV))", "feifei": P + "FEIFEI))",
 "mcculloch": "{x:640,y:600,s:2.2,pele:'#f1c7a0',cab:'#e5e7eb',estilo:'ondulado',barba:'#e5e7eb',roupa:'terno',cor:'#44403c',gravata:'#991b1b',braco:-1.2}",
 "pitts": "{x:640,y:600,s:2.2,pele:'#f1c7a0',cab:'#57534e',estilo:'curto',roupa:'camisa',cor:'#e2e8f0',calca:'#475569',braco:-.6}",
 "karen": "{x:640,y:600,s:2.2,pele:'#f1c7a0',cab:'#57534e',estilo:'curto',roupa:'terno',cor:'#334155',gravata:false,braco:-1.4}",
 "hinton": "{x:640,y:600,s:2.2,pele:'#f1c7a0',cab:'#e5e7eb',estilo:'lisoLado',roupa:'camisa',cor:'#1e3a8a',calca:'#334155',braco:-1}",
 "maquina": "maquinaAnalitica(640,520,1.3,0.3)",
 "cartao": "cartaoPerfurado(640,360,3,0)",
 "deepblue": "(armarioDB(560,640,0.3,0),armarioDB(720,640,0.3,1))",
 "neuronio": "neuronioArt(640,360,1,[1,1,0],2,1)",
}
for k in ["mcculloch", "pitts", "karen", "hinton"]: FIG[k] = "pioneiro(" + FIG[k] + ")"
JS = """(cod) => { g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,1280,720); g.save(); eval(cod); g.restore(); g.setTransform(1,0,0,1,0,0);
 const d = g.getImageData(0,0,1280,720).data; let x0=1280,y0=720,x1=0,y1=0;
 for (let y=0;y<720;y++) for (let x=0;x<1280;x++) if (d[(y*1280+x)*4+3]>8){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
 const w=x1-x0+1,h=y1-y0+1, o=document.createElement('canvas'); o.width=w; o.height=h; o.getContext('2d').drawImage(c,x0,y0,w,h,0,0,w,h); return o.toDataURL('image/png'); }"""
async def m():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width": 1280, "height": 720})
        await pg.goto("file://" + VIDEO); await pg.wait_for_function("window.pronto===true")
        for nome, cod in FIG.items():
            try:
                url = await pg.evaluate(JS, cod)
                open(os.path.join(AQUI, "pecas", nome + ".png"), "wb").write(base64.b64decode(url.split(",")[1])); print("ok", nome)
            except Exception as e: print("ERRO", nome, str(e)[:200])
        await b.close()
asyncio.run(m())

"""Tira os prints do desenho (telas.html) → prints/T*.png"""
import asyncio, os
from playwright.async_api import async_playwright
AQUI = os.path.dirname(os.path.abspath(__file__))
async def m():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width": 1400, "height": 900})
        await pg.goto("file://" + os.path.join(AQUI, "telas.html")); await pg.wait_for_function("window.pronto===true"); await pg.wait_for_timeout(600)
        os.makedirs(os.path.join(AQUI, "prints"), exist_ok=True)
        for el in await pg.query_selector_all(".tela[id]"):
            i = await el.get_attribute("id"); await el.screenshot(path=os.path.join(AQUI, "prints", i.upper() + ".png")); print(i)
        await b.close()
asyncio.run(m())

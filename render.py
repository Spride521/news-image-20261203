"""Render render.html to entry.png (1024x1024) with headless Chromium.

Build-time tool only: the submitted program (main.ts) just copies the
rendered entry.png, so the sandbox runs are byte-identical by construction.
"""
import sys
from playwright.sync_api import sync_playwright

SRC = "/home/hatch/workspace/makefun/entries/news-image-20261203/render.html"
OUT = "/home/hatch/workspace/makefun/entries/news-image-20261203/entry.png"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1024, "height": 1024},
                            device_scale_factor=1)
    page.goto("file://" + SRC)
    page.wait_for_timeout(400)
    page.screenshot(path=OUT)
    browser.close()

print("wrote", OUT)

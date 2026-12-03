"""Builds one 35mm film-frame texture per image: film base, 4 perforations per side,
edge print, and the picture contained in a 3:2 window. Output: blender/textures/frame-NN.png"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "assets"
OUT = ROOT / "blender" / "textures"
W, H = 1200, 1000
WIN = (60, 140, 1140, 860)  # 1080 x 720 window, 3:2
BASE = (11, 12, 14, 255)
EDGE = (242, 179, 61, 255)  # --tape, the film edge print

# Code and film alternate on one strip, like the page.
SOURCES = [
    "projects/clinic-assistant.jpg", "posters/poster-01.jpg", "sites/site-04.jpg", "reels/reel-03.jpg",
    "projects/gmail-ai-assistant.jpg", "posters/poster-02.jpg", "sites/site-01.jpg", "reels/reel-05.jpg",
    "projects/weather-bot.jpg", "posters/poster-03.jpg", "posters/poster-05.jpg", "reels/reel-01.jpg",
    "posters/poster-06.jpg", "posters/poster-08.jpg", "reels/reel-04.jpg", "posters/poster-04.jpg",
]

font = ImageFont.truetype("C:/Windows/Fonts/consola.ttf", 30)


def frame(src: Path, n: int) -> Image.Image:
    im = Image.new("RGBA", (W, H), BASE)
    d = ImageDraw.Draw(im)
    # Perforations: 4 per side, punched through (transparent).
    for i in range(4):
        x = 75 + i * 300
        for y0 in (38, H - 98):
            d.rounded_rectangle((x, y0, x + 150, y0 + 60), radius=12, fill=(0, 0, 0, 0))
    # Edge print in the gaps between holes.
    d.text((250, 104), f"OB 2026  {n:02d}", font=font, fill=EDGE, anchor="lm")
    d.text((850, H - 104), f"{n:02d}A  \u25b8", font=font, fill=EDGE, anchor="lm")
    # Picture: covers the window when it is landscape, contained when it is portrait.
    pic = Image.open(src).convert("RGB")
    ww, wh = WIN[2] - WIN[0], WIN[3] - WIN[1]
    if pic.width / pic.height >= 1.2:
        pic = ImageOps.fit(pic, (ww, wh), Image.LANCZOS)
        im.paste(pic, WIN[:2])
    else:
        pic = ImageOps.contain(pic, (ww, wh), Image.LANCZOS)
        d.rectangle(WIN, fill=(5, 5, 6, 255))
        im.paste(pic, (WIN[0] + (ww - pic.width) // 2, WIN[1] + (wh - pic.height) // 2))
    return im


OUT.mkdir(parents=True, exist_ok=True)
for i, rel in enumerate(SOURCES, start=1):
    frame(ASSETS / rel, i).save(OUT / f"frame-{i:02d}.png")
print(f"{len(SOURCES)} frames -> {OUT}")

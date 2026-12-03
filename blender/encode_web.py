"""Encode the Blender render (blender/render/f_0001..0072.png, 1600x900) as WebP frames for the site.

  python blender/encode_web.py

wide: 1280x720 for screens from 720px; tall: a 4:5 centre crop at 640x800 for phones.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "render"
OUT = ROOT.parent / "public" / "assets" / "3d" / "film"


def main() -> None:
    files = sorted(SRC.glob("f_*.png"))
    if not files:
        raise SystemExit(f"no frames in {SRC}")
    (OUT / "wide").mkdir(parents=True, exist_ok=True)
    (OUT / "tall").mkdir(parents=True, exist_ok=True)
    total = 0
    for n, f in enumerate(files, start=1):
        img = Image.open(f).convert("RGB")
        w, h = img.size
        wide = img.resize((1280, 720), Image.LANCZOS)
        cw = round(h * 4 / 5)
        tall = img.crop(((w - cw) // 2, 0, (w + cw) // 2, h)).resize((640, 800), Image.LANCZOS)
        for name, im, q in (("wide", wide, 72), ("tall", tall, 70)):
            path = OUT / name / f"f-{n:03d}.webp"
            im.save(path, "WEBP", quality=q, method=6)
            total += path.stat().st_size
    print(f"{len(files)} frames, {total / 1e6:.1f} MB for both sets")


if __name__ == "__main__":
    main()

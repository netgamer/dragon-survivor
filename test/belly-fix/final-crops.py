"""Final 'after' cells for the belly fix report: 3/4 and top-down, in-game."""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RAW = Path("shots/belly-fix/raw/after")
FONT = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf"
BOLD = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.otf"
DPR = 2


def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.truetype(FONT, size)


def cell(element, zoom, side):
    png = Image.open(RAW / f"{element}-{zoom}.png").convert("RGB")
    b = json.loads((RAW / f"{element}-{zoom}.json").read_text())
    W, H = png.size
    pad = 0.14
    w, h = b["w"] * (1 + pad * 2), b["h"] * (1 + pad * 2)
    s = max(w, h)
    cx, cy = (b["x"] + b["w"] / 2) * DPR, (b["y"] + b["h"] / 2) * DPR
    box = tuple(int(round(v)) for v in (cx - s * DPR / 2, cy - s * DPR / 2, cx + s * DPR / 2, cy + s * DPR / 2))
    box = (max(0, box[0]), max(0, box[1]), min(W, box[2]), min(H, box[3]))
    return png.crop(box).resize((side, side), Image.LANCZOS)


def sheet(zoom, elements, out, title, side=520):
    pad, head = 16, 0
    label_h = 54
    width = pad + len(elements) * (side + pad)
    height = head + label_h + side + pad + 44
    img = Image.new("RGB", (width, height), (16, 14, 34))
    d = ImageDraw.Draw(img)
    f_label = font(BOLD, 30)
    for i, el in enumerate(elements):
        x = pad + i * (side + pad)
        name = el.upper()
        d.text((x + (side - d.textlength(name, font=f_label)) / 2, head + 10), name, font=f_label, fill=(200, 196, 240))
        img.paste(cell(el, zoom, side), (x, head + label_h))
    out = Path(out)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out)
    print(out, img.size)


els = (sys.argv[1] if len(sys.argv) > 1 else "diamond,fire").split(",")
sheet("quarter", els, "shots/belly-fix/final-quarter.png", "3/4")
if "top" in sys.argv:
    sheet("top", els, "shots/belly-fix/final-top.png", "top")

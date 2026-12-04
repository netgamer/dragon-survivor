"""before/after cropped comparison sheets for the 3D dragon fix.

Usage: python3 test/dragon3d-fix/compose.py <zoom> <elements csv> <out.png> [title] [cell]
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RAW = Path("shots/belly-fix/raw")
FONT = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf"
BOLD = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.otf"
DPR = 2  # deviceScaleFactor of the phone context


def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.truetype(FONT, size)


def load(variant, element, zoom):
    png = RAW / variant / f"{element}-{zoom}.png"
    meta = RAW / variant / f"{element}-{zoom}.json"
    return Image.open(png).convert("RGB"), json.loads(meta.read_text())


def union_box(boxes, pad=0.1):
    x0 = min(b["x"] for b in boxes)
    y0 = min(b["y"] for b in boxes)
    x1 = max(b["x"] + b["w"] for b in boxes)
    y1 = max(b["y"] + b["h"] for b in boxes)
    w, h = x1 - x0, y1 - y0
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    side = max(w, h) * (1 + pad * 2)
    return (cx - side / 2, cy - side / 2, cx + side / 2, cy + side / 2)


def main():
    zoom = sys.argv[1] if len(sys.argv) > 1 else "close"
    elements = (sys.argv[2] if len(sys.argv) > 2 else "diamond").split(",")
    out = Path(sys.argv[3] if len(sys.argv) > 3 else "shots/dragon3d-fix/compare.png")
    title = sys.argv[4] if len(sys.argv) > 4 else ""
    cell = int(sys.argv[5]) if len(sys.argv) > 5 else 460

    zkey = "phone" if zoom == "full" else zoom
    imgs = {el: {v: load(v, el, zkey)[0] for v in ("before", "after")} for el in elements}
    metas = {el: {v: load(v, el, zkey)[1] for v in ("before", "after")} for el in elements}

    if zoom == "full":
        # whole phone frame, honest in-game size; before/after per element
        w, h = 390, 844
        pad = 14
        head = 92 if title else 0
        label_h = 56
        cols = 2 * len(elements)
        width = pad + cols * (w + pad)
        height = head + label_h + h + pad + 40
        sheet = Image.new("RGB", (width, height), (16, 14, 34))
        draw = ImageDraw.Draw(sheet)
        if title:
            f = font(BOLD, 40)
            draw.text(((width - draw.textlength(title, font=f)) / 2, 24), title, font=f, fill=(240, 238, 255))
        f_row = font(BOLD, 28)
        f_el = font(BOLD, 24)
        labels = [("before", "수정 전", (255, 138, 128)), ("after", "수정 후", (140, 240, 190))]
        for c, el in enumerate(elements):
            for i, (v, label, color) in enumerate(labels):
                x = pad + (c * 2 + i) * (w + pad)
                draw.text((x + 8, head + 6), label, font=f_row, fill=color)
                tile = imgs[el][v].resize((w, h), Image.LANCZOS)
                sheet.paste(tile, (x, head + label_h))
                name = el.upper()
                draw.text((x + (w - draw.textlength(name, font=f_el)) / 2, head + label_h + h + 8), name, font=f_el, fill=(190, 186, 230))
        out.parent.mkdir(parents=True, exist_ok=True)
        sheet.save(out)
        print(out, sheet.size)
        return

    # one crop window per element, shared by both variants → direct comparison
    crops = {}
    for el in elements:
        box = union_box([metas[el]["before"], metas[el]["after"]])
        W, H = imgs[el]["before"].size
        crops[el] = tuple(
            max(0, min(v, lim)) for v, lim in zip((int(round(x * DPR)) for x in box), (W, H, W, H))
        )

    pad = 14
    head = 92 if title else 0
    row_label_h = 44
    label_h = 56
    f_el = font(BOLD, 26)
    f_row = font(BOLD, 28)
    rows = [("before", "수정 전", (255, 138, 128)), ("after", "수정 후", (140, 240, 190))]

    if len(elements) == 1:
        # a single dragon: before and after side by side
        el = elements[0]
        width = pad + 2 * (cell + pad)
        height = head + 34 + cell + pad
        sheet = Image.new("RGB", (width, height), (16, 14, 34))
        draw = ImageDraw.Draw(sheet)
        if title:
            f = font(BOLD, 40)
            draw.text(((width - draw.textlength(title, font=f)) / 2, 24), title, font=f, fill=(240, 238, 255))
        for c, (v, label, color) in enumerate(rows):
            x = pad + c * (cell + pad)
            draw.text((x + 10, head + 4), label, font=f_row, fill=color)
            tile = imgs[el][v].crop(crops[el]).resize((cell, cell), Image.LANCZOS)
            sheet.paste(tile, (x, head + 34))
        out.parent.mkdir(parents=True, exist_ok=True)
        sheet.save(out)
        print(out, sheet.size)
        return

    cols = len(elements)
    width = pad + cols * (cell + pad)
    height = head + label_h + 2 * (row_label_h + cell) + pad
    sheet = Image.new("RGB", (width, height), (16, 14, 34))
    draw = ImageDraw.Draw(sheet)

    if title:
        f = font(BOLD, 40)
        draw.text(((width - draw.textlength(title, font=f)) / 2, 24), title, font=f, fill=(240, 238, 255))
    for c, el in enumerate(elements):
        x = pad + c * (cell + pad)
        t = el.upper()
        draw.text((x + (cell - draw.textlength(t, font=f_el)) / 2, head + 16), t, font=f_el, fill=(200, 196, 240))

    for r, (v, label, color) in enumerate(rows):
        y = head + label_h + r * (row_label_h + cell)
        draw.text((pad, y + 4), label, font=f_row, fill=color)
        for c, el in enumerate(elements):
            tile = imgs[el][v].crop(crops[el]).resize((cell, cell), Image.LANCZOS)
            sheet.paste(tile, (pad + c * (cell + pad), y + row_label_h))

    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out)
    print(out, sheet.size)


main()

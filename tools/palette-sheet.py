#!/usr/bin/env python3
"""Compose profile-card vs in-arena 3D sheets from shots/palette-sync."""
import os
import sys
from PIL import Image, ImageDraw, ImageFont

DIR = 'shots/palette-sync'
FONT = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf'
KO = {
    'fire': '불꽃', 'ice': '서리', 'thunder': '뇌광', 'forest': '이끼',
    'gold': '황금', 'diamond': '다이아', 'white': '상아', 'spotted': '점무늬',
}
ORDER = ['fire', 'ice', 'thunder', 'forest', 'gold', 'diamond', 'white', 'spotted']


def sheet(elements, out):
    cell_w, cell_h = 300, 400
    pad, head, foot = 10, 34, 26
    W = pad + len(elements) * (cell_w + pad)
    H = head + 2 * (cell_h + foot) + pad
    img = Image.new('RGB', (W, H), (18, 16, 40))
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT, 20)
    fs = ImageFont.truetype(FONT, 16)
    d.text((pad, 8), '프로필 카드 (2D)  /  인게임 3D (스테이지 1)', font=f, fill=(230, 225, 255))
    for i, el in enumerate(elements):
        x = pad + i * (cell_w + pad)
        for row, pre in enumerate(('card', 'game')):
            y = head + row * (cell_h + foot)
            d.rectangle([x, y, x + cell_w, y + cell_h], fill=(30, 26, 60))
            p = f'{DIR}/{pre}-{el}.png'
            if os.path.exists(p):
                im = Image.open(p).convert('RGB')
                im.thumbnail((cell_w, cell_h), Image.LANCZOS)
                img.paste(im, (x + (cell_w - im.width) // 2, y + (cell_h - im.height) // 2))
            else:
                d.text((x + 10, y + 10), 'missing', font=fs, fill=(255, 120, 120))
            d.text((x + 6, y + cell_h + 4), f'{KO[el]} {el}', font=fs, fill=(200, 195, 240))
    img.save(out)
    print(out, img.size)


if __name__ == '__main__':
    which = sys.argv[1] if len(sys.argv) > 1 else 'all'
    if which == 'diamond':
        sheet(['diamond'], f'{DIR}/compare-diamond.png')
    else:
        sheet(ORDER, f'{DIR}/compare-8.png')

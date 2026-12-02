from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import os

S = 'projects/dragon-survivor/shots/store'
FONT = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf'


def cover(im, w, h):
    sw, sh = im.size
    scale = max(w / sw, h / sh)
    im = im.resize((round(sw * scale), round(sh * scale)), Image.LANCZOS)
    left = (im.width - w) // 2
    top = (im.height - h) // 2
    return im.crop((left, top, left + w, top + h))


# ---------- app logo 600 x 600 ----------
icon = Image.open(f'{S}/icon-raw.png').convert('RGB')
inset = 92
side = icon.width - inset * 2
icon_crop = icon.crop((inset, inset, inset + side, inset + side))
logo = icon_crop.resize((600, 600), Image.LANCZOS)
logo.save(f'{S}/app-logo-600.png')

# dark mode logo: deeper background, dimmer highlight, same subject
dark = logo.point(lambda v: int(v * 0.80))
dark = ImageEnhance.Contrast(dark).enhance(1.12)
# soft radial vignette so the icon sits well on a near-black tray
vig = Image.new('L', (600, 600), 0)
d = ImageDraw.Draw(vig)
d.ellipse((-140, -140, 740, 740), fill=255)
vig = vig.filter(ImageFilter.GaussianBlur(90))
black = Image.new('RGB', (600, 600), (10, 6, 20))
dark = Image.composite(dark, black, vig)
dark.save(f'{S}/app-logo-dark-600.png')

# ---------- key art compositions ----------


def key_art(w, h, title_size, sub_size, tag_size, out, title, sub):
    art = cover(Image.open(f'{S}/keyart-raw.png').convert('RGB'), w, h)
    # darken right side for copy
    shade = Image.new('L', (w, h), 0)
    sd = ImageDraw.Draw(shade)
    for x in range(w):
        t = max(0.0, (x - w * 0.42) / (w * 0.58))
        sd.line([(x, 0), (x, h)], fill=int(min(1.0, t) ** 1.25 * 215))
    art = Image.composite(Image.new('RGB', (w, h), (8, 4, 18)), art, shade)

    draw = ImageDraw.Draw(art)
    title_font = ImageFont.truetype(FONT, title_size)
    sub_font = ImageFont.truetype(FONT, sub_size)
    tag_font = ImageFont.truetype(FONT, tag_size)

    right = w - int(w * 0.055)
    y = int(h * 0.30)
    # tag
    tag = 'S U R V I V E   ·   H A T C H   ·   E V O L V E'
    tw = draw.textlength(tag, font=tag_font)
    draw.text((right - tw, y), tag, font=tag_font, fill=(206, 170, 255))
    y += int(tag_size * 1.9)

    # title with glow
    glow = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    ttw = draw.textlength(title, font=title_font)
    gd.text((right - ttw, y), title, font=title_font, fill=(255, 120, 240, 255), stroke_width=6, stroke_fill=(255, 120, 240, 255))
    glow = glow.filter(ImageFilter.GaussianBlur(title_size * 0.14))
    art = Image.alpha_composite(art.convert('RGBA'), glow)
    draw = ImageDraw.Draw(art)
    draw.text((right - ttw, y), title, font=title_font, fill=(255, 255, 255), stroke_width=2, stroke_fill=(255, 255, 255))
    y += int(title_size * 1.28)

    stw = draw.textlength(sub, font=sub_font)
    draw.text((right - stw, y), sub, font=sub_font, fill=(226, 214, 255))
    art.convert('RGB').save(out)
    print(out, art.size)


key_art(1932, 828, 150, 56, 30, f'{S}/thumbnail-1932x828.png',
        '드래곤 서바이버', '알을 뽑아 드래곤을 부화시키고, 3분을 버텨라!')
key_art(1504, 741, 118, 44, 24, f'{S}/preview-landscape-1504x741.png',
        '드래곤 서바이버', '알 뽑기 × 뱀서라이크 3D 액션')

for f in ['app-logo-600.png', 'app-logo-dark-600.png', 'thumbnail-1932x828.png', 'preview-landscape-1504x741.png']:
    im = Image.open(f'{S}/{f}')
    print(f, im.size, os.path.getsize(f'{S}/{f}') // 1024, 'KB')

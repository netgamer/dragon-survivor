from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

S = 'projects/dragon-survivor/shots/store'
FONT = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf'

# ---- 1. normalise portrait previews to exactly 636 x 1048 ----
for src, dst in [
    ('s3-dex.png', 'preview-2-dex.png'),
    ('s5-levelup.png', 'preview-4-levelup.png'),
]:
    im = Image.open(f'{S}/{src}').convert('RGB')
    im = im.resize((636, 1048), Image.LANCZOS) if im.size != (636, 1048) else im
    im.save(f'{S}/{dst}')
    print(dst, im.size)

for src, dst in [('p1-home.png', 'preview-1-home.png'),
                 ('p3-gacha.png', 'preview-3-gacha.png'),
                 ('p2-battle.png', 'preview-5-battle.png')]:
    im = Image.open(f'{S}/{src}').convert('RGB').resize((636, 1048), Image.LANCZOS)
    im.save(f'{S}/{dst}')
    print(dst, im.size)

# ---- 2. landscape preview 1504 x 741: real gameplay on the key art ----
W, H = 1504, 741
bg = Image.open(f'{S}/keyart-raw.png').convert('RGB')
scale = max(W / bg.width, H / bg.height)
bg = bg.resize((round(bg.width * scale), round(bg.height * scale)), Image.LANCZOS)
bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2,
              (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
bg = ImageEnhance.Brightness(bg).enhance(0.55)
bg = bg.filter(ImageFilter.GaussianBlur(6))

canvas = bg.convert('RGBA')
d = ImageDraw.Draw(canvas)

# phone frame with real gameplay
phone_w, phone_h = 330, 620
shot = Image.open(f'{S}/preview-5-battle.png').convert('RGB').resize((phone_w, phone_h), Image.LANCZOS)
px, py = 1030, (H - phone_h) // 2
mask = Image.new('L', (phone_w, phone_h), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, phone_w, phone_h), radius=44, fill=255)
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(glow).rounded_rectangle((px - 14, py - 14, px + phone_w + 14, py + phone_h + 14),
                                       radius=56, fill=(190, 120, 255, 170))
glow = glow.filter(ImageFilter.GaussianBlur(22))
canvas = Image.alpha_composite(canvas, glow)
shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rounded_rectangle((px + 6, py + 12, px + phone_w + 6, py + phone_h + 12),
                                         radius=44, fill=(0, 0, 0, 150))
shadow = shadow.filter(ImageFilter.GaussianBlur(18))
canvas = Image.alpha_composite(canvas, shadow)
canvas.paste(shot, (px, py), mask)

d = ImageDraw.Draw(canvas)
title_font = ImageFont.truetype(FONT, 132)
sub_font = ImageFont.truetype(FONT, 46)
tag_font = ImageFont.truetype(FONT, 27)
x = 96
d.text((x, 214), 'S U R V I V E   ·   H A T C H', font=tag_font, fill=(206, 170, 255))
ty = 262
ttw = d.textlength('드래곤 서바이버', font=title_font)
tglow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(tglow).text((x, ty), '드래곤 서바이버', font=title_font,
                           fill=(255, 120, 240, 255), stroke_width=6, stroke_fill=(255, 120, 240, 255))
tglow = tglow.filter(ImageFilter.GaussianBlur(18))
canvas = Image.alpha_composite(canvas, tglow)
d = ImageDraw.Draw(canvas)
d.text((x, ty), '드래곤 서바이버', font=title_font, fill=(255, 255, 255),
       stroke_width=2, stroke_fill=(255, 255, 255))
d.text((x, ty + 168), '알을 뽑아 드래곤을 부화시키고,', font=sub_font, fill=(230, 220, 255))
d.text((x, ty + 226), '몰려오는 몬스터를 베며 3분 생존!', font=sub_font, fill=(230, 220, 255))

canvas.convert('RGB').save(f'{S}/preview-landscape-1504x741.png')
print('landscape', canvas.size)

for f in ['preview-1-home.png', 'preview-2-dex.png', 'preview-3-gacha.png',
          'preview-4-levelup.png', 'preview-5-battle.png', 'preview-landscape-1504x741.png',
          'app-logo-600.png', 'app-logo-dark-600.png', 'thumbnail-1932x828.png']:
    im = Image.open(f'{S}/{f}')
    print(f, im.size)

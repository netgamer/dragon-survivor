#!/usr/bin/env python3
"""Android app icon / splash / Play Store graphics from the store masters.

Inputs (already in the repo):
  shots/store/icon-raw.png          1254x1254 master of the dragon head
  shots/store/thumbnail-1932x828.png key art with the Korean title

Outputs:
  shots/store/play-icon-512.png               Google Play store listing icon
  shots/store/feature-graphic-1024x500.png    Google Play feature graphic
  android/app/src/main/res/mipmap-*/...       launcher icons (legacy + adaptive)
  android/app/src/main/res/drawable*/splash.png  launch screen
  android/app/src/main/res/drawable-nodpi/splash_icon.png  Android 12+ splash icon

Run: python3 tools/android-assets.py
"""
import os

from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORE = os.path.join(ROOT, 'shots', 'store')
RES = os.path.join(ROOT, 'android', 'app', 'src', 'main', 'res')

BRAND_BG = (7, 4, 15)          # #07040f — same colour as the game background
ICON_BG = (11, 6, 24)          # #0b0618 — adaptive icon background

# density -> (legacy icon px, adaptive foreground px)
DENSITIES = {
    'mdpi': (48, 108),
    'hdpi': (72, 162),
    'xhdpi': (96, 216),
    'xxhdpi': (144, 324),
    'xxxhdpi': (192, 432),
}

SPLASH = {
    'drawable': (480, 320),
    'drawable-port-mdpi': (320, 480),
    'drawable-port-hdpi': (480, 800),
    'drawable-port-xhdpi': (720, 1280),
    'drawable-port-xxhdpi': (960, 1600),
    'drawable-port-xxxhdpi': (1280, 1920),
    'drawable-land-mdpi': (480, 320),
    'drawable-land-hdpi': (800, 480),
    'drawable-land-xhdpi': (1280, 720),
    'drawable-land-xxhdpi': (1600, 960),
    'drawable-land-xxxhdpi': (1920, 1280),
}


def cover(im, w, h, anchor_x=0.5, anchor_y=0.5):
    sw, sh = im.size
    scale = max(w / sw, h / sh)
    im = im.resize((max(w, round(sw * scale)), max(h, round(sh * scale))), Image.LANCZOS)
    left = round((im.width - w) * anchor_x)
    top = round((im.height - h) * anchor_y)
    return im.crop((left, top, left + w, top + h))


def circle_mask(size, feather=0.06):
    """Antialiased circular alpha mask with a soft edge."""
    scale = 4
    m = Image.new('L', (size * scale, size * scale), 0)
    d = ImageDraw.Draw(m)
    pad = round(size * scale * feather)
    d.ellipse((pad, pad, size * scale - pad, size * scale - pad), fill=255)
    return m.resize((size, size), Image.LANCZOS)


def art():
    """The dragon head art, cropped square (same crop the store logo uses)."""
    im = Image.open(os.path.join(STORE, 'icon-raw.png')).convert('RGB')
    inset = 92
    side = im.width - inset * 2
    return im.crop((inset, inset, inset + side, inset + side))


def medallion(size, world_ratio=0.70, bg_blur=0.06, feather=0.02):
    """Dragon head in a soft circle over a blurred copy of itself.

    Used for the adaptive icon foreground and the launch screen so the artwork
    keeps its edge detail without a hard square boundary on coloured trays.
    """
    a = art()
    canvas = cover(a, size, size)
    canvas = canvas.filter(ImageFilter.GaussianBlur(max(2, int(size * bg_blur))))
    canvas = ImageEnhance.Brightness(canvas).enhance(0.62)
    inner = max(8, round(size * world_ratio))
    head = a.resize((inner, inner), Image.LANCZOS)
    mask = circle_mask(inner, feather=feather)
    canvas.paste(head, ((size - inner) // 2, (size - inner) // 2), mask)
    return canvas


def radial_glow(w, h, color=(120, 40, 220), strength=0.42):
    """Very soft purple glow behind the splash logo."""
    small = Image.new('RGB', (max(2, w // 8), max(2, h // 8)), BRAND_BG)
    d = ImageDraw.Draw(small)
    cx, cy = small.width / 2, small.height / 2
    r = max(small.width, small.height) * 0.55
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=tuple(int(c * strength) for c in color))
    return small.filter(ImageFilter.GaussianBlur(small.width / 8)).resize((w, h), Image.LANCZOS)


def main():
    a = art()

    # ---------------------------------------------------------------- store --
    play_icon = a.resize((512, 512), Image.LANCZOS)
    play_icon.save(os.path.join(STORE, 'play-icon-512.png'), optimize=True)

    thumb = Image.open(os.path.join(STORE, 'thumbnail-1932x828.png')).convert('RGB')
    # Keep the title block on the right intact: crop anchored to the right edge.
    feature = cover(thumb, 1024, 500, anchor_x=1.0, anchor_y=0.5)
    feature.save(os.path.join(STORE, 'feature-graphic-1024x500.png'), optimize=True)

    # ------------------------------------------------------------- launcher --
    for density, (legacy, adaptive) in DENSITIES.items():
        folder = os.path.join(RES, f'mipmap-{density}')
        os.makedirs(folder, exist_ok=True)

        square = a.resize((legacy, legacy), Image.LANCZOS)
        square.save(os.path.join(folder, 'ic_launcher.png'), optimize=True)

        round_icon = a.resize((legacy, legacy), Image.LANCZOS)
        round_icon.putalpha(circle_mask(legacy, feather=0.0))
        round_icon.save(os.path.join(folder, 'ic_launcher_round.png'), optimize=True)

        # Full-bleed layer: the launcher crops it into a circle/squircle, and the
        # head sits inside the 66dp safe zone of the 108dp foreground layer.
        fg = medallion(adaptive, world_ratio=0.60, bg_blur=0.05, feather=0.10)
        fg.convert('RGB').save(os.path.join(folder, 'ic_launcher_foreground.png'), optimize=True)

    # --------------------------------------------------------------- splash --
    for folder_name, (w, h) in SPLASH.items():
        folder = os.path.join(RES, folder_name)
        os.makedirs(folder, exist_ok=True)
        canvas = radial_glow(w, h)
        logo_size = round(min(w, h) * 0.62)
        logo = medallion(logo_size, world_ratio=0.80, bg_blur=0.03)
        logo = logo.convert('RGBA')
        logo.putalpha(circle_mask(logo_size, feather=0.04))
        canvas.paste(logo, ((w - logo_size) // 2, (h - logo_size) // 2), logo)
        canvas.save(os.path.join(folder, 'splash.png'), optimize=True)

    # Android 12+ system splash icon (drawn on the brand background).
    nodpi = os.path.join(RES, 'drawable-nodpi')
    os.makedirs(nodpi, exist_ok=True)
    icon = medallion(512, world_ratio=0.92, bg_blur=0.0).convert('RGBA')
    icon.putalpha(circle_mask(512, feather=0.0))
    icon.save(os.path.join(nodpi, 'splash_icon.png'), optimize=True)

    print('store :', os.path.join(STORE, 'play-icon-512.png'))
    print('store :', os.path.join(STORE, 'feature-graphic-1024x500.png'))
    print('res   : mipmap-* icons, drawable*/splash.png, drawable-nodpi/splash_icon.png')


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""
Generate the eight elemental magic circles for Dragon Survivor.

Rendered procedurally at 2048px and downsampled to 512: every ring, rune and
sigil is crisp at any size, the background is pure black so additive blending
adds nothing outside the circle, and the radial fade guarantees no square edge
can ever show up in game.

Output: src/assets/magic-circles/<element>.webp
Preview: work/magic-circles/raw/<element>.png (for eyeballing at 512)

    python3 tools/magic-circle-gen.py [fire ice ...]
"""
import math
import os
import random
from PIL import Image, ImageDraw, ImageFilter, ImageChops

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SS = 2048
OUT = 512
C = SS / 2
R = 940.0
TAU = math.pi * 2


# ----------------------------------------------------------------- primitives

def P(r, a):
    """Polar → cartesian, angle 0 at 3 o'clock going clockwise."""
    return (C + math.cos(a) * r, C + math.sin(a) * r)


def ring(d, r, w, v=255):
    d.ellipse([C - r, C - r, C + r, C + r], outline=v, width=max(1, int(w)))


def arc(d, r, a0, a1, w, v=255):
    d.arc([C - r, C - r, C + r, C + r], math.degrees(a0), math.degrees(a1),
          fill=v, width=max(1, int(w)))


def line(d, pts, w, v=255, joint="curve"):
    d.line(pts, fill=v, width=max(1, int(w)), joint=joint)
    # round caps
    rad = max(1, int(w)) / 2
    for (x, y) in (pts[0], pts[-1]):
        d.ellipse([x - rad, y - rad, x + rad, y + rad], fill=v)


def dot(d, x, y, r, v=255):
    d.ellipse([x - r, y - r, x + r, y + r], fill=v)


def polar_poly(seq):
    """seq of (radius, angle) → absolute points."""
    return [P(r, a) for r, a in seq]


def star_pts(n, ro, ri, rot=0.0):
    out = []
    for i in range(n * 2):
        r = ro if i % 2 == 0 else ri
        a = rot + i * math.pi / n
        out.append(P(r, a))
    return out


def star_lines(d, n, ro, ri, rot, w, v=255):
    """Star drawn as individual strokes (keeps the crossings readable)."""
    for i in range(n):
        a0 = rot + i * 2 * math.pi / n
        a1 = rot + (i + 1) * 2 * math.pi / n
        a2 = rot + (i + 2) * 2 * math.pi / n
        line(d, [P(ro, a0), P(ri, a1), P(ro, a2)], w, v)


def poly(d, pts, w, v=255, close=True):
    if close:
        pts = list(pts) + [pts[0]]
    line(d, pts, w, v)


def ngon(n, r, rot=0.0):
    return [P(r, rot + i * 2 * math.pi / n) for i in range(n)]


def ticks(d, n, r0, r1, w, rot=0.0, v=255):
    for i in range(n):
        a = rot + i * 2 * math.pi / n
        line(d, [P(r0, a), P(r1, a)], w, v)


def quad_curve(p0, p1, p2, p3, steps=18):
    """Cubic bezier in absolute coordinates."""
    pts = []
    for i in range(steps + 1):
        t = i / steps
        u = 1 - t
        x = u**3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t**3 * p3[0]
        y = u**3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t**3 * p3[1]
        pts.append((x, y))
    return pts


# --------------------------------------------------------------- rune glyphs
# Polylines inside a [-1,1] box, drawn scaled/rotated into the rune band.
RUNES = [
    [[(-0.55, -0.9), (-0.55, 0.9)], [(-0.55, -0.9), (0.5, -0.2)], [(0.5, -0.2), (-0.55, 0.45)]],
    [[(0, -0.95), (0, 0.95)], [(-0.6, -0.35), (0, -0.95), (0.6, -0.35)], [(-0.45, 0.5), (0.45, 0.5)]],
    [[(-0.55, -0.85), (0.5, -0.85), (0.5, 0.05), (-0.4, 0.05)], [(-0.4, 0.05), (-0.4, 0.85), (0.55, 0.85)]],
    [[(-0.6, -0.8), (0.6, -0.8)], [(0, -0.8), (0, 0.85)], [(-0.45, 0.15), (0.45, 0.15)], [(-0.3, 0.85), (0.3, 0.85)]],
    [[(-0.5, -0.9), (0.55, 0), (-0.5, 0.9)], [(-0.5, 0), (0.35, 0)]],
    [[(0, -0.95), (0.6, -0.4), (0.35, 0.3), (-0.3, 0.3), (-0.6, -0.35)], [(0, -0.95), (0, 0.95)]],
    [[(-0.6, 0.85), (-0.6, -0.85), (0.55, -0.85)], [(-0.6, 0), (0.2, 0)], [(0.2, 0), (0.2, -0.85)]],
    [[(-0.55, -0.85), (0.55, -0.15)], [(-0.55, 0.15), (0.55, 0.85)], [(0.55, -0.85), (-0.55, -0.15)]],
    [[(0, -0.9), (0.5, 0), (0, 0.9), (-0.5, 0)], [(0, -0.9), (0, 0.9)]],
    [[(-0.5, -0.9), (-0.5, 0.9), (0.5, 0.9)], [(-0.5, 0), (0.4, 0)]],
    [[(0, -0.9), (0.55, -0.35), (0.3, 0.25), (-0.3, 0.25), (-0.55, -0.35)], [(0.3, 0.25), (0.3, 0.9)], [(-0.3, 0.25), (-0.3, 0.9)]],
    [[(-0.6, -0.8), (0.6, -0.8), (0.6, 0.5), (0, 0.9), (-0.6, 0.5), (-0.6, -0.8)]],
    [[(-0.6, 0.5), (-0.3, -0.7), (0, 0.2), (0.3, -0.7), (0.6, 0.5)]],
    [[(0, -0.9), (0.5, 0.1), (-0.5, 0.1), (0, -0.9)], [(0, 0.1), (0, 0.9)]],
    [[(-0.55, -0.5), (0, -0.9), (0.55, -0.5)], [(0, -0.9), (0, 0.2)], [(-0.5, 0.55), (0.5, 0.55)]],
    [[(-0.6, -0.85), (0.6, -0.85)], [(0, -0.85), (0.6, 0.9)], [(-0.6, 0.9), (0, -0.85)]],
    [[(-0.4, -0.9), (0.4, -0.9), (0.4, 0.1), (-0.4, 0.1), (-0.4, -0.9)], [(0, 0.1), (0, 0.9)]],
    [[(-0.55, 0.4), (0, -0.85), (0.55, 0.4)], [(-0.3, 0.9), (0.3, 0.9)]],
    [[(0, -0.9), (0.6, -0.6), (0.6, 0.6), (0, 0.9), (-0.6, 0.6), (-0.6, -0.6), (0, -0.9)]],
    [[(-0.6, -0.9), (0.6, 0.9)], [(0.6, -0.9), (-0.6, 0.9)]],
]


def glyph(d, strokes, cx, cy, size, rot, w, v=255):
    cr, sr = math.cos(rot), math.sin(rot)
    for s in strokes:
        pts = []
        for (x, y) in s:
            X, Y = x * size, y * size
            pts.append((cx + X * cr - Y * sr, cy + X * sr + Y * cr))
        if len(pts) == 1:
            dot(d, pts[0][0], pts[0][1], max(1, w * 0.5), v)
        else:
            d.line(pts, fill=v, width=max(1, int(w)), joint="curve")


def rune_band(d, r_mid, count, w, size, rot, seed, order=None):
    rnd = random.Random(seed)
    idx = order if order else list(range(len(RUNES)))
    for i in range(count):
        a = rot + i * 2 * math.pi / count
        strokes = RUNES[idx[i % len(idx)] % len(RUNES)]
        cx, cy = P(r_mid, a)
        glyph(d, strokes, cx, cy, size * (0.94 + rnd.random() * 0.12),
              a + math.pi / 2 + (rnd.random() - 0.5) * 0.10, w)


# ----------------------------------------------------------- shared framework

def frame(d, w, rune_count=48, rune_size=26, rune_r=0.905, rot=0.0, seed=7, order=None):
    """Rings, tick marks and runes shared by every element."""
    ring(d, R * 1.0, w * 0.85)
    ring(d, R * 0.972, w * 1.5)
    ring(d, R * 0.958, w * 0.55)
    ring(d, R * 0.855, w * 1.15)
    ring(d, R * 0.842, w * 0.5)
    # fine outer tick ring
    ticks(d, 180, R * 0.958, R * 0.972, w * 0.85, rot)
    ticks(d, 36, R * 0.986, R * 1.0, w * 1.25, rot + math.pi / 36)
    # rune band
    rune_band(d, R * rune_r, rune_count, w * 1.05, rune_size, rot, seed, order)
    # small separator dots between runes
    for i in range(rune_count):
        a = rot + (i + 0.5) * 2 * math.pi / rune_count
        x, y = P(R * 0.884, a)
        dot(d, x, y, w * 1.1)
    return rune_count


def core(d, w, r=0.11, n=6, rot=0.0):
    ring(d, R * r, w * 1.4)
    ring(d, R * (r * 0.62), w * 1.0)
    star_lines(d, n, R * (r * 0.62), R * (r * 0.1), rot, w * 0.9)


def radial_glow(img, color, inner=0.0, outer=0.98, gain=1.0):
    """Radial gradient added under the line work (never square)."""
    g = Image.new("L", (SS, SS), 0)
    gd = ImageDraw.Draw(g)
    steps = 64
    for i in range(steps):
        t = i / steps
        rr = R * (inner + (outer - inner) * t)
        v = int(255 * (1 - t) ** 2.4 * gain)
        gd.ellipse([C - rr, C - rr, C + rr, C + rr], outline=v, width=int(SS * 0.03))
    g = g.filter(ImageFilter.GaussianBlur(SS * 0.02))
    return Image.merge("RGB", [g.point(lambda v, c=c: int(v * c / 255)) for c in color])


def compose(main_mask, hot_mask, soft_mask, main_col, hot_col, deep_col, bloom=1.0):
    """Additive compose: colored body + white-hot core + wide soft bloom."""
    base = Image.new("RGB", (SS, SS), (0, 0, 0))

    def tint(mask, col, gain=1.0):
        return Image.merge("RGB", [mask.point(lambda v, c=c: min(255, int(v * gain * c / 255)))
                                   for c in col])

    base = ImageChops.add(base, tint(main_mask, main_col, 0.95))
    base = ImageChops.add(base, tint(hot_mask, hot_col, 1.0))
    base = ImageChops.add(base, tint(soft_mask, deep_col, 1.0))
    # bloom: two blurred copies of the whole drawing
    b1 = base.filter(ImageFilter.GaussianBlur(SS * 0.006))
    b2 = base.filter(ImageFilter.GaussianBlur(SS * 0.022))
    base = ImageChops.add(base, b1.point(lambda v: min(255, int(v * 0.45 * bloom))))
    base = ImageChops.add(base, b2.point(lambda v: min(255, int(v * 0.55 * bloom))))
    return base


def finish(img, name, preview_dir):
    img = img.resize((OUT, OUT), Image.LANCZOS)
    # Hard guarantee: nothing outside the circle survives. It has to leave as
    # real alpha, not as blackened RGB — additive blending adds the compressed
    # near-black of a lossy webp as a faint square around the seal.
    g = Image.radial_gradient("L").resize((OUT, OUT))
    def alpha(v):
        d = v / 255.0                  # 0 at centre, 1 at the corner
        t = (0.700 - d) / (0.700 - 0.660)
        return int(255 * max(0.0, min(1.0, t)))
    mask = g.point(alpha).filter(ImageFilter.GaussianBlur(OUT * 0.004))
    rgba = img.convert("RGBA")
    rgba.putalpha(mask)
    preview = Image.composite(img, Image.new("RGB", (OUT, OUT), (0, 0, 0)), mask)
    preview.save(os.path.join(preview_dir, name + ".png"))
    return rgba


# --------------------------------------------------------------- elements

def flame_glyph(d, cx, cy, s, rot, w, lean=0.30, fill=140, inner=True):
    """A molten sigil flame: filled teardrop silhouette + bright outline."""
    pts = []
    N = 30
    for side in (0, 1):
        rng = range(N + 1) if side == 0 else range(N, -1, -1)
        for i in rng:
            t = i / N
            hw = 0.50 * (1 - t) ** 0.45 * (0.22 + 0.78 * math.sin(math.pi * min(1.0, t * 1.02)))
            xc = lean * t ** 2.2
            x = xc + (hw if side == 0 else -hw)
            y = 1.0 - 1.9 * t
            pts.append(rotp((x, y), cx, cy, s, rot))
    d.polygon(pts, fill=fill)
    line(d, pts + [pts[0]], w)
    if inner:
        # hot core tongue
        c = [rotp((0.0, 0.55), cx, cy, s, rot), rotp((0.05, -0.55), cx, cy, s, rot)]
        line(d, c, max(2, w * 0.7))


def el_fire(d, wmul):
    """Molten sigil: an ignition wheel of sharp rays inside the rune ring."""
    w = 5.0 * wmul
    ring(d, R * 0.860, w * 1.05)
    ring(d, R * 0.845, w * 0.5)
    ring(d, R * 0.640, w * 1.1)
    ring(d, R * 0.626, w * 0.5)
    # ignition wheel: long and short rays alternating
    for i in range(24):
        a = i * math.pi / 12
        long = i % 2 == 0
        r0 = R * 0.655
        r1 = R * (0.838 if long else 0.782)
        half = 0.030 if long else 0.022
        p0 = P(r0, a - half)
        p1 = P(r0, a + half)
        tip = P(r1, a)
        d.polygon([p0, tip, p1], fill=118 if long else 90)
        line(d, [p0, tip, p1], w * (0.95 if long else 0.75))
        if long:
            line(d, [P(r0 + R * 0.02, a), P(r1 - R * 0.03, a)], w * 0.55)
    # ember dots riding the inner ring
    for i in range(36):
        a = i * math.pi / 18 + math.pi / 36
        x, y = P(R * 0.606, a)
        dot(d, x, y, max(1, w * 0.55))
    # inner blaze: hexagram with hexagonal rings and a six-blade fan
    star_lines(d, 6, R * 0.525, R * 0.235, -math.pi / 2, w * 1.3)
    poly(d, ngon(6, R * 0.525, math.pi / 6), w * 0.95)
    poly(d, ngon(6, R * 0.235, -math.pi / 2), w * 0.95)
    for i in range(6):
        a = -math.pi / 2 + i * math.pi / 3
        p0 = P(R * 0.255, a - 0.085)
        p1 = P(R * 0.255, a + 0.085)
        tip = P(R * 0.505, a)
        d.polygon([p0, tip, p1], fill=95)
        line(d, [p0, tip, p1], w * 0.75)
    ring(d, R * 0.190, w * 0.6)
    core(d, w * 1.0, 0.102, 6, -math.pi / 2)


def el_ice(d, wmul):
    """Frost sigil: a six-fold snowflake inside a crystal ring."""
    if True:
        w = 5.0 * wmul
        ring(d, R * 0.815, w * 1.1)
        ring(d, R * 0.790, w * 0.6)
        ring(d, R * 0.700, w * 0.9)
        # snowflake glyphs in the outer band
        for i in range(12):
            a = i * math.pi / 6
            cx, cy = P(R * 0.882, a)
            s = R * 0.040
            for k in range(3):
                t = a + k * math.pi / 3
                dx, dy = math.cos(t) * s, math.sin(t) * s
                line(d, [(cx - dx, cy - dy), (cx + dx, cy + dy)], w * 0.85)
                # little branches
                for sgn in (-1, 1):
                    bx, by = cx + dx * 0.55 * sgn, cy + dy * 0.55 * sgn
                    for b in (-0.7, 0.7):
                        line(d, [(bx, by), (bx + math.cos(t + b) * s * 0.34,
                                            by + math.sin(t + b) * s * 0.34)], w * 0.7)
        # shard diamonds between bands
        for i in range(24):
            a = i * math.pi / 12 + math.pi / 24
            cx, cy = P(R * 0.748, a)
            s = R * (0.016 if i % 2 else 0.024)
            poly(d, [(cx, cy - s * 1.5), (cx + s * 0.7, cy), (cx, cy + s * 1.5), (cx - s * 0.7, cy)], w)
            line(d, [(cx, cy - s * 1.5), (cx, cy + s * 1.5)], w * 0.6)
        # inner: hexagon + six-branch snowflake
        poly(d, ngon(6, R * 0.645, math.pi / 6), w * 1.15)
        for i in range(6):
            a = math.pi / 6 + i * math.pi / 3
            line(d, [P(R * 0.10, a), P(R * 0.60, a)], w * 1.3)
            # branches at two radii
            for rr, ln in ((0.30, 0.10), (0.46, 0.075)):
                bx, by = P(R * rr, a)
                for b in (-0.85, 0.85):
                    line(d, [(bx, by), (bx + math.cos(a + b) * R * ln,
                                        by + math.sin(a + b) * R * ln)], w * 0.85)
        star_lines(d, 6, R * 0.60, R * 0.24, math.pi / 6, w * 0.7)
        ring(d, R * 0.635, w * 0.55)
        core(d, w * 0.9, 0.10, 6, math.pi / 6)


def el_thunder(d, wmul):
    """Storm sigil: jagged bolt spokes and a heptagram."""
    w = 5.0 * wmul
    ring(d, R * 0.815, w * 1.05)
    ring(d, R * 0.800, w * 0.55)
    # bolt glyphs in the band
    for i in range(14):
        a = i * 2 * math.pi / 14
        cx, cy = P(R * 0.882, a)
        s = R * 0.042
        rot = a + math.pi / 2
        pts = [(-0.45, -1.0), (0.3, -0.35), (-0.1, -0.2), (0.45, 0.95)]
        line(d, [rotp(p, cx, cy, s, rot) for p in pts], w * 0.95)
    for i in range(28):
        a = i * 2 * math.pi / 28 + 0.08
        line(d, [P(R * 0.742, a - 0.03), P(R * 0.742 + (R * 0.01 if i % 2 else -R * 0.01), a),
                 P(R * 0.742, a + 0.03)], w * 0.7)
    ring(d, R * 0.705, w * 0.8)
    # inner: seven long bolts radiating from the core
    for i in range(7):
        a = -math.pi / 2 + i * 2 * math.pi / 7
        pts = []
        r = R * 0.09
        side = 1
        while r < R * 0.655:
            pts.append(P(r, a + side * 0.055))
            side *= -1
            r += R * 0.085
        line(d, pts, w * 1.25)
    star_lines(d, 7, R * 0.655, R * 0.21, -math.pi / 2, w * 0.8)
    poly(d, ngon(7, R * 0.655, -math.pi / 2), w * 0.7)
    ring(d, R * 0.62, w * 0.5)
    for i in range(7):
        a = -math.pi / 2 + i * 2 * math.pi / 7
        x, y = P(R * 0.665, a)
        dot(d, x, y, w * 1.6)
    core(d, w * 0.95, 0.10, 7, -math.pi / 2)


def rotp(p, cx, cy, s, rot):
    x, y = p[0] * s, p[1] * s
    cr, sr = math.cos(rot), math.sin(rot)
    return (cx + x * cr - y * sr, cy + x * sr + y * cr)


def el_forest(d, wmul):
    """Grove sigil: a leaf rosette inside a vine ring."""
    w = 5.0 * wmul
    ring(d, R * 0.815, w * 1.05)
    ring(d, R * 0.796, w * 0.55)
    # leaf glyphs
    for i in range(18):
        a = i * 2 * math.pi / 18
        cx, cy = P(R * 0.862, a)
        s = R * 0.042
        rot = a + math.pi / 2
        tip = rotp((0, -1.0), cx, cy, s, rot)
        base = rotp((0, 0.75), cx, cy, s, rot)
        l1 = rotp((-0.62, -0.1), cx, cy, s, rot)
        l2 = rotp((0.62, -0.1), cx, cy, s, rot)
        d.polygon([base] + quad_curve(base, l1, tip, tip) + quad_curve(tip, l2, base, base)[1:], fill=95)
        line(d, [base] + quad_curve(base, l1, tip, tip)[1:] + [tip], w * 0.85)
        line(d, [tip] + quad_curve(tip, l2, base, base)[1:] + [base], w * 0.85)
        line(d, [base, rotp((0, -0.4), cx, cy, s, rot)], w * 0.55)
    # vine scallops
    for i in range(36):
        a = i * math.pi / 18
        arc(d, R * 0.745, a, a + math.pi / 22, w * 0.85)
    ring(d, R * 0.720, w * 0.5)
    ring(d, R * 0.632, w * 0.95)
    # leaf rosette
    for i in range(12):
        a = i * math.pi / 6
        c1 = P(R * 0.34, a - 0.20)
        c2 = P(R * 0.34, a + 0.20)
        tip = P(R * 0.610, a)
        d.polygon([c1] + quad_curve(c1, P(R * 0.50, a - 0.14), P(R * 0.55, a + 0.14), tip)[1:]
                  + quad_curve(tip, P(R * 0.50, a + 0.14), P(R * 0.44, a - 0.14), c2)[1:], fill=88)
        line(d, [c1] + quad_curve(c1, P(R * 0.50, a - 0.14), P(R * 0.55, a + 0.14), tip)[1:] + [tip], w * 0.95)
        line(d, [tip] + quad_curve(tip, P(R * 0.50, a + 0.14), P(R * 0.44, a - 0.14), c2)[1:] + [c2], w * 0.95)
        line(d, [P(R * 0.30, a), tip], w * 0.55)
    for i in range(12):
        a = i * math.pi / 6 + math.pi / 12
        x, y = P(R * 0.660, a)
        dot(d, x, y, max(1, w * 0.7))
    # triquetra at the heart
    for i in range(3):
        a = -math.pi / 2 + i * 2 * math.pi / 3
        ccx, ccy = P(R * 0.105, a)
        rr = R * 0.145
        d.ellipse([ccx - rr, ccy - rr, ccx + rr, ccy + rr], outline=255, width=max(1, int(w * 0.9)))
    ring(d, R * 0.055, w * 0.9)
    core(d, w * 0.8, 0.045, 3, 0)


def el_gold(d, wmul):
    """Crown sigil: sun rays, coin ring and an inner square."""
    w = 5.0 * wmul
    ring(d, R * 0.815, w * 1.1)
    ring(d, R * 0.790, w * 0.6)
    for i in range(24):
        a = i * math.pi / 12
        cx, cy = P(R * 0.880, a)
        s = R * (0.030 if i % 2 else 0.036)
        ring_c = [cx - s, cy - s, cx + s, cy + s]
        d.ellipse(ring_c, outline=255, width=max(1, int(w * 0.9)))
        if i % 2 == 0:
            line(d, [(cx - s * 0.45, cy), (cx + s * 0.45, cy)], w * 0.7)
            line(d, [(cx, cy - s * 0.45), (cx, cy + s * 0.45)], w * 0.7)
    # alternating sun spikes
    for i in range(24):
        a = i * math.pi / 12 + math.pi / 24
        line(d, [P(R * 0.748, a), P(R * 0.715 if i % 2 else R * 0.700, a)], w * (1.0 if i % 2 else 1.6))
    ring(d, R * 0.745, w * 0.55)
    ring(d, R * 0.690, w * 0.9)
    # inner sun
    for i in range(12):
        a = i * math.pi / 6
        line(d, [P(R * 0.20, a), P(R * 0.60, a)], w * 1.1)
        for b in (-0.42, 0.42):
            p0 = P(R * 0.44, a)
            line(d, [p0, (p0[0] + math.cos(a + b) * R * 0.11,
                          p0[1] + math.sin(a + b) * R * 0.11)], w * 0.8)
    star_lines(d, 8, R * 0.60, R * 0.30, math.pi / 8, w * 0.9)
    poly(d, ngon(4, R * 0.40, math.pi / 4), w * 1.0)
    poly(d, ngon(4, R * 0.40, -math.pi / 4), w * 0.8)
    ring(d, R * 0.615, w * 0.6)
    core(d, w * 0.95, 0.105, 8, math.pi / 8)


def el_diamond(d, wmul):
    """Prism sigil: an octagram of cut facets and a crystal core."""
    w = 5.0 * wmul
    ring(d, R * 0.815, w * 1.05)
    ring(d, R * 0.792, w * 0.55)
    for i in range(16):
        a = i * math.pi / 8
        cx, cy = P(R * 0.882, a)
        s = R * 0.036
        rot = a + math.pi / 2
        pts = [rotp(p, cx, cy, s, rot) for p in ((-0.62, -0.62), (0, -1.0), (0.62, -0.62), (0, 1.0))]
        poly(d, pts, w * 0.9)
        line(d, [rotp((-0.62, -0.62), cx, cy, s, rot), rotp((0.62, -0.62), cx, cy, s, rot)], w * 0.55)
        line(d, [rotp((0, -0.45), cx, cy, s, rot), rotp((0, 1.0), cx, cy, s, rot)], w * 0.55)
    for i in range(32):
        a = i * math.pi / 16
        line(d, [P(R * 0.700, a), P(R * 0.748, a)], w * (1.3 if i % 4 == 0 else 0.8))
    ring(d, R * 0.752, w * 0.6)
    ring(d, R * 0.698, w * 0.85)
    # facet octagram
    star_lines(d, 8, R * 0.655, R * 0.24, math.pi / 8, w * 1.1)
    poly(d, ngon(8, R * 0.655, math.pi / 8), w * 0.85)
    poly(d, ngon(8, R * 0.30, -math.pi / 8), w * 0.8)
    for i in range(8):
        a = math.pi / 8 + i * math.pi / 4
        p0 = P(R * 0.30, a)
        line(d, [p0, P(R * 0.655, a)], w * 0.65)
    # facet hairlines from the core
    for i in range(8):
        a = i * math.pi / 4
        line(d, [P(R * 0.10, a), P(R * 0.30, a)], w * 0.6)
    core(d, w * 0.95, 0.10, 8, -math.pi / 8)


def el_light(d, wmul):
    """Holy sigil: eight-pointed radiance with a blade fan."""
    w = 5.0 * wmul
    ring(d, R * 0.815, w * 1.1)
    ring(d, R * 0.792, w * 0.55)
    for i in range(16):
        a = i * math.pi / 8
        cx, cy = P(R * 0.878, a)
        s = R * (0.036 if i % 2 else 0.046)
        rot = a + math.pi / 2
        line(d, [rotp((0, -1), cx, cy, s, rot), rotp((0, 1), cx, cy, s, rot)], w * 0.95)
        line(d, [rotp((-0.62, -0.35), cx, cy, s, rot), rotp((0.62, -0.35), cx, cy, s, rot)], w * 0.95)
    # blade fan around the inner ring
    for i in range(16):
        a = i * math.pi / 8
        p0 = P(R * 0.655, a - 0.055)
        p1 = P(R * 0.655, a + 0.055)
        tip = P(R * 0.780, a)
        d.polygon([p0, tip, p1], fill=95 if i % 2 else 125)
        line(d, [p0, tip, p1], w * 0.85)
    ring(d, R * 0.742, w * 0.55)
    ring(d, R * 0.672, w * 1.0)
    for i in range(24):
        a = i * math.pi / 12 + math.pi / 24
        x, y = P(R * 0.700, a)
        dot(d, x, y, max(1, w * 0.6))
    # inner eight-pointed star
    star_lines(d, 8, R * 0.630, R * 0.250, math.pi / 8, w * 1.2)
    star_lines(d, 8, R * 0.560, R * 0.300, 0, w * 0.7)
    for i in range(8):
        a = math.pi / 8 + i * math.pi / 4
        line(d, [P(R * 0.250, a), P(R * 0.620, a)], w * 0.65)
    ring(d, R * 0.395, w * 0.55)
    ring(d, R * 0.290, w * 0.7)
    ring(d, R * 0.205, w * 0.55)
    core(d, w * 0.95, 0.135, 8, 0)


def el_wind(d, wmul):
    """Gale sigil: a triskele of spirals and comet arcs."""
    w = 5.0 * wmul
    ring(d, R * 0.815, w * 1.05)
    ring(d, R * 0.796, w * 0.55)
    # comma/spiral glyphs around the band
    for i in range(14):
        a = i * 2 * math.pi / 14
        cx, cy = P(R * 0.884, a)
        s = R * 0.042
        rot = a + math.pi / 2
        pts = []
        for k in range(13):
            t = k / 12
            ang = t * 4.4
            rr = s * (0.15 + 0.85 * t)
            pts.append(rotp((math.cos(ang) * rr, math.sin(ang) * rr), cx, cy, 1.0, rot))
        line(d, pts, w * 0.85)
    # gust arcs
    for i in range(3):
        a = i * 2 * math.pi / 3 + 0.35
        for k in range(5):
            rr = R * (0.700 + k * 0.016)
            arc(d, rr, a + k * 0.06, a + 0.55 + k * 0.06, w * (0.9 - k * 0.12))
    ring(d, R * 0.740, w * 0.5)
    ring(d, R * 0.665, w * 0.9)
    # triskele: three log spirals
    for i in range(3):
        base = -math.pi / 2 + i * 2 * math.pi / 3
        pts = []
        for k in range(46):
            t = k / 45
            ang = base + t * 3.5
            rr = R * (0.09 + 0.545 * t)
            pts.append(P(rr, ang))
        line(d, pts, w * 1.25)
        # trailing blade
        t = 0.72
        ang = base + t * 3.5
        rr = R * (0.09 + 0.545 * t)
        p0 = P(rr, ang)
        p1 = P(rr + R * 0.10, ang + 0.35)
        p2 = P(rr - R * 0.02, ang + 0.62)
        line(d, [p0, p1], w * 0.9)
        line(d, [p0, p2], w * 0.7)
    ring(d, R * 0.60, w * 0.5)
    ring(d, R * 0.115, w * 1.2)
    star_lines(d, 3, R * 0.11, R * 0.02, 0, w * 0.8)
    core(d, w * 0.9, 0.075, 3, 0)


def el_awaken(d, wmul):
    """Golden overlay for an awakened cast: an ornate sun ring."""
    w = 7.5 * wmul
    ring(d, R * 0.995, w * 1.1)
    ring(d, R * 0.955, w * 0.6)
    for i in range(36):
        a = i * math.pi / 18
        line(d, [P(R * 0.900, a), P(R * 0.995, a)], w * (1.1 if i % 3 == 0 else 0.6))
    rune_band(d, R * 0.862, 36, w * 0.95, 30, math.pi / 36, 91, [3, 6, 12, 1, 17, 8])
    for i in range(36):
        a = i * math.pi / 18 + math.pi / 36
        x, y = P(R * 0.845, a)
        dot(d, x, y, w * 1.2)
    # outer petal fan
    for i in range(18):
        a = i * math.pi / 9
        c1 = P(R * 0.760, a - 0.11)
        c2 = P(R * 0.760, a + 0.11)
        tip = P(R * 0.830, a)
        line(d, [c1] + quad_curve(c1, P(R * 0.800, a - 0.08), P(R * 0.810, a + 0.08), tip)[1:] + [tip], w)
        line(d, [tip] + quad_curve(tip, P(R * 0.800, a + 0.08), P(R * 0.790, a - 0.08), c2)[1:] + [c2], w)
    ring(d, R * 0.748, w * 1.0)
    ring(d, R * 0.736, w * 0.5)
    # inner orbit pair (gives the overlay body over any background)
    ring(d, R * 0.700, w * 0.55)
    for i in range(24):
        a = i * math.pi / 12 + math.pi / 24
        x, y = P(R * 0.716, a)
        dot(d, x, y, max(1, w * 0.8))
    for i in range(12):
        a = i * math.pi / 6
        p0 = P(R * 0.665, a - 0.045)
        p1 = P(R * 0.665, a + 0.045)
        tip = P(R * 0.712, a)
        d.polygon([p0, tip, p1], fill=120)
        line(d, [p0, tip, p1], w * 0.8)


# ------------------------------------------------------------ tier symbols
# The Lv.1~3 circles are built from one shared ladder of rings, runes and
# geometry so the jump in density is obvious; the element itself is carried by
# a compact sigil drawn at the centre of every tier.

def sym_fire(d, w, r):
    """Three flame tongues curling out of the heart."""
    for i in range(3):
        a = -math.pi / 2 + i * TAU / 3
        b0 = P(r * 0.14, a - 0.30)
        b1 = P(r * 0.14, a + 0.30)
        tip = P(r * 1.0, a)
        left = quad_curve(b0, P(r * 0.62, a - 0.30), P(r * 0.90, a - 0.08), tip)
        right = quad_curve(tip, P(r * 0.90, a + 0.08), P(r * 0.62, a + 0.30), b1)
        line(d, left + right[1:], w)
        line(d, [P(r * 0.32, a - 0.05), P(r * 0.62, a)], w * 0.65)
    ring(d, r * 0.16, w * 1.25)


def sym_ice(d, w, r):
    """Six-spoke snowflake with two branch pairs."""
    for i in range(6):
        a = i * math.pi / 3
        line(d, [P(r * 0.11, a), P(r * 1.0, a)], w)
        for rr in (0.42, 0.70):
            bx, by = P(r * rr, a)
            for b in (-0.85, 0.85):
                line(d, [(bx, by), (bx + math.cos(a + b) * r * 0.24,
                                    by + math.sin(a + b) * r * 0.24)], w * 0.7)
    poly(d, ngon(6, r * 0.30, math.pi / 6), w * 0.75)
    ring(d, r * 0.12, w * 1.1)


def sym_thunder(d, w, r):
    """Four jagged bolts striking out from the heart."""
    for i in range(4):
        a = -math.pi / 2 + i * math.pi / 2
        pts = []
        rr = r * 0.14
        side = 1
        while rr < r * 0.98:
            pts.append(P(rr, a + side * 0.15))
            side *= -1
            rr += r * 0.19
        pts.append(P(r, a))
        line(d, pts, w)
    ring(d, r * 0.22, w)
    poly(d, ngon(4, r * 0.42, math.pi / 4), w * 0.6)


def sym_forest(d, w, r):
    """Three leaves opening around a seed."""
    for i in range(3):
        a = -math.pi / 2 + i * TAU / 3
        base = P(r * 0.16, a)
        tip = P(r * 1.0, a)
        left = quad_curve(base, P(r * 0.60, a - 0.62), P(r * 0.74, a - 0.28), tip)
        right = quad_curve(tip, P(r * 0.74, a + 0.28), P(r * 0.60, a + 0.62), base)
        line(d, left + right[1:], w)
        line(d, [base, P(r * 0.56, a)], w * 0.6)
    ring(d, r * 0.12, w * 1.2)


def sym_gold(d, w, r):
    """Sun disc with eight long rays."""
    for i in range(8):
        a = i * math.pi / 4
        line(d, [P(r * 0.34, a), P(r * (1.0 if i % 2 == 0 else 0.82), a)],
             w * (1.15 if i % 2 == 0 else 0.8))
    ring(d, r * 0.42, w * 1.05)
    ring(d, r * 0.17, w * 0.9)
    poly(d, ngon(4, r * 0.58, math.pi / 4), w * 0.6)


def sym_diamond(d, w, r):
    """A cut gem: rhombus body, inner facet and four corner diamonds."""
    poly(d, [P(r * 0.92, -math.pi / 2), P(r * 0.56, 0),
             P(r * 0.92, math.pi / 2), P(r * 0.56, math.pi)], w)
    poly(d, [P(r * 0.50, -math.pi / 2), P(r * 0.30, 0),
             P(r * 0.50, math.pi / 2), P(r * 0.30, math.pi)], w * 0.75)
    for a in (-math.pi / 2, 0, math.pi / 2, math.pi):
        line(d, [P(r * 0.10, a), P(r * 0.92, a)], w * 0.55)
    for i in range(4):
        a = math.pi / 4 + i * math.pi / 2
        line(d, [P(r * 1.0, a), P(r * 0.74, a)], w * 0.9)
        dot(d, *P(r * 0.72, a), w * 1.1)


def sym_white(d, w, r):
    """An eight-pointed radiant star over a cross."""
    star_lines(d, 8, r * 1.0, r * 0.38, 0, w)
    poly(d, ngon(8, r * 0.38, math.pi / 8), w * 0.75)
    for i in range(4):
        a = i * math.pi / 2
        line(d, [P(r * 0.14, a), P(r * 0.78, a)], w * 0.55)
    ring(d, r * 0.14, w * 1.1)


def sym_spotted(d, w, r):
    """A triskele of three wind spirals."""
    for i in range(3):
        base = -math.pi / 2 + i * TAU / 3
        pts = []
        for k in range(40):
            t = k / 39
            pts.append(P(r * (0.08 + 0.92 * t), base + t * 3.1))
        line(d, pts, w)
        p0 = P(r * 0.80, base + 2.5)
        line(d, [p0, P(r * 0.99, base + 2.95)], w * 0.75)
    ring(d, r * 0.10, w * 1.15)


SYMBOLS = {
    "fire": sym_fire,
    "ice": sym_ice,
    "thunder": sym_thunder,
    "forest": sym_forest,
    "gold": sym_gold,
    "diamond": sym_diamond,
    "white": sym_white,
    "spotted": sym_spotted,
}

# How many points the element's star carries once the Lv.3 circle opens.
STAR_N = {"fire": 6, "ice": 6, "thunder": 7, "forest": 6, "gold": 8,
          "diamond": 8, "white": 8, "spotted": 3}


# --------------------------------------------------------------- tier frames

def tier_simple(d, w, name, seed=7, order=None):
    """Lv.1: one clean ring pair and the smallest readable sigil."""
    w = 5.0 * w
    ring(d, R * 0.968, w * 1.2)
    ring(d, R * 0.930, w * 0.55)
    ticks(d, 36, R * 0.930, R * 0.968, w * 0.75, math.pi / 72)
    ring(d, R * 0.575, w * 0.9)
    for i in range(4):
        a = math.pi / 4 + i * math.pi / 2
        dot(d, *P(R * 0.620, a), w * 1.1)
    SYMBOLS[name](d, w * 1.15, R * 0.395)
    ring(d, R * 0.095, w * 0.8)


def tier_basic(d, w, name, seed=7, order=None):
    """Lv.2: a rune band and plain 4/6-sided geometry."""
    w = 5.0 * w
    ring(d, R * 1.0, w * 1.0)
    ring(d, R * 0.976, w * 0.55)
    ticks(d, 72, R * 0.976, R * 1.0, w * 0.8, math.pi / 144)
    rune_band(d, R * 0.906, 24, w * 1.0, 26, 0.0, seed, order)
    for i in range(24):
        dot(d, *P(R * 0.876, (i + 0.5) * math.pi / 12), w * 1.0)
    ring(d, R * 0.858, w * 1.1)
    ring(d, R * 0.845, w * 0.5)
    poly(d, ngon(6, R * 0.700, 0.0), w * 0.95)
    poly(d, ngon(4, R * 0.545, math.pi / 4), w * 0.9)
    for i in range(6):
        a = i * math.pi / 3
        line(d, [P(R * 0.700, a), P(R * 0.845, a)], w * 0.55)
        dot(d, *P(R * 0.700, a), w * 1.25)
    ring(d, R * 0.420, w * 0.55)
    SYMBOLS[name](d, w * 1.05, R * 0.320)
    ring(d, R * 0.085, w * 0.7)


def tier_rich(d, w, name, seed=7, order=None):
    """Lv.3: many rings, interlocked stars, and a bold element sigil."""
    w = 5.0 * w
    n = STAR_N[name]
    rot = -math.pi / 2
    ring(d, R * 1.0, w * 0.9)
    ring(d, R * 0.978, w * 0.5)
    ring(d, R * 0.962, w * 1.4)
    ticks(d, 144, R * 0.978, R * 1.0, w * 0.8)
    rune_band(d, R * 0.912, 40, w * 1.05, 27, 0.0, seed, order)
    for i in range(40):
        dot(d, *P(R * 0.880, (i + 0.5) * math.pi / 20), w * 1.05)
    ring(d, R * 0.860, w * 1.2)
    ring(d, R * 0.848, w * 0.55)
    star_lines(d, n, R * 0.742, R * 0.300, rot, w * 1.15)
    star_lines(d, n, R * 0.632, R * 0.245, rot + math.pi / n, w * 0.8)
    poly(d, ngon(n, R * 0.742, rot), w * 0.9)
    poly(d, ngon(n, R * 0.300, rot), w * 0.7)
    for i in range(n):
        a = rot + i * TAU / n
        dot(d, *P(R * 0.742, a), w * 1.4)
    ring(d, R * 0.600, w * 0.6)
    ring(d, R * 0.340, w * 0.7)
    SYMBOLS[name](d, w * 1.1, R * 0.255)
    ring(d, R * 0.075, w * 0.7)


def tier_arcane_extra(d, w, name, seed=7, order=None):
    """Lv.4~5 on top of the full elemental art: a denser second rune band and
    an inner arcane star, so the top rung is unmistakably the richest one."""
    w = 5.0 * w
    n = STAR_N[name]
    ring(d, R * 0.582, w * 0.55)
    rune_band(d, R * 0.552, 20, w * 0.9, 17, math.pi / 20, seed + 9, order)
    for i in range(20):
        dot(d, *P(R * 0.528, i * math.pi / 10), w * 0.95)
    ring(d, R * 0.498, w * 0.5)
    star_lines(d, n, R * 0.462, R * 0.175, -math.pi / 2 + math.pi / n, w * 0.6)


TIERS = {
    1: (tier_simple, dict(bloom=0.52, glow=0.0, hot=0.34, weight=0.9)),
    2: (tier_basic, dict(bloom=0.74, glow=0.12, hot=0.40, weight=0.96)),
    3: (tier_rich, dict(bloom=0.94, glow=0.26, hot=0.44, weight=1.0)),
    4: (None, dict(bloom=1.12, glow=0.42, hot=0.44, weight=1.0)),
}


SPECS = {
    "fire": (el_fire, {"main": (255, 88, 16), "hot": (255, 214, 150), "deep": (120, 26, 0)},
             dict(rune_count=48, rune_size=27, rot=0.0, seed=11, order=[0, 4, 8, 13, 2, 9])),
    "ice": (el_ice, {"main": (66, 196, 255), "hot": (224, 249, 255), "deep": (22, 80, 170)},
            dict(rune_count=48, rune_size=26, rot=0.0, seed=23, order=[1, 5, 9, 14, 16, 6])),
    "thunder": (el_thunder, {"main": (150, 84, 255), "hot": (233, 214, 255), "deep": (48, 8, 150)},
                dict(rune_count=42, rune_size=28, rot=0.0, seed=37, order=[7, 11, 15, 3, 19, 0])),
    "forest": (el_forest, {"main": (104, 214, 62), "hot": (222, 255, 160), "deep": (20, 78, 26)},
               dict(rune_count=48, rune_size=26, rot=0.0, seed=41, order=[2, 12, 6, 18, 5, 10])),
    "gold": (el_gold, {"main": (255, 184, 24), "hot": (255, 240, 180), "deep": (120, 66, 0)},
             dict(rune_count=48, rune_size=26, rot=0.0, seed=53, order=[12, 3, 17, 9, 1, 14])),
    "diamond": (el_diamond, {"main": (120, 214, 255), "hot": (245, 253, 255), "deep": (24, 96, 170)},
                dict(rune_count=48, rune_size=26, rot=0.0, seed=67, order=[16, 8, 4, 11, 19, 2])),
    "white": (el_light, {"main": (255, 206, 138), "hot": (255, 250, 238), "deep": (170, 104, 30)},
              dict(rune_count=48, rune_size=26, rot=0.0, seed=79, order=[5, 13, 0, 9, 17, 7])),
    "spotted": (el_wind, {"main": (40, 226, 186), "hot": (216, 255, 248), "deep": (8, 104, 84)},
                dict(rune_count=48, rune_size=26, rot=0.0, seed=83, order=[10, 6, 15, 1, 12, 18])),
    "awaken": (el_awaken, {"main": (255, 190, 90), "hot": (255, 246, 220), "deep": (150, 84, 12)}, None),
}


def parse_arg(arg):
    """`diamond` = every tier, `diamond:2` = one tier, `awaken` = the overlay."""
    if ":" in arg:
        name, tier = arg.split(":", 1)
        return name, [int(tier)]
    if arg == "awaken":
        return "awaken", [0]
    return arg, [1, 2, 3, 4]


def build(name, tier):
    """Render one magic circle. tier 0 is the golden awakened overlay."""
    fn, cols, frame_opts = SPECS[name]
    if tier == 0:
        tune = dict(bloom=1.25, glow=0.55, hot=0.50, weight=1.0)
        draw = None
    else:
        draw, tune = TIERS[tier]

    dm = Image.new("L", (SS, SS), 0)
    dh = Image.new("L", (SS, SS), 0)
    dmap, dhot = ImageDraw.Draw(dm), ImageDraw.Draw(dh)
    wt = tune["weight"]
    if tier == 0:
        fn(dmap, 1.0)
        fn(dhot, tune["hot"])
    elif tier == 4:
        if frame_opts:
            frame(dmap, 5.0 * wt, **frame_opts)
            frame(dhot, 2.2 * wt, **frame_opts)
        fn(dmap, wt)
        fn(dhot, tune["hot"] * wt)
        tier_arcane_extra(dmap, wt, name, seed=5, order=frame_opts and frame_opts.get("order"))
        tier_arcane_extra(dhot, tune["hot"] * wt * 0.9, name, seed=5,
                          order=frame_opts and frame_opts.get("order"))
    else:
        opts = dict(seed=frame_opts and frame_opts.get("seed") or 7,
                    order=frame_opts and frame_opts.get("order"))
        draw(dmap, wt, name, **opts)
        draw(dhot, tune["hot"] * wt, name, **opts)

    soft = dm.filter(ImageFilter.GaussianBlur(SS * 0.010))
    img = compose(dm, dh, soft, cols["main"], cols["hot"], cols["deep"], tune["bloom"])
    if tune["glow"] > 0:
        glow = radial_glow(None, cols["deep"], 0.0, 0.95, 0.55)
        img = ImageChops.add(img, glow.point(lambda v: int(v * tune["glow"])))
    preview = os.path.join(ROOT, "work", "magic-circles", "raw")
    os.makedirs(preview, exist_ok=True)
    label = name if tier == 0 else f"{name}-t{tier}"
    return finish(img, label, preview), label


if __name__ == "__main__":
    import sys
    args = sys.argv[1:] or list(SPECS.keys())
    dest = os.path.join(ROOT, "src", "assets", "magic-circles")
    os.makedirs(dest, exist_ok=True)
    for arg in args:
        name, tiers = parse_arg(arg)
        for tier in tiers:
            img, label = build(name, tier)
            img.save(os.path.join(dest, label + ".webp"), "WEBP", quality=90, method=6)
            print(label, "ok")

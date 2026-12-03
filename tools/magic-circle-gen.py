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


def compose(main_mask, hot_mask, soft_mask, main_col, hot_col, deep_col):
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
    base = ImageChops.add(base, b1.point(lambda v: int(v * 0.45)))
    base = ImageChops.add(base, b2.point(lambda v: int(v * 0.55)))
    return base


def finish(img, name, preview_dir):
    img = img.resize((OUT, OUT), Image.LANCZOS)
    # hard guarantee: nothing outside the circle survives, so no square edge
    g = Image.radial_gradient("L").resize((OUT, OUT))
    def alpha(v):
        d = v / 255.0                  # 0 at centre, 1 at the corner
        t = (0.700 - d) / (0.700 - 0.660)
        return int(255 * max(0.0, min(1.0, t)))
    mask = g.point(alpha).filter(ImageFilter.GaussianBlur(OUT * 0.004))
    img = Image.composite(img, Image.new("RGB", (OUT, OUT), (0, 0, 0)), mask)
    img.save(os.path.join(preview_dir, name + ".png"))
    return img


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


def build(name):
    fn, cols, frame_opts = SPECS[name]
    dm = Image.new("L", (SS, SS), 0)
    dh = Image.new("L", (SS, SS), 0)
    dmap, dhot = ImageDraw.Draw(dm), ImageDraw.Draw(dh)
    if frame_opts:
        frame(dmap, 5.0, **frame_opts)
        frame(dhot, 2.1, **frame_opts)
    fn(dmap, 1.0)
    fn(dhot, 0.44)
    soft = dm.filter(ImageFilter.GaussianBlur(SS * 0.010))
    img = compose(dm, dh, soft, cols["main"], cols["hot"], cols["deep"])
    glow = radial_glow(None, cols["deep"], 0.0, 0.95, 0.55)
    img = ImageChops.add(img, glow.point(lambda v: int(v * 0.35)))
    preview = os.path.join(ROOT, "work", "magic-circles", "raw")
    os.makedirs(preview, exist_ok=True)
    return finish(img, name, preview)


if __name__ == "__main__":
    import sys
    names = sys.argv[1:] or list(SPECS.keys())
    dest = os.path.join(ROOT, "src", "assets", "magic-circles")
    os.makedirs(dest, exist_ok=True)
    for n in names:
        img = build(n)
        img.save(os.path.join(dest, n + ".webp"), "WEBP", quality=92, method=6)
        print(n, "ok")

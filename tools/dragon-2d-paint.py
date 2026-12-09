#!/usr/bin/env python3
"""
Dragon Survivor — 파츠별 2D 텍스처 페인터 (독립 테스트용)

탑다운 시점에 맞춰 드래곤을 body / head / wing_l / wing_r / tail 다섯 장의
투명 PNG로 나눠 그린다. 모든 파츠는 같은 2048 격자 위에 그려져서 그대로
겹치면 한 마리 드래곤이 된다.

라이트 방향은 게임 아레나의 key light(9, 18, 7) — 화면 기준 오른쪽 위 —
에 맞춰 굽는다. 그래서 2D 스프라이트로 합성해도 전장 조명과 같은 방향에서
빛을 받은 것처럼 보인다.

출력:
  shots/dragon2d/parts/{variant}-{part}.png       512px (게임/테스트용)
  shots/dragon2d/parts_hi/{variant}-{part}.png    2048px (원본)
  shots/dragon2d/parts-sheet.png                  파츠 시트
  shots/dragon2d/{variant}-composite.png          파츠 합성 프리뷰
"""
import os
import math
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SZ = 2048
SS = 2
W = SZ * SS

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'shots', 'dragon2d')
PARTS_DIR = os.path.join(OUT, 'parts')
HI_DIR = os.path.join(OUT, 'parts_hi')


# --------------------------------------------------------------- palettes --

PALETTES = {
    'diamond': {
        'ko': '다이아',
        'body': (30, 36, 86),
        'body_mid': (66, 80, 164),
        'crest': (104, 122, 214),
        'crest_lit': (210, 228, 255),
        'belly': (224, 246, 255),
        'glow': (150, 232, 255),
        'eye': (255, 150, 236),
        'eye_core': (255, 246, 255),
        'horn': (214, 230, 252),
        'horn_shade': (118, 148, 198),
        'membrane': (186, 238, 255),
        'membrane_deep': (44, 92, 178),
        'vein': (208, 252, 255),
        'rim': (182, 246, 255),
        'rim2': (134, 102, 255),
        'spec_tint': (232, 252, 255),
        'trim': (255, 255, 255),
        'thin': (206, 236, 255),
        'shadow': (8, 8, 26),
    },
    'fire': {
        'ko': '불꽃',
        'body': (58, 16, 10),
        'body_mid': (132, 42, 18),
        'crest': (186, 62, 20),
        'crest_lit': (255, 176, 84),
        'belly': (255, 176, 104),
        'glow': (255, 110, 28),
        'eye': (255, 200, 100),
        'eye_core': (255, 250, 230),
        'horn': (244, 214, 176),
        'horn_shade': (158, 96, 58),
        'membrane': (255, 158, 62),
        'membrane_deep': (112, 30, 10),
        'vein': (255, 206, 120),
        'rim': (255, 186, 112),
        'rim2': (255, 80, 24),
        'spec_tint': (255, 240, 202),
        'trim': (255, 232, 188),
        'thin': (255, 220, 170),
        'shadow': (22, 5, 4),
    },
}


def col(c, k=1.0):
    return np.array([c[0] / 255.0, c[1] / 255.0, c[2] / 255.0], np.float32) * k


# ----------------------------------------------------------- mask drawing --

def _blank():
    return Image.new('L', (W, W), 0)


def _down(img, size=SZ):
    return np.asarray(img.resize((size, size), Image.LANCZOS), np.float32) / 255.0


def catmull(pts, n=16, closed=False):
    if closed:
        p = list(pts) + [pts[0], pts[1], pts[2]]
    else:
        p = [pts[0]] + list(pts) + [pts[-1], pts[-1]]
    out = []
    for i in range(len(p) - 3):
        p0, p1, p2, p3 = p[i], p[i + 1], p[i + 2], p[i + 3]
        for j in range(n):
            t = j / n
            t2, t3 = t * t, t * t * t
            x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t +
                       (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
                       (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
            y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t +
                       (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
                       (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
            out.append((x, y))
    if not closed:
        out.append(p[-2])
    return out


def bez(p0, p1, p2, p3, n=40):
    out = []
    for i in range(n + 1):
        t = i / n
        mt = 1 - t
        out.append((mt**3 * p0[0] + 3 * mt**2 * t * p1[0] + 3 * mt * t**2 * p2[0] + t**3 * p3[0],
                    mt**3 * p0[1] + 3 * mt**2 * t * p1[1] + 3 * mt * t**2 * p2[1] + t**3 * p3[1]))
    return out


def poly_mask(points, blur=0.0):
    img = _blank()
    d = ImageDraw.Draw(img)
    d.polygon([(x * SS, y * SS) for x, y in points], fill=255)
    if blur:
        img = img.filter(ImageFilter.GaussianBlur(blur * SS))
    return _down(img)


def ellipse_mask(cx, cy, rx, ry, rot=0.0, blur=0.0):
    pts = []
    for i in range(96):
        a = i / 96 * math.tau
        x, y = math.cos(a) * rx, math.sin(a) * ry
        pts.append((cx + x * math.cos(rot) - y * math.sin(rot),
                    cy + x * math.sin(rot) + y * math.cos(rot)))
    return poly_mask(pts, blur)


def capsule_mask(p0, p1, r0, r1=None, blur=0.0):
    r1 = r0 if r1 is None else r1
    steps = 26
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    ln = math.hypot(dx, dy) or 1e-6
    nx, ny = -dy / ln, dx / ln
    pts, back = [], []
    for i in range(steps + 1):
        t = i / steps
        r = r0 + (r1 - r0) * t
        pts.append((p0[0] + dx * t + nx * r, p0[1] + dy * t + ny * r))
        back.append((p0[0] + dx * t - nx * r, p0[1] + dy * t - ny * r))
    return poly_mask(pts + back[::-1], blur)


def tube_mask(spine, widths, blur=0.0):
    n = len(spine)
    left, right = [], []
    for i in range(n):
        x, y = spine[i]
        x0, y0 = spine[max(0, i - 1)]
        x1, y1 = spine[min(n - 1, i + 1)]
        dx, dy = x1 - x0, y1 - y0
        ln = math.hypot(dx, dy) or 1e-6
        nx, ny = -dy / ln, dx / ln
        w = widths[i]
        left.append((x + nx * w, y + ny * w))
        right.append((x - nx * w, y - ny * w))
    return poly_mask(left + right[::-1], blur)


def tapered(spine, w0, w1, ease=1.0, blur=0.0):
    n = len(spine)
    ws = [w0 + (w1 - w0) * ((i / (n - 1)) ** ease) for i in range(n)]
    return tube_mask(spine, ws, blur)


def stroke_mask(points, width, blur=0.0):
    img = _blank()
    d = ImageDraw.Draw(img)
    d.line([(x * SS, y * SS) for x, y in points], fill=255, width=int(width * SS), joint='curve')
    r = width * SS / 2
    for x, y in (points[0], points[-1]):
        d.ellipse([x * SS - r, y * SS - r, x * SS + r, y * SS + r], fill=255)
    if blur:
        img = img.filter(ImageFilter.GaussianBlur(blur * SS))
    return _down(img)


def union(*masks):
    out = masks[0]
    for m in masks[1:]:
        out = np.maximum(out, m)
    return out


def blur(a, r):
    if r <= 0:
        return a
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), np.float32) / 255.0


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0 + 1e-6), 0, 1)
    return t * t * (3 - 2 * t)


def scallop(a, b, wrist, k):
    """Quadratic-ish curve from a to b bowed toward the wrist (bat membrane)."""
    mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
    cx = mx + (wrist[0] - mx) * k
    cy = my + (wrist[1] - my) * k
    return bez(a, (a[0] + (cx - a[0]) * 0.55, a[1] + (cy - a[1]) * 0.55),
               (b[0] + (cx - b[0]) * 0.55, b[1] + (cy - b[1]) * 0.55), b, 18)


# --------------------------------------------------------------- lighting --

LKEY = np.array([0.44, -0.60, 0.67], np.float32)
LKEY /= np.linalg.norm(LKEY)
LFILL = np.array([-0.60, -0.28, 0.48], np.float32)
LFILL /= np.linalg.norm(LFILL)


def normals(H, k=30.0, pre=4.0):
    h = blur(H, pre)
    gy, gx = np.gradient(h)
    k = k * 7.0
    nx, ny, nz = -gx * k, -gy * k, np.ones_like(gx)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz)
    return nx / ln, ny / ln, nz / ln


def light(A, H, M, opts):
    k = opts.get('k', 46.0)
    nx, ny, nz = normals(H, k, opts.get('pre', 4.0))
    diff = np.clip(nx * LKEY[0] + ny * LKEY[1] + nz * LKEY[2], 0, 1)
    fill = np.clip(nx * LFILL[0] + ny * LFILL[1] + nz * LFILL[2], 0, 1)

    amb = opts.get('amb', 0.20)
    key_i = opts.get('key', 1.30)
    AO = 0.45 + 0.55 * np.clip(blur(H, 20) * 2.0, 0, 1)
    lum = amb + key_i * diff * AO + 0.30 * fill + 0.10
    rgb = A * lum[..., None]
    # deep shadow keeps hue instead of going grey
    deep = np.clip(1.0 - lum * 1.35, 0, 1)
    rgb = rgb * (1 - 0.35 * deep[..., None]) + col(opts['shadow'])[None, None, :] * (0.35 * deep[..., None]) * A

    # violet bounce from the arena rim light
    rim_face = np.clip(-nx * 0.7 - ny * 0.35 + 0.1, 0, 1)
    rgb += A * (0.22 * rim_face)[..., None] * col(opts.get('bounce', (120, 96, 240)))[None, None, :]

    Hv = LKEY + np.array([0, 0, 1], np.float32)
    Hv /= np.linalg.norm(Hv)
    spec = np.clip(nx * Hv[0] + ny * Hv[1] + nz * Hv[2], 0, 1) ** opts.get('shine', 34)
    spec = spec * opts.get('spec', 0.8) * (0.2 + 0.8 * M)
    rgb += spec[..., None] * col(opts.get('spec_tint', (255, 255, 255)))

    b = blur(M, 6)
    band = np.clip((0.96 - b) / 0.24, 0, 1) * M
    face = np.clip(nx * LFILL[0] + ny * LFILL[1] + 0.2, 0, 1)
    rim = band * (0.18 + 0.82 * face) * opts.get('rim', 1.0)
    rgb += rim[..., None] * col(opts['rim_col'])

    edge = np.clip((0.68 - b) / 0.18, 0, 1) * M
    rgb *= (1 - opts.get('contour', 0.55) * edge)[..., None]
    return np.clip(rgb, 0, 6)


def paint(A, H, M, glow=None, opts=None):
    opts = opts or {}
    rgb = light(A, H, M, opts)
    if glow is not None:
        rgb += blur(glow, 16)[..., None] * col(opts.get('glow_col', (255, 255, 255))) * opts.get('glow_i', 0.0)
        rgb += np.clip(glow, 0, 1)[..., None] * col(opts.get('glow_core', (255, 255, 255))) * opts.get('glow_core_i', 1.0)
    if opts.get('grain', 0):
        rnd = np.random.default_rng(7)
        n = rnd.normal(0, 1, (SZ, SZ)).astype(np.float32)
        n = blur(np.clip(0.5 + n * 0.25, 0, 1), 1.1) - 0.5
        rgb *= (1 + n * opts['grain'])[..., None]
    return rgb, np.clip(M, 0, 1)


def save(rgb, alpha, name, variant, keep_hi=True, outline=None, ow=3.0, gain=1.18,
         halo=None, halo_i=0.0):
    rgb = rgb * gain
    a = np.clip(alpha, 0, 1)
    if halo is not None and halo_i > 0:
        h = np.clip(blur(a, 22) * 1.6 - a, 0, 1) * halo_i
        rgb = rgb + col(halo)[None, None, :] * h[..., None]
        a = np.clip(a + h * 0.55, 0, 1)
    if outline is not None:
        soft = blur(a, ow)
        edge = np.clip(soft * 1.55 - a, 0, 1) * 1.4
        edge = np.clip(edge, 0, 1)
        rgb = rgb * (1 - edge[..., None]) + col(outline)[None, None, :] * edge[..., None]
        a = np.clip(np.maximum(a, edge), 0, 1)
        # a thin darker line just inside the silhouette keeps the shape crisp
        inner = np.clip(blur(a, 1.2) - a, 0, 1)
        rgb *= (1 - 0.35 * inner)[..., None]
    rgba = np.zeros((SZ, SZ, 4), np.float32)
    # premultiply so transparent pixels carry no colour (previews stay clean)
    rgba[..., :3] = np.clip(rgb, 0, 1) * a[..., None]
    rgba[..., 3] = a
    img = Image.fromarray((rgba * 255 + 0.5).astype(np.uint8), 'RGBA')
    os.makedirs(PARTS_DIR, exist_ok=True)
    os.makedirs(HI_DIR, exist_ok=True)
    img.resize((512, 512), Image.LANCZOS).save(os.path.join(PARTS_DIR, f'{variant}-{name}.png'))
    if keep_hi:
        img.save(os.path.join(HI_DIR, f'{variant}-{name}.png'))
    return img


# ---------------------------------------------------------------- texture --

def scale_texture(region, seed=1, sx=88, sy=62, contrast=1.0):
    rnd = random.Random(seed)
    img = Image.new('L', (W, W), 128)
    d = ImageDraw.Draw(img)
    bx = region.getbbox()
    if not bx:
        return np.ones((SZ, SZ), np.float32)
    x0, y0, x1, y1 = [v / SS for v in bx]
    step_x, step_y = sx * SS, sy * SS
    row = 0
    y = y0 * SS - step_y
    while y < y1 * SS + step_y:
        x = x0 * SS - step_x + (step_x / 2 if row % 2 else 0)
        while x < x1 * SS + step_x:
            jx = rnd.uniform(-0.18, 0.18) * step_x
            jy = rnd.uniform(-0.12, 0.12) * step_y
            rx = step_x * rnd.uniform(0.62, 0.8)
            ry = step_y * rnd.uniform(0.64, 0.86)
            cx, cy = x + jx, y + jy
            tone = int(128 + rnd.uniform(-34, 34))
            d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=tone)
            d.arc([cx - rx, cy - ry, cx + rx, cy + ry], 10, 170,
                  fill=int(tone - 84), width=int(4.4 * SS))
            d.arc([cx - rx * 0.88, cy - ry * 0.9, cx + rx * 0.88, cy + ry * 0.9],
                  196, 344, fill=int(tone + 74), width=int(3.6 * SS))
            if rnd.random() < 0.3:
                gx = cx + rnd.uniform(-0.3, 0.3) * rx
                gy = cy - ry * rnd.uniform(0.1, 0.55)
                gr = rnd.uniform(2.0, 3.6) * SS
                d.ellipse([gx - gr, gy - gr, gx + gr, gy + gr], fill=248)
            x += step_x
        y += step_y
        row += 1
    img = img.filter(ImageFilter.GaussianBlur(0.6 * SS))
    tex = _down(img)
    return 0.5 + (tex - 0.5) * 4.2 * contrast


def scale_into(A, mask, tex, amount=0.5, tint=None, tint_amt=0.0):
    f = 1.0 + (tex - 0.5) * amount
    f = blur(f, 0.7)
    A = A * (f * mask + (1 - mask))[..., None]
    if tint is not None and tint_amt > 0:
        t = np.clip((tex - 0.5) * 2.0, -1, 1)
        A = A + (col(tint)[None, None, :] * np.clip(t, 0, 1)[..., None]) * tint_amt * mask[..., None]
    return A


def gradient_field(c0, c1, y0, y1, power=1.0):
    ys = np.linspace(0, 1, SZ, dtype=np.float32)[:, None]
    t = np.clip((ys * SZ - y0) / (y1 - y0), 0, 1) ** power
    t = np.repeat(t, SZ, axis=1)
    return col(c0)[None, None, :] * (1 - t[..., None]) + col(c1)[None, None, :] * t[..., None]


def lateral_darken(A, cx, span, k=0.6):
    xs = np.arange(SZ, dtype=np.float32)[None, :]
    t = np.clip(np.abs(xs - cx) / span, 0, 1)
    return A * (1 - k * t)[..., None]


def glow_blob(cx, cy, rx, ry, i=1.0):
    ys, xs = np.mgrid[0:SZ, 0:SZ].astype(np.float32)
    return np.exp(-((((xs - cx) / rx) ** 2 + ((ys - cy) / ry) ** 2) * 2.2)) * i


# ------------------------------------------------------------------- body --

BODY_R = [
    (1024, 632), (1104, 654), (1160, 716), (1216, 786),
    (1288, 876), (1312, 986), (1292, 1098), (1242, 1208),
    (1182, 1318), (1112, 1418), (1046, 1478), (1024, 1488),
]


def paint_body(v):
    pal = PALETTES[v]
    right = BODY_R
    left = [(2048 - x, y) for x, y in right[:-1]][::-1]
    M = poly_mask(catmull(right + left, n=14, closed=True), blur=1.4)

    # ---- legs (top-down: they splay out from under the body)
    legs = []
    for sx in (-1, 1):
        legs.append((1024 + sx * 238, 940, 1024 + sx * 392, 1036, 52))    # front
        legs.append((1024 + sx * 250, 1300, 1024 + sx * 398, 1400, 60))   # hind
    leg_masks = []
    for (x0, y0, x1, y1, r) in legs:
        thigh = capsule_mask((x0, y0), (x1, y1), r, r * 0.6)
        foot = ellipse_mask(x1 + (x1 - x0) * 0.1, y1 + (y1 - y0) * 0.1, r * 0.82, r * 0.64,
                            rot=math.atan2(y1 - y0, x1 - x0))
        leg_masks.append(union(thigh, foot))
    legsM = union(*leg_masks)
    M = np.maximum(M, legsM)
    D = M.copy()

    H = (0.04 + 1.0 * blur(M, 210)) * M
    for (cx, cy, rx, ry, hv) in [(1024, 900, 300, 200, 0.26), (1024, 1180, 270, 200, 0.22),
                                 (1024, 750, 170, 110, 0.16)]:
        H += hv * blur(ellipse_mask(cx, cy, rx, ry), 90)
    for sx in (-1, 1):
        H += 0.22 * blur(ellipse_mask(1024 + sx * 232, 900, 130, 140), 60)
    H += 0.34 * blur(stroke_mask([(1024, 660), (1024, 1050), (1024, 1440)], 130), 40)
    for lm in leg_masks:
        H += 0.16 * blur(lm, 24)
    H *= M

    A = gradient_field(pal['body_mid'], pal['body'], 660, 1500, 1.0)
    xs = np.arange(SZ, dtype=np.float32)[None, :]
    ys = np.arange(SZ, dtype=np.float32)[:, None]
    band = np.exp(-((xs - 1024) / 232.0) ** 2)
    A = A * (1 - 0.6 * band[..., None]) + col(pal['crest_lit'], 0.9)[None, None, :] * (0.6 * band[..., None])
    A_flat = A
    A = lateral_darken(A, 1024, 330, 0.55)

    # chest keel: narrow bright strip at the front
    keel = np.exp(-((xs - 1024) / 88.0) ** 2) * np.clip((1090 - ys) / 260, 0, 1)
    A = A * (1 - 0.68 * keel[..., None]) + col(pal['belly'])[None, None, :] * (0.68 * keel[..., None])

    # legs keep the body colour instead of inheriting the dark flank
    lm_soft = blur(legsM, 2) * (1 - blur(M, 12))
    A = A * (1 - 0.9 * lm_soft[..., None]) + A_flat * (0.9 * lm_soft[..., None])

    # shadow the head casts on the neck
    head_shadow = np.clip(blur(ellipse_mask(1024, 600, 210, 120), 30) * 1.6 - 0.3, 0, 1)
    A *= (1 - 0.45 * head_shadow)[..., None]

    region = Image.fromarray((M * 255).astype(np.uint8))
    tex = scale_texture(region, seed=11, sx=86, sy=62, contrast=1.0)
    A = scale_into(A, blur(M, 2), tex, 1.15, tint=pal['crest_lit'], tint_amt=0.16)
    H += 0.10 * (tex - 0.5) * blur(M, 2)

    # rib flow bands
    rib_shade = np.zeros((SZ, SZ), np.float32)
    for i in range(7):
        y = 860 + i * 92
        for sx in (-1, 1):
            p0 = (1024 + sx * 50, y)
            p2 = (1024 + sx * 296, y + 108)
            rb = stroke_mask(bez(p0, (p0[0] + sx * 70, y + 6), (p2[0] - sx * 8, y + 44), p2, 18), 10)
            rib_shade = np.maximum(rib_shade, rb)
    A *= (1 - 0.08 * rib_shade * M)[..., None]
    H -= 0.045 * rib_shade * M

    # dorsal ridge: one continuous crest strip with small backward spikes
    PH, PA = H.copy(), A.copy()
    ridge = tapered(bez((1024, 690), (1024, 900), (1024, 1160), (1024, 1400), 60), 74, 26, 0.9)
    PH = np.maximum(PH, (0.99 + 0.26 * blur(ridge, 8)) * ridge)
    PA = PA * (1 - ridge[..., None]) + col(pal['crest'])[None, None, :] * ridge[..., None]
    edge_hi = stroke_mask([(1000, 700), (1000, 1060), (1004, 1390)], 9)
    PA += col(pal['crest_lit'], 0.35)[None, None, :] * (edge_hi * ridge)[..., None]
    for i in range(7):
        y = 716 + i * 100
        w = 58 - i * 5
        sp = poly_mask(catmull([(1024 - w * 0.42, y), (1024, y - w * 0.55),
                                (1024 + w * 0.42, y), (1024, y + w * 2.0)], 6, closed=True))
        PH = np.maximum(PH, (1.02 + 0.22 * blur(sp, 5)) * sp)
        PA = PA * (1 - sp[..., None]) + col(pal['crest'])[None, None, :] * sp[..., None]
        PA += col(pal['crest_lit'], 0.28)[None, None, :] * blur(sp, 2)[..., None]
        D = np.maximum(D, sp)

    # shoulder frill spikes (swept back, not sideways)
    for sx in (-1, 1):
        for (ox, oy, ln, wd) in [(250, 806, 128, 38), (286, 886, 142, 36), (270, 962, 116, 32)]:
            bx = 1024 + sx * ox
            pm = poly_mask(catmull([(bx, oy - wd), (bx + sx * ln * 0.5, oy - wd * 0.1),
                                    (bx + sx * ln * 0.9, oy + wd * 1.1), (bx + sx * 10, oy + wd)], 8, closed=True))
            D = np.maximum(D, pm)
            PH = np.maximum(PH, (0.92 + 0.24 * blur(pm, 6)) * pm)
            PA = PA * (1 - pm[..., None]) + col(pal['crest'])[None, None, :] * pm[..., None]
            PA += col(pal['crest_lit'], 0.3)[None, None, :] * blur(pm, 3)[..., None]

    # claws on each foot
    for (x0, y0, x1, y1, r) in legs:
        ang = math.atan2(y1 - y0, x1 - x0)
        for k in (-1, 0, 1):
            a = ang + k * 0.36
            bx, by = x1 + math.cos(ang) * r * 0.45, y1 + math.sin(ang) * r * 0.45
            tx, ty = bx + math.cos(a) * r * 0.9, by + math.sin(a) * r * 0.9
            cm = capsule_mask((bx, by), (tx, ty), r * 0.2, 1.5)
            D = np.maximum(D, cm)
            PH = np.maximum(PH, (1.0 + 0.15 * blur(cm, 3)) * cm)
            PA = PA * (1 - cm[..., None]) + col(pal['horn'])[None, None, :] * cm[..., None]

    rgb, alpha = paint(PA, PH, D, None, {
        'k': 52, 'key': 1.32, 'amb': 0.19, 'spec': 0.55, 'shine': 44,
        'spec_tint': pal['spec_tint'], 'rim': 1.1, 'rim_col': pal['rim'],
        'bounce': pal['rim2'], 'contour': 0.55, 'shadow': pal['shadow'], 'grain': 0.05,
    })
    return save(rgb, D, 'body', v, outline=pal['shadow'], ow=4.5, halo=pal['glow'], halo_i=0.22)


# ------------------------------------------------------------------- head --

def paint_head(v):
    pal = PALETTES[v]
    half = [
        (1024, 176), (1062, 206), (1092, 276), (1102, 352),
        (1146, 368), (1212, 414), (1252, 492), (1244, 566),
        (1194, 622), (1124, 660), (1064, 676), (1024, 680),
    ]
    outline = catmull(half + [(2048 - x, y) for x, y in half[:-2]][::-1], n=12, closed=True)
    M = poly_mask(outline, blur=1.2)
    D = M.copy()

    H = 0.28 + 0.60 * blur(M, 30)
    H = np.maximum(H, 0.96 * blur(ellipse_mask(1024, 470, 168, 158), 18))
    H = np.maximum(H, 0.80 * blur(ellipse_mask(1024, 320, 74, 96), 12))
    for sx in (-1, 1):
        H = np.maximum(H, 1.0 * blur(ellipse_mask(1024 + sx * 128, 452, 66, 40, rot=sx * 0.36), 7))
    # angular brow plates (they cast the eye into shadow)
    for sx in (-1, 1):
        bm = poly_mask(catmull([(1024 + sx * 40, 424), (1024 + sx * 128, 404), (1024 + sx * 186, 440),
                                (1024 + sx * 178, 486), (1024 + sx * 96, 470)], 6, closed=True))
        H = np.maximum(H, 1.04 * blur(bm, 6))
    H = np.maximum(H, 1.06 * blur(stroke_mask([(1024, 224), (1024, 330), (1024, 452)], 46), 8))

    A = gradient_field(pal['body_mid'], pal['body'], 214, 690, 0.9)
    xs = np.arange(SZ, dtype=np.float32)[None, :]
    ys = np.arange(SZ, dtype=np.float32)[:, None]
    band = np.exp(-((xs - 1024) / 132.0) ** 2)
    A = A * (1 - 0.52 * band[..., None]) + col(pal['crest_lit'], 0.9)[None, None, :] * (0.52 * band[..., None])
    A = lateral_darken(A, 1024, 210, 0.6)
    snout_top = ellipse_mask(1024, 306, 50, 80)
    A = A * (1 - 0.35 * snout_top[..., None]) + col(pal['horn'], 0.42)[None, None, :] * (0.35 * snout_top[..., None])

    region = Image.fromarray((M * 255).astype(np.uint8))
    tex = scale_texture(region, seed=23, sx=50, sy=38, contrast=1.0)
    A = scale_into(A, blur(M, 2), tex, 0.5, tint=pal['crest_lit'], tint_amt=0.08)

    # horns: big curved pair, clearly outside the skull
    for sx in (-1, 1):
        spine = bez((1024 + sx * 150, 400), (1024 + sx * 286, 366),
                    (1024 + sx * 404, 438), (1024 + sx * 432, 566), 44)
        hm = tapered(spine, 58, 3, 1.0) * (1 - blur(M, 3))
        D = np.maximum(D, hm)
        H = np.maximum(H, (1.05 + 0.44 * blur(hm, 6)) * hm)
        A = A * (1 - hm[..., None]) + col(pal['horn'])[None, None, :] * hm[..., None]
        rings = np.zeros((SZ, SZ), np.float32)
        for i in range(8, 44, 5):
            p = spine[i]
            r = 66 * (1 - i / 52) + 5
            rings = np.maximum(rings, ellipse_mask(p[0], p[1], r * 0.5, r * 0.16, rot=0.5))
        # base of the horn sits in shadow, the tip catches the light
        tgrad = np.clip(1.0 - np.hypot(xs - (1024 + sx * 150), ys - 400) / 420.0, 0, 1)
        A *= (1 - 0.45 * hm * (1 - tgrad))[..., None]
        A += col(pal['thumb_hi'] if 'thumb_hi' in pal else pal['trim'], 0.22)[None, None, :] * (hm * tgrad ** 2)[..., None]
        A *= (1 - 0.35 * rings * hm)[..., None]
        H -= 0.07 * rings * hm

        sp2 = bez((1024 + sx * 96, 412), (1024 + sx * 170, 396),
                  (1024 + sx * 232, 452), (1024 + sx * 258, 560), 22)
        h2 = tapered(sp2, 30, 3, 0.9) * (1 - blur(M, 3))
        D = np.maximum(D, h2)
        H = np.maximum(H, (0.98 + 0.3 * blur(h2, 4)) * h2)
        A = A * (1 - h2[..., None]) + col(pal['horn_shade'])[None, None, :] * h2[..., None]

    # cheek spikes (back-swept)
    for sx in (-1, 1):
        for (ox, oy, ang, ln) in [(196, 540, 0.30, 92), (186, 596, 0.55, 80)]:
            bx, by = 1024 + sx * ox, oy
            tx, ty = bx + sx * math.cos(ang) * ln, by + math.sin(ang) * ln
            cm = capsule_mask((bx, by), (tx, ty), 16, 2)
            D = np.maximum(D, cm)
            H = np.maximum(H, (0.94 + 0.26 * blur(cm, 4)) * cm)
            A = A * (1 - cm[..., None]) + col(pal['horn_shade'])[None, None, :] * cm[..., None]

    # eyes: narrow glowing slits set in deep sockets
    eye_glow = np.zeros((SZ, SZ), np.float32)
    for sx in (-1, 1):
        cx, cy = 1024 + sx * 118, 486
        dark = ellipse_mask(cx, cy, 48, 30, rot=sx * 0.38)
        A = A * (1 - dark[..., None] * 0.9) + col((3, 3, 8))[None, None, :] * (dark[..., None] * 0.9)
        em = ellipse_mask(cx, cy, 33, 17, rot=sx * 0.36)
        A = A * (1 - em[..., None]) + col(pal['eye'])[None, None, :] * em[..., None]
        A += col(pal['eye'], 0.35)[None, None, :] * (blur(em, 6) - em)[..., None]
        A += col(pal['eye_core'], 0.45)[None, None, :] * blur(ellipse_mask(cx - sx * 5, cy - 2, 10, 7), 2)[..., None]
        pm = ellipse_mask(cx + sx * 2, cy, 5, 15, rot=sx * 0.38)
        A = A * (1 - pm[..., None]) + col((8, 2, 10))[None, None, :] * pm[..., None]
        eye_glow += glow_blob(cx, cy, 50, 38, 0.3) + em * 0.45
        H = np.maximum(H, 0.9 * blur(ellipse_mask(cx, cy, 52, 34), 8))

    # nostrils + mouth line
    for k in (-1, 1):
        nm = ellipse_mask(1024 + k * 20, 258, 8, 12, rot=k * 0.3)
        A = A * (1 - nm[..., None] * 0.9) + col((3, 3, 6))[None, None, :] * (nm[..., None] * 0.9)
    mouth = stroke_mask([(990, 286), (1000, 360), (1024, 388), (1048, 360), (1058, 286)], 7)
    A *= (1 - 0.45 * (mouth * M))[..., None]

    # central crest ridge blades on the snout
    for i, (y, w, h) in enumerate([(352, 34, 46), (398, 44, 56), (446, 38, 44)]):
        pm = poly_mask(catmull([(1024 - w / 2, y + h * 0.35), (1024, y - h * 0.6),
                                (1024 + w / 2, y + h * 0.35), (1024, y + h * 0.5)], 8, closed=True))
        D = np.maximum(D, pm)
        H = np.maximum(H, (1.02 + 0.2 * blur(pm, 4)) * pm)
        A = A * (1 - pm[..., None]) + col(pal['crest'])[None, None, :] * pm[..., None]
        A += col(pal['crest_lit'], 0.3)[None, None, :] * blur(pm, 2)[..., None]

    # neck collar scales
    for row in range(3):
        for i in range(-4, 5):
            cx = 1024 + i * 38 + (19 if row % 2 else 0)
            cy = 636 + row * 24
            nm = ellipse_mask(cx, cy, 24, 16, rot=0.05)
            A = A * (1 - nm[..., None]) + col(pal['crest'])[None, None, :] * nm[..., None]
            H = np.maximum(H, (0.86 + 0.14 * blur(nm, 3)) * nm)

    rgb, alpha = paint(A, H, D, eye_glow, {
        'k': 56, 'key': 1.32, 'amb': 0.19, 'spec': 0.45, 'shine': 50,
        'spec_tint': pal['spec_tint'], 'rim': 0.6, 'rim_col': pal['rim'],
        'bounce': pal['rim2'], 'contour': 0.5, 'shadow': pal['shadow'],
        'glow_col': pal['eye'], 'glow_i': 0.4, 'glow_core': pal['eye_core'], 'glow_core_i': 0.3,
        'grain': 0.05,
    })
    return save(rgb, D, 'head', v, outline=pal['shadow'], ow=4.0, halo=pal['glow'], halo_i=0.20)


# ------------------------------------------------------------------ wings --

def wing_points(side):
    s = side
    base = (1024 + s * 84, 892)
    elbow = (1024 + s * 402, 712)
    wrist = (1024 + s * 762, 650)
    lead = (1024 + s * 938, 690)
    tips = [
        (1024 + s * 902, 954),
        (1024 + s * 762, 1174),
        (1024 + s * 534, 1310),
        (1024 + s * 300, 1296),
    ]
    inner = (1024 + s * 118, 1122)
    return base, elbow, wrist, lead, tips, inner


def paint_wing(v, side):
    pal = PALETTES[v]
    base, elbow, wrist, lead, tips, inner = wing_points(side)
    s = side

    arm1 = bez(base, (base[0] + s * 170, base[1] - 90), (elbow[0] - s * 130, elbow[1] - 22), elbow, 42)
    arm2 = bez(elbow, (elbow[0] + s * 150, elbow[1] - 8), (wrist[0] - s * 120, wrist[1] - 6), wrist, 42)
    leadc = bez(wrist, (wrist[0] + s * 70, wrist[1] + 10), (lead[0] - s * 70, lead[1] - 10), lead, 26)
    arm = arm1 + arm2[1:]

    chain = [lead] + tips + [inner]
    membrane = list(arm) + list(leadc)[1:] + list(bez(lead, (lead[0] - s * 6, lead[1] + 44),
                                                     (tips[0][0] + s * 4, tips[0][1] - 80), tips[0], 14))[1:]
    pulls = [0.10, 0.20, 0.21, 0.17, 0.10]
    for i in range(len(chain) - 1):
        membrane += scallop(chain[i], chain[i + 1], wrist, pulls[i])[1:]
    membrane += list(bez(inner, (inner[0] + s * 4, inner[1] + 40), (base[0] + s * 6, base[1] + 130), base, 12))[1:]
    mem = poly_mask(membrane, blur=1.5)
    D = mem.copy()

    ys, xs = np.mgrid[0:SZ, 0:SZ].astype(np.float32)
    reach = np.clip((np.abs(xs - 1024) - 120) / 820.0, 0, 1)
    drop = np.clip((ys - 640) / 700.0, 0, 1)
    edge_t = np.clip(np.maximum(reach, drop * 0.8), 0, 1)

    A = np.ones((SZ, SZ, 3), np.float32) * col(pal['membrane_deep'])[None, None, :]
    root = np.exp(-((np.abs(xs - 1024) - 240) / 340.0) ** 2 - ((ys - 930) / 230.0) ** 2)
    A = A * (1 - 1.0 * root[..., None]) + col(pal['membrane'], 1.45)[None, None, :] * (1.0 * root[..., None])
    A *= (1 - 0.18 * edge_t)[..., None]
    A += col(pal['vein'], 0.20)[None, None, :] * (smoothstep(0.62, 1.0, edge_t) * mem)[..., None]

    Hm = (0.24 + 0.24 * root + 0.09 * np.exp(-((np.abs(xs - 1024) - 720) / 200.0) ** 2 - ((ys - 690) / 130.0) ** 2)) * mem

    rib_glow = np.zeros((SZ, SZ), np.float32)
    ribs = []
    for p in tips:
        ribs.append(bez(wrist, (wrist[0] + (p[0] - wrist[0]) * 0.36, wrist[1] + (p[1] - wrist[1]) * 0.16),
                        (p[0] - s * 44, p[1] - 34), p, 36))

    for i in range(len(ribs) - 1):
        seg = poly_mask(list(ribs[i]) + list(ribs[i + 1])[::-1])
        A *= (1 - (0.10 if i % 2 else 0.0) * seg)[..., None]
        crease = stroke_mask(ribs[i], 40)
        A *= (1 - 0.16 * (crease * mem))[..., None]
        Hm -= 0.045 * crease * mem

    # veins
    for i in range(11):
        t = i / 10
        end = (wrist[0] + s * (30 + 360 * (0.3 + 0.7 * t)), 860 + 430 * t)
        ve = bez(wrist, (wrist[0] + s * 100, wrist[1] + 60), (end[0] - s * 50, end[1] - 46), end, 22)
        vm = stroke_mask(ve, 3.2) * mem
        rib_glow += vm * 0.45
        A += col(pal['vein'], 0.4)[None, None, :] * blur(vm, 1.3)[..., None]

    # bones
    bones = tapered(arm, 38, 18, 0.9)
    for r in ribs:
        bones = union(bones, tapered(r, 16, 2.8, 0.8))
    H = np.maximum(Hm, 1.0 * blur(bones, 4))
    A = A * (1 - bones[..., None]) + col(pal['horn_shade'])[None, None, :] * bones[..., None]
    for r in ribs:
        hi = stroke_mask([(x + s * 3, y - 3) for x, y in r], 4)
        A += col(pal['thin'], 0.35)[None, None, :] * (hi * bones)[..., None]
    A *= (1 - 0.28 * np.clip(blur(bones, 7) - blur(bones, 2), 0, 1))[..., None]

    # wrist knuckle + claws
    kn = ellipse_mask(wrist[0], wrist[1], 46, 40)
    H = np.maximum(H, 1.18 * blur(kn, 5))
    A = A * (1 - kn[..., None]) + col(pal['horn'])[None, None, :] * kn[..., None]
    for p in [lead] + tips:
        d = math.hypot(p[0] - wrist[0], p[1] - wrist[1]) or 1
        ux, uy = (p[0] - wrist[0]) / d, (p[1] - wrist[1]) / d
        cl = poly_mask(catmull([(p[0] - uy * 17, p[1] + ux * 17),
                                (p[0] + ux * 38, p[1] + uy * 38),
                                (p[0] + uy * 17, p[1] - ux * 17)], 8, closed=True))
        D = np.maximum(D, cl)
        H = np.maximum(H, 1.12 * blur(cl, 3))
        A = A * (1 - cl[..., None]) + col(pal['horn'])[None, None, :] * cl[..., None]

    region = Image.fromarray((np.clip(bones, 0, 1) * 255).astype(np.uint8))
    tex = scale_texture(region, seed=31 + (0 if s > 0 else 1), sx=30, sy=22, contrast=1.0)
    A = scale_into(A, bones, tex, 0.3)

    A += col(pal['rim'], 0.22)[None, None, :] * blur(stroke_mask(leadc, 7), 3)[..., None]

    alpha = np.clip(np.maximum(mem * (0.82 + 0.15 * root), bones), 0, 1)
    alpha = np.clip(np.maximum(alpha, np.clip(D - mem, 0, 1) * bones.max() + np.clip(D - mem, 0, 1)), 0, 1)
    D = np.maximum(D, bones)
    rgb, _ = paint(A, H, D, rib_glow, {
        'k': 34, 'key': 1.15, 'amb': 0.26, 'spec': 0.42, 'shine': 30,
        'spec_tint': pal['spec_tint'], 'rim': 1.0, 'rim_col': pal['rim'],
        'bounce': pal['rim2'], 'contour': 0.32, 'shadow': pal['shadow'],
        'glow_col': pal['glow'], 'glow_i': 0.5, 'glow_core': pal['vein'], 'glow_core_i': 0.4,
        'grain': 0.035,
    })
    return save(rgb, alpha, 'wing_r' if s > 0 else 'wing_l', v, outline=pal['shadow'], ow=3.5, halo=pal['glow'], halo_i=0.18)


# ------------------------------------------------------------------- tail --

def paint_tail(v):
    pal = PALETTES[v]
    spine = bez((1024, 1450), (1148, 1600), (938, 1762), (1066, 1908), 120)
    n = len(spine)
    widths = [196 - 164 * (i / (n - 1)) ** 0.78 for i in range(n)]
    M = tube_mask(spine, widths, blur=1.4)
    D = M.copy()

    H = (0.04 + 1.0 * blur(M, 120)) * M

    A = np.ones((SZ, SZ, 3), np.float32) * col(pal['body_mid'])[None, None, :]
    ys = np.arange(SZ, dtype=np.float32)[:, None]
    xs = np.arange(SZ, dtype=np.float32)[None, :]
    tip_t = np.clip((ys - 1480) / 440, 0, 1)
    A = A * (1 - 0.5 * tip_t[..., None]) + col(pal['crest'], 0.95)[None, None, :] * (0.5 * tip_t[..., None])
    A *= (1 - 0.32 * np.exp(-((xs - 1024) / 72.0) ** 2))[..., None]
    A += col(pal['crest_lit'], 0.3)[None, None, :] * np.exp(-((xs - 1024) / 42.0) ** 2)[..., None]

    region = Image.fromarray((M * 255).astype(np.uint8))
    tex = scale_texture(region, seed=41, sx=66, sy=50, contrast=1.0)
    A = scale_into(A, blur(M, 2), tex, 1.0, tint=pal['crest_lit'], tint_amt=0.12)
    H += 0.09 * (tex - 0.5) * blur(M, 2)

    # low dorsal fin along the last half of the tail
    fin_pts = []
    for i in range(40, n - 6, 4):
        w = widths[i] * 0.18
        fin_pts.append((spine[i][0] - 10, spine[i][1] - w))
    for i in range(n - 7, 39, -4):
        fin_pts.append((spine[i][0] + 10, spine[i][1] + widths[i] * 0.1))
    fin = poly_mask(fin_pts)
    D = np.maximum(D, fin)
    H = np.maximum(H, (0.86 + 0.16 * blur(fin, 4)) * fin)
    A = A * (1 - fin[..., None]) + col(pal['crest'])[None, None, :] * fin[..., None]
    A += col(pal['crest_lit'], 0.3)[None, None, :] * blur(fin, 2)[..., None]

    # side fins mid-tail
    for sgn in (-1, 1):
        i = 50
        bx, by = spine[i][0] + sgn * widths[i] * 0.86, spine[i][1]
        fin = catmull([(bx, by - 30), (bx + sgn * 84, by - 2), (bx + sgn * 110, by + 84), (bx + sgn * 26, by + 52)],
                      10, closed=True)
        fm = poly_mask(fin)
        D = np.maximum(D, fm)
        H = np.maximum(H, (0.72 + 0.18 * blur(fm, 4)) * fm)
        A = A * (1 - fm[..., None]) + col(pal['crest'])[None, None, :] * fm[..., None]
        A += col(pal['crest_lit'], 0.32)[None, None, :] * blur(fm, 3)[..., None]

    # tip ornament
    glow = np.zeros((SZ, SZ), np.float32)
    tipx, tipy = spine[-1]
    if v == 'diamond':
        shards = [(-32, 24, -0.30, 140, 56), (24, 40, 0.20, 172, 64), (2, 16, 0.0, 110, 44)]
        for ox, oy, rot, ln, wd in shards:
            cx, cy = tipx + ox, tipy + oy
            pts = [(cx - wd * 0.26, cy), (cx + wd * 0.26, cy),
                   (cx + wd * 0.54, cy + ln * 0.36), (cx, cy + ln), (cx - wd * 0.54, cy + ln * 0.36)]
            pts = [(cx + (x - cx) * math.cos(rot) - (y - cy) * math.sin(rot),
                    cy + (x - cx) * math.sin(rot) + (y - cy) * math.cos(rot)) for x, y in pts]
            sm = poly_mask(pts)
            D = np.maximum(D, sm)
            H = np.maximum(H, (1.14 + 0.22 * blur(sm, 3)) * sm)
            A = A * (1 - sm[..., None]) + col(pal['horn'])[None, None, :] * sm[..., None]
            A += col(pal['vein'], 0.45)[None, None, :] * blur(stroke_mask([(cx, cy + 8), (cx, cy + ln * 0.9)], 4), 2)[..., None] * sm[..., None]
            glow += blur(sm, 7) * 0.75
        glow += glow_blob(tipx, tipy + 30, 140, 150, 0.8)
    else:
        flame = catmull([(tipx - 54, tipy), (tipx - 32, tipy + 72), (tipx - 48, tipy + 148),
                         (tipx - 10, tipy + 122), (tipx + 4, tipy + 200), (tipx + 40, tipy + 114),
                         (tipx + 56, tipy + 140), (tipx + 40, tipy + 54), (tipx + 52, tipy)], 12, closed=True)
        fm = poly_mask(flame)
        D = np.maximum(D, fm)
        H = np.maximum(H, (1.02 + 0.24 * blur(fm, 5)) * fm)
        A = A * (1 - fm[..., None]) + col(pal['glow'], 1.0)[None, None, :] * fm[..., None]
        A += col((255, 240, 176), 0.6)[None, None, :] * blur(ellipse_mask(tipx, tipy + 60, 26, 60), 12)[..., None]
        glow += blur(fm, 12) * 0.95 + glow_blob(tipx, tipy + 70, 110, 160, 0.7)

    rgb, alpha = paint(A, H, D, glow, {
        'k': 44, 'key': 1.26, 'amb': 0.21, 'spec': 0.6, 'shine': 40,
        'spec_tint': pal['spec_tint'], 'rim': 1.1, 'rim_col': pal['rim'],
        'bounce': pal['rim2'], 'contour': 0.5, 'shadow': pal['shadow'],
        'glow_col': pal['glow'], 'glow_i': 0.7, 'glow_core': pal['glow'], 'glow_core_i': 0.6,
        'grain': 0.045,
    })
    return save(rgb, D, 'tail', v, outline=pal['shadow'], ow=4.0, halo=pal['glow'], halo_i=0.22)


# --------------------------------------------------------------- previews --

def composite_preview(v, size=1100):
    """Stack the five parts in draw order over a dark arena-ish background."""
    bg = Image.new('RGB', (SZ, SZ), (22, 19, 46))
    d = ImageDraw.Draw(bg)
    rnd = random.Random(5)
    for y in range(-64, SZ + 64, 128):
        for x in range(-64, SZ + 64, 128):
            k = rnd.uniform(-7, 9)
            c = tuple(int(max(0, min(255, v + k))) for v in (28, 24, 56))
            d.polygon([(x + rnd.randint(-10, 10), y + rnd.randint(-10, 10)),
                       (x + 128 + rnd.randint(-10, 10), y + rnd.randint(-10, 10)),
                       (x + 128 + rnd.randint(-10, 10), y + 128 + rnd.randint(-10, 10)),
                       (x + rnd.randint(-10, 10), y + 128 + rnd.randint(-10, 10))], fill=c)
    # soft ground shadow under the dragon
    sh = Image.new('L', (SZ, SZ), 0)
    ImageDraw.Draw(sh).ellipse([420, 700, 1628, 1600], fill=140)
    sh = sh.filter(ImageFilter.GaussianBlur(60))
    bg = Image.composite(Image.new('RGB', (SZ, SZ), (6, 5, 16)), bg, sh)
    for part in ('tail', 'wing_l', 'wing_r', 'body', 'head'):
        im = Image.open(os.path.join(HI_DIR, f'{v}-{part}.png'))
        bg.paste(im, (0, 0), im)
    bg = bg.resize((size, size), Image.LANCZOS)
    path = os.path.join(OUT, f'{v}-composite.png')
    bg.save(path)
    print('composite:', path)


def parts_sheet(variants=('diamond', 'fire')):
    cell, gap, label_h, head_h = 470, 12, 40, 50
    cols = 5
    width = gap + cols * (cell + gap)
    height = 86 + len(variants) * (head_h + cell + label_h + 14) + 12
    sheet = Image.new('RGBA', (width, height), (14, 12, 34, 255))
    d = ImageDraw.Draw(sheet)
    font_path = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf'
    try:
        f_title = ImageFont.truetype(font_path, 30)
        f_head = ImageFont.truetype(font_path, 25)
        f_lab = ImageFont.truetype(font_path, 21)
    except Exception:
        f_title = f_head = f_lab = ImageFont.load_default()

    d.text((gap + 12, 24), '드래곤 파츠별 2D 텍스처 — 탑다운 · 게임 key light 방향 베이크 · 투명 PNG',
           font=f_title, fill=(238, 242, 255))
    names = [('head', 'HEAD  머리'), ('body', 'BODY  몸통'), ('wing_l', 'WING L  왼날개'),
             ('wing_r', 'WING R  오른날개'), ('tail', 'TAIL  꼬리')]
    y = 86
    for v in variants:
        pal = PALETTES[v]
        rc = tuple(int(c) for c in (np.array(pal['rim']) * 0.85 + 18))
        d.text((gap + 12, y + 10), f"{pal['ko']} 드래곤 · {v}", font=f_head, fill=rc)
        y += head_h
        for i, (part, label) in enumerate(names):
            x = gap + i * (cell + gap)
            for cy in range(0, cell, 26):
                for cx in range(0, cell, 26):
                    if (cx // 26 + cy // 26) % 2 == 0:
                        d.rectangle([x + cx, y + cy, x + cx + 25, y + cy + 25], fill=(26, 24, 52, 255))
            im = Image.open(os.path.join(HI_DIR, f'{v}-{part}.png')).convert('RGBA')
            al = np.asarray(im)[..., 3]
            ys, xs = np.where(al > 14)
            bb = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
            im = im.crop(bb)
            pad = int(max(im.size) * 0.06)
            canvas = Image.new('RGBA', (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
            canvas.alpha_composite(im, (pad, pad))
            canvas.thumbnail((cell - 20, cell - 20), Image.LANCZOS)
            sheet.alpha_composite(canvas, (x + (cell - canvas.width) // 2, y + (cell - canvas.height) // 2))
            d.text((x + 8, y + cell + 6), label, font=f_lab, fill=(208, 216, 240))
        y += cell + label_h + 14
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, 'parts-sheet.png')
    sheet.convert('RGB').save(path)
    print('sheet:', path)


def main():
    for v in ('diamond', 'fire'):
        paint_body(v)
        paint_head(v)
        paint_wing(v, +1)
        paint_wing(v, -1)
        paint_tail(v)
        composite_preview(v)
        print('painted', v)
    parts_sheet()


if __name__ == '__main__':
    main()

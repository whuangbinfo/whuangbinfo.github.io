#!/usr/bin/env python3
"""Generate assets/linkedin-thumbnail.png (1200x630) for LinkedIn Featured
and social link previews. Regenerate with:

    python tools/generate-linkedin-thumbnail.py
"""

from pathlib import Path
import math
import random

from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "linkedin-thumbnail.png"
PORTRAIT = ROOT / "assets" / "wh_portrait.jpg"

W, H = 1200, 630

# Palette from assets/main.scss (dark mode).
BG_TOP = (8, 17, 32)
BG_BOTTOM = (19, 42, 69)
TEAL = (111, 211, 192)
BLUE = (124, 196, 232)
INK = (232, 238, 246)
SOFT = (196, 210, 224)
MUTED = (147, 166, 184)
LINE = (125, 180, 220)


def load_font(candidates, size):
    for name in candidates:
        path = Path(r"C:\Windows\Fonts") / name
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


SANS = ["segoeuib.ttf", "arialbd.ttf", "calibrib.ttf"]
SANS_REG = ["segoeui.ttf", "arial.ttf", "calibri.ttf"]
MONO = ["consola.ttf", "cour.ttf"]


def tracked_text(draw, xy, text, font, fill, tracking=0):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking
    return x


def text_width(draw, text, font, tracking=0):
    return sum(draw.textlength(ch, font=font) for ch in text) + tracking * max(len(text) - 1, 0)


def gradient_background():
    base = Image.new("RGB", (W, H))
    px = base.load()
    for y in range(H):
        t = y / (H - 1)
        px_row = tuple(round(BG_TOP[i] + (BG_BOTTOM[i] - BG_TOP[i]) * t) for i in range(3))
        for x in range(W):
            px[x, y] = px_row
    # Soft radial glows (teal top-right, blue bottom-left).
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((620, -260, 1420, 420), fill=TEAL + (46,))
    gd.ellipse((-320, 300, 520, 980), fill=BLUE + (40,))
    glow = glow.filter(ImageFilter.GaussianBlur(110))
    return Image.alpha_composite(base.convert("RGBA"), glow)


def draw_umap_scatter(draw):
    """Abstract single-cell clusters behind the portrait."""
    rng = random.Random(42)
    clusters = [
        (940, 180, 95, TEAL, 34),
        (1010, 330, 120, BLUE, 44),
        (880, 420, 80, (255, 255, 255), 26),
        (1060, 120, 60, BLUE, 24),
    ]
    for cx, cy, radius, color, count in clusters:
        pts = []
        for _ in range(count):
            a = rng.uniform(0, 2 * math.pi)
            r = radius * math.sqrt(rng.random())
            p = (cx + r * math.cos(a) * 1.25, cy + r * math.sin(a) * 0.8)
            pts.append(p)
            draw.ellipse((p[0] - 3, p[1] - 3, p[0] + 3, p[1] + 3), fill=color + (150,))
        # Faint links between a few neighbours in the cluster.
        for p, q in zip(pts[::4], pts[4::4]):
            draw.line([p, q], fill=(255, 255, 255, 26), width=1)


def oval_portrait(width, height):
    src = Image.open(PORTRAIT).convert("RGB")
    # 4:5 crop centred on the face, zoomed out to include the
    # tie and suit, matched to the oval's aspect ratio.
    crop_w, crop_h = 720, 900
    left = int(src.width / 2 - crop_w / 2)
    top = 40
    crop = src.crop((left, top, left + crop_w, top + crop_h)).resize((width, height), Image.LANCZOS)
    mask = Image.new("L", (width, height), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, width, height), fill=255)
    return crop, mask


def main():
    img = gradient_background()
    draw = ImageDraw.Draw(img, "RGBA")

    # Fine dotted grid, very subtle.
    for gx in range(60, W, 60):
        for gy in range(48, H, 48):
            draw.ellipse((gx - 1, gy - 1, gx + 1, gy + 1), fill=(255, 255, 255, 22))

    draw_umap_scatter(draw)

    # Oval portrait with teal ring and soft shadow.
    ow, oh = 400, 500
    cx, cy = 980, 315
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).ellipse(
        (cx - ow // 2 + 10, cy - oh // 2 + 14,
         cx + ow // 2 + 10, cy + oh // 2 + 14),
        fill=(0, 0, 0, 120),
    )
    img.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(18)))
    draw = ImageDraw.Draw(img, "RGBA")
    crop, mask = oval_portrait(ow, oh)
    img.paste(crop, (cx - ow // 2, cy - oh // 2), mask)
    draw = ImageDraw.Draw(img, "RGBA")
    draw.ellipse(
        (cx - ow // 2 - 6, cy - oh // 2 - 6,
         cx + ow // 2 + 6, cy + oh // 2 + 6),
        outline=TEAL + (255,), width=7,
    )

    # Left-hand text block.
    x = 84
    y = 84
    eyebrow_font = load_font(SANS, 24)
    tracked_text(draw, (x, y), "PRECISION ONCOLOGY  •  SPATIAL OMICS", eyebrow_font, TEAL, tracking=4)
    y += 46

    name_font = load_font(SANS, 68)
    draw.text((x, y), "Yung Hsing", font=name_font, fill=INK)
    y += 78
    draw.text((x, y), "(Winston) Huang", font=name_font, fill=INK)
    y += 92

    role_font = load_font(SANS_REG, 31)
    draw.text((x, y), "Translational Research Scientist", font=role_font, fill=SOFT)
    y += 40
    draw.text((x, y), "& Bioinformatician", font=role_font, fill=SOFT)
    y += 46

    draw.line((x, y, x + 74, y), fill=TEAL, width=5)
    y += 22

    focus_font = load_font(SANS_REG, 26)
    draw.text((x, y), "Spatial & single-cell multi-omics", font=focus_font, fill=MUTED)
    y += 36
    draw.text((x, y), "Drug repurposing  •  Research & CV", font=focus_font, fill=MUTED)
    y += 44

    # URL pill.
    url_font = load_font(MONO, 28)
    url = "whuangbinfo.github.io"
    pad_x, pad_y = 22, 12
    pill_w = int(text_width(draw, url, url_font)) + pad_x * 2
    pill_h = 52
    # NOTE: ImageDraw does not blend alpha on an RGBA image, so the
    # pill uses an opaque dark fill (an alpha fill would render solid).
    draw.rounded_rectangle(
        (x, y, x + pill_w, y + pill_h),
        radius=pill_h // 2,
        outline=LINE, width=2,
        fill=(18, 54, 76),
    )
    draw.text((x + pad_x, y + pad_y - 1), url, font=url_font, fill=BLUE)

    img.convert("RGB").save(OUT, optimize=True)
    print(f"Wrote {OUT} ({W}x{H})")


if __name__ == "__main__":
    main()

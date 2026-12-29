"""Generate the portfolio background SVGs (light + dark).

The dark variant layers a deep navy base, a soft radial nebula, faint
stars, a subtle dot grid, a double-helix strand, and a molecular
network graph (nodes + connecting edges). The light variant keeps a
very subtle blue-grey gradient with faint data-viz motifs: a dot grid,
a faint helix, a faint sequence track, sparse clusters, and a soft
radial fade in the centre so foreground text stays readable.

Run from the repo root:  python tools/make_backgrounds.py
"""
import math
import random

W, H = 1600, 1000


# ---------------------------------------------------------------- helpers
def helix(y_top=0.0, y_bot=1.0, amp=60.0, cycles=3.2, phase=0.0, n=90,
          strand_a="#5aa7c7", strand_b="#79c6a3", opacity=1.0,
          x0=0.0, x1=1.0, rung_every=3):
    """Return SVG elements for a double helix spanning the canvas."""
    pts_a, pts_b = [], []
    for i in range(n + 1):
        t = i / n
        y = (y_top + (y_bot - y_top) * t) * H
        x_c = (x0 + (x1 - x0) * t) * W
        ang = 2 * math.pi * cycles * t + phase
        pts_a.append((x_c + amp * math.sin(ang), y))
        pts_b.append((x_c - amp * math.sin(ang), y))

    def path(pts, color, w=3.0, o=0.9):
        d = "M " + " L ".join(f"{x:.1f} {y:.1f}" for x, y in pts)
        return (f'<path d="{d}" fill="none" stroke="{color}" '
                f'stroke-width="{w}" stroke-linecap="round" opacity="{o}"/>')

    out = []
    # rungs first (behind strands)
    for i in range(0, n + 1, rung_every):
        ax, ay = pts_a[i]
        bx, by = pts_b[i]
        out.append(f'<line x1="{ax:.1f}" y1="{ay:.1f}" x2="{bx:.1f}" '
                   f'y2="{by:.1f}" stroke="#9fb8c8" stroke-width="1.4" '
                   f'opacity="{0.35 * opacity:.2f}"/>')
    out.append(path(pts_a, strand_a, 3.0, 0.9 * opacity))
    out.append(path(pts_b, strand_b, 3.0, 0.9 * opacity))
    return "\n".join(out)


def network(seed=7, n_nodes=26, n_edges=34, node_color="#7cc4e8",
            edge_color="#4a7fa8", r_min=3, r_max=7):
    """Return SVG elements for a scattered molecular network graph."""
    rng = random.Random(seed)
    pts = [(rng.uniform(0.04, 0.96) * W, rng.uniform(0.05, 0.95) * H)
           for _ in range(n_nodes)]
    # connect nearest neighbours
    edges = set()
    for i, (x1, y1) in enumerate(pts):
        dists = sorted(((math.hypot(x1 - x2, y1 - y2), j)
                        for j, (x2, y2) in enumerate(pts) if j != i))
        for _, j in dists[:2]:
            edges.add((min(i, j), max(i, j)))
        while len(edges) < n_edges:
            a, b = rng.randrange(n_nodes), rng.randrange(n_nodes)
            if a != b:
                edges.add((min(a, b), max(a, b)))

    out = [f'<g stroke="{edge_color}" stroke-width="1.2" opacity="0.5">']
    for i, j in edges:
        x1, y1 = pts[i]
        x2, y2 = pts[j]
        out.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" '
                   f'y2="{y2:.1f}"/>')
    out.append("</g>")
    out.append(f'<g fill="{node_color}">')
    for i, (x, y) in enumerate(pts):
        r = rng.uniform(r_min, r_max)
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" '
                   f'opacity="{rng.uniform(0.55, 0.95):.2f}"/>')
    out.append("</g>")
    return "\n".join(out)


def sequence_track(y, seed=3, base_colors=("#5aa7c7", "#79c6a3", "#e8b04b", "#c77fa8")):
    """A faint DNA sequence track of coloured base pairs."""
    rng = random.Random(seed)
    out = []
    x = 40
    while x < W - 40:
        w = rng.choice((14, 18, 22, 26))
        c = rng.choice(base_colors)
        out.append(f'<rect x="{x}" y="{y - 5}" width="{w}" height="10" '
                   f'rx="4" fill="{c}" opacity="{rng.uniform(0.10, 0.20):.2f}"/>')
        x += w + 6
    return "\n".join(out)


# ---------------------------------------------------------------- dark bg
def make_dark():
    rng = random.Random(42)
    stars = []
    for _ in range(140):
        x = rng.uniform(0, W)
        y = rng.uniform(0, H)
        r = rng.uniform(0.6, 2.0)
        o = rng.uniform(0.15, 0.6)
        stars.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" '
                     f'fill="#cfe6ff" opacity="{o:.2f}"/>')

    parts = []
    parts.append('<svg xmlns="http://www.w3.org/2000/svg" '
                 f'viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">')
    parts.append("""<defs>
    <radialGradient id="nebula" cx="30%" cy="28%" r="75%">
      <stop offset="0%" stop-color="#16283f"/>
      <stop offset="45%" stop-color="#101d30"/>
      <stop offset="100%" stop-color="#0a1220"/>
    </radialGradient>
    <radialGradient id="glow1" cx="72%" cy="70%" r="45%">
      <stop offset="0%" stop-color="#1d4ed8" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="18%" cy="82%" r="40%">
      <stop offset="0%" stop-color="#0d9488" stop-opacity="0.13"/>
      <stop offset="100%" stop-color="#0d9488" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.1" fill="#7cc4e8" opacity="0.16"/>
    </pattern>
  </defs>""")
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#nebula)"/>')
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#dots)"/>')
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#glow1)"/>')
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#glow2)"/>')
    parts.append("<g>" + "\n".join(stars) + "</g>")
    # molecular network (upper region)
    parts.append('<g opacity="0.55">' + network(seed=7) + "</g>")
    # helix (lower band)
    parts.append('<g opacity="0.09">' + helix(y_top=0.55, y_bot=1.0,
                                              amp=70, cycles=2.6, phase=1.2)
                 + "</g>")
    parts.append("</svg>")
    return "\n".join(parts)


# ---------------------------------------------------------------- light bg
def make_light():
    parts = []
    parts.append('<svg xmlns="http://www.w3.org/2000/svg" '
                 f'viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">')
    parts.append("""<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7fafd"/>
      <stop offset="100%" stop-color="#e9f1f8"/>
    </linearGradient>
    <radialGradient id="washA" cx="12%" cy="10%" r="55%">
      <stop offset="0%" stop-color="#178f7c" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="#178f7c" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="washB" cx="88%" cy="92%" r="55%">
      <stop offset="0%" stop-color="#1f6f8b" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="#1f6f8b" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#c9d9e6" stroke-width="0.6" opacity="0.35"/>
    </pattern>
    <radialGradient id="fade" cx="50%" cy="50%" r="72%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.5"/>
      <stop offset="55%" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>""")
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#bg)"/>')
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#grid)"/>')
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#washA)"/>')
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#washB)"/>')
    # very faint motifs, kept away from the text centre
    parts.append('<g opacity="0.14">' + helix(y_top=-0.1, y_bot=0.45, amp=46,
                                              cycles=2.2, phase=0.4) + "</g>")
    parts.append('<g opacity="0.10">' + network(seed=11, n_nodes=16,
                                                n_edges=18, r_min=2.5,
                                                r_max=5) + "</g>")
    parts.append(sequence_track(H - 70, seed=3))
    # sparse faint clusters in the corners
    rng = random.Random(21)
    clusters = []
    for (cx, cy) in ((120, 130), (W - 140, 170), (W - 120, H - 150), (150, H - 140)):
        for _ in range(14):
            x = cx + rng.uniform(-70, 70)
            y = cy + rng.uniform(-55, 55)
            r = rng.uniform(2, 5)
            clusters.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" '
                            f'fill="#8fb4cc" opacity="{rng.uniform(0.10, 0.22):.2f}"/>')
    parts.append("<g>" + "\n".join(clusters) + "</g>")
    parts.append(f'<rect width="{W}" height="{H}" fill="url(#fade)"/>')
    parts.append("</svg>")
    return "\n".join(parts)


def main():
    import os
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_dir = os.path.join(root, "assets", "backgrounds")
    os.makedirs(out_dir, exist_ok=True)
    for name, svg in (("bg-light.svg", make_light()),
                      ("bg-dark.svg", make_dark())):
        path = os.path.join(out_dir, name)
        with open(path, "w", encoding="utf-8") as f:
            f.write(svg)
        print(f"wrote {path} ({len(svg)} bytes)")


if __name__ == "__main__":
    main()
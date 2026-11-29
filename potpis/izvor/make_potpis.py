# Generiše potpis (stil P2, Birthstone Bounce) kao SVG sa slovima pretvorenim u oblike.
# Pozicije slova (sa kerningom) izmjerene su u Chromeu sa istim font fajlom (measure.html -> measure.json),
# na veličini 1000 = 1 em. Potpis je nagnut -4° i ima crtu ispod, kao u potpis-skice.html.
# Pokretanje: python make_potpis.py <font.ttf> <izlazni folder> <measure.json>
import json, math, sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.misc.transform import Transform
from fontTools.pens.transformPen import TransformPen

FONT, OUT, MEAS = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
INK, LIME = "#141414", "#C6F432"
ANGLE = -4  # stepeni, kao rotate(-4deg) u skici

f = TTFont(FONT)
gs, cmap = f.getGlyphSet(), f.getBestCmap()
asc = f["hhea"].ascent
M = json.load(open(MEAS, encoding="utf-8"))

def build(text, under=True):
    xs = M[text]
    a = math.radians(ANGLE)
    ca, sa = math.cos(a), math.sin(a)
    # font: y gore; SVG: y dolje. Baseline na y = asc.
    # font (y gore) -> SVG (y dolje, baseline na y = asc), uz rotaciju oko početka baseline-a
    T = Transform(ca, sa, sa, -ca, 0, asc)
    pen, bp = SVGPathPen(gs, ntos=lambda v: "%.1f" % v), BoundsPen(gs)
    for ch, x in zip(text, xs):
        if ch == " ":
            continue
        t = T.translate(x, 0)
        g = gs[cmap[ord(ch)]]
        g.draw(TransformPen(pen, t)); g.draw(TransformPen(bp, t))
    tf = lambda x, y: T.transformPoint((x, y))
    width = xs[-1] + gs[cmap[ord(text[-1])]].width
    b = bp.bounds
    pts = [(b[0], b[1]), (b[2], b[3])]
    glyphs = pen.getCommands()
    line = ""
    if under:
        x0, w = 0.04 * width, 0.98 * width
        sx, sy = w / 200, 350 / 18           # crta je visoka 0,35 em
        # dno kutije sa line-height: 1 (CSS) u font koordinatama, pa još 0,22 em niže
        desc = -f["hhea"].descent
        half = (1000 - (asc + desc)) / 2
        bottom = -desc - half - 220
        def cp(px, py):  # tačka iz 200x18 prostora skice u font prostor (y gore)
            return (x0 + px * sx, bottom + (18 - py) * sy)
        c = [cp(2, 14), cp(40, 4), cp(120, 2), cp(196, 9)]
        T = [tf(*p) for p in c]
        pts += T
        line = "M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f" % (T[0] + T[1] + T[2] + T[3])
    xs_, ys_ = [p[0] for p in pts], [p[1] for p in pts]
    pad = 30
    box = (min(xs_) - pad, min(ys_) - pad, max(xs_) - min(xs_) + 2 * pad, max(ys_) - min(ys_) + 2 * pad)
    return glyphs, line, box

def svg(text, color, name, under=True):
    glyphs, line, (x, y, w, h) = build(text, under)
    stroke = 24  # 1,6 px pri 66 px fontu ≈ 24 jedinice na 1000
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:.0f} {y:.0f} {w:.0f} {h:.0f}" '
         f'width="{w/10:.0f}" height="{h/10:.0f}" role="img" aria-label="{text}">'
         f'<title>{text}</title>'
         f'<path fill="{color}" d="{glyphs}"/>')
    if line:
        s += f'<path fill="none" stroke="{color}" stroke-width="{stroke}" stroke-linecap="round" d="{line}"/>'
    s += "</svg>\n"
    open(os.path.join(OUT, name), "w", encoding="utf-8").write(s)
    print(name, f"{w:.0f}x{h:.0f}")

svg("Vladan Đurović", INK, "potpis-svijetla-pozadina.svg")
svg("Vladan Đurović", LIME, "potpis-tamna-pozadina.svg")
svg("Vladan", INK, "potpis-vladan-svijetla-pozadina.svg")
svg("Vladan", LIME, "potpis-vladan-tamna-pozadina.svg")
svg("Vladan Đurović", "currentColor", "potpis-currentcolor.svg")
svg("Vladan", "currentColor", "potpis-vladan-currentcolor.svg")

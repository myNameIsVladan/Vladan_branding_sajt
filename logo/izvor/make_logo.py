# Generiše finalni logo (G0) i favicon kao SVG sa slovima pretvorenim u oblike.
# Pozicije slova (sa kerningom i letter-spacingom) izmjerene su u pregledaču na veličini 1000 = 1 em.
import json, sys, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

FONT = sys.argv[1]
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)

PAPER, INK, LIME, DARK = "#F3F1EB", "#141414", "#C6F432", "#171A12"

M = json.load(open(sys.argv[3], encoding="utf-8"))  # izmjereno u Chrome-u sa istim font fajlom

def instance(loc):
    f = TTFont(FONT)
    axes = {a.axisTag for a in f["fvar"].axes}
    return instantiateVariableFont(f, {k: v for k, v in loc.items() if k in axes})

def glyphs_for(font, text, xs, y_base):
    """Vrati (svg path, bounds) za tekst; y_base je osnovna linija u SVG koordinatama (y nadolje)."""
    gs = font.getGlyphSet(); cmap = font.getBestCmap()
    d_all, bx = [], [1e9, 1e9, -1e9, -1e9]
    for ch, x in zip(text, xs):
        if ch == " ": continue
        g = gs[cmap[ord(ch)]]
        pen = SVGPathPen(gs)
        g.draw(TransformPen(pen, (1, 0, 0, -1, x, y_base)))
        d_all.append(pen.getCommands())
        bp = BoundsPen(gs); g.draw(bp)
        if bp.bounds:
            x0, y0, x1, y1 = bp.bounds
            bx = [min(bx[0], x + x0), min(bx[1], y_base - y1), max(bx[2], x + x1), max(bx[3], y_base - y0)]
    return " ".join(d_all), bx

def ink(font, text):
    gs = font.getGlyphSet(); cmap = font.getBestCmap(); top, bot = 0, 0
    for ch in text:
        if ch == " ": continue
        bp = BoundsPen(gs); gs[cmap[ord(ch)]].draw(bp)
        if bp.bounds: top = max(top, bp.bounds[3]); bot = min(bot, bp.bounds[1])
    return top, -bot  # ascent, descent (pozitivno)

def svg(w, h, body, title, vb_x=0, vb_y=0):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb_x:.1f} {vb_y:.1f} {w:.1f} {h:.1f}" '
            f'width="{w/10:.1f}" height="{h/10:.1f}" role="img" aria-label="{title}">\n<title>{title}</title>\n{body}\n</svg>\n')

wm = instance({"wdth": 110, "wght": 850, "opsz": 0})
PAD, CLEAR, R = 100, 90, 50   # razmak trake gore/dolje, razmak od reda iznad, zaobljenje

# ---------- Logo u dva reda (G0) ----------
asc1, _ = ink(wm, "Vladan")
asc2, desc2 = ink(wm, "Đurović")
B1 = asc1                         # vrh slova „Vladan“ je na y = 0
bar_top = B1 + CLEAR
B2 = bar_top + PAD + asc2
bar_bot = B2 + desc2 + PAD
bar_l, bar_r = -PAD, M["l2"]["width"] + PAD
d1, b1 = glyphs_for(wm, M["l1"]["text"], M["l1"]["xs"], B1)
d2, b2 = glyphs_for(wm, M["l2"]["text"], M["l2"]["xs"], B2)
vx0, vx1 = bar_l, max(bar_r, b1[2])
W, H = vx1 - vx0, bar_bot

def two_line(light):
    if light:
        body = (f'<path fill="{INK}" d="{d1}"/>\n'
                f'<rect fill="{LIME}" x="{bar_l:.1f}" y="{bar_top:.1f}" width="{bar_r-bar_l:.1f}" height="{bar_bot-bar_top:.1f}" rx="{R}"/>\n'
                f'<path fill="{INK}" d="{d2}"/>')
    else:
        body = f'<path fill="{PAPER}" d="{d1}"/>\n<path fill="{LIME}" d="{d2}"/>'
    return svg(W, H, body, "Vladan Đurović", vx0, 0)

open(f"{OUT}/logo-svijetla-pozadina.svg", "w", encoding="utf-8").write(two_line(True))
open(f"{OUT}/logo-tamna-pozadina.svg", "w", encoding="utf-8").write(two_line(False))

# ---------- Logo u jednom redu ----------
one = M["one"]; i_dj = one["text"].index("Đ")
ascO = max(asc1, asc2)
BO = ascO + PAD - (ascO - asc2)   # osnovna linija tako da traka počinje na y = 0
bt = BO - asc2 - PAD; bb = BO + desc2 + PAD
bl, br = one["xs"][i_dj] - PAD, one["width"] + PAD
dv, bv = glyphs_for(wm, "Vladan", one["xs"][:6], BO)
dd, bd = glyphs_for(wm, "Đurović", one["xs"][i_dj:], BO)
top = min(bt, bv[1]); WO, HO = br - min(0, bv[0]), bb - top

def one_line(light):
    if light:
        body = (f'<path fill="{INK}" d="{dv}"/>\n'
                f'<rect fill="{LIME}" x="{bl:.1f}" y="{bt:.1f}" width="{br-bl:.1f}" height="{bb-bt:.1f}" rx="{R}"/>\n'
                f'<path fill="{INK}" d="{dd}"/>')
    else:
        body = f'<path fill="{PAPER}" d="{dv}"/>\n<path fill="{LIME}" d="{dd}"/>'
    return svg(WO, HO, body, "Vladan Đurović", min(0, bv[0]), top)

open(f"{OUT}/logo-jedan-red-svijetla-pozadina.svg", "w", encoding="utf-8").write(one_line(True))
open(f"{OUT}/logo-jedan-red-tamna-pozadina.svg", "w", encoding="utf-8").write(one_line(False))

# ---------- Favicon VĐ ----------
fv = instance({"wdth": 100, "wght": 900, "opsz": 0})
S = 512
dV, bVb = glyphs_for(fv, "V", M["fav"]["xs"][:1], 0)
dD, bDb = glyphs_for(fv, "Đ", M["fav"]["xs"][1:], 0)
ix0, iy0 = min(bVb[0], bDb[0]), min(bVb[1], bDb[1])
ix1, iy1 = max(bVb[2], bDb[2]), max(bVb[3], bDb[3])
iw, ih = ix1 - ix0, iy1 - iy0
k = (S * 0.62) / iw               # slova zauzimaju 62 % širine pločice
tx = (S - iw * k) / 2 - ix0 * k
ty = (S - ih * k) / 2 - iy0 * k

def fav(variant):
    rx = S * 0.22
    if variant == "tamni":
        bg, cv, cd, extra = DARK, PAPER, LIME, ""
    else:  # svijetli: Đ na limeta pločici
        pad = 38
        bx0, by0 = bDb[0] - pad, bDb[1] - pad
        bw, bh = bDb[2] - bDb[0] + 2 * pad, bDb[3] - bDb[1] + 2 * pad
        bg, cv, cd = PAPER, INK, INK
        extra = f'<rect fill="{LIME}" x="{bx0:.1f}" y="{by0:.1f}" width="{bw:.1f}" height="{bh:.1f}" rx="45"/>\n'
    body = (f'<rect width="{S}" height="{S}" rx="{rx:.1f}" fill="{bg}"/>\n'
            f'<g transform="translate({tx:.2f} {ty:.2f}) scale({k:.5f})">\n{extra}'
            f'<path fill="{cv}" d="{dV}"/>\n<path fill="{cd}" d="{dD}"/>\n</g>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" width="{S}" height="{S}" role="img" aria-label="VĐ">\n'
            f'<title>Vladan Đurović</title>\n{body}\n</svg>\n')

open(f"{OUT}/favicon.svg", "w", encoding="utf-8").write(fav("tamni"))
open(f"{OUT}/favicon-svijetli.svg", "w", encoding="utf-8").write(fav("svijetli"))

print(json.dumps({"asc1": asc1, "asc2": asc2, "desc2": desc2, "W": round(W), "H": round(H), "WO": round(WO), "HO": round(HO),
                  "ratio_two": round(W / H, 3)}))

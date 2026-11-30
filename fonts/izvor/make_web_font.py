"""Pravi mali web font za sajt iz originalnog Mona Sans fajla.

Zadržava samo ono što sajt koristi: težine 400-900, širine 100-112 %, latinicu
(uključujući č, ć, š, ž, đ), interpunkciju i strelice. Pošto je "Mona" rezervisano
ime (OFL), izmijenjeni font se zove "VD Sans"; autorska prava i licenca ostaju.

Pokretanje (treba: pip install fonttools brotli):
    python -I -X utf8 fonts/izvor/make_web_font.py
"""
from pathlib import Path

from fontTools.subset import Options, Subsetter, parse_unicodes
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "fonts" / "MonaSans[wdth,wght].ttf"
OUTPUT = ROOT / "sajt" / "app" / "fonts" / "VDSans.woff2"

# Kad se u CSS-u pojavi nova težina ili širina izvan ovih granica, proširiti ih i pokrenuti ponovo.
AXES = {"wght": (400, 900), "wdth": (100, 112)}
UNICODES = (
    "U+0020-007E,U+00A0-017F,U+0218-021B,U+02C6,U+02C7,U+02DA,U+02DC,"
    "U+0300-030C,U+0327,U+2000-206F,U+20AC,U+2122,U+2190-2199,U+2212,U+2713,U+FEFF,U+FFFD"
)
FAMILY = "VD Sans"

font = TTFont(SOURCE)
font = instancer.instantiateVariableFont(font, AXES)

options = Options()
options.layout_features += ["tnum", "pnum"]  # tabular-nums u chatu
options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14, 16, 17, 25]
options.name_languages = [0x409]
options.hinting = False
options.desubroutinize = True
subsetter = Subsetter(options)
subsetter.populate(unicodes=parse_unicodes(UNICODES))
subsetter.subset(font)

# Preimenovanje: u imenu fonta ne smije ostati rezervisana riječ.
names = font["name"]
for record in names.names:
    if record.nameID in (1, 3, 4, 6, 16, 25):
        text = record.toUnicode()
        text = text.replace("Mona Sans", FAMILY).replace("MonaSans", FAMILY.replace(" ", ""))
        record.string = text

font.flavor = "woff2"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
font.save(OUTPUT)
print(f"{SOURCE.stat().st_size / 1024:.0f} KiB -> {OUTPUT.stat().st_size / 1024:.1f} KiB, {len(font.getBestCmap())} znakova")
for record in font["name"].names:
    if record.nameID in (1, 3, 4, 6, 16, 25):
        print(" ", record.nameID, record.toUnicode())

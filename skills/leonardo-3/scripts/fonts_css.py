#!/usr/bin/env python3
"""Prints a <style> block with Leland's fonts embedded, ready to paste into the HTML file.

Why: Leonardo delivers one self-contained file, and previews block outside addresses,
so the fonts travel inside the file instead of loading from a link.

Usage:
    python scripts/fonts_css.py            # all four fonts
    python scripts/fonts_css.py 500 400    # only the named weights of Macan (Season Mix is always included)

Families: "Season Mix" (weight 500, headlines) and "Macan" (400, 500, 600, everything else).
The Macan files are the -Q cuts, which carry the plain question mark (rule 22).
"""
import base64, pathlib, sys

FONTS = pathlib.Path(__file__).resolve().parent.parent / "assets" / "fonts"
FACES = [
    ("Season Mix", 500, "SeasonMix-Medium.woff2"),
    ("Macan", 400, "Macan-Book-Q.woff2"),
    ("Macan", 500, "Macan-Medium-Q.woff2"),
    ("Macan", 600, "Macan-SemiBold-Q.woff2"),
]
want = {int(a) for a in sys.argv[1:]}
out = ["<style>"]
for family, weight, name in FACES:
    if want and family == "Macan" and weight not in want:
        continue
    data = base64.b64encode((FONTS / name).read_bytes()).decode()
    out.append(f'@font-face{{font-family:"{family}";font-weight:{weight};font-style:normal;font-display:block;src:url(data:font/woff2;base64,{data}) format("woff2")}}')
out.append("</style>")
print("\n".join(out))

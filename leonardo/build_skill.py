#!/usr/bin/env python3
"""Builds leonardo-3.skill: the one file people add to Claude.

Everything Leonardo needs goes inside it: the rules, the brand brief, the fonts, the logo and the list of LE's assets.
Run from the top of the LE repo:   python3 leonardo/build_skill.py [where to put the file]
Change a rule in leonardo/RULES.md or leonardo/VIDEO.md, run this again, and save the new file over the old skill.
"""
import json, pathlib, sys, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
NAME = "leonardo-3"
FILES = {  # where it sits in the skill : where it comes from in LE
    "SKILL.md": "leonardo/skill/SKILL.md",
    "scripts/fonts_css.py": "leonardo/skill/fonts_css.py",
    "scripts/capture.js": "leonardo/walkthrough/capture.js",
    "references/rules.md": "leonardo/RULES.md",
    "references/video.md": "leonardo/VIDEO.md",
    "references/brand-brief.md": "BRAND-BRIEF.md",
    "references/sales-deck.md": "SALES-DECK.md",
    "references/copy.json": "data/copy.json",
    "references/motion-ref.json": "data/motion-ref.json",
    **{f"assets/fonts/{f}": f"fonts/{f}" for f in ["SeasonMix-Medium.woff2", "Macan-Book-Q.woff2", "Macan-Medium-Q.woff2", "Macan-SemiBold-Q.woff2"]},
    **{f"assets/brand/{f}": f"assets/brand/{f}" for f in ["logo.svg", "logo-white.svg", "mark.svg", "mark-white.svg"]},
}

def asset_list():
    clean = lambda t: " ".join(str(t).split())
    rows = ["group\ttitle\ttags\tfile"]
    for a in json.loads((ROOT / "data/manifest.json").read_text())["assets"]:
        if a.get("src"):
            rows.append("\t".join([a.get("group", ""), clean(a.get("title", "")), clean(", ".join(a.get("tags") or [])), a["src"]]))
    return "\n".join(rows) + "\n"

out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".") / f"{NAME}.skill"
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for dest, src in FILES.items():
        z.write(ROOT / src, f"{NAME}/{dest}")
    z.writestr(f"{NAME}/references/assets.tsv", asset_list())
print(f"built {out} ({out.stat().st_size // 1024} KB, {len(FILES) + 1} files)")

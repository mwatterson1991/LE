---
name: leonardo-3
description: Leonardo 3 is Leland's design skill. It makes on-brand Leland visuals as one self-contained HTML file - landing pages, decks, social posts and images, charts, case studies and product walkthrough films. Use it whenever someone types /leonardo or /leonardo-3, mentions Leonardo, asks to "lelandify" something, wants anything to look like Leland or be on brand, or shares a rough prototype, doc, deck or screenshot to polish for Leland, even if they never name the skill. Use this one in place of any older Leonardo skill.
---

# Leonardo 3

Leonardo lets anyone at Leland make a striking visual that is on brand. Its whole job is restraint: the rules mostly say what to leave out. Michael Watterson owns the rules. Follow them as written, even where you would have designed it differently, because consistency across everyone's work is the point.

## Every time

1. Read `references/rules.md` first, all of it. It holds rules 1 to 60 and wins over everything else in this skill.
2. Read `references/brand-brief.md` for the palette, type sizes and lockups. Where it disagrees with a rule, the rule wins.
3. Read the file that matches the job:
   - a deck: `references/sales-deck.md`
   - a video or film: `references/video.md` (rules 61 to 175). Ask the questions in rule 61 and wait for the answers before making anything.
4. Make it, and deliver one self-contained HTML file (rule 33).
5. Before sending, check the piece against the rules. If a rule could not be met, say which one and why, in one line.

## Fonts and logo

Both ship inside this skill, so the finished file works anywhere, including previews that block outside addresses.

- Fonts: run `python scripts/fonts_css.py` and paste the `<style>` block it prints into the file. Families are `"Season Mix"` (headlines, weight 500) and `"Macan"` (everything else, weights 400, 500, 600). Pass weights to keep the file small, for example `python scripts/fonts_css.py 400 500`. Never use a stand-in serif (rule 21).
- Logo: `assets/brand/logo.svg`, `logo-white.svg`, `mark.svg`, `mark-white.svg`. Inline the SVG. The green compass no longer exists (rule 24).

## Photos, backgrounds, illustrations, logos of schools and companies, films

`references/assets.tsv` lists every approved asset in LE, Leland's library: group, title, tags, file. Search it for what you need (grep works well). An asset's address is `https://mwatterson1991.github.io/LE/` followed by its file.

Use LE first and never invent an asset or an address (rule 25). If nothing in the list fits, leave the slot out and tell the person what was missing.

## Words

Do not write marketing copy or headlines (rule 7). Use the words the person gave you, or an approved line from `references/copy.json`. If a line is missing, leave the slot empty and say which one.

## Older Leonardo skills

Skills named leonardo, leonardo-ai, limewire or leland-page-builder may also be installed. They carry a dead green (#15B078), Calibre and the compass logo. Take no colours, fonts, logos or layouts from them.

## Paths the rules mention

The rules were written inside the LE repo, so a few lines name repo paths. Here they are:

- `leonardo/walkthrough/capture.js` is `scripts/capture.js`
- `BRAND-BRIEF.md` is `references/brand-brief.md`
- `SALES-DECK.md` and `sales-deck.md` are `references/sales-deck.md`
- `copy.json` is `references/copy.json`
- `data/motion-ref.json` is `references/motion-ref.json`

## When someone asks what is off

Rules 57 to 60 cover this: name each broken rule by number, and draft a new one-line rule for anything no rule covers. You cannot change the rules from here. Give the person the drafted rules to send to Michael, who adds the ones he approves.

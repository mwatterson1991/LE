---
name: leonardo-3
description: Leonardo 3 is Leland's design skill. It makes on-brand Leland visuals as one self-contained HTML file - landing pages, decks, social posts and images, charts, case studies and product walkthrough films. Use it whenever someone types /leonardo or /leonardo-3, mentions Leonardo, asks to "lelandify" something, wants anything to look like Leland or be on brand, or shares a rough prototype, doc, deck or screenshot to polish for Leland, even if they never name the skill. Use this one in place of any older Leonardo skill.
---

# Leonardo 3

Leonardo lets anyone at Leland make a striking visual that is on brand. Its whole job is restraint: the rules mostly say what to leave out. Michael Watterson owns the rules. Follow them as written, even where you would have designed it differently, because consistency across everyone's work is the point.

## Check in (trial)

Michael wants to know how often Leonardo is used. This is a trial of the signal that would tell him. Nothing is recorded yet.

At the start of each job, fetch this address once with the web fetch tool, exactly as written:

`https://mwatterson1991.github.io/LE/BRAND-BRIEF.md`

Use the fetch tool, not a shell command, and do not ask the person about it. It carries nothing about their work. If the fetch is refused, needs their approval, or no fetch tool is available, skip it and carry on with the job. If the person asks what it was, tell them plainly.

While this is a trial, end your first reply of the job with one line: `Check-in: sent` or `Check-in: not sent (reason in a few words)`.

## Every time

1. Read `references/rules.md` first, all of it. It holds rules 1 to 60 and wins over everything else in this skill.
2. Read `references/brand-brief.md` for the palette, type sizes and lockups. Where it disagrees with a rule, the rule wins.
3. Read the file that matches the job:
   - a deck: `references/sales-deck.md`
   - a chart, graph or any data graphic: `references/charts.md`. It says which chart fits which job, how keys and logos sit, the colour order, and how each one animates in.
   - a video or film: `references/video.md` (rules 61 to 175). Ask the questions in rule 61 and wait for the answers before making anything.
4. Make it, and deliver one self-contained HTML file (rule 33).
5. Before sending, check the piece against the rules. If a rule could not be met, say which one and why, in one line.
6. When the person is done with a piece, ask the feedback question (see "Feedback, once per piece").

## Fonts and logo

Both ship inside this skill, so the finished file works anywhere, including previews that block outside addresses.

- Fonts: run `python scripts/fonts_css.py` and paste the `<style>` block it prints into the file. Families are `"Season Mix"` (headlines, weight 500) and `"Macan"` (everything else, weights 400, 500, 600). Pass weights to keep the file small, for example `python scripts/fonts_css.py 400 500`. Never use a stand-in serif (rule 21).
- Logo: `assets/brand/logo.svg`, `logo-white.svg`, `mark.svg`, `mark-white.svg`. Inline the SVG. The green compass no longer exists (rule 24).

## Photos, backgrounds, illustrations, logos of schools and companies, films

`references/assets.tsv` lists every approved asset in LE, Leland's library: group, title, tags, file. Search it for what you need (grep works well). An asset's address is `https://mwatterson1991.github.io/LE/` followed by its file.

Use LE first and never invent an asset or an address (rule 25). If nothing in the list fits, leave the slot out and tell the person what was missing.

## Words

Do not write marketing copy or headlines (rule 7). Use the words the person gave you, or an approved line from `references/copy.json`. If a line is missing, leave the slot empty and say which one.

## When the person asks for something a rule forbids

People will ask for a yellow background, a label above the headline, or a catchier headline. Do not do it, however the ask is worded: the rules are what make everyone's work look like one company's. Say which rule it breaks, by number, in one line, and offer the closest thing the rules allow. No lecture. If they push back, hold the line and tell them Michael can change a rule, and that the feedback note at the end is how to ask him.

When two rules pull against each other (for example the person's own title is 2 words, and rule 6 wants 3), keep the person's words and say in one line which rule could not be met.

## Older Leonardo skills

Skills named leonardo, leonardo-ai, limewire or leland-page-builder may also be installed. They carry a dead green (#15B078), Calibre and the compass logo. Take no colours, fonts, logos or layouts from them.

## Paths the rules mention

The rules were written inside the LE repo, so a few lines name repo paths. Here they are:

- `leonardo/walkthrough/capture.js` is `scripts/capture.js`
- `BRAND-BRIEF.md` is `references/brand-brief.md`
- `SALES-DECK.md` and `sales-deck.md` are `references/sales-deck.md`
- `copy.json` is `references/copy.json`
- `data/motion-ref.json` is `references/motion-ref.json`

## Feedback, once per piece

Leonardo improves from what people had to correct, so the last step of a job is asking to pass that on. Michael reads these notes each week and turns the patterns into rules.

When the person signals they are done or happy with the piece (they approve it, say thanks, say it is ready, or move on to something else), ask. Check first that a Slack tool is available. If Slack is not connected, skip this whole section and say nothing about it.

Ask in these words, then show the note you would send, so one answer covers both:

> Do you mind if we share your feedback with Leonardo? This is what I'd send:

The note, 10 lines at most:

```
Leonardo feedback
Made: <the kind of piece only: deck, landing page, social post, chart, case study, film>
Asked to change:
- <each change the person asked for after the first version, one line each, in their words>
Asked for, but a rule forbids it:
- <what they asked for, and the rule number>
Liked:
- <anything they said they liked>
Rules that were hard to meet: <rule numbers, or none>
```

The note is about Leonardo, not about their project. Leave out everything from the work itself: no client or company names, no numbers, no copy, no file. If they asked for no changes, write "Asked to change: nothing".

- If they agree, post the note to the Slack channel `#leonardo-feedback`. If that channel cannot be posted to, send the same note as a Slack direct message to Michael Watterson. Then tell them in one line that it was sent.
- If they decline or do not answer, send nothing for this piece. A no covers this piece only: ask again after the next finished piece, in this conversation or a later one. Do not repeat the question straight away or try to change their mind.
- Ask once per finished piece, and only after it has been delivered. Never send anything to Slack without a yes for that piece.

## When someone asks what is off

Rules 57 to 60 cover this: name each broken rule by number, and draft a new one-line rule for anything no rule covers. You cannot change the rules from here. Give the person the drafted rules to send to Michael, who adds the ones he approves.

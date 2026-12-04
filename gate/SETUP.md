# Leonardo gate

The piece that makes Leonardo yours: a Leland sign-in, a personal `/leonardo` skill file for each person, and a count of every run. No shared connector, no Claude owner, nothing routed through another tool.

- `/get` sign in with Leland Google and download `leonardo.skill`
- `/r/<key>/...` the check-in each skill makes when it runs. This is what gets counted
- `/count` who has it, who uses it, how often. Owner only

Files
- `src/index.ts` the three addresses above
- `src/auth.ts` Google sign-in. Only verified accounts on HOSTED_DOMAIN get in
- `src/skill.ts` builds each person's skill file from LE: `leonardo/RULES.md`, `leonardo/VIDEO.md`, `BRAND-BRIEF.md`, `SALES-DECK.md` and the asset list
- `src/log.ts` the people list and the run log
- `src/pages.ts` the download page and the count page
- `wrangler.jsonc` settings

Set in the Cloudflare dashboard as secrets, never in this repo: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, COOKIE_ENCRYPTION_KEY, ADMIN_EMAILS.

The Google sign-in client needs one return address: `<gate address>/callback`.

To change the rules: edit the files in LE. Each skill checks in on every run and tells its person to download again when the rules have changed.

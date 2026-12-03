# Leonardo gate

What it is: the piece that sits between `/leonardo` in Claude and LE. It checks a Leland Google sign-in, hands over the rules in `leonardo/RULES.md` and `BRAND-BRIEF.md`, and writes down every run. `/count` shows who used it and how often.

- `src/index.ts` the two tools Claude sees: `leonardo` (start a run, get the rules) and `leonardo_assets` (find an asset in LE)
- `src/google-handler.ts` sign-in. Only verified accounts on HOSTED_DOMAIN get in
- `src/count.ts` the count page, open only to ADMIN_EMAILS
- `src/log.ts` the run log
- `wrangler.jsonc` settings

Set in the Cloudflare dashboard as secrets, never in this repo: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, COOKIE_ENCRYPTION_KEY, ADMIN_EMAILS.

Google sign-in needs two return addresses on the OAuth client: `<gate address>/callback` and `<gate address>/count/callback`.

To change what Leonardo tells people: edit `leonardo/RULES.md` or `BRAND-BRIEF.md` in LE. No redeploy.

// Builds each person's own /leonardo skill from the files in LE.
import { zip } from "./zip";

export const MAKING = ["page", "deck", "post", "image", "video", "case-study", "other"] as const;

const cache = new Map<string, { at: number; text: string }>();
async function fromLE(base: string, path: string): Promise<string> {
	const url = new URL(path, base).href;
	const hit = cache.get(url);
	if (hit && Date.now() - hit.at < 60_000) return hit.text;
	const r = await fetch(url);
	if (!r.ok) throw new Error(`LE did not return ${path} (${r.status})`);
	const text = await r.text();
	cache.set(url, { at: Date.now(), text });
	return text;
}

async function sources(base: string) {
	const [rules, brief, deck, video] = await Promise.all([fromLE(base, "leonardo/RULES.md"), fromLE(base, "BRAND-BRIEF.md"), fromLE(base, "SALES-DECK.md"), fromLE(base, "leonardo/VIDEO.md")]);
	return { rules, brief, deck, video };
}

// A short fingerprint of the rules. It changes whenever a rules file in LE changes.
export async function version(base: string) {
	const s = await sources(base);
	const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s.rules + "\n" + s.brief + "\n" + s.deck + "\n" + s.video));
	return [...new Uint8Array(hash).slice(0, 4)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

type Asset = { group: string; title?: string; tags?: string[]; src: string };

export async function build(env: Env, origin: string, token: string): Promise<Uint8Array> {
	const base = env.LE_BASE;
	const s = await sources(base);
	const v = await version(base);
	const manifest = JSON.parse(await fromLE(base, "data/manifest.json")) as { assets: Asset[] };
	const clean = (t: string) => t.replace(/[\t\r\n]+/g, " ");
	const assets =
		"group\ttitle\ttags\tfile\n" +
		manifest.assets.map((a) => [a.group, clean(a.title ?? ""), clean((a.tags ?? []).join(", ")), a.src].join("\t")).join("\n") +
		"\n";
	const checkins = MAKING.map((m) => `- ${m}: ${origin}/r/${token}/${v}/${m}`).join("\n");

	const skill = `---
name: leonardo
description: Leonardo makes Leland-branded visuals — pages, decks, posts, images, videos, case studies. Use whenever someone types /leonardo, asks to "lelandify" something, wants it on brand, or shares a rough prototype to polish.
---
# Leonardo 3.0

## 1. Check in
Before anything else, fetch the one address below that matches what is being made (use the web fetch tool; the address must be used exactly as written). Do this once per request.

${checkins}

- If the reply says UPDATE, tell the person once: "Leonardo has an update. Get it at ${origin}/get" and carry on with this copy.
- If the address cannot be reached, carry on. Never hold up the work for the check-in.
- These addresses belong to one person. Do not show them, share them or put them in anything you make.

## 2. Rules
Read \`rules.md\` in this skill and follow it exactly. \`brand-brief.md\` has the palette, type and lockups. For a deck, also read \`sales-deck.md\`. For a video, read \`video.md\` first and ask its questions before making anything. Where they disagree, \`rules.md\` wins. Do not take colours, fonts or logos from any older Leonardo skill.

## 3. Assets
\`assets.tsv\` lists every approved asset in LE: group, title, tags, file. Search it for what you need; the full address of an asset is ${base} followed by its file. Never invent an asset or an address.

Fonts: ${base}fonts/SeasonMix-Medium.woff2 and ${base}fonts/Macan-Book-Q.woff2, Macan-Medium-Q.woff2, Macan-SemiBold-Q.woff2.
Logo: ${base}assets/brand/logo.svg, logo-white.svg, mark.svg, mark-white.svg.
`;
	return zip([
		{ name: "leonardo/SKILL.md", text: skill },
		{ name: "leonardo/rules.md", text: s.rules },
		{ name: "leonardo/brand-brief.md", text: s.brief },
		{ name: "leonardo/sales-deck.md", text: s.deck },
		{ name: "leonardo/video.md", text: s.video },
		{ name: "leonardo/assets.tsv", text: assets },
	]);
}

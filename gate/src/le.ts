// Reads the rules and the asset list from LE. Nothing is copied into the gate:
// edit the files in LE and the next run gets the new version.
const cache = new Map<string, { at: number; text: string }>();

export async function fromLE(base: string, path: string): Promise<string> {
	const url = new URL(path, base).href;
	const hit = cache.get(url);
	if (hit && Date.now() - hit.at < 60_000) return hit.text;
	const r = await fetch(url, { cf: { cacheTtl: 60 } } as RequestInit);
	if (!r.ok) throw new Error(`LE did not return ${path} (${r.status})`);
	const text = await r.text();
	cache.set(url, { at: Date.now(), text });
	return text;
}

type Asset = { id: string; type?: string; group: string; title: string; tags?: string[]; src: string; [k: string]: unknown };

export async function findAssets(base: string, query: string, group?: string, limit = 12) {
	const manifest = JSON.parse(await fromLE(base, "data/manifest.json")) as { assets: Asset[] };
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	const scored = manifest.assets
		.filter((a) => !group || a.group === group)
		.map((a) => {
			const title = (a.title ?? "").toLowerCase();
			const tags = (a.tags ?? []).join(" ").toLowerCase();
			let score = 0;
			for (const w of words) {
				if (title.startsWith(w)) score += 4;
				else if (title.includes(w)) score += 3;
				else if (tags.includes(w)) score += 1;
			}
			return { a, score };
		})
		.filter((x) => x.score > 0 || words.length === 0)
		.sort((x, y) => y.score - x.score)
		.slice(0, limit);
	return scored.map(({ a }) => ({ ...a, url: new URL(a.src, base).href }));
}

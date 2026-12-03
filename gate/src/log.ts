// Two lists: who has Leonardo (people) and every time it is used (runs).
export async function ready(db: D1Database) {
	await db.batch([
		db.prepare("CREATE TABLE IF NOT EXISTS people (token TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT, created TEXT NOT NULL, downloaded TEXT)"),
		db.prepare("CREATE TABLE IF NOT EXISTS runs (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, email TEXT NOT NULL, name TEXT, making TEXT NOT NULL, version TEXT)"),
	]);
}

export type Person = { token: string; email: string; name: string | null };

// One private key per person. Downloading again gives the same key.
export async function personFor(db: D1Database, email: string, name?: string): Promise<Person> {
	await ready(db);
	email = email.toLowerCase();
	const now = new Date().toISOString();
	const bytes = crypto.getRandomValues(new Uint8Array(18));
	const token = btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_");
	await db
		.prepare("INSERT INTO people (token, email, name, created, downloaded) VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET downloaded = excluded.downloaded, name = COALESCE(excluded.name, people.name)")
		.bind(token, email, name ?? null, now, now)
		.run();
	return (await db.prepare("SELECT token, email, name FROM people WHERE email = ?").bind(email).first<Person>())!;
}

export async function personByToken(db: D1Database, token: string) {
	await ready(db);
	return db.prepare("SELECT token, email, name FROM people WHERE token = ?").bind(token).first<Person>();
}

export async function logRun(db: D1Database, who: Person, making: string, version: string) {
	await db
		.prepare("INSERT INTO runs (at, email, name, making, version) VALUES (?, ?, ?, ?, ?)")
		.bind(new Date().toISOString(), who.email, who.name, making, version)
		.run();
}

export async function stats(db: D1Database) {
	await ready(db);
	const one = async <T>(sql: string) => (await db.prepare(sql).first<T>())!;
	const all = async <T>(sql: string) => (await db.prepare(sql).all<T>()).results;
	const totals = await one<{ people: number; runs: number }>("SELECT COUNT(DISTINCT email) AS people, COUNT(*) AS runs FROM runs");
	const week = await one<{ people: number; runs: number }>("SELECT COUNT(DISTINCT email) AS people, COUNT(*) AS runs FROM runs WHERE at >= datetime('now','-7 days')");
	const have = await one<{ n: number }>("SELECT COUNT(*) AS n FROM people");
	const people = await all<{ email: string; name: string | null; runs: number; last: string | null }>(
		"SELECT p.email, p.name, COUNT(r.id) AS runs, MAX(r.at) AS last FROM people p LEFT JOIN runs r ON r.email = p.email GROUP BY p.email ORDER BY runs DESC, last DESC",
	);
	const making = await all<{ making: string; runs: number }>("SELECT making, COUNT(*) AS runs FROM runs GROUP BY making ORDER BY runs DESC");
	const weeks = await all<{ week: string; runs: number }>(
		"SELECT date(at,'weekday 0','-6 days') AS week, COUNT(*) AS runs FROM runs WHERE at >= datetime('now','-84 days') GROUP BY week ORDER BY week",
	);
	const recent = await all<{ at: string; email: string; name: string | null; making: string }>("SELECT at, email, name, making FROM runs ORDER BY at DESC, id DESC LIMIT 25");
	return { totals, week, have: have.n, people, making, weeks, recent };
}

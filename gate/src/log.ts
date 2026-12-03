// The run log: one row each time someone uses Leonardo.
export async function ready(db: D1Database) {
	await db
		.prepare(
			"CREATE TABLE IF NOT EXISTS runs (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, email TEXT NOT NULL, name TEXT, making TEXT NOT NULL, brief TEXT)",
		)
		.run();
}

export async function logRun(
	db: D1Database,
	who: { email: string; name?: string },
	making: string,
	brief?: string,
) {
	await ready(db);
	await db
		.prepare("INSERT INTO runs (at, email, name, making, brief) VALUES (?, ?, ?, ?, ?)")
		.bind(new Date().toISOString(), who.email.toLowerCase(), who.name ?? null, making, (brief ?? "").slice(0, 300))
		.run();
}

export async function stats(db: D1Database) {
	await ready(db);
	const one = async <T>(sql: string) => (await db.prepare(sql).first<T>())!;
	const all = async <T>(sql: string) => (await db.prepare(sql).all<T>()).results;
	const totals = await one<{ people: number; runs: number }>(
		"SELECT COUNT(DISTINCT email) AS people, COUNT(*) AS runs FROM runs",
	);
	const week = await one<{ people: number; runs: number }>(
		"SELECT COUNT(DISTINCT email) AS people, COUNT(*) AS runs FROM runs WHERE at >= datetime('now','-7 days')",
	);
	const people = await all<{ email: string; name: string | null; runs: number; last: string }>(
		"SELECT email, MAX(name) AS name, COUNT(*) AS runs, MAX(at) AS last FROM runs GROUP BY email ORDER BY runs DESC, last DESC",
	);
	const making = await all<{ making: string; runs: number }>(
		"SELECT making, COUNT(*) AS runs FROM runs GROUP BY making ORDER BY runs DESC",
	);
	const weeks = await all<{ week: string; runs: number; people: number }>(
		"SELECT date(at,'weekday 0','-6 days') AS week, COUNT(*) AS runs, COUNT(DISTINCT email) AS people FROM runs WHERE at >= datetime('now','-84 days') GROUP BY week ORDER BY week",
	);
	const recent = await all<{ at: string; email: string; name: string | null; making: string; brief: string | null }>(
		"SELECT at, email, name, making, brief FROM runs ORDER BY at DESC, id DESC LIMIT 25",
	);
	return { totals, week, people, making, weeks, recent };
}

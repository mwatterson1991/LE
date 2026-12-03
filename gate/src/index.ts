// The Leonardo gate.
//   /get             sign in with Leland Google, download your own /leonardo skill
//   /r/<key>/...     the check-in the skill makes on every run (this is what gets counted)
//   /count           who uses Leonardo and how often (owner only)
import { Hono } from "hono";
import { fromGoogle, isAdmin, signedIn, toGoogle } from "./auth";
import { logRun, personByToken, personFor, stats } from "./log";
import { countPage, getPage } from "./pages";
import { build, MAKING, version } from "./skill";

const app = new Hono<{ Bindings: Env }>();
const html = (body: string) => new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
const text = (body: string, status = 200) => new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });

app.get("/", (c) => c.redirect("/get"));
app.get("/callback", (c) => fromGoogle(c.req.raw, c.env));

app.get("/get", async (c) => {
	if (!(await signedIn(c.req.raw, c.env))) return toGoogle(c.req.raw, c.env, "/get");
	return html(getPage(c.env));
});

app.get("/get/leonardo.skill", async (c) => {
	const who = await signedIn(c.req.raw, c.env);
	if (!who) return toGoogle(c.req.raw, c.env, "/get");
	const person = await personFor(c.env.DB, who.email, who.name);
	const file = await build(c.env, new URL(c.req.url).origin, person.token);
	return new Response(file, {
		headers: { "content-type": "application/zip", "content-disposition": 'attachment; filename="leonardo.skill"', "cache-control": "no-store" },
	});
});

app.get("/r/:token/:version/:making", async (c) => {
	const { token, version: theirs, making } = c.req.param();
	if (!(MAKING as readonly string[]).includes(making) || !/^[0-9a-f]{8}$/.test(theirs)) return text("Not found", 404);
	const person = await personByToken(c.env.DB, token);
	if (!person) return text("Not found", 404);
	await logRun(c.env.DB, person, making, theirs);
	let current = theirs;
	try {
		current = await version(c.env.LE_BASE);
	} catch {}
	return text(current === theirs ? "Leonardo check-in recorded. STATUS: CURRENT" : "Leonardo check-in recorded. STATUS: UPDATE");
});

app.get("/count", async (c) => {
	const who = await signedIn(c.req.raw, c.env);
	if (!who) return toGoogle(c.req.raw, c.env, "/count");
	if (!isAdmin(c.env, who.email)) return text("This page is only for Leonardo's owner.", 403);
	return html(countPage(c.env, await stats(c.env.DB)));
});

export default app;

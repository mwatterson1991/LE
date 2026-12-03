// The count page: who uses Leonardo and how often. Only ADMIN_EMAILS can open it.
import type { Hono } from "hono";
import { stats } from "./log";
import { fetchUpstreamAuthToken, getUpstreamAuthorizeUrl, googleUrls, isAdmin, isLeland, refused } from "./utils";

const SESSION = "__Host-leo";
const STATE = "__Host-leo_state";
const DAY = 86_400;

const b64 = (s: string) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => atob(s.replace(/-/g, "+").replace(/_/g, "/"));

async function sign(secret: string, value: string) {
	const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
	const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
	return b64(String.fromCharCode(...new Uint8Array(mac)));
}

function sameString(a: string, b: string) {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
}

function cookie(request: Request, name: string) {
	const all = request.headers.get("cookie") || "";
	for (const part of all.split(";")) {
		const [k, ...v] = part.trim().split("=");
		if (k === name) return v.join("=");
	}
	return null;
}

async function signedIn(request: Request, env: Env): Promise<string | null> {
	const raw = cookie(request, SESSION);
	if (!raw || !env.COOKIE_ENCRYPTION_KEY) return null;
	const [body, mac] = raw.split(".");
	if (!body || !mac || !sameString(mac, await sign(env.COOKIE_ENCRYPTION_KEY, body))) return null;
	try {
		const { email, exp } = JSON.parse(unb64(body)) as { email: string; exp: number };
		if (exp < Date.now() / 1000 || !isAdmin(env, email)) return null;
		return email;
	} catch {
		return null;
	}
}

const esc = (v: unknown) =>
	String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const day = (iso: string) =>
	new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "America/Denver" }).format(new Date(iso));

const MARK =
	'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#010101"><path d="M11.9802 17.8755C15.1281 17.8755 17.9582 19.1526 19.914 21.1848L17.3403 23.7428C16.9934 24.0876 16.4314 24.0704 16.0486 23.7657C14.9651 22.9036 13.5407 22.3802 11.9802 22.3802C10.4187 22.3802 8.9933 22.9043 7.90957 23.7676C7.52623 24.0729 6.96286 24.09 6.61592 23.7439L4.04826 21.183C6.00399 19.1519 8.83326 17.8755 11.9802 17.8755Z"/><path d="M6.3609 12.8557C8.1151 12.2606 10.0073 11.9361 11.9802 11.9361C16.4824 11.9361 20.564 13.6254 23.5446 16.3653C23.8923 16.6849 23.8873 17.2263 23.5528 17.5595L20.984 20.1187C18.7472 17.8398 15.5414 16.4122 11.9802 16.4122C8.42564 16.4122 5.22493 17.8346 2.98872 20.1062C2.60613 19.7228 1.02242 18.1308 0.250839 17.3554C-0.00469259 17.0986 -0.0719692 16.7104 0.0812831 16.3824L7.42731 0.662845C7.61626 0.258507 8.02296 2.94936e-06 8.47026 0H12.3686L6.3609 12.8557Z"/><path d="M17.2854 0C17.9167 0 18.3343 0.653777 18.0677 1.22442L13.6053 10.7733C13.0607 10.7263 12.5091 10.7023 11.9514 10.7023C10.9085 10.7023 9.88649 10.7862 8.89258 10.947L14.0083 0H17.2854Z"/></svg>';

type Stats = Awaited<ReturnType<typeof stats>>;

// Twelve Mondays ending this week, so a quiet week shows as a gap instead of vanishing.
function twelveWeeks(rows: Stats["weeks"]) {
	const now = new Date();
	const monday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
	monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
	const byWeek = new Map(rows.map((r) => [r.week, r]));
	const out: { week: string; runs: number }[] = [];
	for (let i = 11; i >= 0; i--) {
		const d = new Date(monday);
		d.setUTCDate(d.getUTCDate() - i * 7);
		const key = d.toISOString().slice(0, 10);
		out.push({ week: key, runs: byWeek.get(key)?.runs ?? 0 });
	}
	return out;
}

export function page(env: Env, s: Stats) {
	const base = env.LE_BASE;
	const weeks = twelveWeeks(s.weeks);
	const top = Math.max(1, ...weeks.map((w) => w.runs));
	const figure = (n: number, label: string) => `<div><b class="n">${n}</b><span>${label}</span></div>`;
	const body =
		s.totals.runs === 0
			? `<p class="none">No runs yet</p>`
			: `
<div class="figs">${figure(s.totals.people, "People")}${figure(s.totals.runs, "Runs")}${figure(s.week.people, "People this week")}${figure(s.week.runs, "Runs this week")}</div>

<h2>Weeks</h2>
<div class="bars">${weeks
					.map(
						(w) =>
							`<div><i class="n">${w.runs || ""}</i><u style="height:${Math.round((w.runs / top) * 120)}px"></u><span class="n">${esc(day(w.week + "T12:00:00Z"))}</span></div>`,
					)
					.join("")}</div>

<h2>People</h2>
<table>${s.people
					.map((p) => `<tr><td>${esc(p.name || p.email)}</td><td class="g">${esc(p.email)}</td><td class="n r">${p.runs}</td><td class="n g r">${esc(day(p.last))}</td></tr>`)
					.join("")}</table>

<h2>Made</h2>
<table class="narrow">${s.making.map((m) => `<tr><td>${esc(m.making)}</td><td class="n r">${m.runs}</td></tr>`).join("")}</table>

<h2>Recent</h2>
<table>${s.recent
					.map((r) => `<tr><td class="n g">${esc(day(r.at))}</td><td>${esc(r.name || r.email)}</td><td>${esc(r.making)}</td><td class="g">${esc(r.brief)}</td></tr>`)
					.join("")}</table>`;

	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Leonardo</title>
<style>
@font-face{font-family:'Season';src:url(${base}fonts/SeasonMix-Medium.woff2) format('woff2');font-weight:500}
@font-face{font-family:'Macan';src:url(${base}fonts/Macan-Book-Q.woff2) format('woff2');font-weight:400}
@font-face{font-family:'Macan';src:url(${base}fonts/Macan-Medium-Q.woff2) format('woff2');font-weight:500}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Macan','Helvetica Neue',Helvetica,Arial,sans-serif;color:#0f0f10;background:#fff;font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased}
.n{font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-variant-numeric:tabular-nums}
header{position:fixed;top:36px;left:36px;display:flex;align-items:center;gap:10px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:15px;font-weight:500}
header svg{height:20px;width:20px;display:block}
main{max-width:820px;margin:0 auto;padding:140px 32px 120px}
h1{font-family:'Season','Macan',sans-serif;font-weight:500;font-size:64px;line-height:1;letter-spacing:-.03em}
h2{font-family:'Season','Macan',sans-serif;font-weight:500;font-size:28px;letter-spacing:-.02em;margin:88px 0 24px}
.figs{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:56px}
.figs b{display:block;font-weight:400;font-size:32px;line-height:1.2}
.figs span,.g{color:#5c5f66}
.bars{display:grid;grid-template-columns:repeat(12,1fr);gap:10px;align-items:end}
.bars div{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;gap:6px;height:170px;font-size:12px;text-align:center}
.bars i{font-style:normal}
.bars u{display:block;background:#0f0f10;min-height:1px}
.bars span{color:#5c5f66;white-space:nowrap}
table{width:100%;border-collapse:collapse}
table.narrow{width:50%}
td{padding:7px 16px 7px 0;vertical-align:top;text-align:left}
td.r{text-align:right;padding-right:0;padding-left:16px}
.none{margin-top:56px;color:#5c5f66}
@media(max-width:720px){header{position:static;padding:24px 32px 0}main{padding-top:48px}h1{font-size:44px}.figs{grid-template-columns:repeat(2,1fr)}.bars span{display:none}table.narrow{width:100%}}
</style>
</head>
<body>
<header>${MARK}<span>LE</span></header>
<main>
<h1>Leonardo</h1>${body}
</main>
</body>
</html>`;
}

export function countRoutes(app: Hono<any>) {
	app.get("/count", async (c) => {
		const env = c.env as Env;
		if (await signedIn(c.req.raw, env)) {
			return new Response(page(env, await stats(env.DB)), {
				headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
			});
		}
		const state = crypto.randomUUID();
		await env.OAUTH_KV.put(`count_state:${state}`, "1", { expirationTtl: 600 });
		return new Response(null, {
			status: 302,
			headers: {
				"set-cookie": `${STATE}=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
				location: getUpstreamAuthorizeUrl({
					clientId: env.GOOGLE_CLIENT_ID,
					hostedDomain: env.HOSTED_DOMAIN,
					redirectUri: new URL("/count/callback", c.req.url).href,
					scope: "email profile",
					state,
					upstreamUrl: googleUrls(env).auth,
				}),
			},
		});
	});

	app.get("/count/callback", async (c) => {
		const env = c.env as Env;
		const state = c.req.query("state") || "";
		const mine = cookie(c.req.raw, STATE) || "";
		if (!state || !sameString(state, mine) || !(await env.OAUTH_KV.get(`count_state:${state}`))) {
			return c.text("Sign-in expired. Open /count again.", 400);
		}
		await env.OAUTH_KV.delete(`count_state:${state}`);

		const [accessToken, failed] = await fetchUpstreamAuthToken({
			clientId: env.GOOGLE_CLIENT_ID,
			clientSecret: env.GOOGLE_CLIENT_SECRET,
			code: c.req.query("code"),
			grantType: "authorization_code",
			redirectUri: new URL("/count/callback", c.req.url).href,
			upstreamUrl: googleUrls(env).token,
		});
		if (failed) return failed;

		const r = await fetch(googleUrls(env).userinfo, { headers: { Authorization: `Bearer ${accessToken}` } });
		if (!r.ok) return c.text("Google did not return your account.", 502);
		const { email, verified_email } = (await r.json()) as { email: string; verified_email?: boolean };
		if (!isLeland(env, email, verified_email)) return refused(env);
		if (!isAdmin(env, email)) return c.text("This page is only for Leonardo's owner.", 403);

		const body = b64(JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + 30 * DAY }));
		const headers = new Headers({ location: "/count" });
		headers.append("set-cookie", `${SESSION}=${body}.${await sign(env.COOKIE_ENCRYPTION_KEY, body)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${30 * DAY}`);
		headers.append("set-cookie", `${STATE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
		return new Response(null, { status: 302, headers });
	});
}

// Google sign-in. Only verified accounts on HOSTED_DOMAIN get a session.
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

function same(a: string, b: string) {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
}

function cookie(request: Request, name: string) {
	for (const part of (request.headers.get("cookie") || "").split(";")) {
		const [k, ...v] = part.trim().split("=");
		if (k === name) return v.join("=");
	}
	return null;
}

async function seal(env: Env, data: object) {
	const body = b64(unescape(encodeURIComponent(JSON.stringify(data))));
	return `${body}.${await sign(env.COOKIE_ENCRYPTION_KEY, body)}`;
}

async function open<T>(env: Env, raw: string | null): Promise<T | null> {
	if (!raw || !env.COOKIE_ENCRYPTION_KEY) return null;
	const [body, mac] = raw.split(".");
	if (!body || !mac || !same(mac, await sign(env.COOKIE_ENCRYPTION_KEY, body))) return null;
	try {
		const data = JSON.parse(decodeURIComponent(escape(unb64(body)))) as T & { exp: number };
		return data.exp > Date.now() / 1000 ? data : null;
	} catch {
		return null;
	}
}

// Google's addresses. The *_URL settings exist only so sign-in can be tested against a stand-in.
function google(env: Env) {
	const e = env as unknown as Record<string, string | undefined>;
	return {
		auth: e.GOOGLE_AUTH_URL || "https://accounts.google.com/o/oauth2/v2/auth",
		token: e.GOOGLE_TOKEN_URL || "https://accounts.google.com/o/oauth2/token",
		userinfo: e.GOOGLE_USERINFO_URL || "https://www.googleapis.com/oauth2/v2/userinfo",
	};
}

export type Who = { email: string; name: string };

export function isLeland(env: Env, email: string | undefined, verified: boolean | undefined) {
	const domain = (env.HOSTED_DOMAIN || "").toLowerCase();
	if (!domain || !email || verified !== true) return false;
	return email.toLowerCase().endsWith("@" + domain);
}

export function isAdmin(env: Env, email: string) {
	return (env.ADMIN_EMAILS || "")
		.toLowerCase()
		.split(",")
		.map((s: string) => s.trim())
		.filter(Boolean)
		.includes(email.toLowerCase());
}

export async function signedIn(request: Request, env: Env): Promise<Who | null> {
	const s = await open<Who>(env, cookie(request, SESSION));
	return s && isLeland(env, s.email, true) ? { email: s.email, name: s.name } : null;
}

const NEXT = new Set(["/get", "/count"]);

export async function toGoogle(request: Request, env: Env, next: string) {
	const nonce = crypto.randomUUID();
	const state = await seal(env, { nonce, next: NEXT.has(next) ? next : "/get", exp: Math.floor(Date.now() / 1000) + 600 });
	const url = new URL(google(env).auth);
	url.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
	url.searchParams.set("redirect_uri", new URL("/callback", request.url).href);
	url.searchParams.set("response_type", "code");
	url.searchParams.set("scope", "email profile");
	url.searchParams.set("state", nonce);
	url.searchParams.set("hd", env.HOSTED_DOMAIN);
	return new Response(null, {
		status: 302,
		headers: { location: url.href, "set-cookie": `${STATE}=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600` },
	});
}

const plain = (text: string, status: number) => new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

export async function fromGoogle(request: Request, env: Env) {
	const url = new URL(request.url);
	const st = await open<{ nonce: string; next: string }>(env, cookie(request, STATE));
	const state = url.searchParams.get("state") || "";
	const code = url.searchParams.get("code");
	if (!st || !state || !same(st.nonce, state) || !code) return plain("Sign-in expired. Open the link again.", 400);

	const t = await fetch(google(env).token, {
		method: "POST",
		headers: { "content-type": "application/x-www-form-urlencoded" },
		body: new URLSearchParams({
			client_id: env.GOOGLE_CLIENT_ID,
			client_secret: env.GOOGLE_CLIENT_SECRET,
			code,
			grant_type: "authorization_code",
			redirect_uri: new URL("/callback", request.url).href,
		}),
	});
	if (!t.ok) return plain("Google sign-in failed. Try again.", 502);
	const { access_token } = (await t.json()) as { access_token?: string };
	if (!access_token) return plain("Google sign-in failed. Try again.", 502);
	const u = await fetch(google(env).userinfo, { headers: { authorization: `Bearer ${access_token}` } });
	if (!u.ok) return plain("Google did not return your account.", 502);
	const { email, name, verified_email } = (await u.json()) as { email?: string; name?: string; verified_email?: boolean };
	if (!isLeland(env, email, verified_email)) return plain(`Leonardo is for ${env.HOSTED_DOMAIN} accounts. Sign in with your Leland Google account.`, 403);

	const session = await seal(env, { email, name: name || "", exp: Math.floor(Date.now() / 1000) + 30 * DAY });
	const headers = new Headers({ location: NEXT.has(st.next) ? st.next : "/get" });
	headers.append("set-cookie", `${SESSION}=${session}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${30 * DAY}`);
	headers.append("set-cookie", `${STATE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
	return new Response(null, { status: 302, headers });
}

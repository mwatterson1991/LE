// Secrets set in the Cloudflare dashboard (never in this repo).
interface LeonardoSecrets {
	GOOGLE_CLIENT_ID: string;
	GOOGLE_CLIENT_SECRET: string;
	COOKIE_ENCRYPTION_KEY: string;
	ADMIN_EMAILS: string;
}
interface Env extends LeonardoSecrets {}
declare namespace Cloudflare {
	interface Env extends LeonardoSecrets {}
}

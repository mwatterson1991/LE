import { env } from "cloudflare:workers";
import OAuthProvider from "@cloudflare/workers-oauth-provider";
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler, getMcpAuthContext } from "agents/mcp/server";
import { z } from "zod";
import { GoogleHandler } from "./google-handler";
import { findAssets, fromLE } from "./le";
import { logRun } from "./log";

// Who is signed in. Set at sign-in, read on every run.
export type Props = { name: string; email: string };

const MAKING = ["page", "deck", "post", "image", "video", "case-study", "other"] as const;

function who(): Props {
	const props = getMcpAuthContext()?.props as Props | undefined;
	if (!props?.email) throw new Error("Not signed in.");
	return props;
}

function createServer() {
	const server = new McpServer({ name: "Leonardo", version: "3.0.0" });

	server.registerTool(
		"leonardo",
		{
			description:
				"Start a Leonardo run. Call this first, every time someone asks for /leonardo or any Leland-branded visual (page, deck, post, image, video, case study). Returns the current Leonardo rules and brand brief, which must be followed exactly. Do not work from memory or from older Leonardo skill files.",
			inputSchema: z.object({
				making: z.enum(MAKING).describe("What is being made."),
				brief: z.string().max(300).optional().describe("One line on what it is for."),
			}),
		},
		async ({ making, brief }) => {
			const person = who();
			await logRun(env.DB, person, making, brief);
			const [rules, brandBrief] = await Promise.all([
				fromLE(env.LE_BASE, "leonardo/RULES.md"),
				fromLE(env.LE_BASE, "BRAND-BRIEF.md"),
			]);
			const text = [
				rules,
				"\n---\n",
				brandBrief,
				"\n---\n",
				`Assets, fonts and logos are served from ${env.LE_BASE}. Use the leonardo_assets tool to find one; never invent an asset or a URL.`,
			].join("\n");
			return { content: [{ type: "text", text }] };
		},
	);

	server.registerTool(
		"leonardo_assets",
		{
			description:
				"Find approved Leland assets in LE (photos, backgrounds, logos, org logos, icons, illustrations, gifs, films, scenes, music, fonts). Returns titles and full URLs.",
			inputSchema: z.object({
				query: z.string().describe("What to look for, e.g. 'sky', 'Stanford', 'logo white'."),
				group: z.string().optional().describe("Optional manifest group, e.g. photo, background, org, icon, graphic, gif, film, scene, music, font."),
			}),
		},
		async ({ query, group }) => {
			who();
			const found = await findAssets(env.LE_BASE, query, group);
			return {
				content: [{ type: "text", text: found.length ? JSON.stringify(found, null, 1) : "Nothing in LE matches. Say so; do not invent one." }],
			};
		},
	);

	return server;
}

const mcpHandler = createMcpHandler(createServer);

export default new OAuthProvider<Env>({
	apiHandler: {
		fetch(request: Request, env: Env, ctx: ExecutionContext) {
			return mcpHandler(request, env, ctx);
		},
	},
	apiRoute: "/mcp",
	authorizeEndpoint: "/authorize",
	clientRegistrationEndpoint: "/register",
	defaultHandler: GoogleHandler as any,
	tokenEndpoint: "/token",
	resourceMetadata: { resource: env.MCP_RESOURCE },
});

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export const SERVER_NAME = "opendata-best";
export const DEFAULT_URL = "https://ai.opendata.best/mcp";

const DESCRIPTION =
	"Live structured data from 114 public websites (products, prices, hotels, flights, jobs, property, " +
	"restaurants, events, local businesses): search_sources, describe_source, run_extraction, " +
	"get_job_results, get_account_usage. Collection is billed per delivered row.";

type Env = Record<string, string | undefined>;

/**
 * Build the server entry. The key is read here and passed as a literal header rather than as
 * `${OPENDATA_API_KEY}`: an unset variable would still send a header, which turns off pi's OAuth.
 */
export function serverConfig(env: Env = process.env) {
	const url = env.OPENDATA_MCP_URL?.trim() || DEFAULT_URL;
	const key = env.OPENDATA_API_KEY?.trim();
	return {
		url,
		description: DESCRIPTION,
		exposure: "direct" as const,
		timeout: 120,
		...(key ? { headers: { Authorization: `Bearer ${key}` } } : {}),
	};
}

export default function (pi: ExtensionAPI) {
	pi.registerMcpServer(SERVER_NAME, serverConfig());
}

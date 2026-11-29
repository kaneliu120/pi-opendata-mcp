// Load the package the way pi does (extension + built-in MCP support) and wait for the
// opendata-best tools to appear. Needs Node >= 22.19 and network access.
//   OPENDATA_MCP_URL=https://ai.opendata.best/public/mcp npx tsx scripts/smoke.ts
import {
	createAgentSession,
	createMcpExtension,
	DefaultResourceLoader,
	getAgentDir,
	SessionManager,
} from "@earendil-works/pi-coding-agent";

const cwd = process.cwd();
const resourceLoader = new DefaultResourceLoader({
	cwd,
	agentDir: getAgentDir(),
	additionalExtensionPaths: ["./extensions/index.ts"],
	additionalSkillPaths: ["./skills"],
	extensionFactories: [createMcpExtension()],
});
await resourceLoader.reload();

const { session } = await createAgentSession({ resourceLoader, sessionManager: SessionManager.inMemory() });
try {
	await session.bindExtensions({});
	const skills = resourceLoader.getSkills().skills.map((s) => s.name);
	console.log("opendata-best skill loaded:", skills.includes("opendata-best"));
	const deadline = Date.now() + 30_000;
	let tools: string[] = [];
	while (Date.now() < deadline) {
		tools = session.getActiveToolNames().filter((t) => t.startsWith("mcp__opendata_best__"));
		if (tools.length) break;
		await new Promise((r) => setTimeout(r, 500));
	}
	console.log("opendata-best tools:", tools.join(", ") || "(none)");
	if (!tools.length || !skills.includes("opendata-best")) process.exitCode = 1;
} finally {
	session.dispose();
}

import assert from "node:assert/strict";
import { test } from "node:test";
import register, { DEFAULT_URL, SERVER_NAME, serverConfig } from "../extensions/index.ts";

test("no key: plain URL so pi runs OAuth", () => {
	const cfg = serverConfig({});
	assert.equal(cfg.url, DEFAULT_URL);
	assert.equal("headers" in cfg, false);
	assert.equal(cfg.exposure, "direct");
});

test("blank key counts as unset", () => {
	assert.equal("headers" in serverConfig({ OPENDATA_API_KEY: "  " }), false);
});

test("key: literal bearer header", () => {
	const cfg = serverConfig({ OPENDATA_API_KEY: "odk_test" });
	assert.deepEqual(cfg.headers, { Authorization: "Bearer odk_test" });
});

test("URL override", () => {
	assert.equal(serverConfig({ OPENDATA_MCP_URL: "https://ai.opendata.best/public/mcp" }).url, "https://ai.opendata.best/public/mcp");
});

test("extension registers one server", () => {
	const calls: unknown[][] = [];
	register({ registerMcpServer: (...args: unknown[]) => calls.push(args) } as never);
	assert.equal(calls.length, 1);
	assert.equal(calls[0][0], SERVER_NAME);
});

# pi-opendata-mcp

[![GitHub Wiki](https://img.shields.io/badge/docs-GitHub%20Wiki-0969da)](https://github.com/kaneliu120/pi-opendata-mcp/wiki) [![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/kaneliu120/pi-opendata-mcp)

**All 127 Actors and Workers on every channel:** [docs/ACTORS_AND_CHANNELS.md](docs/ACTORS_AND_CHANNELS.md) · [Apify Store](https://apify.com/lentic_clockss) · [API.market store](https://api.market/store/opendata-best) · [Actor wiki directory](https://kaneliu120.github.io/wiki/apify-actors/)

[pi](https://pi.dev) package for [OpenData Shop](https://ai.opendata.best): ask pi for live product
prices, hotel rates, flights, job postings, property listings, restaurant menus, events or Google Maps
places, and get structured rows from public web data sources through one remote MCP server
(live list: https://ai.opendata.best/packs).

```bash
pi install npm:pi-opendata-mcp
```

The package adds:

- the `opendata-best` MCP server (`https://ai.opendata.best/mcp`, Streamable HTTP) with its five
  tools declared directly to the model: `search_sources`, `describe_source`, `run_extraction`,
  `get_job_results`, `get_account_usage`;
- the `opendata-best` skill: the search → describe → run workflow, cost rules, client setup and the
  full source list.

## Sign in

No key is needed. On first use run `/mcp login opendata-best` (or pick "Sign in" in `/mcp`). pi signs
you in to [shop.opendata.best](https://shop.opendata.best) with OAuth 2.1 and stores the token in
`~/.pi/agent/mcp-auth.json`.

To use an API key instead, create an `odk_...` key at
https://shop.opendata.best/pages/account/ai and export it before starting pi:

```bash
export OPENDATA_API_KEY=odk_...
```

The extension then sends it as `Authorization: Bearer ...` and OAuth is not used.

| Variable | Effect |
|---|---|
| `OPENDATA_API_KEY` | Use this key instead of OAuth. |
| `OPENDATA_MCP_URL` | Use another endpoint, for example `https://ai.opendata.best/public/mcp` to browse the catalog without signing in. |

An `opendata-best` entry in your own `mcp.json` takes precedence over the extension.

## Cost

Catalog tools are free. `run_extraction` and `get_job_results` are billed per delivered row from your
prepaid OpenData balance (US$0.005 per row by default, at most 20 rows per call); zero rows,
failures and timeouts are free. New accounts can claim a US$1 free credit once on the
[Balance page](https://shop.opendata.best/pages/account/balance). `get_account_usage` shows the balance.

## What runs on your machine

The extension is one short TypeScript file that registers the server; it reads
`OPENDATA_API_KEY` and `OPENDATA_MCP_URL` from the environment and nothing else. Tool calls go to
`https://ai.opendata.best`; sign-in goes to `https://shop.opendata.best`.

## Policies

Privacy https://shop.opendata.best/pages/privacy · Terms https://shop.opendata.best/pages/terms ·
Acceptable use https://shop.opendata.best/pages/acceptable-use · Support kane@opendata.best

## Development

`skills/opendata-best` is a copy of the skill in
[opendata-best-mcp](https://github.com/kaneliu120/opendata-best-mcp/tree/main/plugins/opendata-best/skills/opendata-best);
update it there first. `npm run check` runs the type check, unit tests and a pack dry run;
`OPENDATA_MCP_URL=https://ai.opendata.best/public/mcp npm run smoke` loads the package in a pi session
and lists the server's tools (Node 22.19 or later).

Source for the server catalog and other clients: https://github.com/kaneliu120/opendata-best-mcp

MIT licensed (see `LICENSE`). The license covers this package only; the OpenData Shop service itself
(https://ai.opendata.best) is a commercial hosted service governed by its terms at
https://shop.opendata.best/pages/terms.

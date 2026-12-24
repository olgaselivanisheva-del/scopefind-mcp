# Scopefind MCP

Find remote residential rendering providers for US interior design studios. Compare package prices separately from starting rates and unpriced listings. Oakfold Studio operates the pilot and appears as an owner listing.

[Directory and docs](https://scopefind-pilot.up.railway.app/#docs) · [Schemas](https://scopefind-pilot.up.railway.app/api) · [Official registry](https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/0.5.0)

## Try a live search

[Run the MCP example in your browser](https://scopefind-pilot.up.railway.app/?utm_source=github&utm_medium=readme#docs) or call `search_text` with this input.

```json
{"query":"Kitchen rendering, 1 room, 2 views, $400"}
```

Check `parsed` before using the results. The pilot has 1 fixed package, 49 indicative prices and 85 providers requiring a quote. A per-view starting price may exceed the budget once multiple views are included. Confirm the full project total with the provider.

[Share a search that did not work](https://github.com/olgaselivanisheva-del/scopefind-mcp/issues/new) using a fictional example, the expected result and the result you saw. Issues are public. Leave out personal details, client names and files.

## Connect

Use Streamable HTTP at https://scopefind-pilot.up.railway.app/mcp with no key. For clients that support remote servers, add the endpoint in the connector settings.

When following a search, pass the returned `searchRef` to `verify_offer` and `request_quote` to keep the link to the original search. The random reference travels to the Oakfold form. The customer decides whether to send it.

## Read-only demo

Run with Node.js 20 or later. No packages to install.

    node scopefind.mjs

The example requests two views of one room with a $400 budget. It prints the matching packages, indicative options and number of unpriced providers, then checks the source of each package. Availability must be confirmed by the studio.

## Tools

- search_text accepts short English or Russian briefs. Try {"query":"Kitchen rendering, 1 room, 2 views, $400"}. Check parsed values and answer any follow-up question. Use offset 10 for the second page of unpriced listings. The pilot indexes 135 providers.
- search_capabilities filters packages and estimates. Inquiries require separate confirmation of both scope and price.
- verify_offer reads the stored source and returns available links. It does not check live capacity.
- request_quote records anonymous interest and returns a draft with contact instructions. Sending it is a separate manual step.
- report_outcome records feedback. Signals are unverified.

Use the last two tools only with explicit consent. Do not send contact details or confidential project files. Tool names, access channel and anonymous events are logged. Hosting infrastructure also processes HTTP metadata. The shared pilot limit is 180 requests per minute. Wait 60 seconds after HTTP 429.

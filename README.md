# Scopefind MCP

Find remote residential rendering providers for US interior design studios. Compare package prices separately from starting rates and unpriced listings. Oakfold Studio operates the pilot and appears as an owner listing.

[Directory and docs](https://scopefind-pilot.up.railway.app/#docs) · [Schemas](https://scopefind-pilot.up.railway.app/api) · [Official registry](https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/0.5.0)

## Connect

Use Streamable HTTP at https://scopefind-pilot.up.railway.app/mcp with no key. For clients that support remote servers, add the endpoint in the connector settings.

## Read-only demo

Run with Node.js 20 or later. No packages to install.

    node scopefind.mjs

The example requests two views of one room with a $400 budget. It prints the matching packages, indicative options and number of unpriced providers, then checks the source of each package. Availability must be confirmed by the studio.

## Tools

- search_text accepts short English or Russian briefs. Try {"query":"Kitchen rendering, 1 room, 2 views, $400"}. Check parsed values and answer any follow-up question. Use offset 10 for the second page of unpriced listings. The pilot indexes 100 providers.
- search_capabilities filters packages and estimates. Inquiries require separate confirmation of both scope and price.
- verify_offer reads the stored source and returns available links. It does not check live capacity.
- request_quote records anonymous interest and returns a draft with contact instructions. Sending it is a separate manual step.
- report_outcome records feedback. Signals are unverified.

Use the last two tools only with explicit consent. Do not send contact details or confidential project files. Tool names, access channel and anonymous events are logged. Hosting infrastructure also processes HTTP metadata. The shared pilot limit is 180 requests per minute. Wait 60 seconds after HTTP 429.

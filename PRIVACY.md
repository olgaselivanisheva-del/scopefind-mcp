# Scopefind MCP privacy notice

Updated 30 December 2026 · [Service guide](https://scopefind-pilot.up.railway.app/home-services-api)

Oakfold Studio runs the Scopefind directory and is one of its listed providers. This notice covers Scopefind's hosted MCP server, search API and directory on scopefind-pilot.up.railway.app.

## What to include in a search

Use the service, city or general area, room dimensions, number of views and budget you need. Search is available without an account or API key. Leave out names, street addresses, email addresses, phone numbers, identifiable floor plans, customer files and credentials. Only send the part of a conversation needed to answer the query.

## What the service processes

Scopefind reads the request to match public offers, calculate applicable fees and explain missing information. Its application event logs use structured fields rather than a copy of the full search brief. Depending on the tool, fields can include the time, client type, channel, campaign, tool, result count, budget band, room and view counts, whether inputs were supplied and a random search reference. These events help us assess search quality, diagnose failures and understand which results lead to a visit.

Railway hosts the service. Network logs can include IP address, user agent, request path, timing, response status and request identifiers. Avoid including private details in URLs. Railway currently reports a seven-day log window for this deployment. This describes the hosting logs only. Operational reports, test records and aggregate counts can be kept separately. See [Railway logging](https://docs.railway.com/observability/logs) and [Railway privacy information](https://railway.com/legal/privacy).

## What happens when you take action

- A link to Oakfold can carry a referral channel and a random reference that lets us associate the visit with the search. Opening a link does not submit a project.
- `request_quote` requires explicit consent. It records the selected listing, room and view counts, a reference, consent and any supplied search reference. It returns a draft for review. You decide whether to contact a provider.
- `report_outcome` requires explicit consent. It records a listing ID, the selected feedback category, consent and a reference. It does not message a provider or publish a review.

The AI client or platform you use, sites you follow and any provider you contact can process information under their own privacy practices. If you send a project through Oakfold's separate form, the information goes to the studio through that form.

## Questions or requests

Contact [hello@oakfoldstudio.com](mailto:hello@oakfoldstudio.com) with “Scopefind privacy” in the subject. For a question about a recorded event, include only the reference and approximate date if available. Do not post personal details in public GitHub issues.

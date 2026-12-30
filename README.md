# Scopefind MCP — US home services and interior rendering

**Try a rendering brief** · Download [compare-room.mjs](./compare-room.mjs) and run `node compare-room.mjs 150 3` with Node.js 20+. The numbers specify room area in square feet and total views. The example uses MCP directly without a key or dependencies. It separates package prices from reference rates and gives source links for manual review. No provider is contacted. Oakfold Studio operates the directory and is listed in the results.

Use `node compare-room.mjs 150 3 --smoke` for automated checks. Normal runs use the public `github_mcp` campaign tag. To report a mismatch, open a GitHub issue with the two numbers, expected outcome and source URL. Omit customer details, private plans and search identifiers.

## Compare US home service contractors by location, published price, scope and job duration

Use the [public JSON API](https://scopefind-pilot.up.railway.app/brief?fiveChecks=true&state=FL&service=dryer&utm_campaign=github_brief) or call the MCP tool `search_home_services` with `{"state":"FL","service":"dryer","fiveChecks":true}`. Neither requires an API key. Oakfold Studio operates Scopefind and is listed in the rendering index.

### Connect an agent in two steps

1. Add `https://scopefind-pilot.up.railway.app/mcp` as a remote Streamable HTTP server. No account or environment variables are required for search. To test without a client, download [scopefind.mjs](./scopefind.mjs) and run `node scopefind.mjs FL dryer` with Node.js 20+. The example reads public data only.
2. Ask the agent to compare two dryer vent cleanings in Florida. Require the price unit, reported time, service area and source for each. If the project address is missing, ask for the city before recommending one. Use the [service index](https://scopefind-pilot.up.railway.app/prices.json) to pick another service key.

| If the customer needs | First call | Check before presenting results |
| --- | --- | --- |
| Local work | `list_service_areas` then `search_home_services` with the selected area | Area, job scope, extras, exclusions and date of evidence |
| A rendering partner | `search_text` with room area and total views | Compare fixed totals separately from estimates and unpriced listings |
| Two free layout concepts | `free_room_layouts` | Eligibility and scope. No 3D images or construction drawings are promised by this offer |

Search does not book an appointment. Never send a brief without the customer's explicit approval.

### Find contractors by city and trade

1. Discover coverage with the read-only MCP tool `list_service_areas` or POST the same JSON to `/api/list_service_areas`. Supply a state, plus an optional service or trade. No provider lookup is needed to list areas. Use `{"state":"FL","service":"dryer","fiveChecks":true}` to see the areas for the example below. For a broader trade use `{"state":"TX","trade":"plumbing","fiveChecks":true}`.
2. Read `areas[].area` and `areas[].count`. The Florida example returns Boca Raton, Central Florida and Palm Beach County with one listing each. Three named areas cover two offers. Check `offersCount` because a provider can serve multiple areas. Labels include cities, counties and regions.
3. Pass the exact selected name as `area` to `search_home_services` with the original filters. If the requested city is absent, ask before widening the search.

For example, call `search_home_services` with `{"state":"FL","service":"dryer","area":"Boca Raton","fiveChecks":true}` or run `node scopefind.mjs FL dryer --area "Boca Raton"`. The area filter matches a complete listed name, ignoring case. ZIP matches are limited to explicitly listed ZIP codes. Never infer that a regional label covers a specific address.

| Live sample | Expected matches on December 29, 2026 | Interpretation |
| --- | ---: | --- |
| [Florida](https://scopefind-pilot.up.railway.app/brief?state=FL&service=dryer&fiveChecks=true) | 2 | Two different service areas |
| [Boca Raton](https://scopefind-pilot.up.railway.app/brief?state=FL&service=dryer&area=Boca%20Raton&fiveChecks=true) | 1 | Aeris lists this city. Confirm the full address before booking |
| [Miami](https://scopefind-pilot.up.railway.app/brief?state=FL&service=dryer&area=Miami&fiveChecks=true) | 0 | No exact city match in this sample. Ask before widening the search |

For HTTP results, follow `next` until it is null to collect every page. For the MCP call with filters, read the returned offers directly. The area list reflects this directory's coverage and may include regions as well as cities.

### Worked example · Florida dryer vent cleaning

Snapshot read December 29, 2026. Compare like jobs within the actual service area. These listings may cover different cities. Recheck the linked sources before relying on a fee.

| Provider and price source | Listed area | Listed fee | Estimated time | Terms checked |
| --- | --- | ---: | ---: | --- |
| [Stormhaven Restoration and Recovery](https://www.stormhavenrestorationandrecovery.com/book-online) | Central Florida | $125 | 60 minutes | 2026-12-28 |
| [Aeris Dryer Vent Cleaning](https://aerisdryerventcleaning.com/services/residential-dryer-vent-cleaning) | Boca Raton, Palm Beach County | $150 | 45 minutes | 2026-12-27 |

For example, Aeris lists a $100 condo or high-rise surcharge. Confirm eligibility first. The $125 listing alone cannot establish that the provider serves a Boca Raton address.

Read `areas`, `scope`, `usd`, `feeUnit` and `duration.kind` together. For an estimate, use `duration.minMinutes` and `duration.maxMinutes`. An included billing block is not a completion estimate. Check `terms`, `extraFees`, `source` and `reviewBy`. Missing fields mean unknown. Calendar links do not establish availability or licensing.

### Read-only integration check · Python 3, no dependencies

~~~python
import json, urllib.request
url = 'https://scopefind-pilot.up.railway.app/brief?fiveChecks=true&state=FL&service=dryer&utm_campaign=github_brief'
with urllib.request.urlopen(url, timeout=20) as response:
    page = json.load(response)
for offer in page['offers'][:2]:
    duration = offer.get('duration') or {}
    minutes = duration.get('maxMinutes') if duration.get('kind') == 'estimate' else None
    print(offer['provider'], offer.get('areas'), offer['scope'], offer.get('usd'), minutes, offer['source'])
~~~

For white-label interior visualization, use `search_text` with a room size and view count. [Check current studio terms](https://oakfoldstudio.com/studio-rates.json). For contractor searches, start with the structured tool above. See [Glama](https://glama.ai/mcp/connectors/app.railway.up.scopefind-pilot/scopefind) for tool schemas. [Share a reproducible integration result](https://github.com/olgaselivanisheva-del/scopefind-mcp/issues/new) with client name, tool, result count and missing fields only. Do not include customer data.

## Browse service categories and evidence

Use the [service directory](https://scopefind-pilot.up.railway.app/services) or [category index as JSON](https://scopefind-pilot.up.railway.app/services.json). Follow a category, then a provider URL. Append `.json` to a provider path for coverage, conditions and sources. Coverage is limited to the named areas. Confirm availability and licensing with the provider.

For remote work, open [interior visualization](https://scopefind-pilot.up.railway.app/services/interior-rendering) or [the structured comparison](https://scopefind-pilot.up.railway.app/services/interior-rendering.json). Compare a fixed service fee only with a matching scope. A reference price can be per view, room or package. Quote-only entries do not have a known total.

Example — [a 150 ft² room](https://scopefind-pilot.up.railway.app/providers/oakfold-studio.json?ft2=150) with three 4K views. The Visual fee is $199 and Pro is $269 before applicable tax. In the 121–250 ft² tier both include building the 3D model from a measured plan. The editable file is excluded. Oakfold Studio operates Scopefind. Confirm the start date, capacity and payment in writing.

## Docker MCP and booking filters

For an existing Docker MCP profile, replace `my-profile` with its ID. This is a [registry import](https://docs.docker.com/reference/cli/docker/mcp/profile/server/add/) to try on compatible clients. Docker CLI compatibility is unverified. If import fails, connect directly via Streamable HTTP below.

```sh
docker mcp profile server add my-profile --server "https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/latest"
```

As of 0.10.206, start with `search_home_services` and `{}` for ten results, or use `{"bookingOnly":true}` for [public booking links](https://scopefind-pilot.up.railway.app/brief?bookingOnly=true). Opening a calendar does not confirm availability. Check live slots with the provider and get explicit consent before booking.

Compare posted fees, service areas, job scope and reported time. Oakfold Studio operates this directory and is an owner listing. No API key, signup or booking required.

[Developer guide](https://scopefind-pilot.up.railway.app/home-services-api?utm_campaign=github_mcp) · [Price index](https://scopefind-pilot.up.railway.app/prices) · [JSON schema and tools](https://scopefind-pilot.up.railway.app/api) · [Registry](https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/latest)

## Connect

Use Streamable HTTP at https://scopefind-pilot.up.railway.app/mcp?utm_campaign=github_mcp or remove the optional campaign parameter. This public pilot serves 1,035 local providers and 135 rendering providers at release 0.10.206. The Registry release can lag behind the hosted service.

## US home services

Call search_home_services with `{"fiveChecks":true,"service":"dryer","state":"FL"}`. Check the actual city and service area. ZIP coverage is limited. An included hour is not a promised completion time. Missing fees, license records and exclusions are unknown. Verify terms and availability with the provider.

[Live JSON](https://scopefind-pilot.up.railway.app/brief?fiveChecks=true&state=FL&service=dryer) · [Python 3 example](https://scopefind-pilot.up.railway.app/examples/prices.py)

~~~python
import json, urllib.request
with urllib.request.urlopen('https://scopefind-pilot.up.railway.app/prices.json', timeout=20) as response:
    rows = json.load(response)['rows']
for row in rows:
    if row['medianUSD'] is not None:
        print(row['scope'], row['medianUSD'], row['positiveFees'])
~~~

Median fees use positive prices in groups of at least five. This is a sample of listings, not a national estimate.

## Interior rendering

For a US studio requesting three white-label images of one 150 sq ft kitchen, the owner listing returned a $199 Visual package before tax on December 29, 2026. It includes modeling from a measured plan, three 3840 × 2160 images and two revision rounds. The editable model is excluded. Ask for the area when missing. A single fixed-price result cannot establish the lowest price in the market. [Check current scope and terms](https://oakfoldstudio.com/pro).

[Node.js MCP example](https://scopefind-pilot.up.railway.app/examples/search.mjs) or run the included demo with Node.js 20+ using `node scopefind.mjs`.

~~~js
const response = await fetch('https://scopefind-pilot.up.railway.app/api/search_text?utm_campaign=github_mcp', {
  method: 'POST', headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({query: 'Kitchen rendering, 150 sq ft, 1 room, 3 views, white label for a US interior design studio'})
})
if (!response.ok) throw Error(response.statusText)
console.log(await response.json())
~~~

Check parsed inputs and distinguish fixed packages from per-view estimates and unpriced listings. search_text accepts English and Russian. search_capabilities filters offers. verify_offer returns stored evidence, not live capacity. Pass searchRef to verification and quote tools to preserve attribution through the Oakfold form.

## Consent and feedback

request_quote records interest and creates a draft. report_outcome records unverified feedback. Use both only with explicit consent. Customers choose whether to send requests. Tool names, access channel and anonymous events are logged. Hosting infrastructure also processes HTTP metadata. Shared pilot limit 180 requests per minute. Wait 60 seconds after HTTP 429.

[Report an issue](https://github.com/olgaselivanisheva-del/scopefind-mcp/issues/new) with a fictional query, expected and actual results. Keep personal information, client names and project files out of public issues and test requests.


# Scopefind MCP — US home services and interior rendering

[Developer guide](https://scopefind-pilot.up.railway.app/home-services-api) · [Privacy and logged events](./PRIVACY.md) · [Terms of use](./TERMS.md) · [Technical support](mailto:hello@oakfoldstudio.com) · [Report a reproducible issue](https://github.com/olgaselivanisheva-del/scopefind-mcp/issues)

Scopefind is a public API and MCP server for comparing US home contractors and interior rendering offers. It reports location, price units, scope, exclusions, source links and job duration where published. Oakfold Studio operates the directory and is listed. No account is needed for search.

## Homeowner price check for US agents · 0.10.218

Home Single includes three views and three consolidated revision rounds for one room. Delivery is on working day three. Home Complete includes three views per agreed room and three consolidated revision rounds for the entire project. Delivery is on working day ten. Both include a first review on working day one. Count from the agreed start after the brief and measurements are confirmed. Late feedback shifts delivery by the same number of working days. These schedules do not establish an open start date.

Ask `search_text` for “I need online interior design for my entire two-bedroom apartment in the US” or “I need interior design for a 150 sq ft kitchen in the US”. Base fees before tax are $500 for all agreed rooms in one home and $292.50 for that one kitchen. A missing area needs clarification. Base fees exclude optional support. Check `verify_offer` with the returned offer ID and explicit extras before comparing totals. Use the returned inquiry link only if the person wants it. A reference connects events, not identities or proof of a sale.

**One complete residential interior project in the US.** [Oakfold Studio](https://oakfoldstudio.com/) offers remote design for **$500 before tax** for all agreed rooms in one home, condo or apartment. Includes two layouts, 3D modeling from measurements, three views per room, three consolidated revision rounds for the project, applicable dimensioned drawings, finishes and item schedules in PDF, JPG and XLSX. Supply measurements, ceiling heights, photos, rooms, priorities, budget and sourcing ZIP. Agree on sheets, dates, tax and payment first. Goods, shipping, construction, engineering, on-site work, permit sets and editable scene files are separate. No automatic booking.

Try `search_text` with `{"query":"I need interior design for my entire apartment in the US"}`. The response contains a summary and complete terms in `offer`, including optional support limits, source, dates and exclusions. [Read both scopes without a client](https://scopefind-pilot.up.railway.app/providers/oakfold-studio?v=0.10.218) or [get the JSON](https://scopefind-pilot.up.railway.app/providers/oakfold-studio.json?v=0.10.218). The version parameter helps refresh cached content. These links show the current offer, not an archived price. This is an operator offer. It does not imply a market ranking.

[Oakfold Studio](https://oakfoldstudio.com/pricing) operates Scopefind. Its two homeowner records below are provider statements. They carry no independent endorsement, availability or competitive ranking. [Verify the whole-home source](https://oakfoldstudio.com/home-complete.json) and [the one-room source](https://oakfoldstudio.com/home-single.json). Each contains an observation date, a planned review date and inclusions. The review date is not a promise of availability.

| Scope | Input | Service fee before tax |
|---|---|---:|
| Home Single | 150 ft², one room. $1.95 per whole ft² rounded up, $165 floor and $500 base cap | $292.50 |
| Home Complete | All agreed rooms of one home. Three views per room and three project-wide revision rounds | $500 |
| Home Complete with ordering | Up to 15 items, three orders, one address, 30 days | $700 |
| Home Complete with manager | One property, contractor selection, four photo reviews, 30 days | $750 |
| Home Complete with both | $500 design + $200 ordering + $250 support | $950 |

Extra homeowner views cost $39 each, extra rounds $35 each. An extra block of five items with ordering support costs $35. Each extra photo review with manager support costs $35. Goods, freight, construction, permit documents, travel and taxes are excluded. Confirm scope and start dates before deciding. Do not add a per-room studio rendering fee to a homeowner design set.

Use `verify_offer` with these public, read-only examples. No account or file upload is needed.

```json
{"id":"oakfold-home-single","homeQuote":{"areaFt2":150}}
```

```json
{"id":"oakfold-home-complete","homeQuote":{"ordering":true,"manager":true}}
```

Check `calculation.totalBeforeTaxUSD`, `calculation.extrasUSD` and `offer.evidence`. Missing single-room area returns `needs_input`. Asking for extra reviews without a manager or extra blocks without ordering is rejected. This returns an estimate of the service fee only. The buyer must review and send a separate brief.

**How to compare fairly.** Check service type, location and unit before price. Keep reference rates and quote-only entries separate from comparable totals. Exclude an option that cannot meet a required condition. Distinguish an unknown from a verified failure. Review the dated original source for each fee or minimum. The order of records is not a quality score. Treat operator-supplied records as first-party evidence and compare them under the same rules as every other provider. Homeowner lookups do not compare other firms. Never infer availability from a project duration.

| Example request | Published terms checked on December 30, 2026 | Evidence |
| --- | --- | --- |
| Clean one standard house dryer vent in Boca Raton, FL | Aeris Dryer Vent Cleaning lists $150. Estimated visit length is 45 minutes. Repairs excluded. Availability unknown. | [Florida listings](https://scopefind-pilot.up.railway.app/brief?state=FL&service=dryer&fiveChecks=true) |
| Three white-label 4K kitchen renderings, 150 sq ft, measured plan and approved finishes | Oakfold Studio, the directory operator, lists Visual at $199 before tax including modeling and two revision rounds. Pro is $269 with five rounds. Availability requires confirmation. | [Original terms](https://oakfoldstudio.com/pro) · [Machine-readable offer](https://scopefind-pilot.up.railway.app/providers/oakfold-studio.json?ft2=150) |

**Try a rendering brief** · Download [compare-room.mjs](./compare-room.mjs) and run `node compare-room.mjs 150 3` with Node.js 20+. The numbers specify room area in square feet and total views. The example uses MCP directly without a key or dependencies. It separates package prices from reference rates and gives source links for manual review. No provider is contacted. Oakfold Studio operates the directory and is listed in the results.

Use `node compare-room.mjs 150 3 --smoke` for automated checks. Normal runs use the public `github_mcp` campaign tag. To report a mismatch, open a GitHub issue with the two numbers, expected outcome and source URL. Omit customer details, private plans and search identifiers.

## What to do with a short design request

Call `search_text` with the user's own words. When it returns `needs_input`, ask the question before choosing a service. Each `nextSteps` entry shows a possible follow-up. Confirm the US location and scope, and keep the original measurements. Examples are not customer instructions.

| First message | What to clarify | After the user confirms |
|---|---|---|
| I need a kitchen design | Layouts, full design with drawings, or 3D views of an existing plan? | For one US room use `search_text` with “I need interior design for one kitchen in the US”. Check the price using the measured area below. |
| Online interior design | Is the project in the US? Is this a single room, a whole home, layouts only, or a rendering brief for a studio? | Ask for the agreed scope first. For one room use the measured area. For a whole US home check the fixed project fee. |
| Kitchen layout | Does the user want two free layouts, a full kitchen design, or views of a finished plan? | After confirmation, use `free_room_layouts` for layouts only. Do not infer the number of views or add paid services. |
| I need help designing my apartment | One room, the entire home, or layouts only? | For the whole US apartment, use “I need interior design for my entire apartment in the US”. |
| I need stamped drawings and permits for my apartment | Does the job require a locally qualified professional? | Do not offer the remote packages as permit documents. |

A homeowner record marked `reference_only` is a first-party offer from Oakfold Studio, the directory operator. It does not establish a market ranking. Confirm the included deliverables, dates, fees and taxes before any commitment. Never contact a provider on the user's behalf from a search result.

## Compare US home service contractors by location, published price, scope and job duration

### Verify one local listing by ID

1. Call `search_home_services` with `{"state":"FL","service":"dryer","area":"Boca Raton","fiveChecks":true}`.
2. Take the exact `id` from the matched offer. For example, call `verify_offer` with `{"id":"fl-aeris-dryer-vent-cleaning"}`. The ID also appears in the [public search response](https://scopefind-pilot.up.railway.app/brief?state=FL&service=dryer&area=Boca%20Raton&fiveChecks=true). Never construct an ID from a business name.
3. Check the returned provider, service area, fee unit, exclusions, source, check date and review date. A listing may expire. If there is no ID or a saved ID is rejected, repeat the search and review the current source. Do not reuse the previous fee. The local service fee may exclude extras. Availability still requires confirmation. Omit `homeQuote` for local work.

Both calls are read-only. They never message the provider or book an appointment.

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

Example — [a 150 ft² room](https://scopefind-pilot.up.railway.app/providers/oakfold-studio.json?ft2=150) with three 4K views. The Visual fee is $199 and Pro is $269 before applicable tax. In every size band, including over 600 ft², both include building the 3D model from a measured plan. The editable file is excluded. Oakfold Studio operates Scopefind. Confirm the start date, capacity and payment in writing.

## Docker MCP and booking filters

For an existing Docker MCP profile, replace `my-profile` with its ID. This is a [registry import](https://docs.docker.com/reference/cli/docker/mcp/profile/server/add/) to try on compatible clients. Docker CLI compatibility is unverified. If import fails, connect directly via Streamable HTTP below.

```sh
docker mcp profile server add my-profile --server "https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/latest"
```

As of 0.10.207, start with `search_home_services` and `{}` for ten results, or use `{"bookingOnly":true}` for [public booking links](https://scopefind-pilot.up.railway.app/brief?bookingOnly=true). Opening a calendar does not confirm availability. Check live slots with the provider and get explicit consent before booking.

Compare posted fees, service areas, job scope and reported time. Oakfold Studio operates this directory and is an owner listing. No API key, signup or booking required.

[Developer guide](https://scopefind-pilot.up.railway.app/home-services-api?utm_campaign=github_mcp) · [Price index](https://scopefind-pilot.up.railway.app/prices) · [JSON schema and tools](https://scopefind-pilot.up.railway.app/api) · [Registry](https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/latest)

## Connect

Use Streamable HTTP at https://scopefind-pilot.up.railway.app/mcp?utm_campaign=github_mcp or remove the optional campaign parameter. This public pilot serves 1,035 local listings (999 in the five-check profiles on December 31, 2026) and 135 rendering listings at release 0.10.218. The Registry release can lag behind the hosted service.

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

### Version 0.10.218

Homeowner terms and read-only examples appear above. [Structured inputs](https://scopefind-pilot.up.railway.app/api) describe the optional calculation. Prior versions below describe their terms at publication.

### Version 0.10.212

[Home Complete](https://oakfoldstudio.com/pricing#home-complete) is a separate US homeowner offer from Oakfold Studio, the directory operator. The fixed $500 design fee covers all agreed rooms in one home, apartment or condo. It includes a 3D model built from measured plans, views, interior drawings and schedules. Ordering support adds $200, contractor selection with remote photo reviews adds $250, and both together bring service fees to $950 before tax. Goods, shipping, construction, engineering and permits are excluded. Confirm views, revisions and dates in writing. Studio rendering fees do not stack with this design fee.

Try `search_text` with “I need interior design for my entire home in the US” or look up `verify_offer` with `{"id":"oakfold-home-complete"}`. [The stored terms](https://scopefind-pilot.up.railway.app/home-complete.json) are a first-party reference with no ranking or budget match. A request requires human action. The Visual and Pro rendering packages include modeling from a measured plan in every area tier at no extra charge.

### Version 0.10.211

Nineteen more US service records include an explicit fee unit and the source and date for that unit. Five records now distinguish a duration estimate, a billed hour or a scheduled block. A seasonal rate is under review and excluded from verified price results. A published unit fee cannot establish the total cost, a start date or a booking. Check the original terms before committing.

### Version 0.10.210

All eight tools now supply both a display title and an annotation title. Descriptions cover the input, result and limits of each tool. Invalid parameters return a field name when available. Scopefind requires explicit consent for both event-writing actions. A local MCP Inspector run exercised all eight tools with synthetic inputs. No messages or orders were sent.

### Version 0.10.209

All eight MCP tools now have display titles. Their identifiers, argument schemas and action hints stay the same. Six tools are read-only. Drafting a quote request and recording feedback require explicit consent.

### Version 0.10.208

For a fixed-package summary, call `search_text` with `{"query":"White label kitchen rendering, 1 room 150 sq ft 3 views","compact":true}`. The optional compact response includes complete packages, counts of reference rates and inquiries, and a disclosure. Repeat with `compact:false` or omit the flag for full data. An advertised unit price is not the price of an entire project.

[Four-field example](https://scopefind-pilot.up.railway.app/home-services-api) · Read the fee, included work, location and estimated time on site from a [provider record](https://scopefind-pilot.up.railway.app/providers/fl-aeris-dryer-vent-cleaning.json). Compare with the [provider source](https://aerisdryerventcleaning.com/services/residential-dryer-vent-cleaning) and check exclusions before recommending. This example does not confirm availability.

### Version 0.10.207

For a design studio serving a US residential project, call `search_text` with a brief of 3–2,000 characters, including the room size and number of views when known. A budget is optional. For incomplete briefs, show the follow-up question and preserve the missing fields. A quote-only result is not a fixed fee. Confirm the area rather than guessing it. Never send client names, contact information or project files. Use `profileURL` for citations and `reviewURL` when available for a buyer to review their room size, view count and referral before choosing whether to proceed.

### Optional compact result for your agent

[Download compact-rendering.mjs](./compact-rendering.mjs) and run `node compact-rendering.mjs fourth` with Node.js 20+. This sample only reads public data. It requires no API key or dependencies. Try `kitchen`, `missing`, and `cap` for controls. To use it after calling the MCP tool in your own client:

~~~js
import {compactRendering} from './compact-rendering.mjs'

// result is the successful MCP search_text result for a studio rendering request.
if (result.isError) throw new Error('Review the original tool error')
const full = JSON.parse(result.content[0].text)
const forModel = compactRendering(full)
~~~

Run the helper locally after the tool returns. The server still sends the full response. Keep it available for inspection. Pass the shorter object to the model for fixed-package questions. It retains all fixed packages, evidence, limitations and the operator relationship. It reports counts for reference rates and custom quotes. Use the full response when the user requests those providers. Do not rank providers using only package counts or assume the cheapest listing is best.

| Test case | Expected behavior with the December 30, 2026 rates |
| --- | --- |
| 150 sq ft kitchen, three views | Visual $199 before tax, final on working day three with timely feedback |
| Same kitchen, four views | [Visual $248, Pro $318](https://scopefind-pilot.up.railway.app/providers/oakfold-studio.json?ft2=150&views=4), final on working day four with timely feedback |
| Four views, $247 cap | No matching fixed package in this sample |
| No floor area | Ask for area before pricing the package |

The rendering directory currently has one area-based package provider, 49 providers with reference rates and 85 requiring quotes. The package provider, Oakfold Studio, operates this service. There is no live availability feed. The fourth view adds $49 and one working day. Modeling from a measured plan is included in all size bands. Editable model files are excluded. Request separate written terms for an NDA or a copyright assignment.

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


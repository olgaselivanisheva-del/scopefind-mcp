# Scopefind MCP — US home services and interior rendering

## Docker MCP and booking filters

For an existing Docker MCP profile, replace `my-profile` with its ID. This is a [registry import](https://docs.docker.com/reference/cli/docker/mcp/profile/server/add/) to try on compatible clients. Docker CLI compatibility is unverified. If import fails, connect directly via Streamable HTTP below.

```sh
docker mcp profile server add my-profile --server "https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/latest"
```

As of 0.10.202, start with `search_home_services` and `{}` for ten results, or use `{"bookingOnly":true}` for [public booking links](https://scopefind-pilot.up.railway.app/brief?bookingOnly=true). Opening a calendar does not confirm availability. Check live slots with the provider and get explicit consent before booking.

Compare posted fees, service areas, job scope and reported time. Oakfold Studio operates this directory and is an owner listing. No API key, signup or booking required.

[Developer guide](https://scopefind-pilot.up.railway.app/home-services-api?utm_campaign=github_mcp) · [Price index](https://scopefind-pilot.up.railway.app/prices) · [JSON schema and tools](https://scopefind-pilot.up.railway.app/api) · [Registry](https://registry.modelcontextprotocol.io/v0/servers/app.railway.up.scopefind-pilot%2Fscopefind/versions/latest)

## Connect

Use Streamable HTTP at https://scopefind-pilot.up.railway.app/mcp?utm_campaign=github_mcp or remove the optional campaign parameter. This public pilot serves 1,035 local providers and 135 rendering providers at release 0.10.200. The Registry release can lag behind the hosted service.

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

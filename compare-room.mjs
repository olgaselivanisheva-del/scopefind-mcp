// Scopefind | Node.js 20+ | no dependencies or API keys.
// node compare-room.mjs [whole-square-feet] [views] [--smoke]
// Sends a synthetic brief to Scopefind. No personal data, outreach or bookings.
// Normal runs use the github_mcp campaign. Use --smoke for validation.
const args=process.argv.slice(2)
const [area='150',views='3',...extra]=args.filter(v=>v!=='--smoke')
if(extra.length || !/^[1-9]\d{0,5}$/.test(area) || !/^[1-9]\d?$/.test(views))
  throw new Error('Try node compare-room.mjs 150 3')
const endpoint='https://scopefind-pilot.up.railway.app/mcp?utm_campaign=github_mcp'
const headers={'Content-Type':'application/json','Accept':'application/json, text/event-stream'}
if(args.includes('--smoke'))headers['X-Scopefind-Source']='smoke'
let id=0
async function rpc(method,params,notify=false) {
  const request={jsonrpc:'2.0',method,params}
  if(!notify)request.id=++id
  const r=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify(request),signal:AbortSignal.timeout(20000),redirect:'error'})
  if(!r.ok)throw new Error('Scopefind HTTP '+r.status)
  if(notify)return
  const body=await r.json()
  if(body.error || body.id!==id || body.result?.isError)throw new Error(body.error?.message||'MCP request failed')
  return body.result
}
const info=await rpc('initialize',{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'scopefind-room-example',version:'1.0.0'}})
headers['MCP-Protocol-Version']=info.protocolVersion
await rpc('notifications/initialized',{},true)
const list=await rpc('tools/list',{})
if(!list.tools.find(t=>t.name==='search_text')?.annotations?.readOnlyHint)throw new Error('Read-only search unavailable')
const query='Kitchen rendering '+area+' sq ft 1 room '+views+' views white label for a US design studio'
const result=await rpc('tools/call',{name:'search_text',arguments:{query}})
const data=JSON.parse(result.content[0].text)
const source=o=>o.evidence?.source||o.source||o.profileURL
console.log(JSON.stringify({
  query,version:info.serverInfo.version,operator:'Oakfold Studio operates Scopefind and is included in the directory.',
  status:data.status,question:data.question,assumptions:data.assumptions,
  packages:(data.results||[]).map(({offer:o,missing})=>({provider:o.provider,USD:o.usd,details:o.details,missing,source:source(o),profile:o.profileURL,review:o.reviewURL})),
  referenceRateCount:data.estimates?.length,quoteOnlyCount:data.inquiryCount,
  referenceExamples:(data.estimates||[]).slice(0,3).map(o=>({provider:o.provider,referenceUSD:o.usd,basis:o.scope,source:source(o)})),
  selection:'First three reference rates in directory order for inspection only. No ranking or recommendation.',
  compare:data.directory||'https://scopefind-pilot.up.railway.app/services/interior-rendering',
  searchRef:data.searchRef,
  caution:'Reference rates may be per view. Check scope, inputs, current fees, rights and availability directly. Do not book automatically.'
},null,2))


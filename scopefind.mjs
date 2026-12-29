// Node 20+. Read-only example using the public MCP endpoint.
const url = 'https://scopefind-pilot.up.railway.app/mcp'
let version = '2025-06-18', id = 0
async function rpc(method,params={},notify=false) {
 const response = await fetch(url,{method:'POST',signal:AbortSignal.timeout(20000),
  headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream','MCP-Protocol-Version':version,'X-Scopefind-Source':'example'},
  body:JSON.stringify({jsonrpc:'2.0',...notify?{}:{id:++id},method,params})})
 if (!response.ok) throw Error('HTTP '+response.status)
 if (notify) return
 const {result,error} = await response.json()
 if (error) throw Error(error.message)
 return result
}
const hello = await rpc('initialize',{protocolVersion:version,capabilities:{},clientInfo:{name:'scopefind-example',version:'1.0.0'}})
version=hello.protocolVersion
await rpc('notifications/initialized',{},true)
const {tools}=await rpc('tools/list')
const fields=tools.find(t=>t.name==='search_home_services').inputSchema.properties
const call=async(name,args)=>{
 const result=await rpc('tools/call',{name,arguments:args})
 if(result.isError) throw Error(result.content[0].text)
 return JSON.parse(result.content[0].text)
}
// node scopefind.mjs FL dryer   or   node scopefind.mjs TX plumbing
const state=(process.argv[2]||'FL').toUpperCase()
const key=process.argv.slice(3).join(' ').trim().toLowerCase()||'dryer'
const field=['trade','service'].find(k=>fields[k]?.enum?.includes(key))
if(!fields.state.enum.includes(state)||!field) throw Error('Use a state code and a key from /prices.json, or the plumbing trade')
const local=await call('search_home_services',{state,[field]:key,fiveChecks:true})
if (!Array.isArray(local.offers)) throw Error(local.question || 'Check service and state')
console.log({state,[field]:key,count:local.count,notice:local.count?'Compare scope and area before fees.':'No matching listing. Ask about another area or service.'})
for(const o of local.offers.slice(0,5)) console.log({
  provider:o.provider, areas:o.areas, job:o.scope, usd:o.usd, unit:o.feeUnit,
  duration:o.duration, terms:o.terms, extras:o.extraFees, source:o.source, reviewBy:o.reviewBy
})
// Separate demonstration. No budget cap or preferred provider.
const matches=await call('search_text',{query:'Three renders for a 150 sq ft kitchen for my US design studio. White label.'})
console.log({status:matches.status,assumptions:matches.assumptions,startingRates:matches.estimates.length,inquiryOnly:matches.inquiryCount})
for(const {offer:o,missing} of matches.results) console.log({
  provider:o.provider,relationship:o.relationship,usd:o.usd,views:o.views,
  rounds:o.revisionRounds,includes:o.includes,missing,source:o.source,availability:o.availability
})

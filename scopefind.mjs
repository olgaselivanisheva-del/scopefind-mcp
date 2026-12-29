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
// node scopefind.mjs FL dryer --area "Boca Raton"
const state=(process.argv[2]||'FL').toUpperCase()
const args=process.argv.slice(3)
const sep=args.indexOf('--area')
const key=args.slice(0,sep<0?args.length:sep).join(' ').trim().toLowerCase()||'dryer'
const area=sep<0?'':args.slice(sep+1).join(' ').trim()
if(sep>=0&&(area.length<2||area.length>64)) throw Error('Provide a city or listed area after --area')
const field=['trade','service'].find(k=>fields[k]?.enum?.includes(key))
if(!fields.state.enum.includes(state)||!field) throw Error('Use a state code and a key from /prices.json, or the plumbing trade')
const query={state,[field]:key,fiveChecks:true}
const all=await call('search_home_services',query)
const listedAreas=[...new Set(all.offers.flatMap(o=>o.areas))].sort()
console.log({state,[field]:key,listedAreas})
const local=area?await call('search_home_services',{...query,area}):all
console.log({area,count:local.count,notice:local.count?'Confirm address and scope with provider.':'No exact listing. Do not infer city coverage from a region.'})
for(const o of local.offers.slice(0,5)) console.log({
  provider:o.provider, areas:o.areas, job:o.scope, usd:o.usd, unit:o.feeUnit,
  duration:o.duration, terms:o.terms, extras:o.extraFees, source:o.source, reviewBy:o.reviewBy
})
// With no arguments, also run the separate rendering example.
if(process.argv.length===2) {
const matches=await call('search_text',{query:'Three renders for a 150 sq ft kitchen for my US design studio. White label.'})
console.log({status:matches.status,assumptions:matches.assumptions,startingRates:matches.estimates.length,inquiryOnly:matches.inquiryCount})
for(const {offer:o,missing} of matches.results) console.log({
  provider:o.provider,relationship:o.relationship,usd:o.usd,views:o.views,
  rounds:o.revisionRounds,includes:o.includes,missing,source:o.source,availability:o.availability
})
}

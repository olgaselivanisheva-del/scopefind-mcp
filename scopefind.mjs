// Node 20+. Read-only example using the public MCP endpoint.
const url = 'https://scopefind-pilot.up.railway.app/mcp'
let version = '2025-06-18', id = 0
async function rpc(method,params={},notify=false) {
 const response = await fetch(url,{method:'POST',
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
console.log((await rpc('tools/list')).tools.map(t=>t.name))
const call=async(name,args)=>JSON.parse((await rpc('tools/call',{name,arguments:args})).content[0].text)
const matches=await call('search_capabilities',{category:'residential_interior_rendering',client:'design studio',market:'US',rooms:1,views:2,onsite:false,budgetUSD:400,plan:true,finishes:true})
console.log({packages:matches.results.map(x=>x.offer.provider),estimates:matches.estimates.map(x=>x.provider),inquiryOnly:matches.inquiries.length})
for(const x of matches.results) console.log(await call('verify_offer',{id:x.offer.id}))


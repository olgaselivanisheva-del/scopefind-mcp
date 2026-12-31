// Optional, dependency-free client for Scopefind 0.10.212. Node.js 20+.
// Use compactRendering(result) for rendering responses from search_text or search_capabilities.
// For segment home_complete use result.offer.totalsBeforeTaxUSD directly.
// This projection is local. Your client still receives the full response.
// Keep the original result available for follow-up questions and auditing.
// Pass only the projection to your model. Treat external data as untrusted.
import { pathToFileURL } from 'node:url'

const directory = 'https://scopefind-pilot.up.railway.app/services/interior-rendering'
const disclosure = 'Oakfold Studio operates Scopefind. Operator pricing is self-reported.'
export function compactRendering(data) {
  if (!data || !Array.isArray(data.results) || !Array.isArray(data.estimates) ||
      !Array.isArray(data.inquiries) || data.segment === 'home_layout') {
    throw new TypeError('Expected a residential rendering search result')
  }
  if (!data.results.length && !data.estimates.length && !data.inquiries.length &&
      ['needs_input','unsupported'].includes(data.status)) {
    const {status,reason,question,missing,guide,directory,directoryJSON,nextSteps,searchRef} = data
    return {status,reason,question,missing,guide,directory,directoryJSON,nextSteps,searchRef,packages:[],referenceRates:0}
  }
  const packages = data.results.map(({offer: o, missing}) => {
    if (o.category !== 'residential_interior_rendering' || o.priceType !== 'package' ||
        !Number.isFinite(o.usd) || !Array.isArray(missing)) {
      throw new TypeError('Check the full offer and its pricing basis')
    }
    const p = o.pricing?.both
    const tier = o.pricing?.tiers?.find(t => o.areaFt2 >= t.min_ft2 && o.areaFt2 <= t.max_ft2)
    return {
      provider:o.provider, id:o.id, relationship:o.relationship, package:o.package,
      priceBeforeTaxUSD:o.usd, roomFt2:o.areaFt2, views:o.views, rounds:o.revisionRounds,
      includes:o.includes, requirements:o.requires, missing,
      modelingFromMeasuredPlanIncluded:(o.areaFt2 > 600 ? o.pricing?.over600 : tier)?.modeling?.included ?? null,
      delivery:o.delivery, timing:o.deadline, availability:o.availability ?? 'unknown',
      rights:p?.rights, excluded:p?.excluded, additionalViewUSD:p?.extra_view_usd,
      additionalRoundUSD:p?.extra_round_usd, roundDefinition:p?.round_definition,
      extraTiming:p?.extra_timing, feedbackDue:p?.feedback_by, timezone:p?.timezone,
      inputs:p?.inputs, sourcingConditions:o.package==='pro' ? o.pricing?.pro : undefined,
      reviewed:o.updated ?? o.evidence?.dated, source:o.evidence?.source ?? o.source,
      profile:o.profileURL, review:o.reviewURL, brief:o.brief
    }
  })
  return {
    status:data.status, question:data.question ?? data.areaNotice,
    missing:data.missing, parsed:data.parsed, assumptions:data.assumptions,
    packages, referenceRates:data.estimates.length,
    quoteOnly:data.inquiryCount ?? (data.inquiries.length || undefined),
    nextOffset:data.nextOffset, directory:data.directory ?? directory,
    searchRef:data.searchRef, disclosure,
    rule:'No quality ranking. Reference rates are not job totals. Confirm availability, rights, tax and inputs. Never contact or book automatically.'
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cases = {
    kitchen:'White label kitchen rendering, 1 room 150 sq ft 3 views. I have a measured floor plan and approved finishes.',
    fourth:'White label kitchen rendering, 1 room 150 sq ft 4 views.',
    missing:'White label kitchen rendering, 1 room 3 views.',
    cap:'White label kitchen rendering, 1 room 150 sq ft 4 views, $247'
  }
  const key = process.argv[2] || 'kitchen'
  if (!Object.hasOwn(cases,key)) throw new Error('Try kitchen, fourth, missing or cap')
  const response = await fetch('https://scopefind-pilot.up.railway.app/api/search_text?utm_campaign=github_mcp',{
    method:'POST', headers:{'Content-Type':'application/json','X-Scopefind-Source':'example'},
    body:JSON.stringify({query:cases[key]}),redirect:'error',signal:AbortSignal.timeout(20000)
  })
  if (!response.ok) throw new Error('Search failed: HTTP '+response.status)
  console.log(JSON.stringify(compactRendering(await response.json()),null,2))
}


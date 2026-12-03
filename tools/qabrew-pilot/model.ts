export const profiles = ['desktop','mobile'] as const
export const cases = {
 'SU-01':['Signup','Create a demo account','Account saved'],
 'BK-01':['Required booking field','Submit an empty booking','Required field prevents saving'],
 'BK-02':['Booking confirmation','Submit a valid booking','Booking saved'],
 'CO-01':['Mock checkout','Buy two C$12 items','Order saved for C$24'],
 'CO-02':['Receipt email','Receive a receipt','Email received']
} as const
export type Id = keyof typeof cases
export type Outcome = 'pass'|'fail'|'blocked'|'retry/flaky'
export function classify(states:string[]):Outcome {
 if (!states.length || states.at(-1)==='skipped' || states.at(-1)==='interrupted') return 'blocked'
 if(states.at(-1)==='passed') return states.length===1?'pass':'retry/flaky'
 return states.at(-1)==='failed'||states.at(-1)==='timedOut'?'fail':'blocked'
}
export const observations = ['Account saved','Required field prevents saving','Booking saved','Booking unavailable','Order saved for C$24'] as const
export function observed(value:unknown){return observations.find(x=>x===value) ?? null}
export function review(value:unknown){
 const v=value as {humanVerified?:boolean,severity?:string}|null
 return v?.humanVerified===true && ['critical flow blocked','degraded with workaround','cosmetic'].includes(v.severity??'') ? v.severity : undefined
}
export function verdict(before:Outcome,after:Outcome|undefined){
 if(before!=='fail')return 'inconclusive'
 return after==='pass'?'fixed':after==='fail'?'still failing':'inconclusive'
}
export function editDraft(id:Id, reviewed:boolean, candidate:unknown){
 const original=cases[id][0]
 const v=candidate as Record<string,unknown>|null
 // Exact approved wording bounds the offline editor to an editorial change.
 return reviewed && v && Object.keys(v).sort().join(',')==='findingId,title' && v.findingId===id && v.title===original+' check' ? v.title : original
}

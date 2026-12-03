import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {cases,profiles,observed,review,verdict,type Id,type Outcome} from './model.ts'
type Row={caseId:Id;profile:string;outcome:Outcome;attempts:number;observed:unknown}
function read(dir:string):Row[]{return JSON.parse(readFileSync(dir+'/record.json','utf8')).results}
export function format(rows:Row[],baseline?:Row[],reviews:Record<string,unknown>={}){
 const lines=['# QABrew · synthetic functional QA','', 'Private review copy. Local fixture only. Desktop Chromium and mobile Chromium emulation. Physical devices, iOS Safari, live payments and mail delivery are outside coverage.','',
 '## Findings','']
 const matrix:string[]=[]
 for(const id of Object.keys(cases) as Id[]){
 const group=rows.filter(r=>r.caseId===id)
 if(!group.length)continue
 const issue=group.some(r=>r.outcome==='fail'), severity=issue?review(reviews[id]):undefined
 if(issue)lines.push('### '+id+' · '+cases[id][0],'',severity?'Human verified · '+severity:'Unconfirmed observation · human review pending','', 'Step: '+cases[id][1]+'. Expected: '+cases[id][2]+'.',id==='BK-02'?'Potential impact: a visitor may leave without a booking confirmation.':'Impact pending operator review.','')
 for(const profile of profiles){
 const r=group.find(r=>r.profile===profile),o=r?.outcome
 const outcome=o && ['pass','fail','blocked','retry/flaky'].includes(o)?o:'blocked'
 const obs=observed(r?.observed)??'No recorded observation'
 const before=baseline?.find(b=>b.caseId===id&&b.profile===profile)
 matrix.push('| '+[id,profile,outcome,obs,baseline?(before?before.outcome+' → '+verdict(before.outcome,outcome):'inconclusive'):'—'].join(' | ')+' |')
 }}
 if(!rows.some(r=>r.outcome==='fail'))lines.push('No failing case in this run.','')
 if(!rows.some(r=>review(reviews[r.caseId])&&r.outcome==='fail'))lines.push('Verified issues: none signed off.','')
 return [...lines,'## Recorded coverage','','| Case | Chromium profile | Outcome | Recorded observation | Scoped retest |','|---|---|---|---|---|',...matrix,'',rows.some(r=>r.caseId==='CO-02')?'CO-02 blocked by design: no email transport.':'Only the selected case was scheduled. Other flows were not retested.',''].join('\n')
}
export function render(dir:string){
 const base=existsSync(dir+'/baseline')?readFileSync(dir+'/baseline','utf8'):undefined
 const reviews=existsSync(dir+'/human-review.json')?JSON.parse(readFileSync(dir+'/human-review.json','utf8')):{}
 writeFileSync(dir+'/report.md',format(read(dir),base?read(base):undefined,reviews))
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)render(readFileSync('.runs/latest','utf8'))

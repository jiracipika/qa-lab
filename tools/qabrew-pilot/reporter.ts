import type {Reporter,TestCase,TestResult} from '@playwright/test/reporter'
import {copyFileSync,writeFileSync} from 'node:fs'
import {cases,classify,profiles,observed,type Id} from './model.ts'
export default class PilotReporter implements Reporter{
 attempts=new Map<string,TestResult[]>()
 onTestEnd(t:TestCase,r:TestResult){
 const key=t.parent.project()?.name+'/'+t.title
 this.attempts.set(key,[...(this.attempts.get(key)??[]),r])
 }
 onEnd(){
 const dir=process.env.RUN_DIR!
 const ids=process.env.VARIANT==='retest'?['BK-02'] as Id[]:Object.keys(cases) as Id[]
 const results=profiles.flatMap(profile=>ids.map(caseId=>{
 const attempts=this.attempts.get(profile+'/'+caseId)??[],last=attempts.at(-1)
 const evidenceRefs:string[]=[]
 const shot=last?.attachments.find(a=>a.name==='booking-state')
 if(shot){const ref=profile+'-booking.png';if(shot.path)copyFileSync(shot.path,dir+'/'+ref);else if(shot.body)writeFileSync(dir+'/'+ref,shot.body);if(shot.path||shot.body)evidenceRefs.push(ref)}
 return {profile,caseId,scenario:cases[caseId][0],outcome:last?.errors.some(e=>/browserType\.launch|Executable doesn't exist/.test(e.message??''))?'blocked':classify(attempts.map(a=>a.status)),attempts:attempts.filter(a=>a.status!=='skipped').length,expected:cases[caseId][2],observed:observed(last?.attachments.find(a=>a.name==='observed')?.body?.toString()),evidenceRefs,reviewStatus:'pending'}
 }))
 writeFileSync(dir+'/record.json',JSON.stringify({runId:dir.split('/').at(-1),startedAt:process.env.STARTED_AT,targetLabel:'Synthetic localhost fixture',appVersion:'0.1.0/'+process.env.VARIANT,results},null,2))
 }}

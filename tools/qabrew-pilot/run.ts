import {spawnSync} from 'node:child_process'
import {mkdirSync,writeFileSync,readFileSync,existsSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {render} from './report.ts'
const variant=process.argv[2]
if(!['fixed','broken','retest'].includes(variant))throw Error('Unknown fixture variant')
const baseline=variant==='retest'?readFileSync('.runs/latest-broken','utf8'):undefined
const started=new Date().toISOString(),dir='.runs/'+variant+'-'+randomUUID()
mkdirSync(dir,{recursive:true})
const args=['node_modules/@playwright/test/cli.js','test']
if(variant==='retest')args.push('--grep','^.*BK-02$')
const run=spawnSync(process.execPath,args,{stdio:'inherit',env:{...process.env,RUN_DIR:dir,STARTED_AT:started,VARIANT:variant}})
if(!existsSync(dir+'/record.json'))throw Error('No completed run record')
if(baseline)writeFileSync(dir+'/baseline',baseline)
render(dir)
writeFileSync('.runs/latest',dir)
if(variant==='broken')writeFileSync('.runs/latest-broken',dir)
console.log(dir+'/report.md')
process.exitCode=run.status??1

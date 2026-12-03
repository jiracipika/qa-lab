import test from 'node:test'
import assert from 'node:assert/strict'
import {classify,review,editDraft,verdict} from './model.ts'
import {format} from './report.ts'
test('result classification',()=>{for(const s of [[],['skipped'],['interrupted']])assert.equal(classify(s),'blocked');assert.equal(classify(['failed','passed']),'retry/flaky');assert.equal(classify(['failed']),'fail')})
test('explicit human severity',()=>{assert.equal(review({severity:'cosmetic'}),undefined);assert.equal(review({humanVerified:true,severity:'cosmetic'}),'cosmetic')})
test('untrusted report text and draft claims',()=>{const marker='Synthetic Customer / token=SECRET_MARKER';const report=format([{caseId:'BK-02',profile:'desktop',outcome:'fail',attempts:1,observed:marker}]);assert.ok(!report.includes(marker));assert.match(report,/mobile \| blocked/);assert.match(report,/human review pending/);assert.equal(editDraft('BK-02',true,{findingId:'XX',title:marker}),'Booking confirmation');assert.equal(editDraft('BK-02',true,{findingId:'BK-02',title:'Booking confirmation check',cause:marker}),'Booking confirmation')})
test('retest requires failing baseline and passing replay',()=>{assert.equal(verdict('fail',undefined),'inconclusive');assert.equal(verdict('fail','pass'),'fixed');assert.equal(verdict('fail','fail'),'still failing')})

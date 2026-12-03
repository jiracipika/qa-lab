import {test,expect,type Page,type TestInfo} from '@playwright/test'
import {observed} from '../model.ts'
test.beforeEach(async({context,page})=>{
 await context.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:43981'?route.continue():route.abort())
 await page.goto('/')
})
async function record(info:TestInfo,value:unknown){
 const safe=observed(value)
 if(safe)await info.attach('observed',{body:safe,contentType:'text/plain'})
}
async function persisted(page:Page,info:TestInfo,expected:string){
 const status=page.getByRole('status')
 const value=await status.textContent()
 if(value==='Booking unavailable'){
 await record(info,value);await info.attach('booking-state',{body:await status.screenshot(),contentType:'image/png'})
 }
 await expect(status).toHaveText(expected)
 await page.reload()
 await expect(status).toHaveText(expected)
 await record(info,expected)
}
test('SU-01',async({page},info)=>{
 await page.getByLabel('Demo email').fill('pilot@example.invalid')
 await page.getByRole('button',{name:'Create account'}).click()
 await persisted(page,info,'Account saved')
})
test('BK-01',async({page},info)=>{
 await page.getByRole('button',{name:'Request booking'}).click()
 await expect(page.getByLabel('Booking request')).toBeFocused()
 expect(await page.getByLabel('Booking request').evaluate((e:HTMLInputElement)=>e.validity.valueMissing)).toBe(true)
 await page.reload();await expect(page.getByRole('status')).toBeEmpty()
 await record(info,'Required field prevents saving')
})
test('BK-02',async({page},info)=>{
 await page.getByLabel('Booking request').fill('Synthetic consultation')
 await page.getByRole('button',{name:'Request booking'}).click()
 await persisted(page,info,'Booking saved')
})
test('CO-01',async({page},info)=>{
 const add=page.getByRole('button',{name:'Add notebook'})
 await add.click();await expect(page.getByText('Cart total C$12')).toBeVisible()
 await add.click();await expect(page.getByText('Cart total C$24')).toBeVisible()
 await page.getByRole('button',{name:'Mock purchase'}).click()
 await persisted(page,info,'Order saved for C$24')
})
test.skip('CO-02',async()=>{/* No mail transport in this fixture. */})

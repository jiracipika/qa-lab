import {defineConfig,devices} from '@playwright/test'
export default defineConfig({testDir:'./browser',workers:1,retries:0,timeout:12000,expect:{timeout:2000},
 reporter:[['./reporter.ts']],outputDir:process.env.RUN_DIR+'/internal',
 use:{baseURL:'http://127.0.0.1:43981',serviceWorkers:'block',trace:process.env.LOCAL_TRACE==='1'?'retain-on-failure':'off',launchOptions:{executablePath:process.env.CHROMIUM_PATH}},
 projects:[{name:'desktop',use:{browserName:'chromium',viewport:{width:1280,height:800}}},{name:'mobile',use:{...devices['Pixel 7'],browserName:'chromium'}}],
 webServer:{command:'node fixture.ts',url:'http://127.0.0.1:43981',reuseExistingServer:false,timeout:10000}})

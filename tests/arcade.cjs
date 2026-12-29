// Run after npm install and npx playwright install chromium
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.WT_CHROME||undefined})
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  const page=await ctx.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
  const url=pathToFileURL(resolve('dist/Wondertrail.html')).href
  page.setDefaultTimeout(5000)
  await page.goto(url)
  // Simulate the two-store IndexedDB schema on a device upgrading from 4.1.
  await page.evaluate(async()=>{
   const req=indexedDB.open(reportDatabase,1)
   req.onupgradeneeded=()=>{
    const db=req.result
    db.createObjectStore('results',{keyPath:['slot','band','game']}).createIndex('player',['slot','band'])
    db.createObjectStore('achievements',{keyPath:'slot'})
   }
   await new Promise((yes,no)=>{req.onsuccess=()=>{req.result.close();yes()};req.onerror=()=>no(req.error)})
  })
  await page.locator('.ageInput input').fill('7')
  await page.locator('.stretch').click()
  await page.locator('.nickname input').fill('Maple')
  await page.locator('.stretch').click()
  await page.locator('.arcLink').tap()
  await page.waitForFunction(()=>document.querySelector('.dbState')?.textContent.includes('ready'))
  assert.equal(await page.locator('.arcCard').count(),6)
  const out=process.env.WT_ARCADE_SHOTS
  async function snap(name){
   if(!out)return
   fs.mkdirSync(out,{recursive:true})
   await page.evaluate(()=>document.fonts.ready)
   await page.screenshot({path:resolve(out,name+'.png'),animations:'disabled',fullPage:true})
  }
  await snap('arcade-menu')
  await page.locator('.arcCard').first().tap()
  assert.equal(await page.locator('.levels button:disabled').count(),2)
  for(let g=0;g<6;g++){
    const count=(await page.locator('.rallyStars').innerText()).length
    const lanes=page.locator('.raceGate')
    const choices=(await lanes.allTextContents()).map(Number)
    assert.equal(new Set(choices).size,3)
    if(!g)await lanes.nth(choices.findIndex(n=>n!==count)).tap()
    await lanes.nth(choices.indexOf(count)).tap()
    await page.locator('.miniNext').tap()
  }
  await page.waitForSelector('.finish')
  await page.reload()
  const scores=await page.evaluate(async()=>{
    await lastIndex
    const db=await recordStore()
    return [db.version,player().nick,player().stars,openRank('rally'),(await arcadeRecords(0,1))['1-rally-0'].best,indexed]
  })
  assert.deepEqual(scores,[2,'Maple',1,1,5,true])
  for(const id of ['rally','balloons','bee','orbit','safari','cafe']){
   await page.evaluate(id=>start(id,id==='rally'?1:0),id)
   await snap(id)
  }
  for(const width of [320,390,768]){
    await page.setViewportSize({width,height:780})
    await page.evaluate(()=>{
      for(const big of [true,false]){
       data.big=big
       arcadeHome()
       if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Arcade too wide')
       for(const id of arcadeIds)for(let l=0;l<3;l++){
        start(id,l)
        if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Too wide '+id+' '+l)
        let moves=0
        while(!document.querySelector('.finish')&&moves++<120){
         const next=document.querySelector('.miniNext')
         if(next){next.click();continue}
         document.querySelector('.moveHint').click()
         const node=document.querySelector('.miniBoard .guided')
         if(!node||node.disabled)throw Error('No playable hint: '+id)
         node.click()
        }
        if(!document.querySelector('.finish'))throw Error('Unfinished '+id)
        const k=pathIndex+'-'+id+'-'+l
        if(!player().arcade[k]||player().arcade[k].best!==(k==='1-rally-0'?5:0))throw Error('Incorrect best '+k)
       }
      }
    })
  }
  await page.reload()
  await page.evaluate(async()=>{
    await lastIndex
    if(!indexed||Object.keys(await arcadeRecords(0,1)).length!==18)throw Error('Index failed')
    const saved=archiveProfile(player()),backup=decodeProfile(saved)
    if(backup.arcade['1-rally-0'].best!==5)throw Error('Backup lost best')
    const tamper=JSON.parse(saved);tamper.player.arcade['1-rally-0'].best=70
    let rejected=false
    try{decodeProfile(JSON.stringify(tamper))}catch{rejected=true}
    if(!rejected)throw Error('Accepted bad score')
    const before=localStorage.getItem(key)
    startGuest(1,'en');start('rally',0)
    for(let i=0;i<6;i++){
      document.querySelector('.moveHint').click();document.querySelector('.guided').click();document.querySelector('.miniNext').click()
    }
    if(localStorage.getItem(key)!==before||Object.values(await arcadeRecords(0,1))[0].best!==0)throw Error('Guest isolation')
  })
  await page.reload()
  await page.evaluate(async()=>{
    await lastIndex
    if((await arcadeRecords(0,1))['1-rally-0'].best!==5)throw Error('Guest changed scores')
    family()
  })
  await page.getByRole('button',{name:'Delete this profile'}).click()
  await page.getByLabel('Confirm nickname').fill('Maple')
  await page.getByRole('button',{name:'Delete this profile'}).click()
  await page.waitForSelector('.ageInput')
  assert.equal(await page.evaluate(async()=>{
    await lastIndex
    const db=await recordStore()
    return await new Promise((yes,no)=>{const q=db.transaction('arcade').objectStore('arcade').count();q.onsuccess=()=>yes(q.result);q.onerror=()=>no(q.error)})
  }),0)
  assert.deepEqual(errors,[])
  console.log('108 guided rounds, touch race, 4.1 database migration, unlocks, export validation, guest isolation and deletion passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

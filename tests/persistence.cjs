const {chromium}=require('playwright')
const fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(path.resolve('dist/Wondertrail.html')).href
;(async()=>{
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'wondertrail-qa-'))
 let ctx
 const open=async()=>{
    ctx=await chromium.launchPersistentContext(profile,{executablePath:process.env.WT_CHROME||undefined})
    const p=ctx.pages()[0]
    await ctx.setOffline(true)
    await p.goto(url)
    return p
 }
 try{
    const first=await open()
    await first.locator('.ageInput input').fill('7')
    await first.locator('.stretch').click()
    await first.locator('.nickname input').fill('Fern')
    await first.locator('.stretch').click()
    const before=await first.evaluate(async()=>{
      const canvas=document.createElement('canvas')
      canvas.width=80;canvas.height=80
      const ctx=canvas.getContext('2d')
      ctx.fillStyle='#ff9260';ctx.fillRect(10,10,50,50)
      player().gallery.push(canvas.toDataURL('image/png'))
      player().written={en:1};player().roads=[0,2,0,0,0,0]
      player().favourites=['rally'];player().missions=[7]
      start('rally',0)
      for(let i=0;i<6;i++){
        const n=document.querySelector('.rallyStars').textContent.length
        Array.from(document.querySelectorAll('.raceGate')).find(b=>Number(b.textContent)===n).click()
        document.querySelector('.miniNext').click()
      }
      await lastIndex
      if(!indexed)throw Error('No local index')
      return player().gallery[0]
    })
    await ctx.close()
    const next=await open()
    const info=await next.evaluate(async()=>{
       await lastIndex
       const r=await arcadeRecords(0,1),p=player()
       return [indexed,p.nick,p.stars,p.gallery[0],p.roads,p.written,p.missions,p.favourites,openRank('rally'),r['1-rally-0'].best]
    })
    assert.deepEqual(info,[true,'Fern',1,before,[0,2,0,0,0,0],{en:1},[7],['rally'],1,6])
    await next.evaluate(async()=>{
       const p=player()
       data.players[1]={...blank(),nick:'Oak',age:7,avatar:1}
       applyPlayer(1);await lastIndex
       if(Object.keys(await arcadeRecords(1,1)).length||player().gallery.length)throw Error('Cross-profile data')
       applyPlayer(0);await lastIndex
       if((await arcadeRecords(0,1))['1-rally-0'].best!==6)throw Error('Lost score')
       const copy=decodeProfile(archiveProfile(p))
       if(copy.arcade['1-rally-0'].best!==6||copy.gallery[0]!==p.gallery[0])throw Error('Backup data incomplete')
    })
    console.log('Offline browser restart preserved local player, artwork, unlocks, writing, stages, missions, favourites and racing best. Second profile isolated.')
 } finally {
    if(ctx)await ctx.close()
    fs.rmSync(profile,{recursive:true,force:true})
 }
})().catch(e=>{console.error(e);process.exitCode=1})

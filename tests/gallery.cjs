const {chromium}=require('playwright'), fs=require('node:fs'), path=require('node:path'), {pathToFileURL}=require('node:url')
const output='docs/screens'
fs.mkdirSync(output,{recursive:true})
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.WT_CHROME||undefined})
 try {
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  const canvas=await browser.newPage(), issues=[], images={}, sections=[]
  p.on('pageerror',e=>issues.push(e.message))
  p.on('request',r=>{if(/^https?:/.test(r.url()))issues.push(r.url())})
  await p.addInitScript(()=>{let t=4321; Math.random=()=>((t=Math.imul(1664525,t)+1013904223)>>>0)/4294967296})
  await p.goto(pathToFileURL(path.resolve('dist/Wondertrail.html')).href)
  const shot=async(id,label,command)=>{
    if(command)await p.evaluate(command)
    await p.evaluate(()=>document.fonts.ready)
    if(!await p.locator('body').innerText()||images[id])throw Error(id)
    images[id]={label,img:(await p.screenshot({animations:'disabled'})).toString('base64')}
  }
  const sheet=async(id,title,keys)=>{
    const arr=keys.split(' ').map(k=>images[k]),labels=arr.map(x=>x.label)
    const webp=await canvas.evaluate(async data=>{
      const c=document.createElement('canvas')
      c.width=1234;c.height=876
      const ctx=c.getContext('2d')
      ctx.fillStyle='#d8ebe8';ctx.fillRect(0,0,c.width,c.height)
      for(const [i,img] of data.entries()){
        const src=new Image();src.src='data:image/png;base64,'+img;await src.decode()
        const x=16+i*406
        ctx.save();ctx.beginPath();ctx.roundRect(x,16,390,844,22);ctx.clip();ctx.drawImage(src,x,16);ctx.restore()
      }
      return c.toDataURL('image/webp',.91).split(',')[1]
    },arr.map(x=>x.img))
    fs.writeFileSync(output+'/'+id+'.webp',Buffer.from(webp,'base64'))
    sections.push('### '+title+'\n\n!['+labels.join(' · ')+'](screens/'+id+'.webp)\n\n'+labels.join(' &nbsp; / &nbsp; '))
  }
  await shot('age','Age selection')
  await p.locator('.guestEntry').click()
  await shot('quick','Quick play')
  await p.reload()
  await p.locator('.ageInput input').fill('7')
  await p.locator('.stretch').click()
  await shot('name','Nickname')
  await sheet('start','Jump in or save progress','age quick name')
  await p.evaluate(()=>{
    for(let i=0;i<6;i++){
     const age=[4,7,10,15,32,66][i]
     data.players[i]={...blank(),age,avatar:i,nick:['Luna','Milo','Noor','Kit','Alex','Rose'][i],primary:'en',prefs:{...ageDefaults(age),sound:false,narrate:false},roads:[0,0,0,0,0,0]}
     applyPlayer(i)
    }
  })
  for(let i=0;i<6;i++)await shot('home'+i,await p.evaluate(i=>titles[i],i),'applyPlayer('+i+')')
  await sheet('young','First games for ages 3–5, 6–8 and 9–12','home0 home1 home2')
  await sheet('older','Trails for teens, adults and older learners','home3 home4 home5')
  const tours=[
   ['guide','Follow a trail or choose freely',[
    ['road','Learning path','applyPlayer(1);roadMap()'],['path','Medium stages','player().roads[1]=12;roadMap(1)'],['shelf','Game shelf','library()']]],
   ['books','Learn something and check what you remember',[
    ['learn','Learn','applyPlayer(2);learn()'],['read','Reading card','reader(notesForPlayer()[0],learn)'],['study','Worked example','start("math",0)']]],
   ['travel','Plan a journey',[
    ['worlds','Destinations','worlds()'],['chapter','Chapter map','chapter(1)'],['cards','Postcards','worlds("Postcards")']]],
   ['stories','See where a choice leads',[
    ['storylist','Story shelf','worlds("Stories")'],['tale','Story','tale(1,0,home)'],['branch','Story choice','document.querySelector(".storyChoice").click()']]],
   ['together','Take turns or try an activity together',[
    ['friend','Play together','applyPlayer(1);together()'],['duo','Two players','document.querySelector("main button").click()'],['away','Together time','familyMission(2)']]],
   ['school','Letters, numbers and art',[
    ['abcclub','Picture alphabet','start("alphabet",0)'],['calc','Calculation lab','start("calculate",0)'],['book','Colouring book','start("paint",0)']]],
   ['speak','Practise a language',[
    ['languages','Choose a lesson','applyPlayer(3);player().learning="es";languageHub(home)'],['talk','Listen and repeat','conversation(terms(),0,home)'],['match','Word matching','matchWords(terms(),home)']]],
   ['scripts','Write in another script',[
    ['symbols','Letter selection','player().learning="ar";letters(home)'],['hindi','Hindi practice','player().learning="hi";writing("क",home)'],['japanese','Japanese practice','player().learning="ja";writing("あ",home)']]],
   ['notebook','Build handwriting confidence',[
    ['pens','Writing path','player().learning="ar";penPath(home)'],['pen','Writing lesson','penStep(0,home)'],['sent','Phrase builder','player().learning="es";phraseGame(terms(),home)']]],
   ['local','Home in three languages',[
    ['arabic','Arabic','applyPlayer(0);player().primary="ar";home()'],['urdu','Urdu','applyPlayer(1);player().primary="ur";home()'],['spanish','Spanish','applyPlayer(2);player().primary="es";home()']]],
   ['household','Profiles and local storage',[
    ['profiles','Players','applyPlayer(4);players()'],['preferences','Profile','profile()'],['backup','Family and data','family()']]],
   ['club','Explore the arcade',[
    ['menu','Kids’ arcade','data.players[1].primary="en";applyPlayer(1);arcadeHome()'],['startrace','Counting lap','start("rally",0)'],['steer','Correct lane','document.querySelector(".moveHint").click();document.querySelector(".guided").click()']]]
  ]
  for(const [id,title,arr] of tours){
    for(const args of arr)await shot(...args)
    await sheet(id,title,arr.map(a=>a[0]).join(' '))
  }
  const names=await p.evaluate(()=>Object.fromEntries(Object.keys(games).map(id=>[id,games[id][0]])))
  const collections=[
    ['speed','Race, count and follow directions','rally balloons bee',1],
    ['arcade','Spell in space, match a habitat and serve a fruit order','orbit safari cafe',1],
    ['make','Think with your hands','garden pizza settime',1],
    ['first','Find the right letter','trace alphabet abc',0],
    ['art','Mix, colour and reflect','blend paint mirror',0],
    ['compare','Notice a difference','rainbow size odd',0],
    ['small','Take the first steps in counting','count amount order',0],
    ['operations','Find more than one way to calculate','calculate buildsum math',1],
    ['numbers','Understand how numbers fit together','tables pyramid balance',1],
    ['unknowns','Solve for a missing value','missing sequence algebra',3],
    ['parts','Work with parts of a whole','fractions percent area',3],
    ['measures','Read quantities, prices and numerals','units money roman',4],
    ['see','Use visual clues','spot shapes jigsaw',1],
    ['steps','Plan the next move','sliding tower pour',4],
    ['observe','Remember the pattern','repeat echo memory',1],
    ['recall','Connect the clues','lights pairs trailmix',0],
    ['deduction','Think a few moves ahead','squares sudoku logic',5],
    ['english','Play with meaning and word order','sentences synonyms opposite',4],
    ['search','Look for words and hidden meanings','riddles wordsgrid words',3],
    ['history','Travel through history','years history timeline',4],
    ['earth','Explore the world','capitals geo flags',3],
    ['science','Make sense of everyday science','lab wildlife nature',1],
    ['technology','Understand the digital world','digital tech code',4],
    ['navigate','Find a route through language and space','language route space',3],
    ['time','Read a clock and plan your day','clock date life',5],
    ['problems','Solve practical challenges','basket project elements',4]
  ]
  const covered=new Set()
  for(const [id,title,list,band] of collections){
   await p.evaluate(i=>{player().primary='en';data.players[i].primary='en';applyPlayer(i)},band)
   for(const game of list.split(' ')){
    if(!names[game]||covered.has(game))throw Error(game)
    covered.add(game)
    await p.evaluate(game=>{
     const l=['pizza','garden','sudoku','settime','spot','rally','bee','safari','cafe'].includes(game)?1:0
     if(l){player().unlocks??={};player().unlocks[pathIndex+'-'+game]=1}
     start(game,l);document.querySelector('.skipStudy')?.click()
     if(game==='paint')paint('Butterfly')
     if(game==='garden'||game==='bee')document.querySelector('.moveHint').click()
     if(game==='pizza')for(let j=0;j<2;j++)document.querySelectorAll('.pizza g')[j].dispatchEvent(new MouseEvent('click'))
     if(game==='settime')for(let j=0;j<4;j++)document.querySelectorAll('.dialKeys button')[1].click()
     if(game==='cafe')document.querySelector('.scoop').click()
    },game)
    await shot(game,names[game])
   }
   await sheet(id,title,list)
  }
  if(covered.size!==Object.keys(names).length)throw Error('Incomplete game coverage')
  await p.evaluate(()=>{applyPlayer(1);start('garden',0);for(let j=0;j<60&&!document.querySelector('.finish');j++){document.querySelector('.moveHint').click();document.querySelector('.pipeTile.guided').click()}})
  await shot('result','Round summary')
  await shot('journal','Progress','journal()')
  await p.evaluate(()=>skillReport())
  await p.waitForSelector('.report .row')
  await shot('report','Skill report')
  await sheet('results','Look back at practice','result journal report')
  if(issues.length)throw Error(issues.join('\n'))
  fs.writeFileSync('docs/Gallery.md','# Inside Wondertrail\n\n'+Object.keys(images).length+' screens from the browser game, including all '+covered.size+' activities. Each row reads from left to right. Captures use sample players, example unlocks and a 390 × 844 viewport.\n\n[Return to the main guide](../README.md)\n\n'+sections.join('\n\n')+'\n')
  await p.setViewportSize({width:1560,height:700})
  await p.evaluate(async pics=>{
    const bg=landscape(1).innerHTML
    document.body.innerHTML='<style>body{margin:0!important;background:#def7f5}#banner{position:absolute;inset:0;overflow:hidden;direction:ltr;color:#123758;font-family:Barlow,sans-serif;background:linear-gradient(#bceafa,#fff3be)}#banner .sky{position:absolute;bottom:0;width:100%;height:100%;mask-image:linear-gradient(transparent 40%,black 49%)}#banner .sky svg{width:100%;height:100%}#banner .label{position:absolute;top:78px;left:70px}#banner .brand{font:600 103px/1.05 Fredoka,sans-serif;letter-spacing:-4px;color:#102e50;margin:18px 0 20px}#banner .copy{font-size:39px;font-weight:600;line-height:1.21}#banner .tag{display:inline-block;background:#0e6257;color:white;letter-spacing:3px;font:bold 21px Barlow,sans-serif;padding:12px 20px;border-radius:40px}#banner .screen{position:absolute;width:287px;border:8px solid white;box-shadow:0 15px 37px #0d35584d;border-radius:38px}#banner .fox{position:absolute;left:180px;bottom:9px;width:305px}</style><div id="banner"><div class="sky">'+bg+'</div><div class="label"><div class="tag">FREE &nbsp; / &nbsp; OFFLINE &nbsp; / &nbsp; OPEN SOURCE</div><div class="brand">Wondertrail</div><div class="copy">78 games. 30 languages.<br>One trail for every age.</div></div><div class="fox">'+svg(fox,'0 0 155 145')+'</div>'+pics.map((d,i)=>'<img class="screen" style="left:'+([680,1204,938][i])+'px;top:'+([78,78,39][i])+'px;transform:rotate('+[-6,6,0][i]+'deg)" src="data:image/png;base64,'+d+'">').join('')+'</div>'
    await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))
  },['trace','pizza','rally'].map(k=>images[k].img))
  await p.screenshot({path:output+'/cover.png'})
  console.log(Object.keys(images).length,'screens,',sections.length,'rows and one cover')
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

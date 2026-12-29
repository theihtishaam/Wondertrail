// The six short games are optional. Adding them never takes away a completed trail badge.

function arcadeLength(id,l){return id==='rally'?6:id==='balloons'?4+l:id==='cafe'||id==='bee'?4:5}
const kart=(paint)=>'<g stroke="#223c57" stroke-width="3"><rect x="13" y="24" rx="8" width="74" height="20" fill="#20334a"/><rect x="10" y="64" rx="8" width="80" height="23" fill="#20334a"/><rect x="21" y="5" width="58" height="90" rx="21" fill="'+paint+'"/><path d="M28 41Q50 29 72 41L68 54H32Z" fill="#bff6ff"/><path d="M34 72H66L72 82H28Z" fill="#365376"/><rect x="13" y="86" width="74" height="8" rx="3" fill="'+paint+'"/></g><path stroke="white" stroke-width="8" d="M50 7V30M50 56V69"/><g fill="#fff6b9"><circle cx="32" cy="21" r="6"/><circle cx="68" cy="21" r="6"/></g>'
objects.racer=kart('#ff7042')
objects.balloon='<path d="M50 60Q37 81 56 97" stroke="#2e5677" fill="none" stroke-width="3"/><path fill="#f55570" d="M50 60l-7 12h14Z"/><ellipse cx="50" cy="35" rx="29" ry="32" fill="#ff6179"/><path d="M33 28Q35 19 44 16" stroke="#ffe5ea" fill="none" stroke-width="7" stroke-linecap="round"/>'
objects.honey='<g stroke="#284565" stroke-width="3" fill="#f7fdff"><ellipse cx="38" cy="27" rx="16" ry="21" transform="rotate(-38 38 27)"/><ellipse cx="62" cy="27" rx="16" ry="21" transform="rotate(38 62 27)"/><ellipse cx="50" cy="58" rx="41" ry="29" fill="#ffcb3e"/></g><path d="M30 35Q21 57 30 80M48 31Q40 58 48 85" stroke="#293955" stroke-width="10" fill="none"/><circle cx="73" cy="50" r="4" fill="#193956"/><path d="M64 63q7 9 14 0" stroke="#193956" stroke-width="3" fill="none"/>'
function arcadeLink(back){
 return btn([badge('racer'),h('span',null,h('small',null,'6 mini games'),h('b',null,'Kids’ arcade')),icon('play')],()=>arcadeHome(back),'arcLink')
}
function arcadeHome(back=home){
 const slot=data.player,band=pathIndex,again=()=>arcadeHome(back)
 const grid=h('div',{class:'arcGrid'})
 const labels=arcadeIds.map((id,i)=>{
    const best=h('small',{class:'arcBest'},'Ready to play')
    grid.append(btn([badge(games[id][2]),h('b',null,gameName(id)),h('small',null,games[id][1]),best],()=>launch(id,again),'arcCard a'+i))
    return best
 })
 mount(page([bar('Kids’ arcade',back),h('main',{class:'arcMenu'},h('h2',null,'Pick a mini game'),h('small',null,'Play at your own pace. Get a hint whenever you like.'),grid,quickGuest?h('small',null,'Guest scores last until you leave.'):databaseStatus())]),back)
 arcadeRecords(slot,band).then(records=>{
    if(!grid.isConnected||data.player!==slot||pathIndex!==band)return
    arcadeIds.forEach((id,i)=>{
       const parts=range(3).map(l=>{
         const row=records[band+'-'+id+'-'+l]
         return row?roadLabels[l]+' '+row.best+'/'+row.total:''
       }).filter(Boolean)
       if(parts.length)labels[i].textContent='Best · '+parts.join(' · ')
    })
 })
}
// Each round has one first try. Hints help learners finish but never boost accuracy.

function miniGame(render,ending){
 const id=active,l=level,count=arcadeLength(id,l)
 let index=0,score=0
 const frame=h('div',{class:'miniBoard '+id,dir:'ltr'}),tip=h('p',{class:'miniTip',role:"status"}),prompt=h('h2',{class:'miniPrompt',dir:"auto"}),progress=h('div',{class:'miniTrack',dir:"ltr"}),actions=h('div',{class:'tools miniActions'})
 const complete=()=>{
   const records=player().arcade??={},key=pathIndex+'-'+id+'-'+l,old=records[key]
   records[key]={best:Math.max(score,old?.best??0),total:count,plays:1+(old?.plays||0)}
   finish(ending(),score,count)
 }
 function draw(){
   let clean=true,done=false,help=()=>{}
   const round=index
   const valid=()=>frame.isConnected&&index===round&&!done
   function miss(s){if(valid()){clean=false;tip.textContent=s;pop(false)}}
   function win(s){
      if(!valid())return
      done=true
      if(clean)score++
      pop();tip.textContent=s
      progress.children[index].classList.add('passed')
      frame.querySelectorAll('button').forEach(b=>b.disabled=true)
      const next=btn(index+1===count?'Finish round':'Next',()=>{
          if(!frame.isConnected||round!==index)return
          index++;if(index===count)complete();else draw()
      },'primary miniNext')
      actions.replaceChildren(next)
      next.focus({preventScroll:true})
   }
   prompt.replaceChildren();tip.replaceChildren();frame.replaceChildren()
   progress.setAttribute('aria-label','Challenge '+(index+1)+' of '+count)
   progress.replaceChildren(...range(count).map(i=>h('i',{class:i<index?'passed':i===index?'now':''})))
   render({index,board:frame,prompt,tip,first:()=>clean,miss,win,hint:f=>help=f})
   actions.replaceChildren(btn(icon('sound'),()=>speak(prompt.innerText+'. '+tip.innerText,true),'circle','Read aloud'),gameHint(()=>{if(valid()){clean=false;help()}}))
   speak(prompt.textContent||'')
 }
 scene([progress,prompt,frame,tip,actions])
 draw()
}
function rallyGame(){
 let lane=1,lead=0
 const track=pic(svg('<path fill="#a4ddf2" d="M0 0H330V330H0Z"/><circle cx="279" cy="32" r="20" fill="#fff0a3"/><path fill="#79bac4" d="M0 69L55 16L130 74L210 18L330 78V120H0Z"/><path fill="#5fb786" d="M0 30Q78 66 145 60T330 41V330H0Z"/><path fill="#93d660" d="M0 79H330V330H0Z"/><path fill="#545c75" stroke="#fff4d0" stroke-width="7" d="M107 67L-7 337H337L223 67Z"/><path stroke="#fff" stroke-width="3" stroke-dasharray="15 12" d="M145 70L106 338M185 70L224 338" class="dashes"/><path stroke="#fc7959" stroke-width="7" stroke-dasharray="16 13" d="M107 67L-7 337M223 67L337 337"/>'+[0,1].map(s=>[82,119,175,244].map((y,i)=>'<g transform="translate('+(s?330-(81-i*25):81-i*25)+' '+y+') scale('+(.55+i*.22)+')"><path stroke="#744930" stroke-width="8" d="M0 0v-32"/><path d="M-18 -12L0 -55L18 -12Z" fill="#08796a"/><path d="M-14 -28L0 -61L14 -28Z" fill="#29ad7e"/></g>').join('')).join(''),'0 0 330 330'),'raceLand')
 const car=pic(object('racer'),'raceCar'),rival=pic(svg(kart('#41c6ed')),'raceRival')
 const race=h('div',{class:'raceWay'},track,rival,car),position=h('div',{class:'raceRank'})
 const numbers=shuffle(range(6).map(i=>i+1))
 miniGame(r=>{
    const a=level===0?numbers[r.index]:rand(2,level===1?9:11), b=rand(2,level===1?8:9)
    const product=level===2&&r.index%2===0
    const n=level===0?a:level===1?a+b:product?a*b:a+b
    const values=shuffle([n,n+rand(1,3),n===1?n+4:n-rand(1,Math.min(3,n-1))])
    const answer=values.indexOf(n)
    const question=level===0?'Count the stars':a+(product?' × ':' + ')+b+' = ?'
    r.prompt.append(question)
    if(level===0)r.prompt.append(h('span',{class:'rallyStars','aria-label':a+' stars'},'★'.repeat(a)))
    const showRank=()=>{position.textContent='Gate '+(r.index+1)+' / 6  ·  '+(lead===0?'Side by side':lead>0?'You lead by '+lead:'Blue leads by '+(-lead))}
    showRank()
    r.tip.textContent='You’re orange. Tap a lane to steer and race!'
    race.querySelector('.raceGates')?.remove()
    race.classList.remove('boost')
    car.style.left=[21,50,79][lane]+'%';car.style.bottom='5%'
    rival.style.left=(lane===0?67:33)+'%';rival.style.bottom=(44-2*lead)+'%'
    const gates=h('div',{class:'raceGates'})
    function steer(i){
       if(!gates.isConnected||gates.children[i].hasAttribute('disabled'))return
       lane=i;car.style.left=[21,50,79][i]+'%'
       if(i!==answer){
          r.miss(values[i]+' is too '+(values[i]<n?'small. Try a bigger number.':'big. Try a smaller number.'))
          gates.children[i].setAttribute('disabled','')
          return
       }
       lead+=r.first()?1:-1;showRank()
       rival.style.left=(i===0?68:i===2?32:79)+'%'
       rival.style.bottom=(33-3*lead)+'%'
       gates.children[i].classList.add('rightGate');race.classList.add('boost')
       car.style.bottom='30%'
       r.win((level===0?n+' stars':question.slice(0,-1)+n)+'! '+(r.first()?'Speed boost!':'Back on track.'))
    }
    values.forEach((v,i)=>gates.append(btn(v,()=>steer(i),'raceGate','Lane '+(i+1)+', '+v)))
    race.append(gates);r.board.append(position,race)
    r.hint(()=>{suggestMove(gates,answer);r.tip.textContent=level===0?'Count to '+n+' and pick that lane.':question.slice(0,-1)+n+'. Take the marked lane.'})
 },()=>lead>0?'You won the rally!':lead===0?'A photo finish. You tied!':'Six gates cleared! Blue wins this time.')
 const keys=(e)=>{
    if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
    const i=['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.key)
    if(i>=0){e.preventDefault();race.querySelectorAll('button')[i]?.click()}
 }
 document.addEventListener('keydown',keys)
 cleanup=()=>document.removeEventListener('keydown',keys)
}
function balloonGame(){
 miniGame(r=>{
   const step=level===2?pick([2,3,5,10]):1,base=level===0?r.index+1:rand(1,4)*step
   const seq=range(4+level).map(i=>base+i*step)
   if(level===1)seq.reverse()
   const values=shuffle(seq),sky=h('div',{class:'skyPops'})
   let at=0
   r.prompt.textContent=level===0?'Pop from small to big':level===1?'Count backwards':'Jump by '+step
   const tip=()=>{r.tip.textContent=at===0?'Start at '+seq[0]+'. Tap the balloons in order.':'So far  ·  '+seq.slice(0,at).join('   ')}
   tip()
   values.forEach((n,i)=>{
     const b=btn([pic(svg(objects.balloon),'balloonArt'),h('strong',null,n)],()=>{
       if(n!==seq[at]){r.miss('Look for '+seq[at]+' next.');return}
       b.classList.remove('guided');b.classList.add('popped');b.setAttribute('disabled','')
       at++
       if(at===values.length)r.win(seq.join(' → ')+'!');else {pop();tip()}
     },'popBalloon shade'+i,'Pop '+n)
     sky.append(b)
   })
   r.board.append(sky)
   r.hint(()=>{suggestMove(sky,values.indexOf(seq[at]));r.tip.textContent='Next balloon · '+seq[at]})
 },()=> 'You popped every balloon!')
}
function beeGame(){
 const arrows=['↑','→','↓','←']
 const dirs=['up','right','down','left']
 miniGame(r=>{
   const n=3+level,changes=[-n,1,n,-1],start=rand(0,n*n-1)
   let where=start
   const route=[],visited=[start]
   for(let j=0;j<[2,4,6][level];j++){
     const options=range(4).filter(d=>[where>=n,where%n<n-1,where<n*(n-1),where%n>0][d]&&!visited.includes(where+changes[d]))
     if(!options.length)break
     const dir=pick(options);route.push(dir);where+=changes[dir];visited.push(where)
   }
   const field=h('div',{class:'beeField',style:'--cols:'+n}),steps=h('div',{class:'beeSteps'})
   const bee=badge('honey')
   let at=0
   r.prompt.textContent='Guide the bee'
   r.tip.textContent='Tap one flower for each arrow.'
   route.forEach(d=>steps.append(h('span',{'aria-label':dirs[d]},arrows[d])))
   steps.children[0].className='current'
   range(n*n).forEach(i=>{
     const cell=btn(i===start?bee:pic(svg('<g fill="'+pick(['#ffe088','#fb9fb5','#f8fdfc'])+'">'+range(6).map(k=>'<ellipse cx="50" cy="24" rx="15" ry="19" transform="rotate('+60*k+' 50 50)"/>').join('')+'</g><circle cx="50" cy="50" r="18" fill="#e39523"/>'),'bloom'),()=>{
        if(i!==visited[at+1]){r.miss('Move one space '+dirs[route[at]]+' from the bee.');return}
        field.children[visited[at]].replaceChildren('✓')
        field.children[visited[at]].classList.add('visited')
        cell.classList.remove('guided');cell.replaceChildren(bee)
        steps.children[at++].className='past'
        if(at===route.length)r.win('The bee collected nectar from '+at+' flowers!')
        else {pop();steps.children[at].className='current';r.tip.textContent='Follow the next arrow.'}
     },'petal','Row '+(1+Math.floor(i/n))+', column '+(1+i%n))
     field.append(cell)
   })
   r.board.append(steps,field)
   r.hint(()=>{suggestMove(field,visited[at+1]);r.tip.textContent='Go '+dirs[route[at]]+' to the ringed flower.'})
 },()=> 'A hive full of nectar!')
}
const starWords=[
 ['🐈 CAT','🐕 DOG','☀️ SUN','🚗 CAR','🚌 BUS','🐜 ANT','🐝 BEE','🦊 FOX','🐷 PIG','🐄 COW','🥚 EGG','🎩 HAT'],
 ['🐟 FISH','🌙 MOON','⭐ STAR','🐸 FROG','🦆 DUCK','🐦 BIRD','🐐 GOAT','🦁 LION','🐻 BEAR','🌳 TREE','🎂 CAKE','🚢 SHIP'],
 ['🐼 PANDA','🐯 TIGER','🦓 ZEBRA','🚂 TRAIN','🍎 APPLE','🐴 HORSE','🦈 SHARK','🐋 WHALE','🐌 SNAIL','🍇 GRAPES','🐇 RABBIT','🚀 ROCKET']
]
function orbitGame(){
 const deck=shuffle(starWords[level])
 miniGame(r=>{
   const [picture,word]=deck[r.index].split(' ')
   let at=0
   const spaces=h('div',{class:'spellSlots'}),letters=h('div',{class:'spellKeys'})
   const clue=()=>speak(word.toLowerCase(),true)
   r.prompt.textContent='Spell the picture'
   r.tip.textContent='Tap letters in order. Tap the picture to listen.'
   const example=h('div',{class:'starSky'},btn(picture,clue,'wordPicture','Hear the picture word'),spaces)
   Array.from(word).forEach((c,i)=>spaces.append(h('b',null,level===0||level===1&&i===0?c:'_')))
   const options=shuffle([...word,...shuffle(Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').filter(c=>!word.includes(c))).slice(0,level)])
   options.forEach(c=>{
      const b=btn(c,()=>{
         if(c!==word[at]){r.miss('Try '+word[at]+' next.');return}
         for(const x of letters.children)x.classList.remove('guided')
         b.setAttribute('disabled','')
         const tile=spaces.children[at++];tile.className='caught';tile.textContent=c
         if(at===word.length){r.win(word+'! You found every letter.');speak(word.toLowerCase())}
         else{pop();r.tip.textContent='Find the next letter.'}
      },'letterStar')
      letters.append(b)
   })
   r.board.append(example,letters)
   r.hint(()=>{
      const i=Array.from(letters.children).findIndex(b=>!b.hasAttribute('disabled')&&b.textContent===word[at])
      suggestMove(letters,i);r.tip.textContent=word+' · Find '+word[at]+' next.'
   })
 },()=> 'Five words in your constellation!')
}
const habitats=[
 ['🌊','Ocean','🐬 Dolphin','🐋 Whale','🐙 Octopus','🦈 Shark','🪼 Jellyfish','🐠 Clownfish','Salt water covers most of Earth.'],
 ['🌵','Desert','🐪 Dromedary','🦂 Desert scorpion','🦊 Fennec fox','🦎 Desert lizard','🐍 Sidewinder','🐫 Wild camel','Deserts get very little rain.'],
 ['🌿','Rainforest','🦥 Sloth','🦜 Macaw','🦧 Orangutan','🐸 Red-eyed tree frog','🐒 Spider monkey','🐆 Jaguar','Tall trees create shady layers.'],
 ['❄️','Polar ice','🐻‍❄️ Polar bear','🐧 Emperor penguin','🦭 Ringed seal','🦊 Arctic fox','🐇 Arctic hare','🦭 Weddell seal','Ice and snow shape life near the poles.'],
 ['🌾','Savanna','🦒 Giraffe','🦓 Plains zebra','🦁 African lion','🐘 Bush elephant','🦏 White rhino','🦌 Impala','These grasslands have scattered trees.']
]
function safariGame(){
 const places=shuffle(habitats)
 miniGame(r=>{
   const place=places[r.index],animal=place[rand(2,level===0?3:level===1?5:7)],cut=animal.indexOf(' ')
   const options=shuffle([place,...shuffle(habitats.filter(p=>p!==place)).slice(0,level+1)])
   const homes=h('div',{class:'homeCards'})
   r.prompt.textContent='Where do I live?'
   r.tip.textContent='Tap my wild habitat.'
   options.forEach(p=>{
     const b=btn([h('span',null,p[0]),h('b',null,p[1])],()=>{
        if(p!==place){r.miss(p[1]+' · '+p[8]+' Try another home.');return}
        b.classList.add('foundHome')
        r.win(place[1]+' · '+place[8])
     },'habitat place'+habitats.indexOf(p))
     homes.append(b)
   })
   r.board.append(h('div',{class:'animalCard'},h('span',null,animal.slice(0,cut)),h('b',null,animal.slice(cut+1))),homes)
   r.hint(()=>{suggestMove(homes,options.indexOf(place));r.tip.textContent=place[8]})
 },()=> 'Five animals are home!')
}
function cafeGame(){
 const menu=shuffle([['🍓','strawberries'],['🍎','apples'],['🍌','bananas'],['🍐','pears'],['🍊','oranges'],['🍒','cherries']])
 miniGame(r=>{
    const [fruit,name]=menu[r.index],size=level===0?[1,2]:level===1?[2,3]:[3,5]
    const target=level===0?rand(3,6):level===1?rand(6,10):pick([8,9,10,11,12,13,14,15])
    const pile=[],tray=h('div',{class:'fruitTray'}),tools=h('div',{class:'scoops'}),status=h('strong',null)
    const total=()=>pile.reduce((a,b)=>a+b,0)
    const canReach=(left)=>left===0||left>0&&size.some(s=>canReach(left-s))
    const tip=()=>{r.tip.textContent=target===total()?'Order ready. Tap Serve!':total()>target?'Too many. Undo a scoop.':!canReach(target-total())?'Try undoing a scoop to make room.':'Use the scoops to fill the bowl.'}
    function draw(){
       status.textContent=total()+' / '+target
       tray.replaceChildren(...range(total()).map(()=>h('span',null,fruit)))
       for(const b of tools.children)b.classList.remove('guided')
       tip()
    }
    r.prompt.textContent='Serve '+target+' '+name
    size.forEach(n=>tools.append(btn('+'+n,()=>{
       if(total()+n>target){r.miss('That would make '+(total()+n)+'. You need '+target+'.');return}
       pile.push(n);pop();draw()
    },'scoop')))
    tools.append(btn('Undo',()=>{pile.pop();draw()},'undoScoop'),btn('Serve',()=>{
       if(total()!==target){r.miss('Still need '+(target-total())+' more.');return}
       r.win(pile.join(' + ')+' = '+target+'. Order served!')
    },'serve'))
    r.board.append(h('div',{class:'stall'},h('div',{class:'awning'}),status,tray,h('div',{class:'bowl'})),tools)
    r.hint(()=>{
       const left=target-total(),i=size.findIndex(s=>canReach(left-s))
       suggestMove(tools,!left?3:i<0?2:i)
       r.tip.textContent=!left?'Tap Serve!':i<0?'Undo the last scoop.':'Add '+size[i]+' more.'
    })
    draw()
 },()=> 'Four delicious orders served!')
}
Object.assign(boardActivities,{rally:rallyGame,balloons:balloonGame,bee:beeGame,orbit:orbitGame,safari:safariGame,cafe:cafeGame})


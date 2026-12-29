// IndexedDB is a rebuildable index of the household's learning records.
// Profiles, pictures and nicknames stay out of the index. Never index microphone input.
const reportDatabase = 'wondertrail-learning-v1';
function reportRows() {
    const rows = [];
    data.players.forEach((p, slot) => {
        if (p.nick)
            for (const [key, s] of Object.entries(p.stats)) {
                const [b, game] = key.split('-');
                rows.push({ slot, band: Number(b), game, ...s });
            }
    });
    return rows;
}
let storePromise;
function recordStore() {
    if (!storePromise)
        storePromise = new Promise((resolve, reject) => {
            const open = indexedDB.open(reportDatabase, 2);
            open.onupgradeneeded = () => {
                const db = open.result
                if(!db.objectStoreNames.contains('results')){
                    const stats=db.createObjectStore('results',{keyPath:['slot','band','game']})
                    stats.createIndex('player',['slot','band'])
                }
                if(!db.objectStoreNames.contains('achievements')) db.createObjectStore('achievements',{keyPath:'slot'})
                if(!db.objectStoreNames.contains('arcade')){
                    const scores=db.createObjectStore('arcade',{keyPath:['slot','band','game','level']})
                    scores.createIndex('player',['slot','band'])
                }
            }
            let blocked=false
            open.onblocked=()=>{blocked=true;reject(new Error('busy'))}
            open.onerror = () => reject(open.error);
            open.onsuccess = () => { if(blocked){open.result.close();storePromise=undefined;return} open.result.onversionchange = () => { open.result.close(); storePromise = undefined; }; resolve(open.result); };
        });
    return storePromise;
}
let indexed = false, generation = 0;
let lastIndex = Promise.resolve();
function indexSession(snapshot) {
    const n = ++generation;
    indexed = false;
    lastIndex = recordStore().then(db => new Promise((yes, no) => {
        if (generation !== n || readOnlyReason || localStorage.getItem(key) !== snapshot) {
            yes();
            return;
        }
        const tx = db.transaction(['results', 'achievements','arcade'], 'readwrite');
        tx.oncomplete = () => { if (generation === n)
            indexed = true; yes(); };
        tx.onabort = () => no(tx.error);
        const scores = tx.objectStore('results'), awards = tx.objectStore('achievements');
        scores.clear();
        awards.clear();
        const arcade=tx.objectStore('arcade');arcade.clear()
        for (const row of reportRows())
            scores.put(row);
        data.players.forEach((p, slot) => {
            if(!p.nick)return
            awards.put({slot,roads:p.roads||[0,0,0,0,0,0],written:p.written||{},postcards:p.journey||[],missions:p.missions||[],unlocks:p.unlocks||{}})
            for(const [key,result] of Object.entries(p.arcade||{})){
                const [band,game,difficulty]=key.split('-')
                arcade.put({slot,band:Number(band),game,level:Number(difficulty),...result})
            }
        });
    })).catch(() => { indexed = false; });
}
async function reportFor(slot, band) {
    const fallback = () => reportRows().filter(r => r.slot === slot && r.band === band);
    try {
        await lastIndex;
        if (quickGuest || !indexed || !persistent || readOnlyReason || storedSnapshot !== localStorage.getItem(key))
            return fallback();
        const db = await recordStore();
        return await new Promise((yes, no) => {
            const q = db.transaction('results').objectStore('results').index('player').getAll([slot, band]);
            q.onsuccess = () => yes(q.result);
            q.onerror = () => no(q.error);
        });
    }
    catch {
        return fallback();
    }
}
function databaseStatus(){
 const line=h('small',{class:'dbState',role:'status'},'Checking local storage…')
 lastIndex.then(()=>{
    let current=false
    try{ current=persistent&&!quickGuest&&storedSnapshot===localStorage.getItem(key) }catch{}
    line.textContent=!current?'Session only. Save a backup before you leave.':indexed?
      'Saved on this device · Learning database ready':'Saved on this device · Using local profile results'
 })
 return line
}
async function arcadeRecords(slot,band){
 const local=()=>Object.fromEntries(Object.entries(data.players[slot].arcade||{}).filter(([k])=>k.startsWith(band+'-')))
 try{
   await lastIndex
   if(quickGuest||!indexed||readOnlyReason||!persistent||storedSnapshot!==localStorage.getItem(key))return local()
   const db=await recordStore()
   return await new Promise((yes,no)=>{
     const req=db.transaction('arcade').objectStore('arcade').index('player').getAll([slot,band])
     req.onsuccess=()=>yes(Object.fromEntries(req.result.map(r=>[band+'-'+r.game+'-'+r.level,r])))
     req.onerror=()=>no(req.error)
   })
 }catch{return local()}
}
function skillReport() {
    const slot = data.player, band = pathIndex;
    const body = h("main", { class: "report" },
        h("small", null, "Loading progress\u2026"));
    mount(page([bar('Skill report', journal), body]), journal);
    const filter = h("select", { class: "lessonTopic", "aria-label": "Subject" },
        h("option", { value: "" }, "All subjects"),
        Object.keys(groups).map(g => h("option", { value: g }, g)));
    reportFor(slot, band).then(rows => {
        if (slot !== data.player || band !== pathIndex || !body.isConnected)
            return;
        const pct = (r) => r.total ? Math.round(r.first / r.total * 100) : 101;
        const list = h("div", { class: "list" });
        function draw() {
            const visible = rows.filter(row => !filter.value || category(row.game) === filter.value).sort((a, b) => pct(a) - pct(b) || a.rounds - b.rounds);
            list.replaceChildren(...visible.map(r => btn([badge(games[r.game]?.[2] || 'book'), h("span", null,
                    h("b", null, gameName(r.game)),
                    h("small", null,
                        r.rounds,
                        " rounds \u00B7 ",
                        r.total ? pct(r) + '% first try' : 'Completion practice')), icon('play')], () => launch(r.game, skillReport), 'row')));
            if (!visible.length)
                list.append(h("p", null, "Play a round here to see your results."));
        }
        const accuracy = rows.reduce((t, r) => t + r.first, 0), count = rows.reduce((t, r) => t + r.total, 0);
        body.replaceChildren(h("div", { class: "metrics" },
            h("div", null,
                h("b", null, roadCount()),
                h("small", null, "Stages")),
            h("div", null,
                h("b", null, Math.floor(roadCount() / 10)),
                h("small", null, "Medals")),
            h("div", null,
                h("b", null, count ? Math.round(100 * accuracy / count) + '%' : '—'),
                h("small", null, "First try"))), h("h2", null,
            titles[band],
            " \u00B7 Review"), h("small", null, "Lowest first-try scores appear first. Tap any game to practise."), filter, list, h("small", null, indexed && persistent ? 'On-device learning database' : 'Using current session results'));
        filter.onchange = draw;
        draw();
    });
}

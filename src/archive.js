// Portable profile data. Reject unknown game IDs, unsafe image formats and invalid scores.
function archiveProfile(p) { return JSON.stringify({ format: 'Wondertrail-profile', version: 2, player: p }); }
function decodeProfile(raw) {
    const check = (v) => {
        if (!v)
            throw Error('Invalid profile');
    };
    const num = (v, max = 10000000) => Number.isSafeInteger(v) && v >= 0 && v <= max;
    const dict = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
    const known = (id) => typeof id === 'string' && (id === 'review' || Object.keys(games).includes(id));
    const composite = (id) => /^[0-5]-[a-z]+$/.test(id) && known(id.slice(2));
    const day = (d) => typeof d === 'string' && /^\d{4}-\d{1,2}-\d{1,2}$/.test(d);
    const src = JSON.parse(raw), q = src.player, p = blank();
    check(src.format === 'Wondertrail-profile' && src.version === 2 && dict(q));
    check(num(q.age, 120) && q.age >= 3 && typeof q.nick === 'string' && cleanNick(q.nick) === q.nick && /[\p{L}\p{N}]/u.test(q.nick) && num(q.avatar, 5));
    p.age = q.age;
    p.nick = q.nick;
    p.avatar = q.avatar;
    p.trail = ageBand(q.age);
    check(num(q.stars) && num(q.goal, 5) && q.goal > 0 && typeof q.letters === 'string' && /^[A-Za-z0-9]{0,62}$/.test(q.letters));
    p.stars = q.stars;
    p.goal = q.goal;
    p.letters = Array.from(new Set(q.letters)).join('');
    check(dict(q.prefs) && (q.auto === undefined || typeof q.auto === 'boolean'));
    p.prefs = ageDefaults(q.age);
    p.auto = q.auto !== false;
    for (const k of Object.keys(p.prefs)) {
        check(typeof q.prefs[k] === 'boolean');
        p.prefs[k] = q.prefs[k];
    }
    function array(v, n, valid) { check(Array.isArray(v) && v.length <= n && v.every(valid)); return v; }
    if(q.arcade!==undefined){
        check(dict(q.arcade))
        p.arcade={}
        for(const [k,r] of Object.entries(q.arcade)){
            const [band,id,l]=k.split('-')
            check(/^[0-5]-[a-z]+-[0-2]$/.test(k)&&arcadeIds.includes(id)&&dict(r))
            check(r.total===arcadeLength(id,+l)&&num(r.best,r.total)&&num(r.plays)&&r.plays>0)
            check(r.plays<=q.stats?.[band+'-'+id]?.rounds)
            p.arcade[k]={best:r.best,total:r.total,plays:r.plays}
        }
    }
    p.missions = [...new Set(array(q.missions ?? [], 42, x => num(x, 41)))];
    p.roads = array(q.roads ?? [0, 0, 0, 0, 0, 0], 6, v => num(v, 30));
    check(p.roads.length === 6);
    p.written = {};
    if (q.written !== undefined) {
        check(dict(q.written));
        for (const [code, n] of Object.entries(q.written)) {
            check(!!packs[code] && num(n, penLessons(code).length));
            p.written[code] = n;
        }
    }
    const factIds = bank.map(f => f.id);
    p.place = num(q.place, 11) ? q.place : undefined;
    p.course = num(q.course, 6) ? q.course : 0;
    p.journey = array(q.journey || [], 2000, x => typeof x === 'string' && /^[0-5]-([0-9]|1[01])-[0-7]$/.test(x));
    p.seen = array(q.seen || [], 5000, x => factIds.includes(x));
    p.bookmarks = array(q.bookmarks || [], 5000, x => factIds.includes(x) || /^little-\d+$/.test(x));
    p.gallery = array(q.gallery, 6, x => typeof x === 'string' && x.length < 4300000 && /^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(x));
    p.primary = Object.keys(packs).includes(q.primary) ? q.primary : 'en';
    p.learning = typeof q.learning === 'string' && validTag(q.learning) ? q.learning : undefined;
    p.custom = array(q.custom || [], 100, x => dict(x) && typeof x.code === 'string' && validTag(x.code) && [x.word, x.meaning].every(v => typeof v === 'string' && v.length <= 100)).map((x) => ({ code: x.code, word: x.word, meaning: x.meaning }));
    p.langDone = array(q.langDone || [], 10000, x => typeof x === 'string' && x.length < 160);
    p.favourites = array(q.favourites, 100, known);
    p.interests = array(q.interests, 20, x => Object.keys(groups).includes(x));
    p.read = array(q.read, 5000, x => factIds.includes(x) || String(x).startsWith('little-') && typeof x === 'string' && x.length < 30);
    p.recent = array(q.recent || [], 30, x => factIds.includes(x));
    p.review = array(q.review, 5000, r => dict(r) && factIds.includes(r.id) && num(r.due, 9999999999999)).map((r) => ({ id: r.id, due: r.due }));
    check(day(q.day));
    p.day = q.day;
    p.today = array(q.today, 300, x => composite(x) || /^[0-5]-(listen|match|phrase)$/.test(x));
    p.last = composite(q.last) ? q.last : '';
    check(dict(q.stats) && dict(q.level) && dict(q.rank));
    let count = 0;
    for (const [k, v] of Object.entries(q.stats)) {
        check(composite(k) && dict(v) && num(v.rounds) && num(v.first) && num(v.total) && v.first <= v.total);
        count += v.rounds;
        p.stats[k] = { rounds: v.rounds, first: v.first, total: v.total };
    }
    check(count === p.stars);
    for (const k of Object.keys(q.level)) {
        check(composite(k) && num(q.level[k], 2));
        p.level[k] = q.level[k];
    }
    p.unlocks = {};
    if (q.unlocks !== undefined) {
        check(dict(q.unlocks));
        for (const k of Object.keys(q.unlocks)) {
            check(composite(k) && num(q.unlocks[k], 2));
            p.unlocks[k] = q.unlocks[k];
        }
    }
    p.rank = {};
    for (const k of Object.keys(q.rank)) {
        check(composite(k) && [-1, 0, 1].includes(q.rank[k]));
        p.rank[k] = q.rank[k];
    }
    p.log = array(q.log, 1000, r => dict(r) && day(r.day) && known(r.id) && num(r.first, 20) && num(r.total, 20) && r.first <= r.total && num(r.challenge, 2) && num(r.seconds, 86400)).map((r) => ({ day: r.day, id: r.id, first: r.first, total: r.total, challenge: r.challenge, seconds: r.seconds }));
    return p;
}
function downloadProfile() {
    const bridge = nativeTools();
    if (bridge) {
        bridge.backup(archiveProfile(player()));
        return;
    }
    const apple = window.webkit?.messageHandlers?.profileBackup;
    if (apple) {
        apple.postMessage(archiveProfile(player()));
        return;
    }
    const url = URL.createObjectURL(new Blob([archiveProfile(player())], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Wondertrail-' + today() + '.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}
function family() {
    const p = player();
    const file = h("input", { type: "file", accept: ".json,application/json", hidden: true });
    file.onchange = async () => {
        const f = file.files?.[0];
        if (!f)
            return;
        const token = ticket;
        try {
            if (f.size > 8500000)
                throw Error();
            const incoming = decodeProfile(await f.text());
            if (token !== ticket)
                return;
            const free = data.players.findIndex(x => !x.nick && !x.stars && !x.gallery.length);
            if (free === -1) {
                toast('No empty player slot. Existing profiles have been kept.');
                return;
            }
            let n = incoming.nick, c = 2;
            while (data.players.some(x => x.nick?.toLowerCase() === n.toLowerCase()))
                n = Array.from(incoming.nick).slice(0, 14).join('').trimEnd() + ' ' + (c++);
            incoming.nick = n;
            mount(page([bar('Restore backup', family), h("main", null,
                    h("h2", null,
                        "Add ",
                        n,
                        "?"),
                    h("p", null,
                        "Age ",
                        incoming.age,
                        " \u00B7 ",
                        incoming.stars,
                        " rounds \u00B7 ",
                        incoming.gallery.length,
                        " pictures. Your existing profiles will stay in place."),
                    btn('Restore as new player', () => {
                        const temp = data.players[free];
                        data.players[free] = incoming;
                        if (!save()) {
                            data.players[free] = temp;
                            toast('Not enough storage. Existing profiles are unchanged.');
                            return;
                        }
                        applyPlayer(free);
                    }, 'primary'),
                    btn('Cancel', family, 'pill'))]), family);
        }
        catch {
            toast('Choose a valid Wondertrail 2 profile backup. Nothing changed.');
        }
        file.value = '';
    };
    function remove() {
        const field = h("input", { "aria-label": "Confirm nickname", placeholder: "Type nickname" });
        mount(page([bar('Delete profile', family), h("main", null,
                h("h2", null,
                    "Delete ",
                    p.nick,
                    "?"),
                h("p", null, "This permanently removes this profile, progress and art from the browser. Type the exact nickname to confirm."),
                h("div", { class: "nickname" }, field),
                btn('Cancel', family, 'primary'),
                btn('Delete this profile', () => {
                    if (field.value !== p.nick) {
                        toast('The nickname does not match.');
                        return;
                    }
                    const i = data.player, other = data.players.findIndex((x, j) => j !== i && x.nick);
                    data.players[i] = blank();
                    data.player = other >= 0 ? other : i;
                    if (!save()) {
                        data.players[i] = p;
                        data.player = i;
                        toast('Deletion could not be saved.');
                        return;
                    }
                    if (other >= 0)
                        applyPlayer(other);
                    else
                        onboard(i);
                }, 'quiet danger'))]), family);
    }
    mount(page([bar('Family & data', profile), h("main", null,
            h("h2", null, "Family overview"),databaseStatus(),
            h("p", { class: "note" }, "Local progress for each player. First tries include answers solved without a hint on scored rounds."),
            data.players.filter(p => p.nick).map(x => { const s = Object.values(x.stats); return h("div", { class: "record" },
                h("b", null,
                    nickOf(x),
                    " \u00B7 ",
                    x.stars,
                    " rounds"),
                h("small", null,
                    s.reduce((a, b) => a + b.first, 0),
                    " / ",
                    s.reduce((a, b) => a + b.total, 0),
                    " first tries \u00B7 ",
                    x.read?.length || 0,
                    " notes read")); }),
            !persistent && h("small", { role: "alert" }, readOnlyReason || 'Temporary session. Save a backup before closing.'),
            h("h3", null, "Keep a backup"),
            h("p", null, "Backup files contain age, nickname, pictures and progress in readable form. Keep them private. Restoring uses an empty player slot."),
            btn('Save ' + p.nick + '’s backup', downloadProfile, 'primary'),
            file,
            btn('Restore a backup', () => file.click(), 'pill'),
            h("h3", null, "Privacy on this device"),
            h("p", { class: "note" }, "This edition stores data in your browser. No account, analytics, ads or purchases. Clearing browser data may erase progress. All profiles are visible to anyone with access to the same browser. The journal keeps the latest six pictures and 1,000 round details per player."),
            h("p", { class: "note" }, "Young children should play with a grown-up. Take breaks, write on paper and explore ideas together. Scores reflect activities in this app."),
            btn('Delete this profile', remove, 'quiet danger'))]), profile);
}
function visualGame() {
    let n = 0, hits = 0;
    const size = level + 3;
    function play() {
        let tries = 0, correct = rand(0, size - 1), prompt = '', answers = [], example, closed = false, labels = [];
        const art = shuffle(Object.keys(objects)).slice(0, size), scale = shuffle(range(size)).map(i => 29 + i * 9);
        const [a, b] = art;
        if (active === 'odd') {
            prompt = 'Find the different picture';
            answers = range(size).map(i => badge(i === correct ? b : a));
            labels = range(size).map(i => i === correct ? b : a);
        }
        else if (active === 'repeat') {
            const unit = level === 2 ? [a, b, b, art[2]] : level ? [a, a, b] : [a, b];
            const cut = rand(4, 6), needed = unit[cut % unit.length];
            correct = art.indexOf(needed);
            example = h("div", { class: "strip" },
                range(cut).map(j => badge(unit[j % unit.length])),
                h("b", null, "?"));
            prompt = 'What comes next?';
            answers = art.map(badge);
            labels = art;
        }
        else if (active === 'size') {
            const big = rand(0, 1);
            prompt = big ? 'Find the biggest' : 'Find the smallest';
            correct = scale.indexOf(big ? Math.max(...scale) : Math.min(...scale));
            answers = scale.map(v => h("span", { style: 'width:' + v + 'px' }, badge(a)));
            labels = scale.map(x => 'Size ' + x);
        }
        else if (active === 'amount') {
            const many = rand(0, 1), ns = shuffle(range(level * 2 + 4)).slice(0, level + 2).map(i => i + 1);
            prompt = many ? 'Which has the most?' : 'Which has the fewest?';
            correct = ns.indexOf(many ? Math.max(...ns) : Math.min(...ns));
            answers = ns.map(count => h("span", { class: "bunch" }, range(count).map(() => badge(a))));
            labels = ns.map(x => x + ' pictures');
        }
        else {
            const colors = shuffle(['#e25443', '#2886d4', '#20a171', '#f7b82f', '#8b51c2', '#d64886']).slice(0, size);
            const swatch = (i) => shape(i, colors[i]);
            prompt = 'Match the colour and shape';
            example = swatch(correct);
            answers = range(size).map(swatch);
            labels = range(size).map(i => shapes[i]);
        }
        const status = h("p", { role: "status" }, "Tap a picture.");
        const row = h("div", { class: 'visualGame ' + active }, answers.map((choice, i) => {
            const button = btn(choice, () => {
                if (closed)
                    return;
                if (i !== correct) {
                    tries++;
                    button.classList.add('wrong');
                    button.setAttribute('disabled', '');
                    status.textContent = 'Look again. Try another picture.';
                    pop(false);
                    return;
                }
                closed = true;
                if (!tries)
                    hits++;
                button.classList.add('correct');
                pop();
                status.textContent = 'You found it!';
                later(650, () => {
                    if (++n === 3)
                        finish('Three puzzles solved!', hits, 3);
                    else
                        play();
                });
            }, 'option', labels[i]);
            return button;
        }));
        scene([h("small", null,
                n + 1,
                " / 3"), h("h2", null, prompt), example, row, status]);
        speak(prompt);
    }
    play();
}
function numberSort() {
    const count = 4 + level * 2, nums = shuffle(range([12, 60, 140][level]).map(x => x + (level === 2 ? -50 : 1))).slice(0, count);
    const desc = level > 0 && rand(0, 1), goal = [...nums].sort((a, b) => desc ? b - a : a - b);
    const sequence = h("div", { class: "strip" }), tray = h("div", { class: "tools" }), msg = h("p", { role: "status" }, "Choose the first number.");
    let i = 0;
    const buttons = nums.map(v => {
        const b = btn(v, () => {
            if (goal[i] !== v) {
                msg.textContent = 'Look for a ' + (desc ? 'larger' : 'smaller') + ' number.';
                pop(false);
                return;
            }
            pop();
            b.setAttribute('disabled', '');
            sequence.append(h("b", null, v));
            msg.textContent = 'Keep going.';
            if (++i === count)
                finish('Numbers in order!');
        }, 'sortButton');
        return b;
    });
    tray.append(...buttons);
    scene([h("h2", null, desc ? 'Largest to smallest' : 'Smallest to largest'), sequence, tray, msg, btn([icon('bulb'), 'Hint'], () => msg.textContent = 'Next comes ' + goal[i] + '.', 'pill')]);
}
function tiles() {
    const n = level + 2, total = n * n, art = pick(['sprout', 'globe', 'rocket', 'robot', 'pack', 'tea', 'puzzle', 'planet'].map(x => x === 'globe' ? 'world' : x));
    const pieces = shuffle(range(total));
    if (pieces.every((x, j) => x === j))
        pieces.reverse();
    const board = h("div", { class: "pieces", style: '--n:' + n }), info = h("p", { role: "status" }, "Tap two squares to swap them.");
    let chosen = -1, moves = 0, done = false;
    function render() {
        board.replaceChildren(...pieces.map((piece, i) => {
            const x = piece % n, y = Math.floor(piece / n);
            const drawing = svg('<rect width="100" height="100" fill="#ffe8a6"/><path d="M0 0L100 100H0" fill="#ffc272"/>' + objects[art] + range(total).map(j => '<text x="' + ((j % n) * 100 / n + 1.3) + '" y="' + (Math.floor(j / n) * 100 / n + 6) + '" font-size="5" font-weight="700" fill="#172f46">' + (j + 1) + '</text>').join(''), [x * 100 / n, y * 100 / n, 100 / n, 100 / n].join(' '));
            return btn(pic(drawing), () => {
                if (done)
                    return;
                if (chosen < 0) {
                    chosen = i;
                    info.textContent = 'Choose a second tile.';
                }
                else {
                    if (chosen !== i) {
                        [pieces[chosen], pieces[i]] = [pieces[i], pieces[chosen]];
                        moves++;
                        pop();
                    }
                    chosen = -1;
                    info.textContent = 'Swaps · ' + moves;
                }
                if (pieces.every((v, j) => v === j)) {
                    done = true;
                    later(720, () => finish('Picture restored in ' + moves + ' swaps!'));
                }
                render();
            }, 'piece ' + (chosen === i ? 'current' : ''), 'Position ' + (i + 1) + ', tile ' + (piece + 1));
        }));
    }
    render();
    scene([h("h2", null, "Rebuild the picture"), h("div", { class: "sample" },
            badge(art),
            h("p", null,
                "Put tiles 1 to ",
                total,
                " in order from left to right.")), board, info, btn('Hint', () => {
            const i = pieces.findIndex((v, j) => v !== j);
            if (i >= 0) {
                chosen = pieces.indexOf(i);
                render();
                info.textContent = 'Move this tile to position ' + (i + 1) + '.';
            }
        }, 'pill')]);
}
function neighboursOf(i, n) { return [i, ...range(4).map(d => neighbour(i, d, n)).filter(x => x >= 0)]; }
function lanterns() {
    const n = level === 2 ? 4 : 3;
    const off = new Set(), todo = new Set(), board = h("div", { class: "board lanterns", style: '--cols:' + n }), msg = h("p", { role: "status" });
    let moves = 0, done = false;
    function press(i) {
        for (const cell of neighboursOf(i, n)) {
            if (off.has(cell))
                off.delete(cell);
            else
                off.add(cell);
        }
        if (todo.has(i))
            todo.delete(i);
        else
            todo.add(i);
    }
    for (const i of shuffle(range(n * n)).slice(0, [2, 4, 7][level]))
        press(i);
    if (!off.size)
        press(0);
    function draw() {
        board.replaceChildren(...range(n * n).map(i => btn(off.has(i) ? '○' : badge('lamp'), () => {
            if (done)
                return;
            press(i);
            moves++;
            pop();
            draw();
            if (!off.size) {
                done = true;
                later(480, () => finish('Every lantern is lit!'));
            }
        }, 'tile ' + (off.has(i) ? 'unlit' : 'lit'), (off.has(i) ? 'Off' : 'Lit') + ' ' + (i + 1))));
        msg.textContent = off.size + ' left · ' + moves + ' moves';
    }
    draw();
    scene([h("h2", null, "Light every square"), h("p", null, "Tap a tile to switch it and its neighbours above, below, left and right."), board, msg, btn([icon('bulb'), 'Show a move'], () => {
            const i = [...todo][0];
            if (i !== undefined) {
                board.children[i].classList.add('hinted');
                msg.textContent = 'Tap the outlined tile.';
            }
        }, 'pill')]);
}
function maze() {
    const n = level + 4, end = n * n - 1, blocks = routeMap(n);
    const board = h("div", { class: "board route", style: '--cols:' + n }), status = h("p", { role: "status" });
    let current = 0, moves = 0, done = false;
    function move(i) {
        if (done)
            return;
        if (blocks.has(i) || i < 0 || i === current || !neighboursOf(current, n).includes(i)) {
            status.textContent = 'Choose an open square next to you.';
            return;
        }
        current = i;
        moves++;
        pop();
        draw();
        if (current === end) {
            done = true;
            later(450, () => finish('Treasure found in ' + moves + ' moves!'));
        }
    }
    function draw() {
        board.replaceChildren(...range(n * n).map(i => btn(i === current ? portrait() : blocks.has(i) ? badge('sprout') : i === end ? badge('coin') : '', () => move(i), 'square ' + (blocks.has(i) ? 'rock' : ''), 'Square ' + (i + 1) + (blocks.has(i) ? ' blocked' : i === end ? ' treasure' : i === current ? ' player' : ''))));
        status.textContent = 'Moves · ' + moves;
    }
    draw();
    scene([h("h2", null, "Reach the coin"), h("p", null, "Move one step at a time. Avoid the plants."), board, h("div", { class: "tools" }, directions.map((d, i) => btn(icon(d), () => move(neighbour(current, i, n)), 'arrowkey', dirLabels[i]))), status, btn('Hint', () => {
            if (!done) {
                const d = solveRoute(n, blocks, current)[0];
                board.children[neighbour(current, d, n)].classList.add('hinted');
                status.textContent = dirLabels[d];
            }
        }, 'pill')]);
}

// Spatial and practical puzzles. Every generated state is solvable and has a hint.
const boardActivities = { garden: gardenGame, pizza: pizzaGame, settime: setClockGame, sentences: sentenceGame, alphabet: abcClub, calculate: calculation, project: projectBoard, mirror: mirrorBoard, spot: spotBoard, echo: echoBoard, blend: mixBoard, sliding: slideBoard, tower: towerBoard, pour: pourBoard, wordsgrid: huntBoard, buildsum: sumBoard, squares: boxBoard };
function tray(n, cls = '') { return h("div", { class: 'newBoard ' + cls, dir: "ltr", style: '--n:' + n }); }
function suggestMove(grid, i) {
    for (const el of grid.children)
        el.classList.remove('guided');
    grid.children[i]?.classList.add('guided');
}
function gameHint(fn) { return btn([icon('bulb'), 'Show a move'], fn, 'pill moveHint'); }
function mirrorBoard() {
    const half = level + 2, n = half * 2, rows = half + 1, grid = tray(n, 'mirrorGrid'), status = h("p", { role: "status" });
    const want = shuffle(range(half * rows)).slice(0, [3, 6, 10][level]);
    const target = want.map(i => Math.floor(i / half) * n + n - 1 - i % half);
    const filled = new Set();
    function diff() { return [...target.filter(x => !filled.has(x)), ...[...filled].filter(x => !target.includes(x))]; }
    function draw() {
        grid.replaceChildren(...range(n * rows).map(i => {
            const x = i % n, source = Math.floor(i / n) * half + x;
            if (x < half)
                return h("span", { class: 'mirrorSource ' + (want.includes(source) ? 'coloured' : '') + (x === half - 1 ? ' axis' : '') }, want.includes(source) ? '◆' : '');
            const set = filled.has(i);
            return btn(set ? '◆' : '', () => { if (set)
                filled.delete(i);
            else
                filled.add(i); pop(); draw(); if (!diff().length)
                finish('A perfect reflection!'); }, 'mirrorCell ' + (set ? 'coloured' : ''), 'Row ' + (1 + Math.floor(i / n)) + ', right column ' + (x - half + 1) + (set ? ' marked' : ' blank'));
        }));
        status.textContent = filled.size + ' of ' + target.length + ' squares coloured';
    }
    draw();
    scene([h("h2", null, "Make the other half"), h("p", null, "Tap the right side to reflect the left. The squares nearest the line stay nearest the line."), grid, status, gameHint(() => suggestMove(grid, diff()[0])), btn('Clear', () => { filled.clear(); draw(); }, 'quiet')]);
}
function spotBoard() {
    const n = level + 3, c = n * (level === 2 ? 3 : 2), a = shuffle(Object.keys(objects)).slice(0, c), b = [...a], changes = shuffle(range(c)).slice(0, level + 1);
    for (const i of changes)
        b[i] = pick(Object.keys(objects).filter(x => x !== a[i]));
    const first = tray(n, 'spotGrid original'), second = tray(n, 'spotGrid'), status = h("p", { role: "status" });
    first.append(...a.map(id => h("span", null, badge(id))));
    let misses = 0, help = false;
    second.append(...b.map((id, i) => {
        const bt = btn(badge(id), () => {
            const at = changes.indexOf(i);
            if (at === -1) {
                misses++;
                pop(false);
                status.textContent = 'That one stayed the same.';
                return;
            }
            bt.classList.add('found');
            bt.setAttribute('disabled', '');
            changes.splice(at, 1);
            pop();
            if (changes.length === 0) {
                finish('Every change spotted!', !misses && !help ? 1 : 0, 1);
                return;
            }
            status.textContent = changes.length + ' left';
        }, 'spotCell', id + ' position ' + (i + 1));
        return bt;
    }));
    status.textContent = changes.length + ' to find';
    scene([h("h2", null, "What changed?"), first, h("small", null, "Tap the changed pictures below."), second, status, gameHint(() => { help = true; suggestMove(second, changes[0]); })]);
}
function echoBoard() {
    const n = [4, 6, 9][level], grid = tray(n === 4 ? 2 : 3, 'echoGrid'), status = h("p", { role: "status" }), progress = h("div", { class: "strip" });
    const keys = shuffle(Object.keys(objects)).slice(0, n), last = level + 4;
    let pattern = [rand(0, n - 1), rand(0, n - 1)], busy = false, at = 0;
    function show() {
        if (busy)
            return;
        at = 0;
        busy = true;
        progress.replaceChildren();
        status.textContent = 'Watch the order';
        const speed = data.calm ? 1050 : 760;
        pattern.forEach((id, i) => {
            later(200 + i * speed, () => { grid.children[id].classList.add('glow'); status.textContent = (i + 1) + ' · ' + keys[id]; pop(); });
            later(200 + i * speed + speed * .72, () => grid.children[id].classList.remove('glow'));
        });
        later(pattern.length * speed + 220, () => { status.textContent = 'Your turn'; busy = false; });
    }
    grid.append(...keys.map((id, i) => btn(badge(id), () => {
        if (busy)
            return;
        if (i !== pattern[at]) {
            pop(false);
            status.textContent = 'Try the same sequence again.';
            at = 0;
            progress.replaceChildren();
            return;
        }
        pop();
        progress.append(badge(id));
        at++;
        if (at === pattern.length) {
            if (at === last) {
                finish('You remembered ' + last + ' in a row!');
                return;
            }
            pattern.push(rand(0, n - 1));
            busy = true;
            status.textContent = 'One more!';
            later(650, () => { busy = false; show(); });
        }
    }, 'echoKey', id)));
    status.textContent = 'Watch, then tap the same pictures in order.';
    scene([h("h2", null, "Copy the sequence"), status, grid, progress, btn('Play sequence', show, 'primary echoStart')]);
    busy = true;
    later(600, () => { busy = false; show(); });
}
const paintPairs = [
    ['Red', 'Yellow', 'Orange', '#f28026'], ['Yellow', 'Blue', 'Green', '#2c9658'], ['Red', 'Blue', 'Purple', '#894bbc'], ['Red', 'White', 'Pink', '#f99ab7'], ['Black', 'White', 'Grey', '#7b8592'], ['Blue', 'White', 'Sky blue', '#80cdf9'], ['Green', 'White', 'Mint', '#8ddabd'], ['Purple', 'White', 'Lavender', '#be99ec'], ['Green', 'Black', 'Dark green', '#185133']
];
function mixBoard() {
    let i = 0, first = 0;
    const deck = shuffle(paintPairs.slice(0, [3, 6, 9][level])).slice(0, 3);
    function round() {
        let chosen = [], clean = true;
        const [a, b, goal, color] = deck[i], options = shuffle(['Red', 'Yellow', 'Blue', ...(level ? ['White', 'Black'] : []), ...(level === 2 ? ['Green', 'Purple'] : [])]);
        const colours = { Red: '#e44a4e', Blue: '#2363c9', Yellow: '#ffd230', White: '#fff', Black: '#233443', Green: '#2c9658', Purple: '#894bbc' };
        const result = h("div", { class: "mixSet" }), info = h("p", { role: "status" }, "Tap two paints.");
        function show() {
            result.replaceChildren(...options.map(name => btn([h("i", { style: 'background:' + colours[name] }), name], () => {
                if (chosen.includes(name)) {
                    chosen = chosen.filter(n => n !== name);
                    show();
                    return;
                }
                chosen.push(name);
                if (chosen.length === 2) {
                    if (chosen.includes(a) && chosen.includes(b)) {
                        if (clean)
                            first++;
                        pop();
                        scene([h("div", { class: "swatch", style: 'background:' + color }), h("h2", null,
                                a,
                                " + ",
                                b,
                                " \u2192 ",
                                goal), h("p", null, "Real paint can look different. Try this pair on paper."), btn(++i === 3 ? 'Finish' : 'Next mix', () => i === 3 ? finish('Three new colours!', first, 3) : round(), 'primary mixNext')]);
                        return;
                    }
                    const match = paintPairs.find(([x, y]) => chosen.includes(x) && chosen.includes(y));
                    info.textContent = (match ? 'That pair makes ' + match[2].toLowerCase() + '. ' : '') + 'Try another pair.';
                    clean = false;
                    chosen = [];
                    pop(false);
                }
                else
                    info.textContent = 'Now choose one more.';
                show();
            }, 'mixChoice ' + (chosen.includes(name) ? 'selected' : ''))));
        }
        show();
        scene([h("small", null,
                i + 1,
                " / 3 \u00B7 Paint colours"), h("div", { class: "swatch", style: 'background:' + color }), h("h2", null,
                "Mix ",
                goal.toLowerCase()), result, info, btn('Hint', () => { clean = false; info.textContent = 'Try ' + a.toLowerCase() + ' and ' + b.toLowerCase() + '.'; }, 'quiet')]);
        speak('Can you mix ' + goal + '?');
    }
    round();
}
function slideBoard() {
    const n = [2, 3, 4][level], last = n * n - 1, goal = range(last + 1).map(i => (i + 1) % (last + 1));
    const grid = tray(n, 'slideGrid'), status = h("small", { role: "status" });
    let steps = 0;
    // Remember the route from solved to current, removing cycles as they occur.
    let trail = [goal];
    const here = () => trail[trail.length - 1];
    function move(i) {
        const p = [...here()], j = p.indexOf(0);
        if (!neighboursOf(j, n).includes(i) || i === j)
            return false;
        p[j] = p[i];
        p[i] = 0;
        const cycle = trail.findIndex(r => r.join() === p.join());
        if (cycle < 0)
            trail.push(p);
        else
            trail.length = cycle + 1;
        return true;
    }
    for (let i = 0; i < [4, 12, 25][level]; i++) {
        const j = here().indexOf(0), prev = trail[trail.length - 2]?.indexOf(0);
        move(pick(neighboursOf(j, n).filter(k => k !== j && k !== prev)));
    }
    if (trail.length === 1)
        move(last - 1);
    const initial = [...trail];
    function draw() {
        status.textContent = steps + ' moves';
        grid.replaceChildren(...here().map((x, i) => x === 0 ? h("span", { class: "slideEmpty" }) : btn(x, () => {
            if (!move(i)) {
                status.textContent = 'Choose a tile next to the gap.';
                return;
            }
            steps++;
            pop();
            if (trail.length === 1)
                finish('All tiles in order!');
            else
                draw();
        }, 'slidePiece ' + (x === i + 1 ? 'inPlace' : ''))));
    }
    draw();
    scene([h("h2", null, "Slide into order"), h("p", null,
            "Tap a neighbour of the gap. Arrange 1 to ",
            last,
            " in rows, ending with the gap at bottom right."), grid, status, gameHint(() => suggestMove(grid, trail[trail.length - 2].indexOf(0))), btn('Restart', () => { trail = [...initial]; steps = 0; draw(); }, 'quiet')]);
}
function routeHint(from, options, goal) {
    const seen = new Set([from.join()]), queue = options(from).map(e => ({ first: e.label, s: e.to }));
    for (let i = 0; i < queue.length; i++) {
        const { first, s } = queue[i];
        if (goal(s))
            return first;
        if (seen.has(s.join()))
            continue;
        seen.add(s.join());
        for (const e of options(s))
            queue.push({ first, s: e.to });
    }
    return '';
}
function towerEdges(s) {
    const out = [];
    for (let i = 0; i < 3; i++) {
        const ring = s.indexOf(i);
        if (ring < 0)
            continue;
        for (let j = 0; j < 3; j++) {
            if (i === j || s.indexOf(j) !== -1 && s.indexOf(j) < ring)
                continue;
            const to = [...s];
            to[ring] = j;
            out.push({ label: i + '>' + j, to });
        }
    }
    return out;
}
function towerBoard() {
    const n = level + 3, initial = range(n).map(() => 0), goal = (s) => s.every(x => x === 2);
    let chosen = -1, state = initial, history = [];
    const grid = tray(3, 'rods'), info = h("p", { role: "status" }, "Tap a stack, then its destination.");
    function draw() {
        grid.replaceChildren(...['A', 'B', 'C'].map((name, i) => btn([h("div", { class: "tower" }, range(n).filter(k => state[k] === i).map(k => h("b", { style: 'width:' + (37 + 58 * k / (n - 1)) + '%;background:' + ['#f5ab34', '#008b88', '#d66247', '#497bc0', '#7253b6'][k] }, k + 1))), name], () => {
            if (chosen === -1) {
                if (!state.includes(i)) {
                    info.textContent = 'That stack is empty.';
                    return;
                }
                chosen = i;
                draw();
                return;
            }
            const next = towerEdges(state).find(x => x.label === chosen + '>' + i);
            chosen = -1;
            if (!next) {
                info.textContent = 'A large disc cannot sit on a smaller one.';
                draw();
                return;
            }
            history.push(state);
            state = next.to;
            info.textContent = history.length + ' moves';
            pop();
            if (goal(state))
                finish('Tower moved in ' + history.length + ' moves!');
            else
                draw();
        }, 'towerKey ' + (chosen === i ? 'selected' : ''), 'Stack ' + name)));
    }
    draw();
    scene([h("h2", null, "Move the stack to C"), h("p", null, "Move one top disc at a time. Smaller discs always go on top."), grid, info, gameHint(() => { chosen = -1; draw(); info.textContent = routeHint(state, towerEdges, goal).split('>').map(v => 'ABC'[+v]).join(' → '); }), btn('Undo', () => { chosen = -1; state = history.pop() || initial; info.textContent = history.length + ' moves'; draw(); }, 'quiet')]);
}
function jugEdges(s, caps) {
    const [a, b] = s, [A, B] = caps, f = Math.min(a, B - b), g = Math.min(b, A - a);
    return [[A, b], [a, B], [0, b], [a, 0], [a - f, b + f], [a + g, b - g]].map((to, i) => ({ to, label: ['Fill A', 'Fill B', 'Empty A', 'Empty B', 'A → B', 'B → A'][i] })).filter(e => e.to.join() !== s.join());
}
function pourBoard() {
    const [x, y, goal] = pick([[[3, 5, 2], [4, 7, 3], [2, 5, 1]], [[3, 5, 4], [4, 7, 2], [5, 8, 6]], [[7, 11, 6], [5, 9, 3], [7, 10, 1]]][level]);
    const options = (s) => jugEdges(s, [x, y]), done = (s) => s.includes(goal);
    let state = [0, 0], history = [];
    const cups = h("div", { class: "jugs", dir: "ltr" }), controls = h("div", { class: "tools" }), msg = h("p", { role: "status" });
    function draw() {
        cups.replaceChildren(...state.map((v, i) => h("div", null,
            h("div", { class: "vessel", style: 'height:' + (84 + 68 * [x, y][i] / y) + 'px' },
                h("i", { style: 'height:' + 100 * v / [x, y][i] + '%' }),
                h("b", null,
                    v,
                    " L")),
            h("b", null,
                'AB'[i],
                " \u00B7 ",
                [x, y][i],
                " L"))));
        controls.replaceChildren(...options(state).map(e => btn(e.label, () => { pop(); history.push(state); state = e.to; msg.textContent = history.length + ' moves'; if (done(state))
            finish('Exactly ' + goal + ' litres!');
        else
            draw(); }, 'pill jugAction')));
    }
    draw();
    scene([h("h2", null,
            "Measure ",
            goal,
            " litres"), h("p", null, "Get the target in either jug. Pour until the source is empty or the other jug is full."), cups, controls, msg, gameHint(() => { msg.textContent = routeHint(state, options, done); }), btn('Undo', () => { state = history.pop() || [0, 0]; msg.textContent = history.length + ' moves'; draw(); }, 'quiet')]);
}
const themedWords = [
    'SUN AIR SKY RAIN WIND STAR MOON CLOUD STORM EARTH COMET ORBIT VENUS SATURN METEOR GALAXY',
    'CAT DOG ANT BEE BIRD FROG FISH GOAT TIGER ZEBRA WHALE SHARK PANDA TURTLE RABBIT PARROT',
    'CUP PAN EGG JAM MILK CORN RICE PEAR APPLE MANGO BREAD GRAPE LEMON CHERRY CHEESE YOGURT',
    'PEN INK MAP ART BOOK DESK PAGE LINE PAPER PAINT RULER BRUSH CHALK PENCIL LETTER SCHOOL',
    'BUS CAR VAN JET BOAT ROAD RAIL PORT TRAIN TRACK SHIP CANOE TRUCK BRIDGE ISLAND ROCKET',
    'SEA BAY ICE MUD LAKE LEAF TREE SAND GRASS RIVER OCEAN WATER WOODS FOREST VALLEY DESERT',
    'RAM BIT WEB APP CODE DATA BYTE WIFI INPUT FILE LOGIC PIXEL MOUSE SCREEN MEMORY OUTPUT',
    'ADD SUM TEN SIX ZERO FIVE UNIT AREA ANGLE GRAPH SHARE EQUAL TOTAL DOUBLE NUMBER SQUARE'
];
function makeHunt(l) {
    const n = l + 5, letters = range(n * n).map(() => ''), theme = rand(0, themedWords.length - 1);
    const words = shuffle(themedWords[theme].split(' ').filter(w => w.length <= n && w.length >= l + 3)).slice(0, l + 3);
    const dirs = [[0, 1], [1, 0], ...(l ? [[1, 1]] : []), ...(l === 2 ? [[0, -1], [-1, 0], [1, -1]] : [])];
    const placed = [];
    for (const word of words) {
        let ids = [];
        for (const from of shuffle(range(n * n))) {
            for (const [di, dj] of shuffle(dirs)) {
                const y = Math.floor(from / n) + (word.length - 1) * di, x = from % n + (word.length - 1) * dj;
                if (y < 0 || x < 0 || y >= n || x >= n)
                    continue;
                const seq = range(word.length).map(k => from + k * (di * n + dj));
                if (seq.every((v, i) => !letters[v] || letters[v] === word[i])) {
                    ids = seq;
                    break;
                }
            }
            if (ids.length)
                break;
        }
        if (ids.length) {
            ids.forEach((x, i) => letters[x] = word[i]);
            placed.push({ word, ids });
        }
    }
    return { n, letters: letters.map(c => c || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[rand(0, 25)]), placed, theme };
}
function huntBoard() {
    const { n, letters, placed, theme } = makeHunt(level), grid = tray(n, 'hunt'), words = h("div", { class: "targets" }), info = h("p", { role: "status" }, "Tap the first and last letter.");
    let from = -1;
    const done = new Set(), found = new Set();
    function draw() {
        words.replaceChildren(...placed.map(t => h("b", { class: found.has(t.word) ? 'complete' : '' }, t.word)));
        grid.replaceChildren(...letters.map((c, i) => btn(c, () => {
            if (from < 0) {
                from = i;
                draw();
                info.textContent = 'Now tap the last letter.';
                return;
            }
            const a = from;
            from = -1;
            const dy = Math.floor(i / n) - Math.floor(a / n), dx = i % n - a % n, len = Math.max(Math.abs(dx), Math.abs(dy)), step = Math.sign(dy) * n + Math.sign(dx);
            const ids = range(len + 1).map(k => a + k * step), text = ids.map(k => letters[k]).join('');
            const answer = placed.find(t => !found.has(t.word) && (t.word === text || Array.from(t.word).reverse().join('') === text));
            if (answer && (dy === 0 || dx === 0 || Math.abs(dy) === Math.abs(dx))) {
                found.add(answer.word);
                ids.forEach(v => done.add(v));
                pop();
                info.textContent = answer.word + ' found!';
                if (placed.length === found.size) {
                    finish('All words found!');
                    return;
                }
            }
            else
                info.textContent = 'Choose a straight line for a word on the list.';
            draw();
        }, 'huntKey ' + (from === i ? 'selected' : done.has(i) ? 'found' : ''))));
    }
    draw();
    scene([h("h2", null,
            ['Sky', 'Animals', 'Food', 'School', 'Travel', 'Nature', 'Computers', 'Maths'][theme],
            " words"), words, grid, info, gameHint(() => { const t = placed.find(t => !found.has(t.word)); from = t.ids[0]; draw(); suggestMove(grid, t.ids[t.ids.length - 1]); info.textContent = 'Tap the outlined end of ' + t.word + '.'; })]);
}
function sumBoard() {
    const count = level + 2, nums = shuffle(range(8 + level * 15).map(i => i + 1)).slice(0, count + 3), target = nums.slice(0, count).reduce((a, b) => a + b);
    const list = shuffle(nums), selected = new Set(), cards = tray(3, 'numbers'), msg = h("p", { role: "status" }), eq = h("div", { class: "equation" });
    const total = () => [...selected].reduce((s, v) => s + v, 0);
    function draw() {
        eq.textContent = ([...selected].join(' + ') || '?') + ' = ' + total();
        cards.replaceChildren(...list.map(x => btn(x, () => {
            if (selected.has(x))
                selected.delete(x);
            else if (selected.size < count)
                selected.add(x);
            else {
                msg.textContent = 'Tap a selected tile to remove it.';
                return;
            }
            pop();
            if (total() === target && selected.size === count) {
                finish('Exactly ' + target + '!');
                return;
            }
            msg.textContent = selected.size === count ? 'Try replacing a number.' : (count - selected.size) + ' tiles left';
            draw();
        }, 'sumKey ' + (selected.has(x) ? 'selected' : ''))));
    }
    draw();
    scene([h("h2", null,
            "Make ",
            target,
            " with ",
            count,
            " tiles"), eq, cards, msg, gameHint(() => { const wrong = [...selected].find(x => nums.indexOf(x) >= count), next = wrong ?? nums.find(x => !selected.has(x)); suggestMove(cards, list.indexOf(next)); msg.textContent = (wrong ? 'Remove ' : 'Add ') + next; }), btn('Clear', () => { selected.clear(); draw(); msg.textContent = ''; }, 'quiet')]);
}
function boxBoard() {
    function begin(friend) {
        const n = level + 2, w = n * 2 + 1, total = n * n;
        const grid = tray(w, 'boxes'), status = h("p", { role: "status" }), points = h("div", { class: "pointsBox", dir: "ltr" });
        const owner = range(w * w).map(() => -1), centres = range(w * w).filter(i => i % w % 2 === 1 && Math.floor(i / w) % 2 === 1);
        const score = [0, 0];
        let who = 0, locked = false;
        const available = () => range(w * w).filter(i => i % 2 === 1 && owner[i] === -1);
        const adjacent = (x) => centres.filter(i => Math.abs(i - x) === 1 || Math.abs(i - x) === w);
        const edges = (i) => [i - 1, i + 1, i - w, i + w].filter(j => owner[j] !== -1).length;
        const tiles = ['Coral', friend ? 'Blue' : 'Computer'];
        function move(x) {
            if (owner[x] !== -1)
                return;
            owner[x] = who;
            let gained = 0;
            for (const c of adjacent(x))
                if (edges(c) === 4) {
                    owner[c] = who;
                    score[who]++;
                    gained++;
                }
            if (!gained)
                who = 1 - who;
            locked = !friend && who === 1;
            draw();
            if (score[0] + score[1] === total) {
                locked = true;
                status.textContent = 'All boxes claimed';
                later(750, () => finish((score[0] === score[1] ? 'A draw' : tiles[score[0] > score[1] ? 0 : 1] + ' wins') + ' · ' + score.join(' / ')));
                return;
            }
            if (locked)
                later(440, () => {
                    const rating = (i) => adjacent(i).reduce((v, k) => v + (edges(k) === 3 ? 10 : edges(k) === 2 && level > 0 ? -3 : 0), 0);
                    const next = shuffle(available()).sort((a, b) => rating(b) - rating(a))[0];
                    move(next);
                });
        }
        function draw() {
            points.replaceChildren(...tiles.map((s, i) => h("b", { class: 'team' + i },
                s,
                " \u00B7 ",
                score[i])));
            status.textContent = tiles[who] + ' to play';
            grid.style.gridTemplateColumns = 'repeat(' + n + ', 1fr 1.5fr) 1fr';
            grid.style.gridTemplateRows = 'repeat(' + n + ', 1fr 1.5fr) 1fr';
            grid.replaceChildren(...owner.map((v, i) => i % 2 ? h("button", { class: 'edge ' + (i % w % 2 ? 'across' : 'upright') + ' team' + v, disabled: v !== -1 || locked, "aria-label": 'Line ' + i, onclick: () => { if (!locked) {
                    pop();
                    move(i);
                } } },
                h("i", null)) : centres.includes(i) ? h("span", { class: 'owner team' + v }, v === 0 ? '●' : v === 1 ? '◆' : '') : h("span", { class: "joint" })));
        }
        draw();
        scene([points, grid, status, h("small", null, "Tap a dashed line. The last side wins the box and another turn."), btn('Change players', boxBoard, 'quiet')]);
    }
    scene([h("h2", null, "Who will play?"), h("p", null, "Complete the most squares. Share this screen or challenge the computer."), btn('Play computer', () => begin(false), 'primary'), btn('Two players', () => begin(true), 'pill')]);
}

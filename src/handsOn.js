// Hands-on puzzles for independent practice. No timers or network calls.
function gardenPuzzle(n) {
    // A random route from the left edge to the right. Each column has one exit.
    const route = [], incoming = range(n * n).map(() => -1), outgoing = [...incoming];
    let row = rand(0, n - 1);
    for (let x = 0; x < n; x++) {
        const y = pick(range(n).filter(v => v !== row));
        const dir = Math.sign(y - row);
        for (let r = row;; r += dir) {
            const i = r * n + x;
            route.push(i);
            incoming[i] = r === row ? 3 : dir > 0 ? 0 : 2;
            outgoing[i] = r === y ? 1 : dir > 0 ? 2 : 0;
            if (r === y)
                break;
        }
        row = y;
    }
    const possible = [3, 6, 12, 9, 5, 10];
    const goal = incoming.map((v, i) => v === -1 ? pick(possible) : (1 << v) | (1 << outgoing[i]));
    const tiles = goal.map(x => pick(possible.filter(v => (v % 5 === 0) === (x % 5 === 0))));
    const rotate = (i) => tiles[i] = ((tiles[i] << 1) & 15) | (tiles[i] >> 3);
    if (tiles[route[0]] === goal[route[0]])
        rotate(route[0]);
    function flow() {
        const water = new Set();
        let at = route[0], entry = 3;
        while (at >= 0 && at < n * n && !water.has(at) && (tiles[at] & (1 << entry))) {
            water.add(at);
            const dir = Math.log2(tiles[at] ^ (1 << entry));
            if (at === route[route.length - 1] && dir === 1)
                return { water, won: true };
            if ((at % n === 0 && dir === 3) || (at % n === n - 1 && dir === 1))
                break;
            at += [-n, 1, n, -1][dir];
            entry = (dir + 2) % 4;
        }
        return { water, won: false };
    }
    return { tiles, route, goal, rotate, flow };
}
function gardenGame() {
    const n = 3 + level, p = gardenPuzzle(n);
    const board = h("div", { class: "irrigation", dir: "ltr", style: '--size:' + n }), status = h("small", { role: "status" });
    let moves = 0;
    function draw() {
        const { water, won } = p.flow();
        if (won) {
            finish('The garden is watered in ' + moves + ' turns!');
            return;
        }
        board.replaceChildren();
        for (let r = 0; r < n; r++) {
            board.append(h("span", null, r === Math.floor(p.route[0] / n) ? '💧' : ''));
            for (let c = 0; c < n; c++) {
                const i = r * n + c, t = p.tiles[i];
                const sides = range(4).filter(d => t & (1 << d));
                const path = sides.map(d => 'M25 25L' + ['25 -1', '51 25', '25 51', '-1 25'][d]).join('');
                const pipe = pic(svg('<path d="' + path + '" stroke="#356459" stroke-width="18" fill="none" stroke-linecap="round"/><path d="' + path + '" stroke="' + (water.has(i) ? '#26bdf2' : '#fffbdd') + '" stroke-width="10" stroke-linecap="round" fill="none"/>', '0 0 50 50'), 'pipe');
                board.append(btn(pipe, () => { moves++; p.rotate(i); pop(); draw(); }, 'pipeTile' + (water.has(i) ? ' wet' : ''), 'Row ' + (r + 1) + ', column ' + (c + 1) + ', ' + sides.map(d => ['up', 'right', 'down', 'left'][d]).join(' and ')));
            }
            board.append(h("span", null, r === Math.floor(p.route[p.route.length - 1] / n) ? '🌻' : ''));
        }
        status.textContent = water.size + ' tiles watered · ' + moves + ' turns';
    }
    draw();
    scene([h("h2", null, "Water the sunflower"), h("p", null, "Tap a pipe to turn it. Connect the drop on the left to the flower on the right."), board, status, gameHint(() => {
            const i = p.route.find(k => p.tiles[k] !== p.goal[k]);
            board.querySelectorAll('.guided').forEach(b => b.classList.remove('guided'));
            if (i !== undefined)
                board.querySelectorAll('button')[i].classList.add('guided');
            status.textContent = 'Turn the outlined pipe once, then check the stream.';
        })]);
}
function pizzaGame() {
    let round = 0, score = 0;
    const deck = shuffle([[2, 1, 1], [4, 3, 1], [3, 2, 1], [4, 1, 1], [3, 1, 1], [5, 2, 1]]);
    function next() {
        const [d, a] = deck[round];
        const scale = level === 0 ? 1 : level === 1 ? 2 : d < 4 ? 3 : 2, n = scale * d, target = a * scale;
        const selected = new Set(), tray = h("div", { class: "pizza", dir: "ltr" }), feedback = h("p", { role: "status" }), actions = h("div", { class: "tools" });
        let first = true;
        const text = (a === 1 ? '1' : String(a)) + ' / ' + d;
        const point = (angle, r) => [Math.cos(angle) * r + 150, Math.sin(angle) * r + 150].join(' ');
        function draw() {
            const disk = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            disk.setAttribute('viewBox', '0 0 300 300');
            for (let j = 0; j < n; j++) {
                const start = j * Math.PI * 2 / n - Math.PI / 2, end = start + Math.PI * 2 / n;
                const piece = document.createElementNS(disk.namespaceURI, 'g');
                const chosen = selected.has(j);
                piece.setAttribute('role', 'button');
                piece.setAttribute('tabindex', '0');
                piece.setAttribute('aria-label', 'Slice ' + (j + 1));
                piece.setAttribute('aria-pressed', String(chosen));
                const path = 'M150 150 L' + point(start, 140) + ' A140 140 0 0 1 ' + point(end, 140) + 'Z';
                piece.innerHTML = '<path d="' + path + '" fill="' + (chosen ? '#ffe083' : '#f8f3e9') + '" stroke="#a55c28" stroke-width="3"/><path d="M' + point(start, 132) + ' A132 132 0 0 1 ' + point(end, 132) + '" fill="none" stroke="' + (chosen ? '#e89540' : '#dcc6aa') + '" stroke-width="10"/>' + (chosen ? [.33, .67].map((t, k) => '<circle transform="translate(' + point(start + (end - start) * t, 70 + 29 * k) + ')" r="11" fill="#d74c3e"/><ellipse transform="translate(' + point(start + (end - start) * (1 - t), 73 + 31 * k) + ') rotate(32)" rx="6" ry="10" fill="#269263"/>').join('') : '');
                function tap() { if (selected.has(j))
                    selected.delete(j);
                else
                    selected.add(j); pop(); draw(); }
                piece.onclick = tap;
                piece.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    tap();
                    tray.querySelectorAll('g')[j]?.focus();
                } };
                disk.append(piece);
            }
            tray.replaceChildren(disk);
            feedback.textContent = selected.size + ' of ' + n + ' slices selected';
        }
        draw();
        const check = () => {
            if (selected.size !== target) {
                first = false;
                pop(false);
                feedback.textContent = (selected.size < target ? 'Add more. ' : 'Remove some. ') + n + ' ÷ ' + d + ' × ' + a + ' = ' + target;
                return;
            }
            if (first)
                score++;
            const copy = tray.cloneNode(true);
            copy.querySelectorAll('g').forEach(g => { g.removeAttribute('tabindex'); g.removeAttribute('role'); });
            scene([h("h2", null,
                    target,
                    " / ",
                    n,
                    " = ",
                    text), copy, h("p", null,
                    "Each of the ",
                    d,
                    " equal parts has ",
                    scale,
                    " ",
                    scale === 1 ? 'slice' : 'slices',
                    "."), btn(round === 2 ? 'Finish' : 'Next pizza', () => ++round === 3 ? finish('Pizza fractions', score, 3) : next(), 'primary pizzaNext')]);
        };
        actions.append(btn('Check slices', check, 'primary checkPizza'), btn('Clear', () => { selected.clear(); draw(); }, 'pill'));
        scene([h("small", null,
                "Pizza ",
                round + 1,
                " / 3"), h("h2", { class: "pizzaGoal" },
                "Make ",
                text,
                " of a pizza"), h("p", null, "Tap slices to add or remove toppings."), tray, feedback, actions]);
    }
    next();
}
function clockDial(value) {
    const end = (t, r) => [140 + Math.sin(t * Math.PI * 2) * r, 140 - Math.cos(t * Math.PI * 2) * r];
    function line(t, a, b, color, w) {
        const [x, y] = end(t, a), [x2, y2] = end(t, b);
        return '<path d="M' + x + ' ' + y + ' L' + x2 + ' ' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"/>';
    }
    const marks = range(60).map(i => line(i / 60, i % 5 ? 116 : 110, 120, i % 5 ? '#c4dad6' : '#356861', i % 5 ? 2 : 4)).join('');
    const nums = range(12).map(i => { const [x, y] = end(i / 12, 94); return '<text x="' + x + '" y="' + (y + 8) + '" font-size="23" text-anchor="middle" font-weight="600" fill="#143857">' + (i || 12) + '</text>'; }).join('');
    return pic(svg('<circle cx="140" cy="140" r="133" fill="#fffcef" stroke="#179681" stroke-width="10"/>' + marks + nums + line(value / 720, -11, 55, '#173858', 12) + line(value / 60, -15, 80, '#d75836', 7) + '<circle cx="140" cy="140" r="8" fill="#173858"/>', '0 0 280 280'), 'setClock');
}
function setClockGame() {
    let count = 0, score = 0;
    const step = [30, 5, 1][level];
    const goals = shuffle(range(720 / step - 1).map(i => (i + 1) * step)).slice(0, 3);
    function next() {
        const time = (v) => (Math.floor(v / 60) || 12) + ':' + String(v % 60).padStart(2, '0');
        const target = goals[count], disk = h("div", { class: "dialBox" }), status = h("p", { role: "status" }), tools = h("div", { class: "dialKeys", dir: "ltr" });
        let now = 0, clean = true;
        const draw = () => { disk.replaceChildren(clockDial(now)); status.textContent = level === 0 ? 'Clock reads ' + time(now) : 'Long hand = minutes. Short hand = hours.'; };
        draw();
        for (const k of [60, ...(level === 2 ? [5, 1] : [step])]) {
            const bump = (v) => { now = (now + v + 720) % 720; draw(); pop(); };
            const units = k === 60 ? '1 hour' : k + ' min';
            tools.append(btn('− ' + units, () => bump(-k), 'pill'), btn('+ ' + units, () => bump(k), 'pill'));
        }
        scene([h("small", null,
                "Clock ",
                count + 1,
                " / 3"), h("h2", { class: "timeGoal" },
                "Set the clock to ",
                time(target)), disk, tools, status, btn('Check time', () => {
                if (now !== target) {
                    clean = false;
                    pop(false);
                    status.textContent = 'It shows ' + time(now) + '. Try setting the minutes first.';
                    return;
                }
                if (clean)
                    score++;
                if (++count === 3)
                    finish('Three clocks set!', score, 3);
                else
                    next();
            }, 'primary checkClock')]);
    }
    next();
}
const sentenceSets = [
    'The cat naps|A dog barks|The sun shines|A bird sings|My kite flies|We play together|I like mangoes|She draws flowers|The rabbit hops|A bus stops|He reads books|My shoes squeak|Two frogs jump|A baby smiles|I see stars|The bees buzz|A bell rings|We share toys|A duck swims|The rain falls',
    'The little owl opens its eyes|We plant seeds in spring|A blue boat crosses the river|The baker kneads the dough|My sister builds a tall tower|The clouds hide the moon|A hungry rabbit eats a carrot|We visit the library together|The wind lifts a paper kite|My friend paints a bright rainbow|An elephant drinks cool water|The train arrives at noon|A turtle rests on a rock|We count shells on the beach|The puppy sleeps in a basket|Our team solves a puzzle|Four ducks follow their mother|A drummer keeps the beat|Grandma tells us a story|The farmer picks ripe apples',
    'The librarian sorted the books by subject|A careful estimate helps us check our answer|The wind changed direction before the race|The engineer tested the bridge with model cars|We checked the timetable before leaving home|A question can lead to a wonderful discovery|The photographer waited for the morning light|Each player took a turn explaining the rules|The map showed a shortcut through the hills|We compared the prices of three different tickets|The gardener saved seeds for the next season|A steady rhythm helped the team work together|We divided the project into smaller tasks|A little practice can make a difficult task easier|Our neighbours planted trees beside the playground|The class collected ideas for a new invention|The compass needle pointed towards the north|A second example made the pattern clearer|The carpenter measured the shelf before cutting it|A thoughtful listener gives everyone time to speak'
].map(row => row.split('|'));
function sentenceGame() {
    let round = 0, score = 0;
    const deck = shuffle(sentenceSets[level]).slice(0, 3);
    function next() {
        const phrase = deck[round], words = phrase.split(' '), order = shuffle(range(words.length)), used = [];
        if (order.every((v, i) => v === i))
            order.reverse();
        const line = h("div", { class: "sentenceLine" }), pieces = h("div", { class: "wordBank" }), tip = h("p", { role: "status" });
        let clean = true;
        function draw() {
            line.replaceChildren(...used.map((v, j) => btn(words[v], () => { used.splice(j, 1); draw(); }, 'pill chosenWord')));
            if (!used.length)
                line.textContent = 'Your sentence goes here.';
            pieces.replaceChildren(...order.filter(i => !used.includes(i)).map(i => btn(words[i], () => { used.push(i); draw(); pop(); }, 'wordPiece')));
            tip.textContent = 'Tap a placed word to return it.';
        }
        function check() {
            const result = used.map(i => words[i]).join(' ');
            if (result !== phrase) {
                clean = false;
                const at = words.findIndex((v, i) => v !== words[used[i]]);
                tip.textContent = 'Try “' + words[at] + '” in position ' + (at + 1) + '.';
                pop(false);
                return;
            }
            if (clean)
                score++;
            if (++round === 3)
                finish('Sentence workshop', score, 3);
            else
                next();
        }
        draw();
        scene([h("small", null,
                "Sentence ",
                round + 1,
                " / 3"), h("h2", null, "Put the words in order"), h("p", null, "Rebuild one sentence. Start with the capital letter."), line, pieces, tip, btn('Check sentence', check, 'primary checkSentence'), btn('Show the sentence', () => { clean = false; tip.textContent = phrase + '.'; speak(phrase, true); }, 'pill revealPhrase')]);
    }
    next();
}

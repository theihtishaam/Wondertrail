const shapes = ['circle', 'triangle', 'square', 'star', 'heart', 'diamond'];
const figures = ['<circle cx="50" cy="50" r="39"/>', '<path d="M50 7L95 87H5Z"/>', '<rect x="11" y="11" width="78" height="78" rx="5"/>', '<path d="M50 2L65 34 99 38 73 63 80 98 50 80 20 98 27 63 1 38 35 34Z"/>', '<path d="M50 94C-46 27 29-15 50 26 71-15 146 27 50 94"/>', '<path d="M50 3L90 50 50 97 10 50Z"/>'];
function shape(i, colour) { return pic(svg('<g fill="' + colour + '">' + figures[i] + '</g>'), 'shape'); }
function numeric(prompt, value, why, hint, l, extra = '', visual) {
    const set = new Set([value]);
    const jumps = shuffle([1, -1, 2, -2, 3, -3, 5, -5, 10, -10]);
    for (const j of jumps) {
        if (value + j >= 0)
            set.add(value + j);
        if (set.size >= (l === 0 ? 3 : 4))
            break;
    }
    return { id: '', prompt, answer: value + extra, choices: shuffle([...set].map(x => x + extra)), why, hint, visual };
}
function generated(id, l) {
    if (id === 'abc' || id === 'shapes') {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), isABC = id === 'abc';
        const pool = isABC ? letters : shapes, a = pick(pool), lower = l === 2;
        const conv = (x) => !isABC ? x : l === 1 ? x.toLowerCase() : x;
        return { id: '', prompt: isABC ? l === 0 ? 'Find the same letter' : lower ? 'Find the capital letter' : 'Find the small letter' : 'Find the same shape', visual: lower ? a.toLowerCase() : a, answer: conv(a), choices: shuffle([a, ...shuffle(pool.filter(x => x !== a)).slice(0, l === 2 ? 3 : 2)].map(conv)), why: isABC ? a + ' and ' + a.toLowerCase() + ' are a pair.' : 'You found the ' + a + '!', hint: isABC ? 'Look for the letter ' + a + '.' : 'Look at the outline. It is a ' + a + '.' };
    }
    if (id === 'count') {
        const n = rand(1, [3, 6, 10][l]);
        const q = numeric('How many stars?', n, 'There ' + (n === 1 ? 'is one star.' : 'are ' + n + ' stars.'), 'Tap each star once. Count the ones you have tapped.', l, '', String(n));
        q.choices = shuffle(range([3, 6, 10][l]).map(i => String(i + 1)).filter(x => x !== q.answer)).slice(0, 2 + l % 2);
        q.choices.push(q.answer);
        q.choices = shuffle(q.choices);
        return q;
    }
    let a = rand(2, [8, 12, 24][l]), b = rand(2, [5, 10, 15][l]);
    if (id === 'math') {
        const op = pick([['+', '−'], ['+', '−', '×', '÷'], ['×', '÷', 'two']][l]);
        if (op === '+')
            return numeric(a + ' + ' + b + ' = ?', a + b, 'Start at ' + a + ' and count forward ' + b + ' to reach ' + (a + b) + '.', 'Example: 4 + 2 means count on from 4 to 5, then 6.', l);
        if (op === '−')
            return numeric((a + b) + ' − ' + b + ' = ?', a, 'Check by adding back. ' + a + ' + ' + b + ' = ' + (a + b) + '.', 'Count backwards by ' + b + ' or find the missing part.', l);
        if (op === '×')
            return numeric(a + ' × ' + b + ' = ?', a * b, a + ' groups of ' + b + ' give ' + a * b + '.', 'Double ' + b + ' to find two groups, then keep adding groups.', l);
        if (op === '÷')
            return numeric(a * b + ' ÷ ' + b + ' = ?', a, 'There are ' + a + ' equal groups because ' + a + ' × ' + b + ' = ' + a * b + '.', 'What number times ' + b + ' gives ' + a * b + '?', l);
        return numeric(a + ' + ' + b + ' × 3 = ?', a + b * 3, 'Multiply first. ' + b + ' × 3 = ' + 3 * b + ', then add ' + a + '.', 'Multiplication comes before addition.', l);
    }
    if (id === 'sequence') {
        const geometric = l === 2 && rand(0, 1), step = l === 0 ? rand(1, 3) : b;
        let xs = [a];
        for (let i = 0; i < 4; i++)
            xs.push(geometric ? xs[i] * 2 : xs[i] + step + (l === 2 ? i : 0));
        return numeric(xs.slice(0, 4).join(',  ') + ',  …', xs[4], (geometric ? 'Keep doubling.' : l === 2 ? 'Add ' + step + ', ' + (step + 1) + ', ' + (step + 2) + ', then ' + (step + 3) + '.' : 'Add ' + step + ' each time.') + ' Next comes ' + xs[4] + '.', 'Try comparing neighbours. Find a simple rule using differences or doubling.', l);
    }
    if (id === 'fractions') {
        const den = pick([2, 3, 4, 5, 6, 8]), num = l === 0 ? 1 : rand(1, den - 1), n = den * a;
        if (l === 2) {
            const m = rand(2, 7);
            return numeric(num + '/' + den + ' = ?/' + den * m, num * m, 'Multiply numerator and denominator by ' + m + '. The missing numerator is ' + num * m + '.', 'What factor turns ' + den + ' into ' + den * m + '? Scale both parts equally.', l);
        }
        return numeric('What is ' + num + '/' + den + ' of ' + n + '?', a * num, 'Divide ' + n + ' into ' + den + ' groups of ' + a + '. Take ' + num + ' groups to get ' + a * num + '.', 'Divide by the bottom number, then multiply by the top number.', l);
    }
    if (id === 'algebra') {
        if (l === 0)
            return numeric('x + ' + b + ' = ' + (a + b) + '. Find x.', a, 'Subtract ' + b + ' from both sides. x = ' + a + '.', 'Undo the addition. For x + 3 = 8, subtract 3 to get 5.', l);
        const m = rand(2, 7), c = l === 2 ? rand(1, m - 1) : 0;
        return numeric(m + 'x + ' + b + ' = ' + (c ? c + 'x + ' : '') + ((m - c) * a + b) + '. Find x.', a, (c ? 'Subtract ' + c + 'x from both sides. ' : '') + 'Subtract ' + b + ' to get ' + (m - c) + 'x = ' + (m - c) * a + '. Divide by ' + (m - c) + ' to get ' + a + '.', 'Keep the equation balanced. Gather x terms on the left and numbers on the right.', l);
    }
    if (id === 'money') {
        if (!l) {
            const cost = rand(3, 19);
            return numeric('You pay 20 AED for a snack costing ' + cost + ' AED. Your change?', 20 - cost, '20 − ' + cost + ' = ' + (20 - cost) + ' AED.', 'Subtract the price from the money you gave.', l, ' AED');
        }
        if (l === 1 || rand(0, 1)) {
            const price = 20 * rand(2, 15), percent = pick([10, 15, 20, 25, 30, 35]), off = price * percent / 100;
            return numeric('A ' + price + ' AED bag is ' + percent + '% off. What do you pay?', price - off, percent + '% of ' + price + ' is ' + off + '. Subtract ' + off + ' to pay ' + (price - off) + ' AED.', 'First multiply the price by ' + percent + ' and divide by 100. Subtract that discount.', l, ' AED');
        }
        const delta = rand(1, 6);
        return numeric('Pack A has ' + b + ' items for ' + a * b + ' AED. Pack B has ' + (b + 2) + ' for ' + (a + delta) * (b + 2) + ' AED. How much cheaper is A per item?', delta, 'A costs ' + a + ' AED each. B costs ' + (a + delta) + ' AED each. The difference is ' + delta + ' AED.', 'Divide each price by its quantity, then compare.', l, ' AED');
    }
    return labQ(id, l);
}
function deck(id, l, n) {
    const p = player();
    if (id === 'review')
        return [...p.review].sort((a, b) => a.due - b.due).map(r => bank.find(f => f.id === r.id)).filter((x) => !!x).slice(0, 5).map(factQuestion);
    const all = bank.filter(f => f.topic === id);
    if (all.length) {
        const due = all.filter(f => p.review.some(r => r.id === f.id && r.due <= Date.now()));
        const same = shuffle(all.filter(f => f.tier === l)), more = shuffle(all.filter(f => f.tier < l)).sort((a, b) => b.tier - a.tier);
        const recent = p.recent || [];
        const candidates = [...same, ...more];
        const seen = new Set(p.seen || []);
        const pool = [...new Set([...due, ...candidates.filter(f => !seen.has(f.id)), ...candidates.filter(f => !recent.includes(f.id)), ...candidates])];
        return pool.slice(0, n).map(factQuestion);
    }
    const items = [];
    for (let i = 0; i < 120 && items.length < n; i++) {
        const q = generated(id, l);
        if (!items.some(x => x.prompt === q.prompt && x.visual === q.visual))
            items.push(q);
    }
    return items;
}
function quiz() {
    const p = player(), focus = focusFact;
    focusFact = undefined;
    const questions = deck(active, level, pathIndex === 0 ? 3 : 5);
    if (focus) {
        const other = questions.filter(q => q.id !== focus.id);
        questions.splice(0, questions.length, factQuestion(focus), ...other.slice(0, 4));
    }
    let index = 0, first = 0;
    function ask() {
        const q = questions[index];
        if (!q) {
            leaveGame();
            return;
        }
        let clean = true, done = false;
        const status = h("div", { class: "feedback", "aria-live": "polite" }), hint = btn([icon('bulb'), 'Hint'], () => {
            if (!done) {
                clean = false;
                status.className = 'feedback help';
                status.replaceChildren(q.hint);
                speak(q.hint);
            }
        }, 'quiet');
        const choices = h("div", { class: 'answers ' + (q.visual && !['clock', 'pyramid'].includes(active) ? 'pictureAnswers' : '') });
        const drawing = h("div", { class: 'visual ' + active });
        if (active === 'count') {
            let taps = 0;
            for (const i of range(+q.visual)) {
                const b = btn(icon('star'), () => {
                    if (!b.classList.contains('tapped') && !done) {
                        b.classList.add('tapped');
                        b.replaceChildren(String(++taps));
                        pop();
                        speak(String(taps));
                    }
                }, 'counter', 'Count star ' + (i + 1));
                drawing.append(b);
            }
        }
        else if (active === 'clock')
            drawing.append(clockFace(q.visual));
        else if (active === 'pyramid')
            drawing.append(drawPyramid(q.visual));
        else if (active === 'shapes')
            drawing.append(shape(shapes.indexOf(q.visual), '#178276'));
        else if (q.visual)
            drawing.append(q.visual);
        const next = btn([index === questions.length - 1 ? 'Finish' : 'Next', icon('arrow')], () => {
            index++;
            if (index === questions.length)
                finish('Trail complete!', first, questions.length);
            else
                ask();
        }, 'primary');
        const label = q.prompt + (active === 'abc' ? '. ' + q.visual : '') + '. ' + (active === 'shapes' ? '' : q.choices.join('. '));
        for (const [i, answer] of q.choices.entries()) {
            const b = btn(active === 'shapes' ? shape(shapes.indexOf(answer), ['#dd6935', '#2277b6', '#7952af', '#36886a'][i]) : answer, () => {
                if (done || b.hasAttribute('disabled'))
                    return;
                if (answer !== q.answer) {
                    clean = false;
                    b.classList.add('wrong');
                    b.setAttribute('disabled', '');
                    pop(false);
                    status.className = 'feedback help';
                    status.replaceChildren('Try again. ' + q.hint);
                    speak('Try again. ' + q.hint);
                    if (q.id && !p.review.some(r => r.id === q.id)) {
                        p.review.push({ id: q.id, due: Date.now() + 86400000 });
                        save();
                    }
                }
                else {
                    done = true;
                    first += Number(clean);
                    if (q.id) {
                        p.seen ?? (p.seen = []);
                        if (!p.seen.includes(q.id))
                            p.seen.push(q.id);
                        p.recent = [...(p.recent || []).filter(id => id !== q.id), q.id].slice(-14);
                    }
                    b.classList.add('correct');
                    pop();
                    for (const c of choices.children)
                        c.setAttribute('disabled', '');
                    if (q.id) {
                        p.review = p.review.filter(r => r.id !== q.id);
                        if (!clean)
                            p.review.push({ id: q.id, due: Date.now() + 86400000 });
                        save();
                    }
                    status.className = 'feedback good';
                    status.replaceChildren(h("b", null, clean ? 'That’s right!' : 'You got it!'), h("div", null, q.why));
                    speak(q.why);
                    hint.replaceWith(next);
                    next.focus({ preventScroll: true });
                }
                later(40, () => {
                    const target = done ? next : status;
                    if (target.getBoundingClientRect().bottom > innerHeight - 12)
                        target.scrollIntoView({ block: 'end' });
                });
            }, 'answer', answer);
            choices.append(b);
        }
        scene([h("div", { class: "roundhead" },
                h("b", null,
                    "Question ",
                    index + 1,
                    " / ",
                    questions.length),
                h("div", { class: "steps" }, questions.map((_, i) => h("i", { class: i <= index ? 'filled' : '' }))),
                voiceBtn(label)), h("h2", { class: "prompt" }, q.prompt), q.visual && drawing, choices, status, hint]);
        speak(label);
    }
    if (focus) {
        ask();
        return;
    }
    study([...questions], () => {
        if (questions[0]?.id && active !== 'review') {
            const front = questions.shift();
            questions.push(front);
        }
        ask();
    });
}
function pairs() {
    const n = [3, 6, 8][level], pack = shuffle(Object.keys(objects)).slice(0, n);
    const cards = shuffle([...pack, ...pack]);
    let seen = -1, found = 0, moves = 0, busy = false;
    const board = h("div", { class: "pairs board", style: '--cols:' + (n === 3 ? 3 : 4) }), text = h("p", { class: "note", role: "status" });
    const buttons = cards.map((id, i) => {
        const b = btn('?', () => {
            if (busy || b.classList.contains('flipped'))
                return;
            pop();
            b.classList.add('flipped');
            b.replaceChildren(badge(id));
            b.setAttribute('aria-label', id);
            if (seen < 0) {
                seen = i;
                return;
            }
            const a = buttons[seen];
            moves++;
            if (cards[seen] === id) {
                found++;
                a.classList.add('matched');
                b.classList.add('matched');
                text.textContent = found + ' of ' + n + ' pairs · ' + moves + ' turns';
                if (found === n) {
                    busy = true;
                    later(580, () => finish('All ' + n + ' pairs in ' + moves + ' turns!'));
                }
            }
            else {
                busy = true;
                text.textContent = 'Try another pair · ' + moves + ' turns';
                later(data.calm ? 1600 : 1150, () => {
                    for (const c of [a, b]) {
                        c.replaceChildren('?');
                        c.classList.remove('flipped');
                        c.setAttribute('aria-label', 'Hidden card ' + (buttons.indexOf(c) + 1));
                    }
                    busy = false;
                });
            }
            seen = -1;
        }, 'card', 'Hidden card ' + (i + 1));
        return b;
    });
    board.append(...buttons);
    scene([h("h2", null, "Find the pairs"), h("p", null, "Turn over two cards at a time."), board, text]);
    speak('Find two pictures that match.');
}
function memory() {
    const side = level === 2 ? 4 : 3, n = [3, 5, 7][level], tiles = shuffle(range(side * side)).slice(0, n);
    const board = h("div", { class: "board recall", style: '--cols:' + side }), message = h("p", { role: "status" }, "Look for the stars. Take as long as you like."), commands = h("div", null);
    let showing = true, chosen = new Set();
    const buttons = range(side * side).map(i => btn('', () => {
        if (showing || chosen.has(i))
            return;
        if (!tiles.includes(i)) {
            pop(false);
            message.textContent = 'That tile was empty. Try again or take another look.';
            buttons[i].classList.add('wrong');
            buttons[i].textContent = '×';
            return;
        }
        chosen.add(i);
        pop();
        reveal(i);
        message.textContent = chosen.size + ' of ' + n + ' found';
        if (chosen.size === n) {
            showing = true;
            later(500, () => finish('All the stars found!'));
        }
    }, 'tile', 'Tile ' + (i + 1)));
    function reveal(i) { buttons[i].replaceChildren(icon('star')); buttons[i].className = 'tile lit'; buttons[i].setAttribute('aria-label', 'Star on tile ' + (i + 1)); }
    function show() {
        showing = true;
        chosen.clear();
        buttons.forEach((b, i) => { b.className = 'tile'; b.replaceChildren(); b.setAttribute('aria-label', 'Tile ' + (i + 1)); });
        tiles.forEach(reveal);
        message.textContent = 'Remember the ' + n + ' stars. Take as long as you like.';
        commands.replaceChildren(btn('Hide stars', () => { showing = false; tiles.forEach(i => { buttons[i].className = 'tile'; buttons[i].replaceChildren(); buttons[i].setAttribute('aria-label', 'Tile ' + (i + 1)); }); message.textContent = 'Find the hidden stars in any order.'; commands.replaceChildren(btn('Look again', show, 'pill')); }, 'primary'));
    }
    board.append(...buttons);
    show();
    scene([h("h2", null, "Where are the stars?"), message, board, commands]);
}
function sortGame() {
    const word = active === 'words';
    const [target, clue] = pick(vocabulary[level]);
    const events = shuffle(chronology).slice(0, level + 3).sort((a, b) => a[0] - b[0]);
    const values = word ? target.split('') : events.map(e => e[1]);
    const n = values.length;
    let order = shuffle(range(n));
    if (order.every((v, i) => values[v] === values[i]))
        order.push(order.shift());
    let used = [], attempts = 0, assisted = false;
    const tray = h("div", { class: word ? 'letters' : 'events' }), panel = h("div", { class: word ? 'letters slots' : 'events slots' }), feedback = h("p", { class: "note", role: "status" }), tools = h("div", { class: "tools" });
    function draw() {
        tray.replaceChildren();
        panel.replaceChildren();
        order.forEach(i => {
            const b = btn(values[i], () => { used.push(i); pop(); feedback.textContent = ''; draw(); }, word ? 'letter' : 'event');
            if (used.includes(i)) {
                b.setAttribute('disabled', '');
                b.classList.add('used');
            }
            tray.append(b);
        });
        used.forEach((j, i) => panel.append(btn(word ? values[j] : (i + 1) + '. ' + values[j], () => { used.splice(i, 1); feedback.textContent = ''; draw(); }, word ? 'letter placed' : 'event placed', 'Remove ' + values[j])));
        for (let k = used.length; k < n; k++)
            panel.append(h("span", { class: word ? 'letter empty' : 'event empty' }, word ? '' : k + 1));
        const undo = btn([icon('undo'), 'Undo'], () => { used.pop(); draw(); }, 'pill');
        const hint = btn([icon('bulb'), 'Clue'], () => {
            assisted = true;
            const wrong = values.findIndex((v, i) => v !== values[used[i]]);
            feedback.textContent = wrong === -1 ? 'Ready to check.' : word ? 'Letter ' + (wrong + 1) + ' is ' + values[wrong] + '.' : 'Position ' + (wrong + 1) + ' is ' + events[wrong][0] + '. ' + values[wrong] + '.';
        }, 'pill');
        const check = btn('Check', () => {
            if (used.length !== n)
                return;
            const ok = used.every((j, i) => values[j] === values[i]);
            attempts++;
            if (!ok) {
                pop(false);
                let right = 0;
                while (values[used[right]] === values[right])
                    right++;
                used = used.slice(0, right);
                feedback.textContent = 'Try again. ' + (right ? 'The first ' + right + ' stayed in place.' : 'Use a clue to get started.');
                draw();
                return;
            }
            pop();
            tray.replaceChildren();
            panel.replaceChildren(...values.map((v, i) => h("span", { class: word ? 'letter placed' : 'event correct' }, word ? v : events[i][0] + ' · ' + v)));
            feedback.textContent = word ? target + ' · ' + clue : 'From ' + events[0][0] + ' to ' + events[n - 1][0] + ' · ' + (events[n - 1][0] - events[0][0]) + ' calendar years';
            tools.replaceChildren(btn('Finish', () => finish(word ? 'You built ' + target + '!' : 'In the right order!', Number(attempts === 1 && !assisted), 1), 'primary'));
        }, 'primary');
        if (used.length !== n)
            check.setAttribute('disabled', '');
        tools.replaceChildren(undo, hint, check);
    }
    draw();
    scene([h("h2", null, word ? 'Build the word' : 'Oldest to newest'), h("p", null, word ? clue : 'Tap events in order. Tap a placed event to return it.'), panel, tray, feedback, tools]);
    speak(word ? clue : 'Choose the earliest event first.');
}
const directions = ['up', 'forward', 'down', 'left'], dirLabels = ['Up', 'Right', 'Down', 'Left'];
function neighbour(pos, d, size) {
    const x = pos % size + [0, 1, 0, -1][d], y = Math.floor(pos / size) + [-1, 0, 1, 0][d];
    return x < 0 || y < 0 || x >= size || y >= size ? -1 : y * size + x;
}
function solveRoute(size, blocks, from = 0) {
    const q = [[from, []]], seen = new Set([from]);
    while (q.length) {
        const [p, moves] = q.shift();
        if (p === size * size - 1)
            return moves;
        for (let d = 0; d < 4; d++) {
            const k = neighbour(p, d, size);
            if (k < 0 || blocks.has(k) || seen.has(k))
                continue;
            seen.add(k);
            q.push([k, [...moves, d]]);
        }
    }
    return null;
}
function routeMap(size) {
    const blocks = new Set();
    for (const i of shuffle(range(size * size - 2).map(x => x + 1))) {
        blocks.add(i);
        if (!solveRoute(size, blocks))
            blocks.delete(i);
        if (blocks.size >= size * (size - 2) - 1)
            break;
    }
    return blocks;
}
function route() {
    const size = level + 3, end = size * size - 1, blocks = routeMap(size), best = solveRoute(size, blocks);
    let pos = 0, running = false, moves = [], fail = -1, runID = 0;
    const board = h("div", { class: "board route", style: '--cols:' + size }), queue = h("div", { class: "queue" }), status = h("p", { class: "note", role: "status" }, "Add arrows, then run your plan.");
    function draw() {
        board.replaceChildren(...range(end + 1).map(i => h("div", { class: 'square ' + (blocks.has(i) ? 'rock' : ''), "aria-label": 'Row ' + (Math.floor(i / size) + 1) + ', column ' + (i % size + 1) + (blocks.has(i) ? ', tree' : i === pos ? ', robot' : i === end ? ', star' : '') }, i === pos ? badge('robot') : blocks.has(i) ? pic(svg(pine(50, 95, 1.5, '#287659'))) : i === end ? icon('star') : '')));
        queue.replaceChildren(...moves.map((d, i) => h("span", { class: fail === i ? 'badmove' : '', "aria-label": dirLabels[d] }, icon(directions[d]))));
        if (!moves.length)
            queue.textContent = 'Your steps';
    }
    function reset() { pos = 0; fail = -1; status.textContent = 'Steps planned · ' + moves.length; draw(); }
    function play(i) {
        if (pos === end) {
            running = false;
            status.textContent = 'Star reached in ' + i + ' moves. Shortest path: ' + best.length + '.';
            control.replaceChildren(btn('Finish', () => finish('You programmed a route!'), 'primary'));
            arrows.replaceChildren();
            return;
        }
        if (i === moves.length) {
            running = false;
            status.textContent = 'Keep going. Add more steps to reach the star.';
            return;
        }
        const k = neighbour(pos, moves[i], size);
        if (k < 0 || blocks.has(k)) {
            fail = i;
            running = false;
            status.textContent = 'Step ' + (i + 1) + ' is blocked. Undo steps or clear the plan.';
            pop(false);
            draw();
            return;
        }
        pos = k;
        pop();
        draw();
        const id = runID;
        later(data.calm ? 120 : 345, () => {
            if (runID === id)
                play(i + 1);
        });
    }
    const arrows = h("div", { class: "tools" }, directions.map((d, i) => btn(icon(d), () => {
        if (running)
            return;
        if (moves.length >= 32) {
            toast('Use Undo to shorten your plan.');
            return;
        }
        moves.push(i);
        reset();
    }, 'arrowkey', dirLabels[i])));
    const control = h("div", { class: "tools" },
        btn(icon('undo'), () => {
            if (!running) {
                moves.pop();
                reset();
            }
        }, 'circle', 'Undo'),
        btn('Clear', () => { runID++; running = false; moves = []; reset(); }, 'pill'),
        btn([icon('play'), 'Run'], () => {
            if (!moves.length || running)
                return;
            running = true;
            pos = 0;
            fail = -1;
            status.textContent = 'Running…';
            play(0);
        }, 'primary compact'),
        btn(icon('bulb'), () => {
            if (running)
                return;
            let k = 0;
            for (const d of moves) {
                k = neighbour(k, d, size);
                if (k < 0 || blocks.has(k)) {
                    status.textContent = 'Fix the blocked step first.';
                    return;
                }
                if (k === end) {
                    status.textContent = 'Ready. Press Run.';
                    return;
                }
            }
            status.textContent = 'Try adding ' + dirLabels[solveRoute(size, blocks, k)[0]] + '.';
        }, 'circle', 'Next step hint'));
    draw();
    scene([h("h2", null, "Guide the robot"), h("p", null, "Reach the star. Avoid the trees."), board, queue, arrows, control, status]);
}
function peers(i, j) { return Math.floor(i / 4) === Math.floor(j / 4) || i % 4 === j % 4 || (Math.floor(i / 8) === Math.floor(j / 8) && Math.floor(i % 4 / 2) === Math.floor(j % 4 / 2)); }
function solutions(a, limit = 2) {
    const i = a.indexOf(0);
    if (i < 0)
        return Number(!a.some((v, k) => a.some((x, j) => j < k && peers(k, j) && v === x)));
    let count = 0;
    for (let v = 1; v < 5; v++)
        if (!a.some((x, j) => v === x && peers(i, j))) {
            a[i] = v;
            count += solutions(a, limit - count);
            a[i] = 0;
            if (count >= limit)
                break;
        }
    return count;
}
function makeGrid(l) {
    const symbols = shuffle([1, 2, 3, 4]), axis = () => shuffle([0, 2]).flatMap(n => shuffle([n, n + 1]));
    const rows = axis(), cols = axis(), answer = rows.flatMap(r => cols.map(c => symbols[(2 * r + Math.floor(r / 2) + c) % 4])), given = [...answer];
    for (const i of shuffle(range(16))) {
        given[i] = 0;
        if (solutions(given) !== 1)
            given[i] = answer[i];
        if (given.filter(Boolean).length <= [10, 7, 5][l])
            break;
    }
    return { answer, given };
}
function sudoku() {
    const { answer, given } = makeGrid(level), values = [...given];
    let selected = given.indexOf(0), hints = 0;
    const board = h("div", { class: "sudoku board" }), message = h("p", { role: "status", class: "note" }, "Tap a blank square, then choose a number."), tools = h("div", { class: "tools" });
    function draw() {
        board.replaceChildren(...values.map((v, i) => {
            const b = btn(v || '', () => {
                if (!given[i]) {
                    selected = i;
                    draw();
                }
            }, 'cell ' + (given[i] ? 'given ' : i === selected ? 'selected ' : '') + (v && values.some((x, j) => j !== i && peers(i, j) && x === v) ? 'conflict' : ''), 'Row ' + (Math.floor(i / 4) + 1) + ', column ' + (i % 4 + 1) + ', ' + (v || 'empty'));
            if (given[i])
                b.setAttribute('disabled', '');
            return b;
        }));
    }
    function enter(v) {
        values[selected] = v;
        pop();
        draw();
        const found = values.some((x, j) => j !== selected && peers(selected, j) && x === v);
        if (v && found) {
            message.textContent = 'That number repeats in this row, column or box.';
            return;
        }
        if (values.every((x, i) => x === answer[i])) {
            tools.replaceChildren(btn('Finish', () => finish('Grid solved with ' + hints + ' hints!'), 'primary'));
            message.textContent = 'Every row, column and box is complete.';
            return;
        }
        if (v) {
            const n = range(16).map(k => (selected + k + 1) % 16).find(i => !values[i]);
            if (n !== undefined)
                selected = n;
        }
        message.textContent = values.includes(0) ? 'One of each number per row, column and box.' : 'Check the repeated numbers.';
        draw();
    }
    tools.append(h("div", { class: "tools" }, [1, 2, 3, 4].map(v => btn(v, () => enter(v), 'arrowkey'))), h("div", { class: "tools" },
        btn('Erase', () => enter(0), 'pill'),
        btn([icon('bulb'), 'Hint'], () => {
            if (values[selected] === answer[selected])
                selected = values.findIndex((x, i) => x !== answer[i]);
            hints++;
            enter(answer[selected]);
        }, 'pill')));
    draw();
    scene([h("h2", null, "Place 1 to 4"), h("p", null, "Use each number once in every row, column and outlined 2 \u00D7 2 box."), board, message, tools]);
}

// Each player's frontier is stored independently for each age band.
// IDs are stable across languages. Free practice never modifies a frontier.
const roadTracks = [
    ['trace abc count shapes spot pairs amount rainbow repeat alphabet',
        'trace alphabet count mirror blend size calculate echo jigsaw repeat',
        'trace abc calculate spot pairs mirror amount alphabet echo calculate'],
    ['alphabet count trace math wildlife spot order buildsum repeat calculate',
        'alphabet math wordsgrid nature digital balance pairs missing echo calculate',
        'words math clock riddles capitals buildsum sliding wordsgrid order calculate'],
    ['calculate wildlife sequence wordsgrid history pairs math spot digital buildsum',
        'tables geo fractions nature tech years clock math pour calculate',
        'route elements units capitals sequence tower space digital missing calculate'],
    ['calculate digital algebra wordsgrid years units code nature fractions mirror',
        'percent space logic history area route buildsum elements tower calculate',
        'algebra code geo percent logic sliding years pour project calculate'],
    ['calculate money digital wordsgrid percent history balance clock pairs logic',
        'project units code capitals nature tower fractions digital pour calculate',
        'percent years area date elements sliding algebra logic project calculate'],
    ['calculate pairs nature order history spot abc clock mirror wordsgrid',
        'riddles digital money geo years buildsum wildlife sequence pairs calculate',
        'history nature percent tower capitals pour wordsgrid logic project calculate']
].map(course => course.flatMap(s => s.split(' ')));
const roadLabels = ['Easy', 'Medium', 'Hard'];
const roadAwards = ['Trail starter', 'Pathfinder', 'Summit medal'];
const roadGoals = [.6, .7, .8];
let currentStage;
function roadCount() { return player().roads?.[pathIndex] || 0; }
function stageRank(index) { return Math.floor(index / 10); }
function roadCard() {
    const n = roadCount(), end = n === 30, rank = stageRank(Math.min(29, n)), game = roadTracks[pathIndex][Math.min(n, 29)];
    return h("section", { class: "learnRoad" },
        h("div", { class: "lead" },
            h("h2", null, "My learning path"),
            btn(['Stages', icon('right')], () => roadMap(), 'more openRoad')),
        h("button", { class: "feature roadStart", onclick: () => end ? roadMap() : beginStage(n) },
            badge(end ? 'coin' : games[game][2]),
            h("span", null,
                h("small", null, end ? 'All 30 stages complete' : roadLabels[rank] + ' · Stage ' + (n + 1) + ' of 30'),
                h("b", null, end ? 'Summit medal' : gameName(game)),
                meter(n, 30)),
            h("span", { class: "go" }, icon(end ? 'star' : 'play'))));
}
function roadMap(section = stageRank(Math.min(roadCount(), 29))) {
    currentStage = undefined;
    currentTrip = undefined;
    const n = roadCount(), ids = roadTracks[pathIndex], head = section * 10, closed = n < head;
    const left = Math.max(0, head + 10 - n);
    const medal = left === 0;
    mount(page([bar('My learning path', home), h("main", { class: "roadMap" },
            h("section", { class: "roadHero" },
                postcard([0, 2, 6, 3, 10, 11][pathIndex]),
                h("div", null,
                    h("b", null, titles[pathIndex]),
                    h("small", null,
                        n,
                        " / 30 stages")),
                meter(n, 30)),
            h("div", { class: "roadTabs" }, roadLabels.map((t, i) => h("button", { "aria-pressed": String(i === section), onclick: () => roadMap(i) },
                n >= (i + 1) * 10 ? icon('check') : n < i * 10 ? icon('padlock') : null,
                t))),
            h("div", { class: "roadRule" },
                badge(medal ? 'coin' : 'compass'),
                h("div", null,
                    h("strong", null, roadAwards[section]),
                    h("small", null, closed ? 'Complete ' + roadLabels[section - 1] + ' first.' : medal ? 'Medal earned. Replay a stage anytime.' : 'Finish puzzles or score ' + Math.round(100 * roadGoals[section]) + '% on the first try in quizzes.'))),
            !closed && !medal && btn([icon('play'), 'Start stage ' + (n + 1)], () => beginStage(n), 'primary resumeStage'),
            h("div", { class: "roadList" }, range(10).map(j => {
                const i = head + j, id = ids[i], done = i < n, locked = i > n;
                return h("button", { class: 'roadItem ' + (done ? 'passed' : locked ? 'blocked' : 'ready'), disabled: locked, onclick: () => beginStage(i) },
                    h("strong", null, i + 1),
                    badge(games[id][2]),
                    h("span", null,
                        h("b", null, gameName(id)),
                        h("small", null, done ? 'Completed · Replay' : locked ? 'Finish stage ' + i + ' first' : games[id][1])),
                    icon(done ? 'check' : locked ? 'padlock' : 'play'));
            })),
            section < 2 && btn(['View ' + roadLabels[section + 1], icon('right')], () => roadMap(section + 1), 'pill'),
            btn('Free practice', library, 'quiet'))]), home);
}
function beginStage(index) {
    if (!Number.isInteger(index) || index < 0 || index >= 30 || index > roadCount())
        return false;
    const game = roadTracks[pathIndex][index];
    currentTrip = undefined;
    currentStage = { index, game, band: pathIndex, slot: data.player };
    returnScreen = () => roadMap(stageRank(index));
    start(game, stageRank(index));
    return true;
}
function stageResult(msg, first, total) {
    const stage = currentStage;
    currentStage = undefined;
    const { index, game, band, slot } = stage, rank = stageRank(index), p = player();
    if (stage.band !== pathIndex || slot !== data.player || game !== active || level !== rank || index > roadCount()) {
        home();
        return;
    }
    const need = Math.ceil(total * roadGoals[rank]), pass = total === 0 || first >= need;
    const advanced = pass && index === roadCount(), medal = advanced && (index + 1) % 10 === 0;
    if (advanced) {
        p.roads ?? (p.roads = [0, 0, 0, 0, 0, 0]);
        p.roads[band]++;
        save();
    }
    const more = index < 29;
    const title = !pass ? 'One more try' : medal ? roadAwards[rank] + ' earned!' : advanced ? 'Stage ' + (index + 1) + ' cleared!' : 'Stage complete!';
    const body = h("main", { class: "center finish resultStage" },
        badge(medal ? 'coin' : pass ? 'rocket' : 'sprout'),
        h("small", null,
            roadLabels[rank],
            " \u00B7 Stage ",
            index + 1,
            " of 30"),
        h("h2", null, title),
        total > 0 ? h("p", null,
            first,
            " / ",
            total,
            " correct on the first try. ",
            pass ? '' : ('Get ' + need + ' to unlock the next stage.')) : h("p", null, msg),
        medal && h("p", null, more ? roadLabels[rank + 1] + ' unlocked!' : 'All three medals are yours.'),
        meter(roadCount(), 30),
        btn([icon(pass ? 'play' : 'again'), !pass ? 'Retry stage' : more ? 'Next · ' + gameName(roadTracks[band][index + 1]) : 'See my medals'], () => pass && !more ? roadMap(2) : beginStage(pass ? index + 1 : index), 'primary stageNext'),
        btn('View stages', () => roadMap(rank), 'pill'),
        btn(ui(0), home, 'quiet'));
    mount(page([bar('My learning path', () => roadMap(rank)), body]), () => roadMap(rank));
    if (pass) {
        confetti(body);
        pop();
    }
    else
        pop(false);
    speak(title);
}
const sumModes = ['Add', 'Subtract', 'Multiply', 'Divide', 'Missing number', 'Remainder', 'Percent', 'Order of operations', 'Fractions', 'Shopping', 'Distance', 'Solve for x'];
function sumCard(mode, l) {
    const limit = [10, 99, 999][l], n = [5, 10, 20][l], a = rand(1, n), b = rand(2, n + 1), p = rand(1, limit), r = rand(1, limit), t = rand(1, n);
    if (mode === 0) {
        const u = l === 0 ? rand(1, 5) : p, v = l === 0 ? rand(1, 5) : r;
        return { question: u + ' + ' + v, answer: u + v, why: 'Join the two groups. ' + u + ' + ' + v + ' = ' + (u + v) + '.', groups: l === 0 ? [u, v] : undefined };
    }
    if (mode === 1) {
        const u = Math.max(p, r), v = Math.min(p, r);
        return { question: u + ' − ' + v, answer: u - v, why: 'Check by adding back. ' + (u - v) + ' + ' + v + ' = ' + u + '.', groups: l === 0 ? [u - v, -v] : undefined };
    }
    if (mode === 2)
        return { question: a + ' × ' + b, answer: a * b, why: a + ' equal groups of ' + b + ' make ' + a * b + '.', groups: l === 0 ? range(a).map(() => b) : undefined };
    if (mode === 3)
        return { question: a * b + ' ÷ ' + b, answer: a, why: 'How many groups of ' + b + '? ' + a + ' × ' + b + ' = ' + a * b + '.' };
    if (mode === 4)
        return { question: '? + ' + p + ' = ' + (p + r), answer: r, why: 'Undo addition. ' + (p + r) + ' − ' + p + ' = ' + r + '.' };
    if (mode === 5) {
        const rem = rand(0, b - 1);
        return { question: 'Remainder of ' + (a * b + rem) + ' ÷ ' + b, answer: rem, why: a + ' × ' + b + ' = ' + a * b + '. There are ' + rem + ' left over.' };
    }
    if (mode === 6) {
        const pct = pick([10, 20, 25, 50, 75].slice(0, l + 3)), base = a * 20;
        return { question: pct + '% of ' + base, answer: base * pct / 100, why: 'Multiply by ' + pct + ', then divide by 100. ' + base * pct + ' ÷ 100 = ' + base * pct / 100 + '.' };
    }
    if (mode === 7)
        return { question: t + ' + ' + a + ' × ' + b, answer: t + a * b, why: 'Multiply first. ' + t + ' + ' + a * b + ' = ' + (t + a * b) + '.' };
    if (mode === 8) {
        const num = rand(1, b - 1);
        return { question: num + '/' + b + ' of ' + a * b, answer: num * a, why: 'Divide ' + a * b + ' into ' + b + ' equal parts. Take ' + num + ' parts of ' + a + '.' };
    }
    if (mode === 9) {
        const paid = Math.ceil((a * b + 1) / 10) * 10;
        return { question: 'Buy ' + a + ' books at ' + b + ' each. Pay ' + paid + '. How much change?', answer: paid - a * b, why: 'Total cost is ' + a * b + '. Subtract it from ' + paid + '.' };
    }
    if (mode === 10)
        return { question: a + ' hours at ' + b + ' km/h. How many km?', answer: a * b, why: 'Distance = speed × time. ' + b + ' × ' + a + ' = ' + a * b + ' km.' };
    return { question: 'Find x · ' + b + 'x + ' + t + ' = ' + (a * b + t), answer: a, why: 'Subtract ' + t + ', then divide ' + a * b + ' by ' + b + '.' };
}
const sumTracks = [
    [[0], [0, 1], [0, 1, 4]], [[0, 1], [0, 1, 2, 4], [2, 3, 4, 9]], [[0, 1, 2], [3, 4, 8, 9], [5, 6, 7, 8]],
    [[2, 3, 4, 5], [6, 7, 8, 10], [6, 7, 8, 10, 11]],
    [[0, 1, 9], [6, 8, 9, 10], [6, 7, 9, 10, 11]],
    [[0, 1], [2, 3, 4, 9], [6, 7, 8, 9, 10]]
];
function calculation() {
    if (currentStage) {
        playSums();
        return;
    }
    const recommended = sumTracks[pathIndex][level];
    scene([h("h2", null, "Type the answer"), h("p", null, "Use the keypad. Check your work after every calculation."), btn([icon('play'), 'Mixed practice'], () => playSums(), 'primary'),
        btn([icon('album'), 'Story problems'], () => playSums(12), 'pill storySums'), h("div", { class: "calcModes" }, sumModes.map((name, i) => btn([h("b", null, name), h("small", null, recommended.includes(i) ? 'Recommended' : sumCard(i, level).question)], () => playSums(i), 'sumMode')))]);
}
function playSums(mode) {
    const count = pathIndex === 0 ? 3 : 5, deck = [];
    const band = pathIndex === 0 ? 0 : pathIndex === 1 ? Math.max(0, level - 1) : level;
    let i = 0, first = 0;
    if (mode === 12)
        deck.push(...shuffle(storySums[level]).slice(0, count));
    for (let j = 0; j < count && mode !== 12; j++) {
        const m = mode ?? pick(sumTracks[pathIndex][level]);
        let card = sumCard(m, band);
        for (let t = 0; t < 20 && deck.some(c => c.question === card.question); t++)
            card = sumCard(m, band);
        deck.push(card);
    }
    const back = () => currentStage ? leaveGame() : calculation();
    function draw() {
        const q = deck[i], output = h("output", { class: "sumRead", "aria-live": "polite" }, "?"), feedback = h("div", { class: "sumFeedback", role: "status" });
        let digits = '', marked = false;
        function press(v) {
            if (marked)
                return;
            if (v === '⌫')
                digits = digits.slice(0, -1);
            else if (v === 'Clear')
                digits = '';
            else if (digits.length < 7)
                digits = (digits === '0' ? '' : digits) + v;
            output.textContent = digits || '?';
        }
        function check() {
            if (marked)
                return;
            if (!digits) {
                feedback.textContent = 'Enter a number first.';
                return;
            }
            marked = true;
            const ok = Number(digits) === q.answer;
            if (ok)
                first++;
            pop(ok);
            output.classList.add(ok ? 'rightSum' : 'wrongSum');
            pad.replaceChildren();
            submit.remove();
            feedback.replaceChildren(h("h3", null, ok ? 'Correct!' : 'Answer · ' + q.answer), h("p", null, q.why), btn(i + 1 < count ? 'Next' : 'Finish', () => { if (++i < count)
                draw();
            else
                finish('Calculation practice', first, count); }, 'primary sumNext'));
            speak(q.why);
        }
        const pad = h("div", { dir: "ltr", class: "keypad" }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', '⌫'].map(v => btn(v, () => press(v), 'numberKey', v === '⌫' ? 'Backspace' : v)));
        const submit = btn('Check answer', check, 'primary sumCheck');
        scene([h("small", null,
                "Calculation ",
                i + 1,
                " / ",
                count,
                " \u00B7 ",
                first,
                " correct"), h("h2", { class: "calcPrompt", dir: "ltr" }, q.question), q.groups && h("div", { class: "beads", "aria-hidden": "true" }, q.groups.map(g => h("span", { class: g < 0 ? 'removed' : '' }, range(Math.abs(g)).map(() => h("i", null))))),
            output, pad, submit, feedback], { back, difficulty: false });
        const key = (event) => {
            if (event.ctrlKey || event.altKey || event.metaKey || marked)
                return;
            if (/^\d$/.test(event.key))
                press(event.key);
            else if (event.key === 'Backspace')
                press('⌫');
            else if (event.key === 'Enter')
                check();
            else
                return;
            event.preventDefault();
        };
        document.addEventListener('keydown', key);
        cleanup = () => document.removeEventListener('keydown', key);
        speak(q.question);
    }
    draw();
}
const letterBook = 'Apple 🍎|Ball ⚽|Cat 🐈|Dog 🐕|Elephant 🐘|Fish 🐟|Grapes 🍇|House 🏠|Ice 🧊|Juice 🧃|Kite 🪁|Lion 🦁|Moon 🌙|Nest 🪺|Orange 🍊|Penguin 🐧|Queen 👑|Rabbit 🐇|Sun ☀️|Tree 🌳|Umbrella ☂️|Violin 🎻|Whale 🐋|Xylophone 🎶|Yo-yo 🪀|Zebra 🦓'.split('|').map(x => x.split(' '));
function abcClub() {
    if (currentStage) {
        abcPlay();
        return;
    }
    scene([h("h2", null, "My picture alphabet"), h("p", null, "Choose a picture to hear its name and practise the letter."), btn('Play a round', () => abcPlay(), 'primary'), h("div", { class: "abcTiles" }, letterBook.map(([word, art], i) => btn([h("span", null, art), h("strong", null,
                word[0],
                " ",
                word[0].toLowerCase()), h("small", null, word)], () => abcPage(i), 'abcTile')))]);
}
function abcPage(i) {
    const [word, art] = letterBook[i], c = word[0], text = c + ' is for ' + word + '.';
    function letter(s) {
        const prior = returnScreen, priorLevel = level;
        returnScreen = () => { active = 'alphabet'; level = priorLevel; returnScreen = prior; abcPage(i); };
        active = 'trace';
        level = 0;
        sessionStart = Date.now();
        trace(s);
    }
    scene([h("span", { class: "bigPicture" }, art), h("h2", null, text), h("p", null, readingSentences[i]), h("div", { class: "tools" },
            voiceBtn(text + ' ' + readingSentences[i]),
            btn('Trace ' + c, () => letter(c), 'pill'),
            btn('Trace ' + c.toLowerCase(), () => letter(c.toLowerCase()), 'pill')), h("div", { class: "tools" },
            btn('Previous', () => abcPage((i + 25) % 26), 'pill'),
            btn('Next picture', () => abcPage((i + 1) % 26), 'primary'))], { difficulty: false, back: abcClub });
    speak(text + ' ' + readingSentences[i]);
}
function abcPlay() {
    let i = 0, score = 0;
    const deck = shuffle(range(26)).slice(0, pathIndex === 0 ? 3 : 5);
    function ask() {
        const id = deck[i], [word, art] = letterBook[id], c = word[0], answer = level === 0 ? c : level === 1 ? c.toLowerCase() : word;
        const text = level === 0 ? 'Find ' + c : level === 1 ? 'Find the small ' + c : 'Which word begins with ' + c + '?';
        const others = shuffle(range(26).filter(n => n !== id)).slice(0, level === 2 ? 3 : 2).map(n => { const w = letterBook[n][0]; return level === 2 ? w : level === 1 ? w[0].toLowerCase() : w[0]; });
        const feedback = h("div", { class: "sumFeedback", role: "status" });
        const opts = h("div", { class: "answers" }, shuffle([answer, ...others]).map(a => btn(a, () => {
            const ok = a === answer;
            if (ok)
                score++;
            for (const el of opts.querySelectorAll('button')) {
                el.disabled = true;
                el.classList.add(el.textContent === answer ? 'correct' : el.textContent === a ? 'wrong' : 'other');
            }
            pop(ok);
            speak(c + ' for ' + word);
            feedback.replaceChildren(h("h3", null,
                c,
                " ",
                c.toLowerCase(),
                " \u00B7 ",
                word), btn(i + 1 === deck.length ? 'Finish' : 'Next', () => ++i === deck.length ? finish('Picture alphabet', score, deck.length) : ask(), 'primary abcNext'));
        }, 'answer letterOption')));
        scene([h("small", null,
                i + 1,
                " / ",
                deck.length), h("span", { class: "bigPicture" }, art), h("h2", null, text), opts, feedback], { difficulty: false, back: () => currentStage ? leaveGame() : abcClub });
        speak(text);
    }
    ask();
}
// Small stories ask the learner to choose the operation.
const storySums = [
    [
        ['Two cats sit on a wall. Three join them. How many cats are there?', 5, '2 + 3 = 5 cats.'],
        ['A tree has 7 pears. Pick 2. How many are left?', 5, '7 − 2 = 5 pears.'],
        ['There are 4 red kites and 2 blue kites. How many in all?', 6, '4 + 2 = 6 kites.'],
        ['A bus has 8 passengers. Three get off. How many stay?', 5, '8 − 3 = 5 passengers.'],
        ['You have 3 pairs of socks. How many socks?', 6, 'A pair has two. 2 + 2 + 2 = 6.'],
        ['A snail takes 2 steps and then 1 more. How many steps?', 3, '2 + 1 = 3 steps.'],
        ['There are 9 crayons. You lend 5. How many do you keep?', 4, '9 − 5 = 4 crayons.'],
        ['You need 6 cups and have 4. How many more?', 2, '4 + 2 = 6 cups.'],
        ['Share 8 dates equally between 2 plates. How many on each?', 4, '4 on each plate makes 8 in all.'],
        ['A box holds 10 blocks. You used 9. How many remain?', 1, '10 − 9 = 1 block.'],
        ['A week has 7 days. After 4 days, how many are left?', 3, '7 − 4 = 3 days.'],
        ['Four bikes each have two wheels. How many wheels?', 8, '2 + 2 + 2 + 2 = 8.']
    ], [
        ['A bakery fills 5 trays with 8 rolls each. It sells 17. How many are left?', 23, '5 × 8 = 40. Take away 17 to get 23.'],
        ['The bus comes every 15 minutes. How many minutes between the first and fourth buses?', 45, 'Four buses leave three gaps. 3 × 15 = 45.'],
        ['You buy 3 pens at 4 each and pay 20. How much change?', 8, '3 × 4 = 12. 20 − 12 = 8.'],
        ['A 90 cm ribbon is cut into 6 equal lengths. How many cm in each?', 15, '90 ÷ 6 = 15 cm.'],
        ['A recipe for 4 uses 6 eggs. How many eggs for 12?', 18, '12 is 3 times 4. Multiply 6 by 3.'],
        ['A film begins at 2:40 and ends at 3:15. How many minutes?', 35, '20 minutes to 3:00 plus 15 minutes.'],
        ['Seven players each need 3 cards. The pack has 30. How many spare?', 9, '30 − 7 × 3 = 9.'],
        ['A square has a 36 m perimeter. How many metres is one side?', 9, 'A square has four equal sides. 36 ÷ 4 = 9.'],
        ['A van carries 6 boxes at once. How many trips for 32 boxes?', 6, 'Five trips take 30. The last 2 need a sixth trip.'],
        ['You read 12 pages on each of 4 days. The book has 80 pages. How many are left?', 32, '80 − 48 = 32 pages.'],
        ['Three quarters of 24 seats are taken. How many are empty?', 6, 'One quarter is empty. 24 ÷ 4 = 6.'],
        ['A garden has 5 rows of 9 plants. Two rows are roses. How many plants are not roses?', 27, 'Three rows of 9 remain. 3 × 9 = 27.']
    ], [
        ['A jacket costs 160 before a 25% discount. What is the new price?', 120, 'A quarter of 160 is 40. Subtract 40.'],
        ['A 12 km ride takes 40 minutes. What is the average speed in km/h?', 18, '40 minutes is two thirds of an hour. 12 × 3 ÷ 2 = 18.'],
        ['A class grows from 24 to 30 students. What is the percentage increase?', 25, '6 extra students divided by the original 24 gives 25%.'],
        ['A tank holds 120 litres. It is 35% full. How many litres can be added?', 78, '65% of the tank is empty. 120 × 65 ÷ 100 = 78.'],
        ['Two numbers total 54. One is twice the other. What is the smaller one?', 18, 'Split 54 into three equal parts. The smaller number is one part.'],
        ['An event has 48 guests. The ratio of adults to children is 5 to 3. How many children?', 18, 'One part is 48 ÷ 8 = 6. Children account for three parts.'],
        ['A file grows by 20% to 72 MB. How many MB did it start at?', 60, '72 is 120% of the original. 72 ÷ 1.2 = 60.'],
        ['An 8 m by 6 m room needs square tiles of side 0.5 m. How many tiles?', 192, '16 tiles fit one way and 12 the other. Multiply 16 by 12.'],
        ['A taxi charges 8 plus 3 per km. The fare is 47. How many km?', 13, 'Subtract the fixed 8. Divide 39 by 3.'],
        ['The mean of four scores is 16. Three scores are 11, 17 and 18. Find the fourth.', 18, 'The scores total 64. Subtract 46 to get 18.'],
        ['An item costs 100. The price rises 20%, then falls 20%. What is the final price?', 96, 'The rise gives 120. The fall removes 24 from that new price.'],
        ['A project takes 15 hours at 4 pieces an hour. How many hours at 6 pieces an hour?', 10, 'The total is 60 pieces. 60 ÷ 6 = 10.']
    ]
].map(list => list.map(([question, answer, why]) => ({ question: String(question), answer: Number(answer), why: String(why) })));
const readingSentences = [
    'An apple rolls across the table.', 'The ball bounces over a box.', 'A cat curls up on a cushion.', 'The dog digs in the sand.',
    'An elephant has two big ears.', 'The fish swims past a fin.', 'Grapes grow in bunches.', 'Our house has a green door.',
    'Ice melts in the sun.', 'I pour juice into a jug.', 'My kite flies over the hill.', 'The lion looks at the lake.',
    'The moon lights up the night.', 'A nest holds three eggs.', 'An orange has a bumpy peel.', 'A penguin paddles past me.',
    'The queen asks a question.', 'A rabbit runs to a rock.', 'The sun rises in the sky.', 'A tree gives us shade.',
    'I open my umbrella in the rain.', 'A violin has four strings.', 'The whale swims through a wave.', 'I tap a tune on a xylophone.',
    'My yo-yo goes up and down.', 'A zebra has stripes.'
];

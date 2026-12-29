// Each spread has two illustrated stories and six playable activities.
const juniorRoutes = [
    'spot mirror count trace pairs echo', 'paint amount odd repeat shapes jigsaw', 'trailmix size count mirror spot trace', 'memory echo shapes jigsaw amount count', 'amount pairs count size odd spot', 'trailmix mirror repeat odd shapes echo', 'blend paint rainbow size mirror spot', 'abc trace pairs repeat jigsaw memory', 'echo repeat trailmix memory count odd', 'shapes jigsaw mirror size abc spot', 'trailmix paint amount echo rainbow pairs', 'rainbow blend memory count jigsaw repeat'
];
const tableRoutes = [
    'wildlife spot nature pairs mirror riddles', 'nature pour wildlife jigsaw memory paint', 'geo flags trailmix capitals units lights', 'space sequence code tower pyramid date', 'basket money buildsum percent clock life', 'trailmix flags area logic units tower', 'paint mirror blend spot fractions order', 'wordsgrid riddles words language opposite memory', 'digital echo code route tech sliding', 'years history timeline roman sudoku lights', 'capitals geo date clock pour money', 'squares echo lights logic buildsum sudoku'
];
const earlyRoutes = [
    'wildlife spot nature pairs mirror riddles', 'nature count wildlife jigsaw memory paint', 'geo flags trailmix capitals balance repeat', 'space sequence math order clock digital', 'basket math buildsum tables clock amount', 'trailmix flags shapes riddles balance sliding', 'paint mirror blend spot repeat order', 'wordsgrid riddles words abc opposite trace', 'digital echo repeat route tech sliding', 'history math words order jigsaw shapes', 'capitals geo words clock trailmix basket', 'squares echo memory riddles buildsum pairs'
];
const themeStarts = [0, 1, 9, 3, 4, 10];
function checkpoints(k) {
    const route = (pathIndex === 0 ? juniorRoutes : pathIndex === 1 ? earlyRoutes : tableRoutes)[k].toLowerCase().split(' ');
    if (pathIndex > 1) {
        if (k === 1)
            route[3] = 'elements';
        if (k === 8 && pathIndex === 3)
            route[4] = 'algebra';
        if (k === 4 && pathIndex >= 3)
            route[5] = 'project';
        if (k === 5 && pathIndex === 4)
            route[4] = 'percent';
        if (k === 11 && pathIndex === 5)
            route[2] = 'pairs';
    }
    return route;
}
function routeKey(k, index) { return [pathIndex, k, index].join('-'); }
function checked(k, index) { return player().journey?.includes(routeKey(k, index)) || false; }
function progressAt(k) { return range(8).filter(j => checked(k, j)).length; }
function travelTotal() { return range(12).reduce((a, k) => a + progressAt(k), 0); }
function saveStop(k, index) {
    const p = player(), id = routeKey(k, index);
    p.journey ?? (p.journey = []);
    if (!p.journey.includes(id)) {
        p.journey.push(id);
        save();
        pop();
    }
}
function routeOrder() { return pathIndex < 2 ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 1, 2, 3, 4, 5, 6, 0]; }
function suggestedWorld() {
    const first = player().place ?? themeStarts[pathIndex];
    return range(12).map(i => (first + i) % 12).find(k => progressAt(k) < 8) ?? first;
}
function stopTitle(k, index) { return index === 0 || index === 7 ? stories[k * 2 + Number(index === 7)].title : gameName(checkpoints(k)[index - 1]); }
let currentTrip;
function completeTripGame() {
    const trip = currentTrip;
    currentTrip = undefined;
    if (!trip || active !== trip.id)
        return null;
    saveStop(trip.world, trip.stop);
    const k = trip.world;
    return btn([icon('flag'), progressAt(k) === 8 ? 'Collect · ' + travelTokens[k] : 'Continue · ' + destinations[k]], () => chapter(k), 'primary returnTrip');
}
function openStop(k, index) {
    if (index === 0 || index === 7) {
        tale(k, index, () => chapter(k));
        return;
    }
    const id = checkpoints(k)[index - 1];
    currentTrip = { world: k, stop: index, id };
    returnScreen = () => { currentTrip = undefined; chapter(k); };
    start(id);
}
function tripBanner() {
    const k = suggestedWorld();
    const title = pathIndex < 2 ? 'Story adventures' : pathIndex === 4 ? 'Field trips' : pathIndex === 5 ? 'Discovery tours' : 'Expeditions';
    return h("section", { class: "trips" },
        h("div", { class: "lead" },
            h("h2", null, title),
            btn(['All 12', icon('right')], () => worlds(), 'more allTrips')),
        h("button", { class: "tripBanner", onclick: () => chapter(k) },
            postcard(k),
            h("span", null,
                h("small", null,
                    progressAt(k) ? 'Continue' : 'Explore',
                    " \u00B7 ",
                    progressAt(k),
                    " / 8"),
                h("b", null, destinations[k])),
            icon('right')),
        h("div", { class: "shortcuts" },
            btn([icon('album'), 'Stories'], () => worlds('Stories'), 'mini'),
            btn([icon('players'), 'Play together'], together, 'mini'),
            btn([icon('star'), 'Postcards'], () => worlds('Postcards'), 'mini')));
}
function worlds(tab = 'Destinations') {
    currentTrip = undefined;
    const current = suggestedWorld(), done = range(12).filter(k => progressAt(k) === 8).length;
    const cards = h("div", { class: "travelGrid" }, destinations.map((name, k) => {
        const count = progressAt(k);
        return h("button", { class: 'destination ' + (tab === 'Postcards' && count < 8 ? 'unearned' : ''), onclick: () => chapter(k, tab) },
            postcard(k),
            h("span", null,
                h("b", null, tab === 'Postcards' ? travelTokens[k] : name),
                h("small", null, count === 8 ? '✓ Postcard earned' : count + ' of 8 stops'),
                meter(count, 8)));
    }));
    const storiesList = h("div", { class: "storyShelf" }, destinations.map((name, k) => h("section", null,
        postcard(k),
        h("h3", null, name),
        [0, 7].map(x => btn([h("span", null,
                h("small", null, x === 0 ? 'Read together' : 'Think it through'),
                h("b", null, stopTitle(k, x))), icon(checked(k, x) ? 'check' : 'right')], () => tale(k, x, () => worlds('Stories')), 'storyRow')))));
    mount(page([bar('Adventure book', home), h("main", null,
            h("div", { class: "travelStats" },
                h("div", null,
                    h("b", null,
                        travelTotal(),
                        " / 96"),
                    h("small", null, "Stops completed")),
                h("div", null,
                    h("b", null,
                        done,
                        " / 12"),
                    h("small", null, "Postcards earned"))),
            h("div", { class: "filters" }, ['Destinations', 'Stories', 'Postcards'].map(n => h("button", { "aria-pressed": String(tab === n), onclick: () => worlds(n) }, n))),
            tab === 'Destinations' && btn(['Continue · ' + destinations[current], icon('right')], () => chapter(current), 'primary'),
            tab === 'Postcards' && h("p", null, "Finish every stop at a destination to collect its illustrated postcard."),
            tab === 'Stories' ? storiesList : cards)], 'album'), home);
}
function chapter(k, from = 'Destinations') {
    currentTrip = undefined;
    const p = player();
    if (p.place !== k) {
        p.place = k;
        save();
    }
    const order = routeOrder(), at = order.find(i => !checked(k, i)), n = progressAt(k), back = () => worlds(from);
    const next = range(12).map(i => (k + 1 + i) % 12).find(j => progressAt(j) < 8);
    mount(page([bar(destinations[k], back), h("main", { class: "chapter" },
            h("section", { class: "worldHeader" },
                postcard(k),
                h("div", null,
                    h("span", null,
                        h("b", null, n === 8 ? '✓ ' + travelTokens[k] : 'Postcard · ' + travelTokens[k]),
                        h("small", null,
                            n,
                            " / 8")),
                    meter(n, 8))),
            at !== undefined ? btn([icon('play'), (n ? 'Next · ' : 'Start · ') + stopTitle(k, at)], () => openStop(k, at), 'primary nextStage') : btn(next === undefined ? 'View my collection' : 'Explore ' + destinations[next], () => next === undefined ? worlds('Postcards') : chapter(next), 'primary'),
            n === 8 && h("p", { class: "tip" }, "Postcard earned! You can try the other story routes at any time."),
            h("div", { class: "stops" }, order.map((j, i) => {
                const book = j === 0 || j === 7, done = checked(k, j);
                return btn([h("strong", null, done ? icon('check') : i + 1), badge(book ? 'book' : games[checkpoints(k)[j - 1]][2]), h("span", null,
                        h("small", null, book ? j === 0 ? 'Story · Read together' : 'Story · Think it through' : category(checkpoints(k)[j - 1])),
                        h("b", null, stopTitle(k, j))), icon('right')], () => openStop(k, j), 'stop ' + (done ? 'done' : ''));
            })),
            btn('All destinations', back, 'pill'))]), back);
}
function tale(k, stop, back) {
    const t = stories[k * 2 + Number(stop === 7)];
    const render = (label, text, items, exit) => {
        mount(page([bar(destinations[k], exit, voiceBtn(t.title + '. ' + text)), h("main", { class: "tale" },
                postcard(k),
                h("small", null, label),
                h("h2", null, t.title),
                h("p", { dir: "auto" }, text),
                items)]), exit);
        speak(text);
    };
    function open() {
        render('Choose your path', t.opening, t.branches.map((b, i) => btn([h("strong", null, i ? 'B' : 'A'), b.label, icon('right')], () => choice(b), 'storyChoice')), back);
    }
    function choice(b) {
        const hint = h("small", { role: "status" });
        render(b.label, b.question, [...shuffle([b.answer, b.other]).map(text => {
                const button = btn(text, () => {
                    if (text !== b.answer) {
                        button.setAttribute('disabled', '');
                        button.classList.add('wrong');
                        hint.textContent = 'Read the clue again, then try the other idea.';
                        pop(false);
                        return;
                    }
                    saveStop(k, stop);
                    render('Your ending', b.ending, [btn([icon('check'), 'Continue'], back, 'primary storyDone'), btn([icon('again'), 'Explore the other path'], () => choice(t.branches.find(branch => branch !== b)), 'pill')], back);
                }, 'answer');
                return button;
            }), hint], open);
    }
    open();
}
function together() {
    const choices = ['Mixed round', 'Numbers', 'Riddles', 'Animals', 'World capitals', 'History', 'Computers'];
    const ids = ['', 'math', 'riddles', 'wildlife', 'capitals', 'history', 'digital'];
    function begin(index) {
        const count = pathIndex < 2 ? 6 : 10, scores = [0, 0], names = [nickOf(), 'Guest'], set = [];
        const both = pathIndex === 0 ? ['count', 'shapes', 'abc'] : pathIndex === 1 ? ['math', 'riddles', 'wildlife'] : ['math', 'geo', 'nature', 'history', 'riddles'];
        const mix = shuffle(both);
        for (let i = 0; i < count; i++) {
            const id = ids[index] || mix[Math.floor(i / 2) % mix.length];
            const questions = deck(id, levelFor(id), count);
            const q = questions.find(t => !set.some(a => a.prompt === t.prompt && a.visual === t.visual)) || questions[0];
            set.push(q);
        }
        function play(i) {
            const q = set[i], who = i % 2;
            const feedback = h("div", { class: "turnFeedback", role: "status" });
            const score = h("div", { class: "pointsBox" }, names.map((n, j) => h("b", { class: 'team' + j },
                n,
                " \u00B7 ",
                scores[j])));
            const visual = q.prompt === 'How many stars?' ? h("div", { class: "tools" }, range(Number(q.visual)).map(() => icon('star'))) : q.visual && shapes.includes(q.visual) ? shape(shapes.indexOf(q.visual), '#26947e') : q.visual;
            const opts = h("div", { class: "answers" }, q.choices.map(a => btn(shapes.includes(a) && q.visual ? shape(shapes.indexOf(a), '#26947e') : a, () => {
                Array.from(opts.children).forEach((b, j) => { b.setAttribute('disabled', ''); if (q.choices[j] === q.answer)
                    b.classList.add('correct'); });
                if (a === q.answer)
                    scores[who]++;
                score.children[who].textContent = names[who] + ' · ' + scores[who];
                pop(a === q.answer);
                feedback.replaceChildren(h("h3", null, a === q.answer ? 'One point for ' + names[who] + '!' : 'Answer · ' + q.answer), h("p", null, q.why), btn(i + 1 === count ? 'See results' : 'Pass to ' + names[1 - who], () => i + 1 === count ? results() : play(i + 1), 'primary'));
                feedback.scrollIntoView({ block: 'nearest' });
            }, 'answer', a)));
            mount(page([bar('Play together', together), h("main", { class: "game" },
                    score,
                    h("small", null,
                        i + 1,
                        " / ",
                        count,
                        " \u00B7 ",
                        names[who],
                        "\u2019s turn"),
                    h("h2", null, q.prompt),
                    visual && h("div", { class: "visual" }, visual),
                    opts,
                    feedback)]), together);
            speak(names[who] + '. ' + q.prompt);
        }
        function results() {
            const title = scores[0] === scores[1] ? 'It’s a draw!' : names[scores[0] > scores[1] ? 0 : 1] + ' wins!';
            const panel = h("main", { class: "center duelEnd" },
                badge('coin'),
                h("h2", null, title),
                h("p", null,
                    names[0],
                    " ",
                    scores[0],
                    " \u00B7 Guest ",
                    scores[1]),
                btn('Play again', () => begin(index), 'primary'),
                btn('Change topic', together, 'pill'),
                btn('Home', home, 'quiet'));
            mount(page([bar('Results', together), panel]), together);
            confetti(panel);
        }
        play(0);
    }
    mount(page([bar('Play together', home), h("main", null,
            postcard(11),
            h("h2", null,
                nickOf(),
                " and a guest"),
            h("p", null,
                "Share one screen. Take turns answering ",
                pathIndex < 2 ? 3 : 5,
                " questions each. Each correct answer earns a point. Guest rounds stay separate from your journal."),
            choices.map((n, i) => btn([badge(i ? games[ids[i]][2] : 'cards'), h("b", null, n), icon('play')], () => begin(i), 'row duelTopic')),
            btn('Dots and boxes', () => launch('squares', together), 'pill'))]), home);
}

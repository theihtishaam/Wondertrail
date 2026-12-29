// The possible offers are enumerated before each brief is shown.
// Each scenario uses fictional credits and community points.
const projectData = [
    ['Woodland walk', 'Mark the route', 'Chalk arrows', 'Trail signs', 'Printed maps', 'Activities', 'Bird cards', 'Nature bingo', 'Guided walk', 'Seating', 'Picnic mats', 'Folding chairs', 'Log benches'],
    ['Reef exhibition', 'Model', 'Paper fish', 'Clay reef', 'Scale model', 'Exhibits', 'Photo prints', 'Specimen table', 'Light boxes', 'Format', 'Self tour', 'Audio guide', 'Live talk'],
    ['Desert festival', 'Music', 'Hand drums', 'Acoustic duo', 'Full band', 'Crafts', 'Postcards', 'Clay tiles', 'Loom workshop', 'Decor', 'Banners', 'Fabric tent', 'Lantern arch'],
    ['Stargazing night', 'Viewing', 'Sky charts', 'Binoculars', 'Telescopes', 'Talk', 'Slides', 'Guest speaker', 'Live sky tour', 'Souvenir', 'Stickers', 'Star wheel', 'Moon globe'],
    ['Street market', 'Stalls', 'Table cloths', 'Pop-up stalls', 'Timber kiosks', 'Signs', 'Card labels', 'Display boards', 'Painted signs', 'Workshop', 'Seed swaps', 'Pot painting', 'Indoor gardens'],
    ['Kite day', 'Kites', 'Paper kits', 'Fabric kits', 'Custom designs', 'Event', 'Exhibition', 'Team games', 'Flying contest', 'Prizes', 'Badges', 'Medals', 'Kite kits'],
    ['Community garden', 'Beds', 'Plant pots', 'Planter boxes', 'Raised beds', 'Plants', 'Seeds', 'Seedlings', 'Young trees', 'Paths', 'Bark chips', 'Gravel paths', 'Stone paving'],
    ['Reading club', 'Books', 'Book swap', 'Used books', 'New releases', 'Sessions', 'Quiet reading', 'Story circle', 'Author visit', 'Space', 'Floor mats', 'Bean bags', 'Reading pods'],
    ['Tech workshop', 'Devices', 'Loan kits', 'Tablets', 'Maker kits', 'Lesson', 'Logic cards', 'Coding lab', 'Robot course', 'Support', 'Quick guide', 'Video guides', 'Mentors'],
    ['History gallery', 'Display', 'Wall prints', 'Map table', 'Model castle', 'Guide', 'Fact sheets', 'Audio tour', 'Costume tour', 'Activity', 'Rubbing art', 'Clay seals', 'Mosaic studio'],
    ['Harbour clean-up', 'Supplies', 'Borrow kits', 'Shared kits', 'Individual kits', 'Sorting', 'Labels', 'Colour bins', 'Sorting station', 'Report', 'Notice board', 'Photo essay', 'Short film'],
    ['Lantern parade', 'Lights', 'Paper stars', 'LED lanterns', 'Light sculptures', 'Parade', 'Costume walk', 'Dance group', 'Float display', 'Keepsakes', 'Paper badges', 'Art prints', 'Mini lanterns']
];
function projectBrief(k, l) {
    const [, ...fields] = projectData[k];
    if (l === 2)
        fields.push('Publicity', 'Notice board', 'Local posters', 'Radio spot');
    const sets = range(fields.length / 4).map(i => {
        const offers = range(3).map(j => ({
            name: fields[i * 4 + j + 1], cost: 2 + j * 3 + rand(0, 2),
            hours: 2 + rand(0, 4), points: 3 + j * 2 + rand(0, 1)
        }));
        return { label: fields[i * 4], offers };
    });
    function total(items) {
        return items.reduce((r, o) => ({ cost: r.cost + o.cost, hours: r.hours + o.hours, points: r.points + o.points }), { cost: 0, hours: 0, points: 0 });
    }
    const plans = sets.reduce((list, s) => list.flatMap(plan => s.offers.map(o => [...plan, o])), [[]])
        .map(items => ({ items, ...total(items) }));
    const fits = (p, t) => p.cost <= t.cost && (!l || p.hours <= t.hours) && p.points >= t.points;
    const balanced = plans.filter(p => p.items.some((o, i) => o !== sets[i].offers[0]) && p.items.some((o, i) => o !== sets[i].offers[2]));
    const ranked = shuffle(balanced).map(t => ({ t, solutions: plans.filter(p => fits(p, t)) }))
        .sort((a, b) => Math.abs(a.solutions.length - [4, 2, 1][l]) - Math.abs(b.solutions.length - [4, 2, 1][l]));
    const { t, solutions } = ranked[0];
    return { sets, total, solutions, budget: t.cost, deadline: t.hours, goal: t.points };
}
function projectBoard() {
    const select = () => scene([h("h2", null, "Choose a project"), h("p", null, "Compare offers and build a plan that fits."), h("div", { class: "travelGrid" }, projectData.map(([title], k) => btn([postcard(k), h("span", null,
                h("b", null, title))], () => plan(k), 'destination projectPick')))]);
    function plan(k) {
        const { sets, total, solutions, budget, deadline, goal } = projectBrief(k, level);
        const chosen = new Map();
        const meterBox = h("div", { class: "planStats" }), body = h("div", { class: "briefList" });
        const feedback = h("p", { class: "briefResult", role: "status" });
        function count() { return total([...chosen.values()]); }
        function draw() {
            const { cost, hours, points } = count();
            const stat = (label, value, flag) => h("div", { class: flag ? 'overLimit' : '' },
                h("small", null, label),
                h("b", null, value));
            meterBox.replaceChildren(stat('Credits', cost + ' / ' + budget, cost > budget), ...(level ? [stat('Hours', hours + ' / ' + deadline, hours > deadline)] : []), stat('Points', points + ' / ' + goal, false));
            body.replaceChildren(...sets.map(({ label, offers }, i) => h("section", null,
                h("h3", null, label),
                offers.map(o => h("button", { "aria-pressed": String(chosen.get(i) === o), class: "offer", onclick: () => {
                        chosen.set(i, o);
                        draw();
                    } },
                    h("b", null, o.name),
                    h("small", null,
                        o.cost,
                        " cr",
                        level > 0 ? ' · ' + o.hours + ' h' : '',
                        " \u00B7 ",
                        o.points,
                        " pts"))))));
            const gaps = [cost > budget ? 'Save ' + (cost - budget) + ' credits' : '', level && hours > deadline ? 'Cut ' + (hours - deadline) + ' hours' : '', points < goal ? 'Find ' + (goal - points) + ' more points' : ''].filter(Boolean);
            feedback.textContent = chosen.size < sets.length ? 'Choose one offer in each group.' : gaps.length ? gaps.join(' · ') : 'All targets met. Launch your project!';
        }
        function suggest() {
            const difference = (items) => items.filter((o, i) => chosen.get(i) !== o).length;
            const best = [...solutions].sort((a, b) => difference(a.items) - difference(b.items))[0];
            const i = best.items.findIndex((o, i) => chosen.get(i) !== o);
            if (i === -1) {
                feedback.textContent = 'Your plan meets every target.';
                return;
            }
            const target = body.children[i].querySelectorAll('button')[sets[i].offers.indexOf(best.items[i])];
            body.querySelectorAll('.guided').forEach(el => el.classList.remove('guided'));
            target.classList.add('guided');
            const was = chosen.get(i), o = best.items[i];
            feedback.textContent = 'Try ' + o.name + (was ? ' instead of ' + was.name + '.' : '.');
            target.scrollIntoView({ block: 'center' });
        }
        const launchProject = () => {
            const { cost, hours, points } = count();
            if (chosen.size !== sets.length || cost > budget || (level && hours > deadline) || points < goal) {
                feedback.scrollIntoView({ block: 'center' });
                return;
            }
            finish(projectData[k][0] + ' · ' + points + ' points with ' + (budget - cost) + ' credits left' + (level ? ' and ' + (deadline - hours) + ' hours to spare' : '') + '.');
        };
        draw();
        scene([h("h2", null, projectData[k][0]), h("p", null,
                "Earn at least ",
                goal,
                " community points. Stay within ",
                budget,
                " credits",
                level > 0 ? ' and ' + deadline + ' hours' : '',
                ". Tap an offer to replace your choice."), meterBox, body, feedback, btn('Launch project', launchProject, 'primary launchPlan'), gameHint(suggest), btn('Choose another project', select, 'quiet')], { back: select });
    }
    select();
}
function optionQuestion(prompt, answer, pool, why, hint, l) {
    return { id: '', prompt, answer, choices: shuffle([answer, ...shuffle([...new Set(pool.filter(x => x !== answer))]).slice(0, l ? 3 : 2)]), why, hint };
}
function roman(n) {
    let s = '';
    for (const [v, c] of [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) {
        while (n >= v) {
            s += c;
            n -= v;
        }
    }
    return s;
}
function clockFace(time) {
    const [h, m] = time.split(':').map(Number);
    return pic(svg(`<circle cx="70" cy="70" r="65" fill="#fffcf3" stroke="#23596e" stroke-width="5"/>${range(60).map(i => '<path d="M70 9v' + (i % 5 ? 2 : 5) + '" transform="rotate(' + i * 6 + ' 70 70)" stroke="#4a6377" stroke-width="1.3"/>').join('')}
 ${range(12).map(i => '<text x="' + (70 + 47 * Math.sin(i * Math.PI / 6)) + '" y="' + (74 - 47 * Math.cos(i * Math.PI / 6)) + '" font-size="12" text-anchor="middle" fill="#183853">' + (i || 12) + '</text>').join('')}
 <path d="M70 70V40" stroke="#1b3452" stroke-width="5" transform="rotate(${h * 30 + m * .5} 70 70)" stroke-linecap="round"/>
 <path d="M70 70V21" stroke="#c44923" stroke-width="3" transform="rotate(${m * 6} 70 70)"/><circle cx="70" cy="70" r="4" fill="#142945"/>`, '0 0 140 140'), 'clockface');
}
const labIds = ['clock', 'tables', 'missing', 'units', 'area', 'percent', 'roman', 'pyramid', 'code', 'flags', 'balance', 'date'];
function labQ(id, l) {
    const a = rand(2, [6, 12, 28][l]), b = rand(2, [5, 9, 15][l]), c = rand(1, 8);
    const q = (prompt, x, why, hint, unit = '') => numeric(prompt, x, why, hint, l, unit);
    if (id === 'clock') {
        const hour = rand(1, 12), step = [30, 15, 5][l], minute = rand(0, 60 / step - 1) * step;
        const fmt = (h, m) => ((h - 1 + 12) % 12 + 1) + ':' + String(m).padStart(2, '0');
        const ans = fmt(hour, minute);
        const item = optionQuestion('What time is it?', ans, [fmt(hour + 1, minute), fmt(hour - 1, minute), fmt(hour, (minute + 30) % 60), fmt(hour, (minute + step) % 60)], 'The short hand gives the hour. The long hand shows ' + minute + ' minutes. The time is ' + ans + '.', 'Count five minutes for each number reached by the long hand.', l);
        item.visual = ans;
        return item;
    }
    if (id === 'tables') {
        const m = rand(1, [5, 10, 12][l]), n = rand(1, [10, 12, 20][l]);
        return q(m + ' × ' + n + ' = ?', m * n, m + ' groups of ' + n + ' make ' + m * n + '. Check by dividing the total by ' + n + '.', 'Add ' + n + ' once for each group.');
    }
    if (id === 'missing') {
        const x = rand(3, 16), y = rand(2, x - 1);
        const results = [x * y + y, x * y - y, x * y * y, x];
        const op = rand(0, l === 0 ? 1 : 3), signs = ['+', '−', '×', '÷'];
        return optionQuestion(x * y + '  ?  ' + y + ' = ' + results[op], signs[op], signs, x * y + ' ' + signs[op] + ' ' + y + ' = ' + results[op] + '.', 'Compare the target with the first value. Does it increase or decrease?', 2);
    }
    if (id === 'units') {
        const [from, to, k] = pick([['hour', 'minutes', 60], ['metre', 'centimetres', 100], ['kilometre', 'metres', 1000], ['kilogram', 'grams', 1000], ['minute', 'seconds', 60], ['day', 'hours', 24]]);
        const back = l > 0 && rand(0, 1);
        const n = l === 2 ? a + .5 : a;
        return q(back ? n * k + ' ' + to + ' = how many ' + from + 's?' : n + ' ' + from + 's = how many ' + to + '?', back ? n : n * k, 'One ' + from + ' contains ' + k + ' ' + to + '. ' + n + ' × ' + k + ' = ' + n * k + '.', back ? 'Divide by the conversion factor.' : 'Multiply by the conversion factor.');
    }
    if (id === 'area') {
        const area = rand(0, 1), triangle = l === 2 && area && rand(0, 1);
        if (triangle)
            return q('Triangle · base ' + 2 * a + ' cm, height ' + b + ' cm. Area?', a * b, 'Half of ' + 2 * a + ' × ' + b + ' is ' + a * b + ' square centimetres.', 'Multiply base by height and halve the result.', ' cm²');
        return q('Rectangle · ' + a + ' cm by ' + b + ' cm. ' + (area ? 'Area?' : 'Perimeter?'), area ? a * b : 2 * (a + b), area ? 'Length times width gives ' + a * b + ' square centimetres.' : 'Two lengths and two widths give ' + 2 * (a + b) + ' cm.', area ? 'Count rows of square units.' : 'Add the four side lengths.', area ? ' cm²' : ' cm');
    }
    if (id === 'percent') {
        const n = 20 * a, pct = pick(l ? [5, 15, 20, 25, 35, 45, 60, 75] : [10, 25, 50]), part = n * pct / 100;
        if (l === 2 && rand(0, 1))
            return q(part + ' is ' + pct + '% of which number?', n, 'Scale ' + part + ' by 100 ÷ ' + pct + ' to get ' + n + '.', 'Find the value of 1%, then multiply by 100.');
        return q('What is ' + pct + '% of ' + n + '?', part, n + ' × ' + pct + ' ÷ 100 = ' + part + '.', 'Percent means per hundred.');
    }
    if (id === 'roman') {
        const n = rand(1, [10, 39, 99][l]);
        return q('What number is ' + roman(n) + '?', n, roman(n) + ' represents ' + n + '. IV means 4, IX means 9, XL means 40 and XC means 90.', 'I = 1, V = 5, X = 10, L = 50, C = 100. A smaller symbol before a larger one subtracts.');
    }
    if (id === 'pyramid') {
        const ans = a + 2 * b + c, top = l < 2;
        const item = q('Each block adds the two below it. Find the missing number.', top ? ans : b, 'The middle blocks are ' + (a + b) + ' and ' + (b + c) + '. Together they make ' + ans + '.', top ? 'Add the two middle blocks.' : 'Subtract the left bottom number from the block above it.');
        item.visual = [top ? '?' : ans, l === 1 ? '·' : a + b, l === 1 ? '·' : b + c, a, top ? b : '?', c].join('|');
        return item;
    }
    if (id === 'code') {
        const n = rand(2, 5), result = l === 2 ? (a + b) * n : a + b * n;
        return q('Start x at ' + a + '. ' + (l === 2 ? 'Add ' + b + ' once, then multiply by ' + n + '.' : 'Repeat “add ' + b + ' to x” ' + n + ' times.') + ' What is x?', result, l === 2 ? 'First x becomes ' + (a + b) + '. Multiply by ' + n + ' to get ' + result + '.' : 'The loop adds ' + n * b + ' in total. Add that to ' + a + '.', 'Track the stored value after every instruction.');
    }
    if (id === 'flags') {
        const points = ['North', 'East', 'South', 'West'], start = rand(0, 3), turn = pick([-1, 1]) * (l ? rand(1, 3) : 1), extra = l === 2 ? pick([-1, 1]) : 0, ans = points[(start + turn + extra + 8) % 4];
        return optionQuestion('Face ' + points[start] + '. Turn ' + Math.abs(turn) * 90 + '° ' + (turn < 0 ? 'left' : 'right') + '. ' + (extra ? 'Then turn 90° ' + (extra < 0 ? 'left.' : 'right.') : '') + ' Which way now?', ans, points, 'Each 90° turn moves one compass point. You face ' + ans + '.', 'Clockwise means north, east, south, west.', 2);
    }
    if (id === 'date') {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], d = rand(0, 6), s = rand(1, [6, 27, 120][l]), sign = l && rand(0, 1) ? -1 : 1, ans = days[(d + sign * s % 7 + 7) % 7];
        return optionQuestion('Today is ' + days[d] + '. What day ' + (sign === 1 ? 'will it be in ' + s + ' days?' : 'was it ' + s + ' days ago?'), ans, days, 'Whole weeks keep the same weekday. Move ' + (s % 7) + ' days ' + (sign === 1 ? 'forward.' : 'backward.'), 'Remove groups of seven first.', l);
    }
    if (id === 'balance') {
        const x = rand(1, a + b - 1);
        return q(a + ' + ' + b + ' = ' + x + ' + ?', a + b - x, 'Both sides must total ' + (a + b) + '. Subtract ' + x + ' from this total.', 'Add the numbers on the left first.');
    }
    throw Error('Unknown activity ' + id);
}
function drawPyramid(text) { const cells = text.split('|'); return h("div", { class: "pyramid" }, [1, 2, 3].map((n, i) => h("div", null, cells.slice(i * (i + 1) / 2, i * (i + 1) / 2 + n).map(v => h("span", { class: v === '?' ? 'unknown' : '' }, v))))); }
Object.assign(icons, {
    lock: 'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2zm1 0V7a5 5 0 0 1 10 0v3m-5 5v2',
    home: 'M3 10l9-7 9 7v10H15v-6H9v6H3z',
    games: 'M6 7h12c4 0 6 14 3 14-2 0-5-5-5-5H8s-3 5-5 5C0 21 2 7 6 7zm1 3v4m-2-2h4m6 1h.1M18 10h.1',
    chart: 'M4 20V10h3v10zm7 0V4h3v16zm7 0v-7h3v7z',
    heart: 'M12 21C-10 7 7-2 12 7c5-9 22 0 0 14Z',
    lens: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
    flag: 'M5 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0'
});
Object.assign(objects, {
    lamp: '<circle cx="50" cy="40" r="34" fill="#ffc33f"/><path fill="#ffcd49" d="M25 59L36 78H64L75 59"/><path d="M36 39l9 33m19-33-9 33M35 39l15 7 15-7" stroke="#c67518" stroke-width="4" fill="none"/><rect x="34" y="72" width="32" height="18" rx="5" fill="#47677d"/><path d="M42 94h16" stroke="#26405c" stroke-width="6"/><path d="M26 36q1-12 15-17" stroke="#fff3b0" stroke-width="8" fill="none"/>',
    clock: '<circle cx="50" cy="52" r="43" fill="#236488"/><circle cx="50" cy="48" r="41" fill="#38acc9"/><circle cx="50" cy="48" r="33" fill="#fff8d7"/><path d="M50 24v24l15 9" stroke="#174367" stroke-width="6" fill="none"/><circle cx="50" cy="48" r="5" fill="#ff8049"/>',
    mountain: '<circle cx="74" cy="24" r="18" fill="#ffb734"/><path fill="#4f83b3" d="M0 86L39 9 80 86"/><path d="M23 41L39 9 56 40 44 35 38 44 32 36Z" fill="#fff"/><path d="M36 86L69 31 100 86" fill="#169990"/><path d="M55 54l14-23 14 24-11-4-6 6-4-7z" fill="#e6f8fe"/>',
    puzzle: '<path fill="#8868d6" d="M12 21H37C29-7 69-7 61 21H86V44C114 36 114 76 86 68V91H60C69 64 28 64 38 91H12V68C39 76 39 36 12 44Z"/><path d="M20 29h25" stroke="#c4adff" stroke-width="5"/>',
    planet: '<g transform="rotate(-23 50 50)"><circle cx="50" cy="50" r="34" fill="#ff9455"/><path d="M22 33Q53 38 81 36M22 64Q43 72 76 69" stroke="#ffc164" stroke-width="8" fill="none"/><path d="M15 40C-28 65 126 66 85 40" fill="none" stroke="#8a76da" stroke-width="7"/></g>',
    blocks: '<path d="M8 52h39v39H8z" fill="#36b5ac"/><circle cx="71" cy="71" r="21" fill="#f6aa25"/><path d="M49 6L76 47H21z" fill="#ee6951"/>',
    temple: '<path d="M4 34L50 7 96 34Z" fill="#df7a32"/><path d="M12 40H88M8 83H92M4 92H96" stroke="#a65a35" stroke-width="7"/><path d="M20 48V75M40 48V75M60 48V75M80 48V75" stroke="#f0b556" stroke-width="11"/>'
});
function balloon(x, y, s, main = '#ed6038', second = '#ffd897') {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path stroke="#724459" stroke-width="1.8" fill="none" d="M-10 59L-6 74H6L10 59"/><rect x="-8" y="70" width="16" height="12" rx="3" fill="#935326"/><path d="M-8 72H8" stroke="#f4ab52" stroke-width="4"/><path fill="${main}" d="M-9 62C-18 49-35 38-35 17A35 35 0 0 1 35 17C35 38 18 49 9 62Z"/><path fill="${second}" d="M-5 62C-40-39 40-39 5 62Z"/><path d="M-35 17Q-24 26-14 17Q0 28 14 17Q24 26 35 17" stroke="#fff5ca" stroke-width="3" fill="none"/><path stroke="#793e42" stroke-width="4" d="M-8 61H8"/></g>`;
}
function welcomeArt() {
    return pic(svg(`<defs><linearGradient id="morning" x2="0" y2="1"><stop stop-color="#bbdffd"/><stop offset="1" stop-color="#fff4bc"/></linearGradient></defs>
 <rect width="420" height="285" fill="url(#morning)"/><circle cx="290" cy="143" r="74" fill="#fff6c9" opacity=".55"/><circle cx="290" cy="143" r="55" fill="#ffdb83"/>
 ${cloud(-30, 119, 2.35)}${cloud(270, 105, .9)}${cloud(345, 139, 1.85)}
 <path d="M0 185L88 129 171 195 256 151 281 171 361 104 420 162V277H0" fill="#91bada"/>
 <path d="M319 139L361 104 398 140 374 132 359 142 348 129ZM61 146L88 129 115 151 93 143 85 151 78 142" fill="#fff9eb"/>
 <path d="M0 169Q111 136 249 218L420 152V290H0" fill="#4d9d9d"/>
 <path d="M0 207Q77 155 184 207T420 170V290H0" fill="#84bf65"/>
 <path d="M0 198Q80 226 163 207T420 223V290H0" fill="#349173"/>
 <path d="M0 241Q66 186 216 241L420 191V290H0" fill="#0e635c"/>
 <path d="M96 285Q268 257 214 233Q193 223 260 216Q164 222 181 238Q198 249 21 285Z" fill="#f6c46a"/>
 ${[0, 21, 53, 82, 369, 394, 420].map((x, i) => pine(x, 250 - (i % 3) * 6, [1.9, 1.35, 1.15, .8, 1.2, 1.7, 2.05][i], '#195660')).join('')}
 ${balloon(180, 115, 1.32, '#ed5844', '#fff2ca')}${balloon(78, 92, .37, '#4e70b5', '#a9e6ec')}${balloon(321, 163, .47, '#9460b1', '#ffdd97')}
 <path d="M234 110q6-3 10 3 4-6 10-4M247 99q4-2 7 3 3-5 7-3M101 167q6-2 10 4 4-7 11-5" fill="none" stroke="#345c70" stroke-width="2.5" stroke-linecap="round"/>`, '0 0 420 285', 'preserveAspectRatio="xMidYMax slice"'), 'vista');
}

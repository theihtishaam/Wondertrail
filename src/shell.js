let active = '', level = 0, sessionStart = 0;
let returnScreen = home;
function bar(title, back, extra) {
    return h("header", { class: "bar" },
        btn(icon('back'), back, 'circle', 'Back'),
        h("h1", null, title),
        extra || h("span", { class: "points" },
            icon('star'),
            player().stars));
}
function nav(which) {
    const tabs = [['home', ui(0), home], ['games', ui(1), library], ['album', ui(2), learn], ['chart', ui(3), journal], ['players', ui(4), profile]];
    return h("nav", null, tabs.map(([id, n, f]) => h("button", { class: which === id ? 'chosen' : '', "aria-current": which === id ? 'page' : undefined, onclick: f },
        icon(id),
        h("span", null, n))));
}
function page(body, tab) { return h("div", { class: 'page ' + (tab ? 'menu' : '') },
    body,
    tab && nav(tab)); }
function launch(id, from) { returnScreen = from; start(id); }
function completed(i) { return paths[i].games.every(id => player().stats[i + '-' + id]); }
function trailProgress(i) { return paths[i].games.filter(id => player().stats[i + '-' + id]).length; }
function item(id, from, tile = false) {
    const p = player(), count = p.stats[pathIndex + '-' + id]?.rounds || 0, art = games[id][2];
    return btn([badge(art), h("span", null,
            h("b", null, gameName(id)),
            !tile && h("small", null, games[id][1])), tile ? count > 0 && h("span", { class: "won" }, icon('check')) : icon('right')], () => launch(id, from), tile ? 'tileGame path' + (Object.keys(games).indexOf(id) % 6) : 'row', gameName(id));
}
function meter(n, max) { return h("div", { class: "meter" },
    h("div", { style: 'width:' + Math.min(100, n / max * 100) + '%' })); }
function introLine(t, action, fn) { return h("div", { class: "lead" },
    h("h2", null, t),
    btn([action, icon('right')], fn, 'more')); }
function home() {
    currentStage = undefined;
    currentTrip = undefined;
    if (!player().nick || !player().age) {
        onboard(data.player);
        return;
    }
    const p = player(), i = pathIndex = ageBand(p.age), kid = i < 3, older = i === 5, adult = i === 4;
    newDay();
    const recommended = recommend(), next = recommended[0], note = noteOfDay(), due = p.review.filter(r => r.due <= Date.now()).length;
    const welcome = ui(5);
    const head = h("header", { class: "myHeader" },
        btn([portrait(), h("span", null,
                h("b", null, nickOf()),
                h("small", null, titles[i]))], profile, 'who'),
        btn([icon('star'), p.stars], journal, 'points', 'Progress'),
        btn(icon('settings'), profile, 'circle', 'Settings'));
    const hero = h("section", { class: "personalHero" },
        landscape(i),
        h("div", null,
            h("h1", null,
                welcome,
                ",",
                h("br", null),
                h("bdi", null, nickOf()),
                kid ? '!' : ''),
            h("p", null, ['Let’s play together!', 'Ready for a quest?', 'What will you discover?', 'Your next mission awaits.', 'A little practice, every day.', 'Enjoy a puzzle at your pace.'][i])));
    const progress = h("button", { class: "daily", onclick: journal },
        h("span", null,
            icon('flag'),
            h("b", null, p.today.length >= p.goal ? 'Goal reached' : ui(6)),
            h("small", { dir: "ltr" },
                p.today.length,
                " / ",
                p.goal)),
        meter(p.today.length, p.goal));
    const feature = h("button", { class: "feature", onclick: () => launch(next, home) },
        badge(games[next][2]),
        h("span", null,
            h("small", null, ['Try this', 'Next adventure', 'Your next discovery', 'Up next', 'Recommended', 'Today’s suggestion'][i]),
            h("b", null, gameName(next))),
        h("span", { class: "go" }, icon('play')));
    const language = btn([badge('world'), h("span", null,
            h("b", null, ui(7)),
            h("small", null,
                langLabel(target()),
                " \u00B7 ",
                ui(8),
                " \u00B7 ",
                ui(9))), icon('right')], () => languageHub(home), 'row langRow');
    const review = due > 0 && btn([icon('again'), 'Review ' + due + ' facts', icon('right')], () => launch('review', home), 'pill');
    const notes = h("button", { class: "peek", onclick: () => reader(note, home) },
        badge(games[note.game][2]),
        h("span", null,
            h("small", null, ui(10)),
            h("b", null, note.title)),
        icon('right'));
    const fav = p.favourites.filter(id => catalogue().includes(id));
    const picks = kid ? recommended.slice(1, 7) : recommended.slice(1, 5);
    const deck = h("div", { class: i === 0 ? 'playGrid toys' : i === 1 ? 'playGrid camp' : i === 2 ? 'playGrid discover' : i === 3 ? 'playGrid orbit' : 'list' }, picks.map(id => item(id, home, kid || i === 3)));
    const summary = h("div", { class: "metrics" },
        h("div", null,
            h("b", null, p.stars),
            h("small", null, "Rounds")),
        h("div", null,
            h("b", null, p.read.length),
            h("small", null, "Notes read")),
        h("div", null,
            h("b", null, trailProgress(i)),
            h("small", null, "Skills tried")));
    mount(page([head, hero, h("main", { class: "dash" },
            quickGuest ? btn('Guest play · Exit', exitGuest, 'quiet guestExit') : !persistent && h("small", null, readOnlyReason || 'Storage unavailable. This session is temporary.'),
            roadCard(),
            h("div", { class: "fastPractice" },
                btn([badge('pencil'), 'ABC'], () => launch('alphabet', home), 'littleGame'),
                btn([badge('coin'), 'Calculate'], () => launch('calculate', home), 'littleGame'),
                btn([badge('book'), 'Write'], () => packs[target()] ? penPath(home) : languageHub(home), 'littleGame')),
            kid && arcadeLink(home),
            tripBanner(),
            activityLink(),
            h("h2", null, "Free practice"),
            feature,
            review,
            adult && summary,
            i !== 0 && progress,
            (i === 0 || older) && language,
            introLine([ui(1), 'Explore more', 'Choose a challenge', 'Training deck', 'Practice library', 'More activities'][i], ui(11), library),
            deck,
            i === 0 && progress,
            i !== 0 && !older && language,
            notes,
            fav.length > 0 && h("section", { class: "list" }, fav.map(id => item(id, home))),
            p.last && games[p.last.slice(2)] && btn([icon('again'), 'Replay ' + gameName(p.last.slice(2))], () => launch(p.last.slice(2), home), 'pill'),
            h("small", { class: "footnote" },
                i === 0 ? 'Play with a grown-up. ' : '',
                paths[i].tip))], 'home'), () => { });
}
function library() {
    const p = player(), query = h("input", { type: "search", placeholder: ui(12), "aria-label": "Search games" }), body = h("div", { class: "shelf" }), tabs = h("div", { class: "filters" });
    const fav = p.favourites;
    let filter = ui(13);
    const keys = [ui(13), ui(14), ...Object.keys(groups), ui(15)];
    function draw() {
        const scope = filter === ui(13) ? [...catalogue(),...arcadeIds] : filter === ui(14) ? fav : filter === ui(15) ? Object.keys(games) : groups[filter];
        const ids = scope.filter(id => (gameName(id) + ' ' + games[id][1] + ' ' + category(id)).toLowerCase().includes(query.value.trim().toLowerCase()));
        const back = () => { const q = query.value; library(); const input = document.querySelector('.searchBox input'); const b = Array.from(document.querySelectorAll('.filters button')).find(b => b.textContent === filter); b?.click(); input.value = q; input.dispatchEvent(new Event('input')); };
        body.replaceChildren(h("small", null,
            ids.length,
            " activities"), ...ids.map(id => {
            const star = btn(icon('heart'), () => {
                const j = fav.indexOf(id);
                if (j < 0)
                    fav.push(id);
                else
                    fav.splice(j, 1);
                save();
                draw();
            }, 'fav ' + (fav.includes(id) ? 'liked' : ''), (fav.includes(id) ? 'Unfavourite ' : 'Favourite ') + gameName(id));
            return h("div", { class: "gameRow" },
                item(id, back),
                star);
        }));
        if (!ids.length)
            body.append(h("p", null, filter === ui(14) ? 'Tap a heart beside a game to save it here.' : 'No matches. Try a different subject or search.'));
    }
    function filters() { tabs.replaceChildren(...keys.map(n => h("button", { "aria-pressed": String(n === filter), onclick: () => { filter = n; filters(); draw(); } }, n))); }
    query.oninput = draw;
    filters();
    draw();
    mount(page([bar(ui(1), home), h("main", null,
            h("label", { class: "searchBox" },
                icon('lens'),
                query),
            arcadeLink(library),
            tabs,
            body)], 'games'), home);
}
function learn() {
    const p = player(), recommended = notesForPlayer(), all = notesForPlayer(true);
    const tabs = h("div", { class: "filters" }), list = h("div", { class: "shelf" }), size = 18;
    const q = h("input", { type: "search", placeholder: ui(12), "aria-label": "Search lessons" });
    const topic = h("select", { class: "lessonTopic", "aria-label": "Topic" },
        h("option", { value: "" }, { ar: "كل المواضيع", ur: "تمام موضوعات", es: "Todos los temas", hi: "सभी विषय" }[primary()] || 'All topics'),
        [...new Set(all.map(n => n.game))].map(id => h("option", { value: id },
            category(id),
            " \u00B7 ",
            gameName(id))));
    let section = 'For me', offset = 0;
    function draw() {
        const search = q.value.trim().toLocaleLowerCase();
        const ids = (section === 'For me' ? recommended : all).filter(n => (!topic.value || topic.value === n.game) &&
            (section !== 'Unread' || !p.read.includes(n.id)) &&
            (section !== 'Saved' || p.bookmarks?.includes(n.id)) &&
            (!search || [n.title, n.answer, n.body, gameName(n.game), category(n.game)].join(' ').toLocaleLowerCase().includes(search)));
        if (offset >= ids.length)
            offset = Math.max(0, Math.floor((ids.length - 1) / size) * size);
        const back = () => { mount(screen, home); draw(); };
        function flip(by) { offset += by; draw(); list.scrollIntoView({ block: 'start' }); }
        function pager() {
            return h("div", { class: "notePager" },
                offset > 0 ? btn(icon('left'), () => flip(-size), 'pill', 'Previous page') : h("span", null),
                h("small", { "aria-live": "polite" },
                    offset + 1,
                    "\u2013",
                    Math.min(ids.length, offset + size),
                    " of ",
                    ids.length,
                    " notes"),
                offset + size < ids.length ? btn(icon('right'), () => flip(size), 'pill', 'Next page') : h("span", null));
        }
        if (!ids.length) {
            list.replaceChildren(h("p", null, section === 'Saved' && !p.bookmarks?.length ? 'Open a lesson and tap Save lesson to keep it here.' : 'No matching lessons. Try a different topic or search.'), btn('Show all notes', () => { q.value = ''; topic.value = ''; choose('All notes'); }, 'pill'));
            return;
        }
        list.replaceChildren(pager(), ...ids.slice(offset, offset + size).map(n => btn([badge(games[n.game][2]), h("span", null,
                h("small", null, gameName(n.game)),
                h("b", null, n.title)), icon(p.bookmarks?.includes(n.id) ? 'star' : p.read.includes(n.id) ? 'check' : 'right')], () => reader(n, back, ids), 'row')));
        if (ids.length > size)
            list.append(pager());
    }
    const screen = page([bar(ui(2), home), h("main", null,
            btn([badge('world'), h("span", null,
                    h("b", null, ui(7)),
                    h("small", null,
                        langLabel(target()),
                        " \u00B7 ",
                        ui(8),
                        " \u00B7 ",
                        ui(9))), icon('right')], () => languageHub(learn), 'row langRow'),
            p.review.length > 0 && btn(['Review missed facts', icon('again')], () => launch('review', learn), 'pill'),
            h("h2", null, ui(10)),
            h("label", { class: "searchBox" },
                icon('lens'),
                q),
            tabs,
            topic,
            list)], 'album');
    function choose(s) {
        offset = 0;
        section = s;
        tabs.replaceChildren(...['For me', 'All notes', 'Unread', 'Saved'].map(t => h("button", { "aria-pressed": String(t === section), onclick: () => choose(t) }, translatedControls[primary()]?.[t] || t)));
        draw();
    }
    q.oninput = topic.onchange = () => choose(section === 'For me' ? 'All notes' : section);
    choose(section);
    mount(screen, home);
}
function reader(note, back, items = notesForPlayer()) {
    const p = player(), index = items.findIndex(n => n.id === note.id);
    function mark() {
        if (!p.read.includes(note.id)) {
            p.read.push(note.id);
            save();
        }
    }
    const bookmarks = p.bookmarks ?? (p.bookmarks = []);
    const favourite = btn('', () => {
        const idx = bookmarks.indexOf(note.id);
        if (idx >= 0)
            bookmarks.splice(idx, 1);
        else
            bookmarks.push(note.id);
        save();
        reflect();
    }, 'pill bookmark');
    function reflect() {
        const active = bookmarks.includes(note.id);
        favourite.setAttribute('aria-pressed', String(active));
        const label = active ? 'Saved · Remove' : 'Save lesson';
        favourite.replaceChildren(icon('star'), translatedControls[primary()]?.[label] || label);
    }
    reflect();
    const fact = bank.find(f => f.id === note.id);
    mount(page([bar(category(note.game), back, voiceBtn(note.title + '. ' + note.answer + '. ' + note.body)), h("main", { class: "center" },
            h("section", { class: 'study path' + pathIndex },
                badge(games[note.game][2]),
                h("h3", null, note.title),
                h("h2", null, note.answer),
                h("p", null, note.body)),
            btn([icon('play'), fact ? 'Try a recall quiz' : gameName(note.game)], () => {
                mark();
                if (fact) {
                    focusFact = fact;
                    launch(note.game, back);
                }
                else
                    launch(note.game, back);
            }, 'primary'),
            btn([items.length > 1 ? 'Read next' : 'Done', icon('right')], () => {
                mark();
                if (items.length > 1)
                    reader(items[(index + 1) % items.length], back, items);
                else
                    back();
            }, 'pill'),
            favourite,
            btn('Mark as read', () => { mark(); back(); }, 'quiet'))]), back);
    speak(note.title + '. ' + note.answer + '. ' + note.body);
}
const rewards = ['sprout', 'pencil', 'paint', 'book', 'pack', 'cards', 'robot', 'world', 'grid', 'coin', 'compass', 'rocket', 'tea'];
const stamps = ['First leaf', 'Story starter', 'Colour keeper', 'Book finder', 'Ready to roam', 'Pair finder', 'Robot friend', 'World explorer', 'Grid solver', 'Golden star', 'Wayfinder', 'Sky traveller', 'Tea break'];
function earned(i) { return player().stars >= i * 3 + 1; }
function journal() {
    const p = player(), log = p.log, i = pathIndex;
    newDay();
    const days = range(7).map(k => { const d = new Date(); d.setDate(d.getDate() + k - 6); return { label: d.toLocaleDateString('en', { weekday: 'short' }), count: log.filter(r => r.day === [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-')).length }; });
    const max = Math.max(1, ...days.map(d => d.count));
    mount(page([bar(ui(3), home), h("main", null,
            h("div", { class: "profile" },
                portrait(),
                h("div", null,
                    h("h2", null, nickOf()),
                    h("p", null,
                        p.stars,
                        " rounds \u00B7 ",
                        p.read.length,
                        " notes read"))),
            btn([badge('grid'), h("span", null,
                    h("b", null, "Skill report"),
                    h("small", null, "Stages, results and review suggestions")), icon('right')], skillReport, 'row reportBtn'),
            btn([badge('coin'), h("span", null,
                    h("b", null, "My learning path"),
                    h("small", null,
                        roadCount(),
                        " / 30 stages")), icon('right')], () => roadMap(), 'row'),
            h("button", { class: "row", onclick: () => worlds('Postcards') },
                badge('compass'),
                h("span", null,
                    h("b", null, "Adventure book"),
                    h("small", null,
                        travelTotal(),
                        " / 96 stops \u00B7 ",
                        p.seen?.length || 0,
                        " quiz cards answered")),
                icon('right')),
            h("h3", null,
                ui(6),
                " \u00B7 ",
                p.today.length,
                " / ",
                p.goal),
            meter(p.today.length, p.goal),
            h("h3", null, "Last seven days"),
            h("div", { class: "week" }, days.map(d => h("div", null,
                h("b", null, d.count),
                h("i", { style: 'height:' + (5 + 63 * d.count / max) + 'px' }),
                h("small", null, d.label)))),
            p.review.length > 0 && btn([icon('again'), 'Review facts (' + p.review.length + ')'], () => launch('review', journal), 'primary'),
            h("div", { class: "lead" },
                h("h2", null, titles[i]),
                h("span", null,
                    trailProgress(i),
                    " / ",
                    catalogue().length,
                    " games")),
            meter(trailProgress(i), catalogue().length),
            completed(i) ? h("div", { class: "tip" }, "Badge earned! All recommended games completed.") : h("small", null, "Finish a round of every recommended game to earn your badge."),
            h("h3", null, "Practice by subject"),
            Object.entries(groups).map(([topic, ids]) => {
                const st = Object.entries(p.stats).filter(([k]) => ids.includes(k.slice(2))).map(x => x[1]);
                if (!st.length)
                    return null;
                const total = st.reduce((s, r) => s + r.total, 0), first = st.reduce((s, r) => s + r.first, 0);
                return h("div", { class: "record" },
                    h("b", null,
                        topic,
                        " \u00B7 ",
                        st.reduce((s, r) => s + r.rounds, 0),
                        " rounds"),
                    total > 0 && h("small", null,
                        first,
                        " / ",
                        total,
                        " correct on first try"));
            }),
            h("p", { class: "note" },
                p.letters.length,
                " English characters traced \u00B7 ",
                p.langDone?.length || 0,
                " language exercises"),
            log.length > 0 && h("h3", null, "Recent activities"),
            log.slice(-5).reverse().map(r => h("div", { class: "record" },
                h("b", null, gameName(r.id)),
                h("small", null,
                    r.day,
                    " \u00B7 ",
                    r.total ? r.first + ' / ' + r.total + ' first try' : 'Completed'))),
            h("details", null,
                h("summary", null,
                    "Stamps \u00B7 ",
                    rewards.filter((_, j) => earned(j)).length,
                    " of ",
                    rewards.length),
                h("div", { class: "stamps" }, rewards.map((r, j) => h("div", { class: earned(j) ? '' : 'locked' },
                    badge(r),
                    h("small", null, earned(j) ? stamps[j] : j * 3 + 1 + ' rounds'))))),
            h("h3", null, "My pictures"),
            p.gallery.length ? h("div", { class: "gallery" }, p.gallery.map((uri, j) => btn(h("img", { alt: 'Picture ' + (j + 1), src: uri }), () => viewArt(uri), 'thumb'))) : btn('Open Colour studio', () => launch('paint', journal), 'pill'))], 'chart'), home);
}
let focusFact;
function leaveGame() { currentStage = undefined; focusFact = undefined; returnScreen(); }
function start(id, l) {
    active = id;
    level = l ?? levelFor(id);
    sessionStart = Date.now();
    syncPrefs();
    const run = { ...boardActivities, trace: () => trace(currentStage ? ['A', 'a', '7'][level] : 'A'), paint: paintMenu, basket: makeChange, pairs, sudoku, route, timeline: sortGame, words: sortGame, memory, lights: lanterns, jigsaw: tiles, trailmix: maze, order: numberSort, odd: visualGame, amount: visualGame, rainbow: visualGame, repeat: visualGame, size: visualGame };
    if (run[id])
        run[id]();
    else
        quiz();
}
function scene(content, opts = {}) {
    const difficulty = !currentStage && opts.difficulty !== false && active !== 'review';
    const back = opts.back || leaveGame;
    mount(page([bar(gameName(active), back), h("main", { class: "game" },
            currentStage && h("small", { class: "atStage" },
                "Stage ",
                currentStage.index + 1,
                " \u00B7 ",
                roadLabels[level],
                " \u00B7 ",
                totalRule(active, level)),
            difficulty && h("div", { class: "levels", "aria-label": "Choose difficulty" }, levels.map((v, i) => h("button", { disabled: i > openRank(active), "aria-pressed": String(i === level), onclick: () => {
                    if (i > openRank(active) || level === i)
                        return;
                    const p = player(), k = pathIndex + '-' + active;
                    p.level[k] = i;
                    p.rank[k] = 0;
                    save();
                    start(active, i);
                } },
                i > openRank(active) && icon('padlock'),
                v))),
            opts.info && h("p", { class: "note" }, opts.info),
            content)]), back);
}
function finish(msg, first = 0, total = 0, again) {
    var _a;
    if (currentStage && total > 0 && first < Math.ceil(total * roadGoals[stageRank(currentStage.index)])) {
        stageResult(msg, first, total);
        return;
    }
    const p = player(), k = pathIndex + '-' + active, wasComplete = completed(pathIndex);
    newDay();
    if (!p.today.includes(k))
        p.today.push(k);
    p.stars++;
    p.last = k;
    const s = (_a = p.stats)[k] ?? (_a[k] = { rounds: 0, first: 0, total: 0 });
    s.rounds++;
    s.first += first;
    s.total += total;
    p.log.push({ day: today(), id: active, first, total, challenge: level, seconds: Math.max(0, Math.min(86400, Math.round((Date.now() - sessionStart) / 1000))) });
    p.log = p.log.slice(-1000);
    let nextLevel = level;
    const promotion = !currentStage && !['review', 'paint', 'trace'].includes(active) && level === openRank(active) && level < 2 && (total === 0 || first >= Math.ceil(total * roadGoals[level]));
    if (promotion) {
        p.unlocks ?? (p.unlocks = {});
        p.unlocks[k] = level + 1;
    }
    if (!currentStage && total >= 3 && p.auto !== false && active !== 'review') {
        const sign = first / total >= .8 ? 1 : first / total < .45 ? -1 : 0;
        if (sign && p.rank[k] === sign) {
            nextLevel = Math.max(0, Math.min(2, level + sign));
            p.level[k] = nextLevel;
            p.rank[k] = 0;
        }
        else
            p.rank[k] = sign;
    }
    save();
    if (currentStage) {
        stageResult(msg, first, total);
        return;
    }
    const nextStop = completeTripGame();
    const n = (p.stars - 1) / 3, stamp = Number.isInteger(n) && n < rewards.length;
    const next = recommend().find(id => id !== active), goalMet = p.today.length >= p.goal;
    const content = h("main", { class: "center finish" },
        stamp ? badge(rewards[n]) : pathIndex < 3 ? pic(svg(fox, '0 0 155 140'), 'bigfox') : badge(games[active]?.[2] || 'book'),
        h("div", { class: "kicker" }, stamp ? 'New stamp · ' + stamps[n] : 'Round complete'),
        h("h2", null, msg),
        h("span", { class: "points" },
            icon('star'),
            "+1 star"),
        total > 0 && h("p", null,
            first,
            " of ",
            total,
            " correct on the first try."),
        promotion && h("p", { class: "promotion" },
            roadLabels[level + 1],
            " unlocked for ",
            gameName(active),
            "."),
        nextLevel !== level && h("p", null,
            "Next round \u00B7 ",
            levels[nextLevel],
            ". Choose any unlocked level."),
        h("div", { class: "tip" }, !wasComplete && completed(pathIndex) ? titles[pathIndex] + ' badge earned!' : goalMet ? 'Daily goal reached. ' + paths[pathIndex].tip : p.today.length + ' of ' + p.goal + ' activities today'),
        promotion && !nextStop && btn([icon('play'), 'Play ' + roadLabels[level + 1]], () => start(active, level + 1), 'pill newLevel'),
        nextStop,
        active !== 'review' && btn([icon('again'), again ? 'Continue' : 'Play again'], again || (() => start(active, nextLevel)), nextStop ? 'pill' : 'primary'),
        next && !nextStop && !goalMet && btn(['Try ' + gameName(next), icon('right')], () => start(next), 'pill'),
        btn(ui(0), home, 'pill'),
        btn('Back', leaveGame, 'quiet'));
    mount(page([bar('Well played, ' + nickOf() + '!', leaveGame), content]), leaveGame);
    confetti(content);
    pop();
    speak(msg);
}

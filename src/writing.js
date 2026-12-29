// Independent sequential writing practice for every installed starter pack.
const localDigits = { ar: '٠١٢٣٤٥٦٧٨٩', fa: '۰۱۲۳۴۵۶۷۸۹', ur: '۰۱۲۳۴۵۶۷۸۹', ps: '۰۱۲۳۴۵۶۷۸۹', hi: '०१२३४५६७८९', bn: '০১২৩৪৫৬৭৮৯', pa: '੦੧੨੩੪੫੬੭੮੯', ta: '௦௧௨௩௪௫௬௭௮௯', te: '౦౧౨౩౪౫౬౭౮౯', ml: '൦൧൨൩൪൫൬൭൮൯', th: '๐๑๒๓๔๕๖๗๘๙', ja: '〇一二三四五六七八九', 'zh-CN': '零一二三四五六七八九' };
function penLessons(code) {
    const pack = packs[code];
    if (!pack)
        return [];
    const chars = [...new Set([...pack.chars, ...pack.chars.map(c => c.toLocaleLowerCase(code)), ...Array.from(localDigits[code] || '0123456789')])];
    return [...chars.map((word, i) => ({ word, meaning: 'Character ' + (i + 1), rank: 0 })),
        ...countingWords[code].map((word, i) => ({ word, meaning: (i + 1) + ' · ' + countingWords[primary()][i], rank: 1 })),
        ...wordsets[code].map((word, i) => ({ word, meaning: wordsets[primary()][i], rank: 1 })),
        ...pack.words.map((word, i) => ({ word, meaning: packs[primary()].words[i], rank: 2 })),
        ...outdoors[code].map((word, i) => ({ word, meaning: outdoors[primary()][i], rank: 2 }))];
}
function penFront(code = target()) { return player().written?.[code] || 0; }
function penCard(from) {
    const code = target(), count = penLessons(code).length;
    return count ? btn([badge('pencil'), h("span", null,
            h("b", null,
                "Writing path \u00B7 ",
                langLabel(code)),
            h("small", null,
                penFront(),
                " / ",
                count,
                " \u00B7 Characters to phrases")), icon('right')], () => penPath(from), 'row penShortcut') : null;
}
function penPath(from, tab) {
    const code = target(), lessons = penLessons(code), front = penFront();
    if (!lessons.length) {
        languageHub(from);
        return;
    }
    const rank = tab ?? lessons[Math.min(front, lessons.length - 1)].rank;
    const start = lessons.findIndex(item => item.rank === rank), group = lessons.filter(t => t.rank === rank);
    const reload = () => penPath(from, rank);
    const swap = (v) => { player().learning = v; player().course = 0; save(); if (packs[v])
        penPath(from);
    else
        languageHub(from); };
    const item = lessons[front];
    langPage('Writing path', [
        languageChoice(code, swap, true),
        h("div", { class: "roadTabs" }, roadLabels.map((label, i) => h("button", { "aria-pressed": String(i === rank), onclick: () => penPath(from, i) },
            front < lessons.findIndex(x => x.rank === i) ? icon('padlock') : null,
            label))),
        h("section", { class: "penHero" },
            h("small", null,
                front,
                " / ",
                lessons.length,
                " completed"),
            meter(front, lessons.length),
            item ? h("div", null,
                h("h2", { dir: "auto", lang: code }, item.word),
                h("small", { dir: "auto" }, item.meaning)) : h("h2", null, "Writing medal earned!"),
            item && btn([icon('play'), 'Continue writing'], () => penStep(front, from), 'primary penContinue')),
        h("h3", null, ['Letters, symbols and digits', 'Everyday words', 'Words and expressions'][rank]),
        front < start && h("small", null, "Complete the previous level to unlock these pages."),
        h("div", { class: 'penTiles ' + (rank ? 'long' : ''), dir: /^(ar|ur|fa|ps|he)$/.test(code) ? 'rtl' : 'ltr' }, group.map((t, i) => h("button", { lang: code, class: start + i === front ? 'openPen' : '', disabled: start + i > front, onclick: () => penStep(start + i, from) },
            h("span", { dir: "auto" }, t.word),
            i + start === front ? icon('play') : icon(i + start < front ? 'check' : 'padlock')))),
        btn('Free writing', () => letters(reload), 'pill')
    ], from);
}
function penStep(i, from) {
    const code = target(), list = penLessons(code), lesson = list[i], p = player(), slot = data.player;
    if (!lesson || i > penFront() || i < 0 || !Number.isInteger(i))
        return false;
    const back = () => penPath(from, lesson.rank);
    writing(lesson.word, back, () => {
        if (target() !== code || data.player !== slot || p !== player())
            return;
        if (i === penFront(code)) {
            p.written ?? (p.written = {});
            p.written[code] = i + 1;
            save();
        }
        const next = list[i + 1], medal = !next || next.rank !== lesson.rank;
        const label = medal ? roadLabels[lesson.rank] + ' writing medal earned!' : 'Page complete!';
        langPage(label, [badge(medal ? 'coin' : 'pencil'), h("h2", { lang: code, dir: "auto" }, lesson.word), h("p", { dir: "auto" }, lesson.meaning), meter(penFront(), list.length),
            next && btn([icon('play'), 'Next · ', h("bdi", null, next.word)], () => penStep(i + 1, from), 'primary penNext'),
            btn('Practise again', () => penStep(i, from), 'pill'), btn('Writing path', () => penPath(from), 'pill')], back);
    }, { rank: lesson.rank, meaning: lesson.meaning });
    return true;
}
// Score a sampled guide and bound stray ink. A broad scribble cannot pass on coverage alone.
function penAccuracy(ink, marks, guide, rank) {
    const ratio = marks.length ? marks.filter(j => ink[j] > 50).length / marks.length : 0;
    let outside = 0, total = 0;
    for (let y = 0; y < 640; y += 4)
        for (let x = 0; x < 860; x += 4) {
            if (ink[(860 * y + x) * 4 + 3] < 50)
                continue;
            total++;
            let close = false;
            for (let dy = -24; dy <= 24 && !close; dy += 6)
                for (let dx = -24; dx <= 24; dx += 6) {
                    if (x + dx >= 0 && x + dx < 860 && y + dy >= 0 && y + dy < 640 && guide[((y + dy) * 860 + x + dx) * 4 + 3] > 45) {
                        close = true;
                        break;
                    }
                }
            if (!close)
                outside++;
        }
    return { coverage: ratio, inside: total ? 1 - outside / total : 0, valid: total > 0 && ratio >= [.42, .52, .62][rank] && outside / total <= [.34, .26, .20][rank] };
}
function nativeTools() { return window.WonderNative; }
function totalRule(id, l) {
    if (id === 'trace')
        return 'Follow the orange dot';
    return ['trace', 'spot', 'pairs', 'buildsum', 'mirror', 'echo', 'jigsaw', 'wordsgrid', 'sliding', 'words', 'route', 'tower', 'pour', 'project', 'order'].includes(id) ? 'Complete the puzzle' : Math.round(100 * roadGoals[l]) + '% first try';
}

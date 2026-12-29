function langLabel(code) {
    try {
        return packs[code]?.name || new Intl.DisplayNames(['en'], { type: 'language' }).of(code) || code;
    }
    catch {
        return code;
    }
}
function languageChoice(code, change, learning = false) {
    const options = new Set(Object.keys(packs));
    if (learning) {
        options.add(code);
        for (const t of player().custom || [])
            options.add(t.code);
        for (const v of localVoices())
            if (validTag(v.lang) && !packs[v.lang.split('-')[0]])
                options.add(v.lang);
    }
    return h("label", { class: "langSelect" },
        badge('world'),
        h("select", { "aria-label": learning ? 'Language to learn' : 'App language', onchange: (e) => change(e.target.value) }, Array.from(options).map(k => h("option", { value: k, selected: k === code },
            langLabel(k),
            " \u00B7 ",
            k.toUpperCase()))));
}
function languageSettings(refresh) {
    const p = player();
    return h("section", { class: "settingsLang", translate: "no" },
        h("h3", null, ui(7)),
        h("small", null, "Menus & reference language"),
        languageChoice(primary(), n => { p.primary = n; p.translate = false; save(); refresh(); }),
        h("small", null, "Language to learn"),
        languageChoice(target(), n => { p.learning = n; save(); refresh(); }, true),
        h("small", null, "Menus and language cards are built in. Remaining game text is English unless a supported on-device translator is available."),
        primary() !== 'en' && btn(p.translate ? 'Use original game text' : 'Translate game text on device', async () => {
            if (p.translate) {
                p.translate = false;
                save();
                refresh();
                return;
            }
            const lang = primary(), t = ticket;
            try {
                const tr = window.Translator;
                if (!tr || await tr.availability({ sourceLanguage: 'en', targetLanguage: lang }) !== 'available')
                    throw Error();
                if (t !== ticket)
                    return;
                p.translate = true;
                save();
                refresh();
            }
            catch {
                toast('No installed translator for this pair. Language cards still work.');
            }
        }, 'pill'),
        btn(ui(7), () => languageHub(refresh), 'primary'));
}
let translator, translateLang = '';
async function translatePage(el) {
    const p = player(), lang = primary(), step = ticket;
    if (!p.translate || lang === 'en' || !p.nick || el.querySelector('.setupbar') || el.querySelector('.languageLab'))
        return;
    try {
        const api = window.Translator;
        if (!api || await api.availability({ sourceLanguage: 'en', targetLanguage: lang }) !== 'available')
            return;
        if (translateLang !== lang) {
            const tr = await api.create({ sourceLanguage: 'en', targetLanguage: lang });
            if (step !== ticket) {
                tr.destroy?.();
                return;
            }
            translator?.destroy?.();
            translator = tr;
            translateLang = lang;
        }
        const tree = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
        while (tree.nextNode())
            nodes.push(tree.currentNode);
        for (const node of nodes) {
            if (ticket !== step)
                return;
            const s = node.data;
            if (!/[a-zA-Z]{2,}/.test(s) || s.includes(nickOf()) || node.parentElement?.closest('svg,nav,bdi,select,[translate=no],.letters,.pieces,.letter,.glyph,.events,.visual,.sudoku,.market,.ageInput') || packs[lang].menu.includes(s))
                continue;
            const text = await translator.translate(s);
            if (ticket === step && node.data === s && node.isConnected && text) {
                node.data = text;
                node.parentElement?.setAttribute('dir', 'auto');
            }
        }
    }
    catch {
        if (step === ticket)
            toast('Device translation unavailable. Showing original text.');
    }
}
function localVoices() {
    try {
        return speechSynthesis.getVoices().filter(v => v.localService);
    }
    catch {
        return [];
    }
}
function findVoice(code) {
    const matches = localVoices().filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === code.toLowerCase().split('-')[0]);
    return matches.find(v => v.lang.toLowerCase() === code.toLowerCase()) || matches[0];
}
function sayIn(word, code, slow = false) {
    const v = findVoice(code);
    if (!v && nativeTools()?.hasVoice(code)) {
        nativeTools()?.speak(word, code, slow);
        return;
    }
    if (!v) {
        toast('No local voice for ' + langLabel(code) + '. Check your device speech settings.');
        return;
    }
    try {
        stopSpeech();
        const s = new SpeechSynthesisUtterance(word);
        s.lang = v.lang;
        s.voice = v;
        s.rate = slow ? .65 : pathIndex < 2 ? .8 : .94;
        s.onerror = e => {
            if (!['interrupted', 'canceled'].includes(e.error))
                toast('This voice could not play.');
        };
        speechSynthesis.speak(s);
    }
    catch {
        toast('Audio unavailable on this browser.');
    }
}
function terms(code = target()) {
    const pack = packs[code], base = packs[primary()], ids = pathIndex === 0 ? range(13) : pathIndex === 1 ? range(18) : pathIndex >= 3 ? [...range(11).map(i => i + 13), ...range(13)] : range(24);
    const section = player().course || 0;
    if (pack && section === 6)
        return outdoors[code].map((word, i) => ({ word, index: 70 + i, meaning: outdoors[primary()][i] }));
    if (pack && section === 5)
        return countingWords[code].map((word, i) => ({ word, index: 60 + i, meaning: countingWords[primary()][i] }));
    if (pack && section) {
        const offset = [0, 0, 10, 20, 28][section], count = section < 3 ? 10 : 8;
        return range(count).map(i => ({ word: wordsets[code][offset + i], meaning: wordsets[primary()][offset + i], index: 24 + offset + i }));
    }
    const list = pack ? ids.map(i => ({ word: pack.words[i], meaning: base.words[i], index: i })) : [];
    return list.concat((player().custom || []).filter(t => t.code === code).map((t, i) => ({ ...t, index: i + 80 })));
}
function practiced(mode, word) {
    const p = player(), id = target() + '|' + mode + '|' + word;
    if (!p.langDone.includes(id)) {
        p.langDone.push(id);
        if (p.langDone.length > 10000)
            p.langDone.shift();
        save();
        pop();
    }
}
function langPage(title, body, back) { mount(page([bar(title, back), h("main", { class: "languageLab", translate: "no" }, body)]), back); }
function languageHub(from) {
    const p = player(), code = target(), pack = packs[code], list = terms(), back = () => languageHub(from);
    const other = h("input", { type: "text", placeholder: "e.g. mi or ne", maxlength: "35", "aria-label": "Language code" });
    const custom = h("input", { placeholder: "Word or short phrase", dir: "auto", maxlength: "90", "aria-label": "New phrase" });
    const meaning = h("input", { placeholder: "Meaning in your language", dir: "auto", maxlength: "90", "aria-label": "Meaning" });
    function swap(v) { p.learning = v; p.course = 0; save(); back(); }
    const status = h("small", null);
    function voices() { status.textContent = nativeTools()?.hasVoice(code) ? 'Device voice · Offline' : findVoice(code) ? 'Device voice · ' + findVoice(code).name : 'No local voice detected. Try self-recording or install a voice on your device.'; }
    const completed = new Set(list.filter(t => ['speak', 'match', 'write', 'phrase', 'listen'].some(m => p.langDone.includes(code + '|' + m + '|' + t.word))).map(t => t.index)).size;
    const lessons = h("div", { class: "list" }, list.map((term, i) => btn([termIcon(term.index), h("span", null,
            h("b", { dir: "auto", lang: code }, term.word),
            h("small", { dir: "auto" }, term.meaning)), icon(p.langDone.includes(code + '|speak|' + term.word) ? 'check' : 'right')], () => conversation(list, i, back), 'row')));
    langPage(ui(7), [h("small", null, "Language to learn"), languageChoice(code, swap, true), penCard(back),
        pack && h("div", { class: "filters topics" }, ['Essentials', 'Animals', 'Food', 'Colours', 'At home', 'Numbers', 'Outdoors'].map((label, i) => h("button", { "aria-pressed": String(i === (p.course || 0)), onclick: () => { p.course = i; save(); back(); } }, label))), h("section", { class: "langIntro" },
            h("div", null,
                h("h2", { dir: "auto" }, langLabel(code)),
                h("p", null,
                    list.length,
                    " cards \u00B7 ",
                    completed,
                    " practised")),
            badge('world')), status, h("div", { class: "tools" },
            btn([icon('leaf'), ui(8)], () => letters(back), 'primary'),
            list.length > 0 && btn([icon('sound'), ui(9)], () => conversation(list, 0, back), 'pill')), list.length >= 3 && btn('Match words & meanings', () => matchWords(list, back), 'pill'),
        list.length >= 3 && btn([icon('sound'), 'Listen & choose'], () => {
            if (!findVoice(code) && !nativeTools()?.hasVoice(code)) {
                toast('Choose a language with an installed voice to play by ear.');
                return;
            }
            matchWords(list, back, true);
        }, 'pill'),
        phrasePool(list).length > 0 && btn('Build a phrase', () => phraseGame(list, back), 'pill'), h("details", { open: !pack },
            h("summary", null, "Other languages & custom words"),
            h("p", null, "Use a language tag for any other script, then add your own cards. The device needs a font for that script."),
            languageDirectory(swap),
            h("div", { class: "field" },
                other,
                btn('Use code', () => {
                    const v = other.value.trim();
                    if (!validTag(v)) {
                        toast('Use a language code such as mi, ne or zh-TW.');
                        return;
                    }
                    swap(Intl.getCanonicalLocales(v)[0]);
                }, 'pill')),
            h("h3", null,
                "Add a card \u00B7 ",
                langLabel(code)),
            custom,
            meaning,
            btn('Add word', () => {
                if (!custom.value.trim() || !meaning.value.trim()) {
                    toast('Enter a word and its meaning.');
                    return;
                }
                if (p.custom.length >= 100) {
                    toast('This profile holds 100 custom cards.');
                    return;
                }
                p.course = 0;
                p.custom.push({ code, word: custom.value.trim(), meaning: meaning.value.trim() });
                save();
                back();
            }, 'primary'),
            p.custom.filter(x => x.code === code).map(x => h("div", { class: "field" },
                h("span", { dir: "auto" }, x.word),
                btn('Remove', () => { p.custom = p.custom.filter(w => x !== w); save(); back(); }, 'quiet')))), h("div", { class: "lead" },
            h("h2", null, pathIndex < 2 ? 'First words' : 'Words & conversation')), lessons, h("small", null,
            "Showing meanings in ",
            langLabel(primary()),
            ". Change the reference language in your profile.")], from);
    voices();
    if ('speechSynthesis' in window) {
        speechSynthesis.addEventListener('voiceschanged', voices);
        cleanup = () => speechSynthesis.removeEventListener('voiceschanged', voices);
    }
}
function conversation(list, index, back) {
    const { word, meaning, index: id } = list[index], code = target(), again = () => conversation(list, index, back);
    const mic = h("div", { class: "microphone" }), info = h("small", { role: "status" }), playback = document.createElement('audio');
    playback.controls = true;
    playback.hidden = true;
    let stream, rec, url = '', timer = 0, disposed = false;
    function release() {
        window.clearTimeout(timer);
        if (rec?.state === 'recording')
            rec.stop();
        stream?.getTracks().forEach(t => t.stop());
    }
    function clear() {
        release();
        playback.pause();
        playback.removeAttribute('src');
        playback.hidden = true;
        if (url)
            URL.revokeObjectURL(url);
        url = '';
    }
    function base() { mic.replaceChildren(btn('Record my voice', begin, 'pill')); info.textContent = pathIndex < 3 ? 'Ask a grown-up first. Up to 10 seconds. Audio stays here until you leave.' : 'Record up to 10 seconds for comparison. Leaving this card discards audio.'; }
    async function begin() {
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
            info.textContent = 'Recording requires a compatible browser on a secure page. You can still practise aloud.';
            return;
        }
        clear();
        stopSpeech();
        mic.replaceChildren();
        info.textContent = 'Waiting for microphone permission…';
        try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (disposed || document.hidden) {
                release();
                if (!disposed)
                    base();
                return;
            }
            const audio = new MediaRecorder(stream), parts = [];
            rec = audio;
            audio.ondataavailable = e => {
                if (!disposed && e.data.size)
                    parts.push(e.data);
            };
            audio.onstop = () => {
                if (disposed)
                    return;
                stream?.getTracks().forEach(t => t.stop());
                if (!parts.length) {
                    base();
                    return;
                }
                url = URL.createObjectURL(new Blob(parts, { type: audio.mimeType }));
                playback.src = url;
                playback.hidden = false;
                mic.replaceChildren(btn('Discard', () => { clear(); base(); }, 'pill'));
                info.textContent = 'Replay and compare. Try saying it again at a natural pace.';
            };
            audio.start();
            timer = window.setTimeout(release, 10000);
            info.textContent = 'Recording…';
            mic.replaceChildren(btn('Stop recording', release, 'primary'));
        }
        catch {
            release();
            base();
            info.textContent = 'Microphone unavailable. Practise aloud without recording.';
        }
    }
    base();
    langPage(ui(9), [h("div", { class: "speechCard" },
            termIcon(id),
            h("small", null,
                index + 1,
                " / ",
                list.length),
            h("h2", { dir: "auto", lang: code }, word),
            pronunciations[code]?.[id] && h("small", { dir: "ltr" }, pronunciations[code][id]),
            h("p", { dir: "auto" }, meaning)), h("div", { class: "tools" },
            btn([icon('sound'), 'Listen'], () => sayIn(word, code), 'primary'),
            btn('Slow', () => sayIn(word, code, true), 'pill'),
            btn(ui(8), () => writing(word, again), 'pill')), h("p", null, pathIndex < 2 ? 'Listen, then say it with a grown-up.' : id >= 18 ? 'Imagine you’re travelling. Say the phrase, then try it without looking.' : 'Listen, repeat, then compare your rhythm.'), mic, playback, info, h("div", { class: "tools" },
            btn(icon('back'), () => conversation(list, (index + list.length - 1) % list.length, back), 'circle', 'Previous'),
            btn([icon('check'), index === list.length - 1 ? 'Finish' : 'Practised · next'], () => {
                practiced('speak', word);
                if (index + 1 < list.length)
                    conversation(list, index + 1, back);
                else
                    back();
            }, 'primary'))], back);
    const hide = () => {
        if (document.hidden)
            release();
    };
    document.addEventListener('visibilitychange', hide);
    cleanup = () => { disposed = true; clear(); document.removeEventListener('visibilitychange', hide); };
}
function letters(back) {
    const code = target(), pack = packs[code], items = pack?.chars || [], lower = items.map(c => c.toLocaleLowerCase(code)).filter(c => !items.includes(c));
    const all = [...new Set([...items, ...lower])];
    const typed = h("input", { dir: "auto", maxlength: "40", placeholder: "Any letter, word or phrase", "aria-label": "Write a custom word" });
    const open = (w) => writing(w, () => letters(back));
    langPage(ui(8), [h("h2", { dir: "auto" }, langLabel(code)), h("p", null, "Trace a character or word, then hide the guide and write from memory."), h("div", { class: "field" },
            typed,
            btn(ui(8), () => {
                if (typed.value.trim())
                    open(typed.value.trim());
                else
                    typed.focus();
            }, 'pill')), code === 'en' && btn('Guided strokes A–Z', () => launch('trace', () => letters(back)), 'primary'),
        all.length > 0 && h("div", { dir: /^(ar|ur|fa|he|ps)/.test(code) ? 'rtl' : 'ltr', class: "glyphs" }, all.map((w, i) => btn(w, () => writing(w, () => letters(back), i + 1 < all.length ? () => writingSeries(all, i + 1, back) : undefined), 'glyph ' + (player().langDone.includes(code + '|write|' + w) ? 'traced' : '')))), h("div", { class: "filters" }, terms().map(t => btn(h("span", { dir: "auto" }, t.word), () => open(t.word), 'pill'))), h("small", null, "Character sets are starting samples. Writing guides follow the device font. They do not grade handwriting or stroke order.")], back);
}
function writingSeries(items, i, back) { writing(items[i], () => letters(back), i + 1 < items.length ? () => writingSeries(items, i + 1, back) : undefined); }
function writing(word, back, next, lesson) {
    const code = target(), canvas = document.createElement('canvas');
    canvas.width = 860;
    canvas.height = 640;
    const ink = canvas.getContext('2d', { willReadFrequently: true }), guide = document.createElement('canvas');
    guide.width = 860;
    guide.height = 640;
    const g = guide.getContext('2d', { willReadFrequently: true }), rtl = /^(ar|ur|fa|ps|he|yi|sd|dv|ku|ug)/.test(code);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.direction = rtl ? 'rtl' : 'ltr';
    g.fillStyle = '#97b9ce';
    let size = 390;
    const lines = [];
    let line = '';
    for (const part of word.split(/\s+/)) {
        if (line && Array.from(line + ' ' + part).length > 14) {
            lines.push(line);
            line = part;
        }
        else
            line += line ? ' ' + part : part;
    }
    lines.push(line);
    size = Math.min(size, 440 / lines.length);
    do {
        g.font = '500 ' + size + 'px system-ui,sans-serif';
        if (lines.every(t => g.measureText(t).width <= 760))
            break;
        size -= 2;
    } while (size >= 10);
    lines.forEach((s, i) => g.fillText(s, 430, 320 + (i - (lines.length - 1) / 2) * size * 1.32, 760));
    const sample = g.getImageData(0, 0, 860, 640).data;
    const marks = [];
    for (let j = 3; j < sample.length; j += 16)
        if (sample[j] > 120)
            marks.push(j);
    let pen = -1, history = [], shown = true, dist = 0, lastX = 0, lastY = 0;
    const message = h("small", { role: "status" }, "Follow the blue guide with your finger.");
    function measure() { const a = ink.getImageData(0, 0, 860, 640).data; const hit = marks.filter(j => a[j] > 50).length; message.textContent = shown && marks.length ? Math.round(100 * hit / marks.length) + '% of the guide covered.' : 'Compare your writing with the example.'; return marks.length ? hit / marks.length : 0; }
    const point = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * 860 / r.width, (e.clientY - r.top) * 640 / r.height]; };
    canvas.onpointerdown = e => {
        if (pen !== -1)
            return;
        pen = e.pointerId;
        canvas.setPointerCapture(pen);
        history.push(ink.getImageData(0, 0, 860, 640));
        if (history.length > 8)
            history.shift();
        [lastX, lastY] = point(e);
        ink.strokeStyle = '#067e72';
        ink.lineWidth = Math.max(9, Math.min(38, size / 8));
        ink.lineJoin = ink.lineCap = 'round';
        ink.beginPath();
        ink.moveTo(lastX, lastY);
        ink.lineTo(lastX + .01, lastY);
        ink.stroke();
    };
    canvas.onpointermove = e => {
        if (e.pointerId !== pen)
            return;
        const [x, y] = point(e);
        dist += Math.hypot(x - lastX, y - lastY);
        lastX = x;
        lastY = y;
        ink.lineTo(x, y);
        ink.stroke();
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = e => {
        if (e.pointerId === pen) {
            pen = -1;
            measure();
        }
    };
    function clear() { ink.clearRect(0, 0, 860, 640); history = []; dist = 0; measure(); }
    const toggle = btn('Hide guide', () => { shown = !shown; guide.style.visibility = shown ? 'visible' : 'hidden'; toggle.textContent = shown ? 'Hide guide' : 'Show guide'; clear(); }, 'pill');
    langPage(ui(8), [lesson && h("small", { dir: "auto" },
            roadLabels[lesson.rank],
            " \u00B7 ",
            lesson.meaning), h("div", { class: "tools" },
            h("h2", { dir: "auto", lang: code }, word),
            btn(icon('sound'), () => sayIn(word, code), 'circle', 'Listen')), h("div", { class: "handwrite" },
            guide,
            canvas), message, h("div", { class: "tools" },
            toggle,
            btn(icon('undo'), () => {
                const previous = history.pop();
                if (previous) {
                    ink.putImageData(previous, 0, 0);
                    measure();
                }
            }, 'circle', 'Undo'),
            btn('Clear', clear, 'pill')), btn([icon('check'), next ? 'Save & next' : 'Done'], () => {
            const ratio = measure();
            if (!ink.getImageData(0, 0, 860, 640).data.some(a => a) || dist < 20 || shown && marks.length > 0 && ratio < .42) {
                message.textContent = 'Keep writing. Trace a little more of the guide.';
                return;
            }
            if (lesson) {
                const score = penAccuracy(ink.getImageData(0, 0, 860, 640).data, marks, sample, lesson.rank);
                if (!score.valid) {
                    guide.style.visibility = 'visible';
                    shown = true;
                    toggle.textContent = 'Hide guide';
                    message.textContent = score.inside < .66 ? 'Stay close to the letter. Clear and trace again.' : 'Trace more of the guide, including the dots.';
                    return;
                }
            }
            practiced('write', word);
            if (next)
                next();
            else
                back();
        }, 'primary')], back);
}
function countLanguageSet(mode) {
    const p = player(), id = pathIndex + '-' + mode;
    newDay();
    if (!p.today.includes(id)) {
        p.today.push(id);
        save();
    }
}
function matchWords(list, back, listen = false) {
    // Never ask a learner to disambiguate identical spellings with different senses.
    const unambiguous = list.filter(t => !list.some(v => v.word === t.word && t.meaning !== v.meaning));
    if (new Set(unambiguous.map(t => t.meaning)).size < 3) {
        toast('Add three words with different meanings first.');
        return;
    }
    const mode = listen ? 'listen' : 'match';
    const done = (t) => Number(player().langDone.includes(target() + '|' + mode + '|' + t.word));
    const items = shuffle(unambiguous).sort((a, b) => done(a) - done(b)).slice(0, pathIndex < 2 ? 3 : 5);
    let n = 0, first = 0;
    function round() {
        const term = items[n], options = shuffle([term.meaning, ...shuffle([...new Set(unambiguous.filter(t => t.meaning !== term.meaning).map(t => t.meaning))]).slice(0, 2)]);
        let clean = true;
        const status = h("small", { role: "status" });
        const prompt = listen ? h("div", { class: "tools" },
            btn([icon('sound'), 'Listen'], () => sayIn(term.word, target()), 'primary'),
            btn('Slow', () => sayIn(term.word, target(), true), 'pill')) : h("div", { class: "speechCard" },
            termIcon(term.index),
            h("h2", { dir: "auto" }, term.word),
            btn(icon('sound'), () => sayIn(term.word, target()), 'circle', 'Listen'));
        langPage(ui(7), [h("small", null,
                n + 1,
                " / ",
                items.length), prompt, h("h3", null, "Choose the meaning"), ...options.map(v => {
                const b = btn(h("span", { dir: "auto" }, v), () => {
                    if (v !== term.meaning) {
                        clean = false;
                        b.classList.add('wrong');
                        b.setAttribute('disabled', '');
                        status.textContent = 'Try another meaning.';
                        return;
                    }
                    first += Number(clean);
                    practiced(mode, term.word);
                    if (++n === items.length) {
                        countLanguageSet(mode);
                        langPage(ui(7), [badge('world'), h("h2", null,
                                first,
                                " / ",
                                items.length,
                                " on the first try"), btn('Another round', () => matchWords(list, back, listen), 'primary'), btn('Done', back, 'pill')], back);
                    }
                    else
                        round();
                }, 'answer');
                return b;
            }), status], back);
        if (listen)
            sayIn(term.word, target());
    }
    round();
}
function phraseTokens(t) {
    if (/^(zh|ja|yue)(-|$)/.test(target()) && typeof Intl.Segmenter === 'function')
        return Array.from(new Intl.Segmenter(target(), { granularity: 'grapheme' }).segment(t.word), (x) => String(x.segment));
    return t.word.trim().split(/\s+/);
}
function phrasePool(list) { return list.filter(t => { const tokens = phraseTokens(t); return new Set(tokens).size > 1 && tokens.length <= 12; }); }
function phraseGame(list, back) {
    const items = shuffle(phrasePool(list)).slice(0, pathIndex < 2 ? 2 : 4);
    let n = 0;
    function draw() {
        const t = items[n], words = phraseTokens(t), tiles = shuffle(words);
        if (tiles.every((v, i) => v === words[i]))
            tiles.push(tiles.shift());
        let at = 0;
        const line = h("div", { class: "phraseLine", dir: /^(ar|ur|he|ps|fa|yi|dv|sd)(-|$)/.test(target()) ? 'rtl' : 'ltr' });
        const info = h("small", { role: "status" }, "Tap the words in order."), controls = h("div", { class: "tools" });
        const tray = h("div", { class: "tools" }, tiles.map(v => {
            const b = btn(h("span", { dir: "auto" }, v), () => {
                if (v !== words[at]) {
                    pop(false);
                    info.textContent = 'Try a different piece.';
                    return;
                }
                b.setAttribute('disabled', '');
                line.append(h("span", null, v));
                at++;
                pop();
                if (at === words.length) {
                    practiced('phrase', t.word);
                    info.textContent = t.word;
                    if (n === items.length - 1)
                        countLanguageSet('phrase');
                    controls.replaceChildren(btn(n === items.length - 1 ? 'Done' : 'Next', () => {
                        if (++n === items.length)
                            back();
                        else
                            draw();
                    }, 'primary'));
                }
            }, 'pill');
            return b;
        }));
        controls.append(btn('Hint', () => { info.textContent = 'Next piece · ' + words[at]; }, 'quiet'));
        langPage(ui(7), [h("small", null,
                n + 1,
                " / ",
                items.length), h("h2", { dir: "auto" }, t.meaning), btn([icon('sound'), 'Listen'], () => sayIn(t.word, target()), 'pill'), line, tray, info, controls], back);
    }
    draw();
}
function viewArt(uri) { mount(page([bar('My picture', journal), h("main", { class: "center" },
        h("img", { class: "fullart", src: uri, alt: "Your finished picture" }),
        h("a", { class: "primary", href: uri, download: uri.startsWith('data:image/webp') ? 'Wondertrail-picture.webp' : 'Wondertrail-picture.png' }, "Save picture"),
        btn('Back to journal', journal, 'quiet'))]), journal); }

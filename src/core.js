"use strict";
function h(tag, props, ...children) {
    const el = document.createElement(tag);
    for (const [key, v] of Object.entries(props || {})) {
        if (v === undefined || v === null || v === false)
            continue;
        if (key.startsWith('on'))
            el.addEventListener(key.slice(2).toLowerCase(), v);
        else if (key === 'style' && typeof v === 'object')
            Object.assign(el.style, v);
        else
            el.setAttribute(key, v === true ? '' : String(v));
    }
    function add(c) {
        if (Array.isArray(c))
            c.forEach(add);
        else if (c instanceof Node)
            el.append(c);
        else if (typeof c === 'string' || typeof c === 'number')
            el.append(String(c));
    }
    children.forEach(add);
    return el;
}
const range = (n) => Array.from({ length: n }, (_, i) => i);
function shuffle(xs) {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
        let j = rand(0, i);
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function pick(xs) { return xs[rand(0, xs.length - 1)]; }
function pic(markup, cls = 'art') { const n = h("span", { class: cls, "aria-hidden": "true" }); n.innerHTML = markup; return n; }
function btn(label, action, cls = 'pill', aria) { return h("button", { type: "button", class: cls, "aria-label": aria, onclick: action }, label); }
const root = document.getElementById('app'), notice = document.getElementById('notice');
let ticket = 0, toastID = 0, cleanup = () => { };
function toast(msg) { notice.textContent = msg; notice.className = 'show'; clearTimeout(toastID); toastID = window.setTimeout(() => notice.className = '', 3000); }
function later(ms, fn) {
    const t = ticket;
    return window.setTimeout(() => {
        if (t === ticket)
            fn();
    }, ms);
}
function mount(page, back = home) {
    cleanup();
    cleanup = () => { };
    ticket++;
    stopSpeech();
    goBack = back;
    root.replaceChildren(page);
    window.scrollTo(0, 0);
    syncPrefs();
    localize(page);
    translatePage(page);
    const t = page.querySelector('h1');
    if (t) {
        t.tabIndex = -1;
        t.focus({ preventScroll: true });
    }
}
let goBack;
function blank() { return { stars: 0, stats: {}, review: [], gallery: [], letters: '', day: '', today: [], trail: 0, level: {}, last: '' }; }
const key = 'wondertrail.family.v1';
let data = { player: 0, players: range(6).map(blank), sound: true, big: false, calm: matchMedia('(prefers-reduced-motion: reduce)').matches, narrate: false, contrast: false };
let persistent = true, readOnlyReason = '';
let storedSnapshot = null;
function restoreSession() {
    try {
        storedSnapshot = localStorage.getItem(key);
    }
    catch {
        persistent = false;
        readOnlyReason = 'Storage unavailable. Progress is temporary.';
        return;
    }
    if (!storedSnapshot)
        return;
    try {
        const saved = JSON.parse(storedSnapshot);
        if (!Array.isArray(saved.players) || saved.players.length !== 6 || !Number.isInteger(saved.player) || !saved.players[saved.player])
            throw Error('Invalid household');
        const profiles = saved.players.map((p, i) => {
            if (!p || typeof p !== 'object')
                throw Error('Invalid slot');
            if (p.nick) {
                const checked = decodeProfile(archiveProfile(p));
                checked.translate = p.translate === true;
                return checked;
            }
            // A v1 slot has progress but no identity. Preserve its records until the new setup finishes.
            if (!p.stars && !p.gallery?.length && !p.review?.length)
                return blank();
            const old = decodeProfile(archiveProfile({ ...p, age: 6, nick: 'Player', avatar: i, day: p.day || today(), prefs: ageDefaults(6), goal: 3, interests: [], favourites: [], log: [], read: [], rank: {} }));
            delete old.nick;
            delete old.age;
            delete old.avatar;
            delete old.prefs;
            return old;
        });
        data.players = profiles;
        data.player = saved.player;
    }
    catch {
        persistent = false;
        readOnlyReason = 'The saved household could not be read. Your original data is untouched. This session is temporary.';
    }
}
function save() {
    if (quickGuest)
        return false;
    try {
        if (!readOnlyReason && localStorage.getItem(key) !== storedSnapshot)
            readOnlyReason = 'Another window changed the household. Reload to see its progress. You can back up this session first.';
        if (readOnlyReason)
            throw Error();
        const update = JSON.stringify(data);
        if (update !== storedSnapshot)
            localStorage.setItem(key, update);
        if (update !== storedSnapshot)
            indexSession(update);
        storedSnapshot = update;
        persistent = true;
        return true;
    }
    catch {
        persistent = false;
        toast(readOnlyReason || 'Storage unavailable. New progress lasts for this session.');
        return false;
    }
}
const player = () => data.players[data.player];
let pathIndex = -1;
function syncPrefs() {
    document.documentElement.dataset.age = String(pathIndex);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', ['#fff9ea', '#f4fbf4', '#f0f8ff', '#11182d', '#f4f6f7', '#fffaf1'][pathIndex] || '#ebf3ff');
    document.documentElement.className = [data.big ? 'large' : '', data.calm ? 'calm' : '', data.contrast ? 'strong' : ''].join(' ');
}
let ac;
// A single short, pitch-swept bubble sound for tactile feedback.
function pop(good = true) {
    if (!data.sound)
        return;
    try {
        ac = ac || new AudioContext();
        if (ac.state === 'suspended')
            void ac.resume();
        const osc = ac.createOscillator(), amp = ac.createGain(), t = ac.currentTime;
        osc.frequency.setValueAtTime(good ? 440 : 280, t);
        osc.frequency.exponentialRampToValueAtTime(good ? 815 : 180, t + .085);
        amp.gain.setValueAtTime(.0001, t);
        amp.gain.exponentialRampToValueAtTime(.045, t + .008);
        amp.gain.exponentialRampToValueAtTime(.0001, t + .115);
        osc.connect(amp);
        amp.connect(ac.destination);
        osc.start();
        osc.stop(t + .12);
    }
    catch { }
}
function stopSpeech() {
    nativeTools()?.stop();
    try {
        speechSynthesis.cancel();
    }
    catch { }
}
function speak(words, requested = false) {
    if (!requested && !data.narrate)
        return;
    try {
        const voice = speechSynthesis.getVoices().find(v => v.localService && /^en[-_]/i.test(v.lang));
        if (voice) {
            stopSpeech();
            const s = new SpeechSynthesisUtterance(words.replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus '));
            s.lang = voice.lang;
            s.voice = voice;
            s.rate = .88;
            speechSynthesis.speak(s);
            return;
        }
    }
    catch { }
    if (nativeTools()?.hasVoice('en')) {
        nativeTools()?.speak(words, 'en', false);
        return;
    }
    if (requested)
        toast('No local English voice is available on this device.');
}
function voiceBtn(words) { return btn(icon('sound'), () => speak(words, true), 'circle', 'Read aloud'); }
function today() { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); }
function newDay() {
    const p = player();
    if (p.day !== today()) {
        p.day = today();
        p.today = [];
    }
}
function confetti(el) {
    if (data.calm)
        return;
    for (let i = 0; i < 23; i++)
        el.append(h("i", { class: "confetti", style: 'left:' + rand(2, 98) + '%;background:' + pick(['#fe9865', '#8ac837', '#37acc7', '#ffcb41', '#9779ce']) + ';animation-delay:' + Math.random() * .32 + 's' }));
}

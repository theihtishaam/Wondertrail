// A profile owns its settings, catalogue, pace, activity records and review queue.
const ageBand = (age) => age <= 5 ? 0 : age <= 8 ? 1 : age <= 12 ? 2 : age <= 17 ? 3 : age < 60 ? 4 : 5;
const nickOf = (p = player()) => p.nick || animals[data.players.indexOf(p)] || 'Player';
const portrait = (p = player()) => avatar(p.avatar ?? data.players.indexOf(p));
const defaultGoal = [2, 3, 3, 4, 4, 3];
const ageDefaults = (age) => ({ sound: age < 13, narrate: age <= 5, calm: age >= 60 || matchMedia('(prefers-reduced-motion: reduce)').matches, big: age >= 60, contrast: false });
function snapshotPrefs() { const { sound, narrate, big, calm, contrast } = data; return { sound, narrate, big, calm, contrast }; }
function applyPlayer(i) {
    data.player = i;
    const p = player();
    if (!p.age || !p.nick) {
        onboard(i);
        return;
    }
    pathIndex = ageBand(p.age);
    p.trail = pathIndex;
    p.prefs ?? (p.prefs = ageDefaults(p.age));
    Object.assign(data, p.prefs);
    p.langDone ?? (p.langDone = []);
    p.custom ?? (p.custom = []);
    p.goal ?? (p.goal = defaultGoal[pathIndex]);
    p.favourites ?? (p.favourites = []);
    p.read ?? (p.read = []);
    p.interests ?? (p.interests = []);
    p.log ?? (p.log = []);
    p.rank ?? (p.rank = {});
    newDay();
    save();
    home();
}
function cleanNick(s) { return Array.from(s.normalize('NFC').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069<>]/g, '').replace(/\s+/g, ' ').trim()).slice(0, 18).join(''); }
function onboard(slot, returnTo) {
    const old = data.players[slot], edit = !!old.nick;
    let display = old.primary || "en";
    let age = old.age ? String(old.age) : '', nick = old.nick || '', face = old.avatar ?? slot;
    const back = () => {
        if (returnTo) {
            pathIndex = ageBand(player().age);
            returnTo();
        }
    };
    function layout(i, body, prev) {
        pathIndex = i === 1 ? -1 : ageBand(Number(age));
        const top = h("header", { class: "setupbar" },
            (i > 1 || returnTo) ? btn(icon('back'), prev, 'circle', 'Back') : h("span", null),
            h("b", null,
                icon('leaf'),
                "Wondertrail"),
            h("span", { class: "stepmark" },
                i,
                " / 2"));
        const wrap = h("div", { lang: display, class: 'page setup setup' + i },
            top,
            h("div", { class: "welcomeArt" }, i === 1 ? welcomeArt() : landscape(pathIndex)),
            h("main", { class: "setupBody" },
                h("div", { class: "dots" },
                    h("i", { class: "active" }),
                    h("i", { class: i === 2 ? 'active' : '' })),
                body));
        mount(wrap, prev);
    }
    function first() {
        const ageInput = h("input", { "aria-label": "Age in years", inputmode: "numeric", autocomplete: "off", maxlength: "3", type: "text", pattern: "[0-9]*", placeholder: "\u2013" });
        ageInput.value = age;
        const message = h("small", { role: "status" }, "For ages 3 to 120. A grown-up can help.");
        const next = btn([setupWords(display)[2], icon('arrow')], () => {
            const n = Number(ageInput.value);
            if (!Number.isInteger(n) || n < 3 || n > 120) {
                message.textContent = 'Enter an age from 3 to 120 years.';
                message.classList.add('invalid');
                ageInput.focus();
                return;
            }
            age = String(n);
            second();
        }, 'primary stretch');
        ageInput.oninput = () => { ageInput.value = ageInput.value.normalize('NFKC').replace(/[٠-٩۰-۹०-९০-৯੦-੯௦-௯౦-౯൦-൯๐-๙]/g, c => String((c.charCodeAt(0) % 16) - (/[٠-٩۰-۹๐-๙]/.test(c) ? 0 : 6))).replace(/[^0-9]/g, '').slice(0, 3); message.classList.remove('invalid'); };
        ageInput.onkeydown = e => {
            if (e.key === 'Enter')
                next.click();
        };
        const change = (delta) => { ageInput.value = String(Math.min(120, Math.max(3, ageInput.value ? Number(ageInput.value) + delta : 3))); message.classList.remove('invalid'); };
        layout(1, [h("h1", null, setupWords(display)[0]), h("p", null, "Your age helps us choose your games, lessons and starting level."), h("div", { class: "ageInput" },
                btn('−', () => change(-1), 'adjust', 'One year younger'),
                h("label", null,
                    ageInput,
                    h("span", null, "years old")),
                btn('+', () => change(1), 'adjust', 'One year older')), message, !persistent && h("small", { role: "alert" }, readOnlyReason), next, !edit && btn([icon('play'), 'Play without a profile'], () => guestPicker(display, first), 'pill guestEntry'), languageChoice(display, x => { display = x; age = ageInput.value; first(); }), h("small", { class: "local" },
                icon('lock'),
                "Your profile stays on this device"), !returnTo && data.players.some(p => p.nick) && btn('Switch player', players, 'quiet')], back);
    }
    function second() {
        const field = h("input", { "aria-label": "Nickname", maxlength: "36", placeholder: "Enter a nickname", autocomplete: "off", spellcheck: "false", autocorrect: "off" });
        field.value = nick;
        field.oninput = () => { nick = field.value; };
        const msg = h("small", { role: "status" }, "Use a nickname, and keep your real name private.");
        const choices = h("div", { class: "facepicker" });
        function faces() { choices.replaceChildren(...animals.map((a, i) => h("button", { "aria-label": a, "aria-pressed": String(face === i), onclick: () => { face = i; faces(); } }, avatar(i)))); }
        faces();
        const commit = btn([edit ? 'Save changes' : setupWords(display)[3], icon('arrow')], () => {
            const n = cleanNick(field.value);
            if (!n || !/[\p{L}\p{N}]/u.test(n)) {
                msg.textContent = 'Choose a nickname with a letter or number.';
                msg.classList.add('invalid');
                field.focus();
                return;
            }
            if (data.players.some((p, i) => i !== slot && p.nick?.toLowerCase() === n.toLowerCase())) {
                msg.textContent = 'That nickname is in use here. Try another.';
                msg.classList.add('invalid');
                return;
            }
            const value = Number(age), different = !old.age || ageBand(old.age) !== ageBand(value);
            if (different) {
                old.prefs = ageDefaults(value);
                old.goal = defaultGoal[ageBand(value)];
                old.interests = [];
                old.place = undefined;
                if (old.age) {
                    old.level = {};
                    old.rank = {};
                    old.review = [];
                }
            }
            old.primary = display;
            old.age = value;
            old.nick = n;
            old.avatar = face;
            applyPlayer(slot);
        }, 'primary stretch');
        field.onkeydown = e => {
            if (e.key === 'Enter')
                commit.click();
        };
        layout(2, [h("h1", null, setupWords(display)[1]), h("p", null, "Pick your nickname and a profile picture."), h("div", { class: "nickname" },
                field,
                btn(icon('again'), () => { nick = pick(['Sky', 'Nova', 'Sunny', 'Echo', 'Luna', 'Pip', 'Atlas', 'River', 'Sage', 'Blue']) + rand(1, 99); field.value = nick; }, 'circle', 'Suggest a nickname')), msg, choices, commit, edit && old.age && ageBand(old.age) !== ageBand(+age) && h("small", null, "Changing age groups refreshes settings and the review queue. Completed rounds and pictures stay in your journal.")], first);
    }
    first();
}
function players() {
    const filled = data.players.map((p, i) => ({ p, i })).filter(x => x.p.nick || x.p.stars || x.p.gallery.length);
    const free = data.players.findIndex(p => !p.nick && !p.stars && !p.gallery.length);
    mount(page([bar('Switch player', profile), h("main", null,
            h("h2", null, "Who\u2019s playing?"),
            h("div", { class: "list" }, filled.map(({ p, i }) => btn([portrait(p), h("span", null,
                    h("b", null, nickOf(p)),
                    h("small", null, p.nick ? p.stars + ' rounds played' : 'Set up previous player')), icon(data.player === i ? 'check' : 'right')], () => p.nick ? applyPlayer(i) : onboard(i, players), 'row'))),
            free >= 0 ? btn('Add player', () => onboard(free, players), 'primary') : h("p", null, "All six profiles are in use."),
            h("small", null, "Profiles keep separate progress on this device. Anyone using the same browser can switch between them."))]), profile);
}
function profile() {
    const p = player();
    function toggle(k, label) {
        const control = h("button", { class: "row", role: "switch", "aria-checked": String(data[k]), onclick: () => {
                data[k] = !data[k];
                p.prefs = snapshotPrefs();
                save();
                syncPrefs();
                control.setAttribute('aria-checked', String(data[k]));
                control.lastElementChild.textContent = data[k] ? 'On' : 'Off';
                control.lastElementChild.className = 'switch ' + (data[k] ? 'on' : '');
                if (k === 'sound')
                    pop();
                if (k === 'narrate') {
                    stopSpeech();
                    if (data.narrate)
                        speak('Read aloud is on.', true);
                }
            } },
            h("b", null, label),
            h("span", { class: 'switch ' + (data[k] ? 'on' : '') }, data[k] ? 'On' : 'Off'));
        return control;
    }
    const interests = h("div", { class: "filters" });
    function filters() { interests.replaceChildren(...subjects().map(name => h("button", { "aria-pressed": String(p.interests.includes(name)), onclick: () => { p.interests = p.interests.includes(name) ? p.interests.filter(v => v !== name) : [...p.interests, name]; save(); filters(); } }, name))); }
    filters();
    const targets = h("div", { class: "levels" });
    function goal() { targets.replaceChildren(...[1, 2, 3, 4, 5].map(g => h("button", { "aria-pressed": String(p.goal === g), onclick: () => { p.goal = g; save(); goal(); } }, g))); }
    goal();
    mount(page([bar('My profile', home), h("main", null,
            h("div", { class: "profile" },
                portrait(),
                h("div", null,
                    h("h2", null, nickOf()),
                    h("small", null,
                        quickGuest ? titles[pathIndex] : 'Age ' + p.age,
                        " \u00B7 ",
                        p.stars,
                        " rounds"))),
            quickGuest ? btn('End guest session', exitGuest, 'pill') : h("div", { class: "tools" },
                btn('Edit profile', () => onboard(data.player, profile), 'pill'),
                btn('Switch player', players, 'pill')),
            languageSettings(profile),
            h("h3", null, "Favourite subjects"),
            h("small", null, "Choose what you\u2019d like to see more often on your home screen."),
            interests,
            h("h3", null, "Daily goal"),
            h("small", null, "Different activities per day"),
            targets,
            h("h3", null, "Play settings"),
            h("div", { class: "list" },
                toggle('sound', 'Sound effects'),
                toggle('narrate', 'Read aloud'),
                toggle('big', 'Larger text'),
                toggle('contrast', 'Stronger contrast'),
                toggle('calm', 'Reduce motion'),
                h("button", { class: "row", role: "switch", "aria-checked": String(p.auto !== false), onclick: () => { p.auto = p.auto === false; save(); const y = scrollY; profile(); scrollTo(0, y); } },
                    h("b", null, "Adjust difficulty"),
                    h("span", { class: 'switch ' + (p.auto !== false ? 'on' : '') }, p.auto === false ? 'Off' : 'On'))),
            h("p", { class: "note" }, "Read-aloud uses an installed English voice. Automatic difficulty changes scored quizzes after two strong or challenging rounds. You can choose any unlocked level."),
            !quickGuest && btn([icon('lock'), 'Family & data', icon('right')], family, 'row'),
            h("small", null, "Wondertrail 4.1 \u00B7 Offline edition"))], 'me'), home);
}

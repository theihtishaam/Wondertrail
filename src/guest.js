// Quick play is intentionally separate from both persistent stores.
let quickGuest = false;
function guestPicker(language, back) {
    mount(page([bar('Quick play', back), h("main", null,
            h("h2", null, "Choose your starting point"),
            h("p", null, "Skip the profile. This session ends when you exit or reload."),
            h("div", { class: "guestGrid" }, ['3–5', '6–8', '9–12', '13–17', '18–59', '60+'].map((age, i) => btn([
                postcard([0, 1, 6, 3, 10, 11][i]),
                h("b", null, titles[i]),
                h("small", null,
                    "Ages ",
                    age)
            ], () => startGuest(i, language), 'guestPick'))))]), back);
}
function startGuest(index, display) {
    quickGuest = true;
    data = { ...data, player: 0, players: range(6).map(blank) };
    const p = data.players[0];
    p.nick = 'Guest';
    p.age = [4, 7, 10, 15, 32, 66][index];
    p.avatar = index;
    p.primary = display;
    persistent = false;
    readOnlyReason = 'Guest play · Progress lasts for this session.';
    applyPlayer(0);
}
function exitGuest() {
    mount(page([bar('Quick play', home), h("main", { class: "center" },
            badge('sprout'),
            h("h2", null, "End this session?"),
            h("p", null, "Guest rounds, artwork and writing progress will disappear. Saved profiles stay on this device."),
            btn('Keep playing', home, 'primary'),
            btn('End guest session', () => location.reload(), 'pill endGuest'))]), home);
}
const activityCards = [
    [
        ['Colour detective', 'Point to three things with the same colour. Can you find the smallest?'],
        ['Clap my name', 'Say a name slowly and clap once for each part you hear. Now swap names.'],
        ['Shape safari', 'Look for a circle and a rectangle. Trace each shape in the air.'],
        ['Follow the leader', 'Touch your nose, clap, then wave. Can your partner copy the three moves?'],
        ['A little shop', 'Pretend to sell two apples. Add one more. Show the total on your fingers.'],
        ['Animal voices', 'Pretend to be a sleepy animal. Can your partner guess which one?'],
        ['The missing toy', 'Name three toys. Close your eyes while a friend moves one. What changed?']
    ], [
        ['Rhyme time', 'Take turns finding words that rhyme with cat. Can you find five?'],
        ['Make a ten', 'Show a number with your fingers. Ask a partner to show enough fingers to make ten together.'],
        ['Letter walk', 'Choose one letter. Find three things in the room that start with its sound.'],
        ['My tiny museum', 'Choose an everyday object. Describe what it does without naming it. Can someone guess?'],
        ['Make a pattern', 'Say red, red, blue twice. Agree on a movement for each colour and repeat it.'],
        ['Story relay', 'Start with “A tiny box arrived.” Each player adds one sentence. Give it a funny ending.'],
        ['Share fairly', 'Draw 12 dots. Put equal groups of dots inside three circles. How many in each?']
    ], [
        ['Museum of tomorrow', 'Pick one thing from your kitchen. Write a label explaining it to someone in the year 2300.'],
        ['A secret number', 'Choose a number from 1 to 50. A partner has six yes-or-no questions. Can they narrow the range?'],
        ['Map from memory', 'Draw the room from above. Let someone add an object and compare the two views.'],
        ['Robot instructions', 'Describe how to draw a house using only shapes. See if a partner can follow your exact words.'],
        ['Design a survey', 'Ask everyone the same favourite-fruit question. Draw one square for each vote.'],
        ['Fraction folds', 'Draw a rectangle. Divide it into two, then four, then eight equal parts. How many eighths make a half?'],
        ['Time capsule', 'Choose three objects to tell a future family about today. Explain why each belongs.']
    ], [
        ['Explain an algorithm', 'Describe how to sort six cards by value. Can another person do it without asking questions?'],
        ['Headline test', 'Invent two headlines for the same school event. Which facts stay the same, and which words change the mood?'],
        ['Check an estimate', 'Estimate the number of words on a book page. Count one line, then scale up and compare.'],
        ['Travel puzzle', 'Plan a 45-minute trip with a 12-minute walk and two bus rides. How much time remains if one ride takes 20 minutes?'],
        ['Make an argument', 'Choose a school rule. State one reason for it, one against it and a possible compromise.'],
        ['A word in context', 'Take a word with two meanings, such as light. Use it twice in a sentence with a different meaning each time.'],
        ['Future historian', 'Imagine a historian has only a timetable and a photograph. Which questions could each source answer?']
    ], [
        ['An hour to spare', 'Plan three errands in an hour. Now add a ten-minute delay. Explain which task you would move.'],
        ['Teach a skill', 'Explain a familiar task in five steps. Ask another person to repeat it back and improve one instruction.'],
        ['Two ways to compare', 'One box holds 6 pieces for 9 credits. Another has 10 for 14. Compare the price per piece.'],
        ['A clearer message', 'Describe a missed appointment in 50 words, then ten. What information did you keep?'],
        ['A family archive', 'Ask someone about a favourite place. Sketch the scene and add three details from their account.'],
        ['What changed?', 'Two events happened together. Suggest three explanations and a way to tell them apart.'],
        ['Build a timetable', 'Fit three 20-minute talks and two 10-minute breaks into a 90-minute event. Where would you use the spare time?']
    ], [
        ['A recipe remembered', 'Describe a favourite dish. Explain the steps in order and choose one ingredient to swap.'],
        ['The familiar street', 'Name three places on a street you remember. What might a visitor notice first?'],
        ['A word chain', 'Take turns naming places. Start each new place with the final letter of the last one.'],
        ['Price then and now', 'Invent two prices for the same item. Find the difference and explain how you worked it out.'],
        ['Tell it twice', 'Describe a favourite celebration in three sentences. Ask a listener which detail they remember.'],
        ['Pattern maker', 'Arrange an imaginary flower bed using three colours. Say the colour pattern together, then reverse it.'],
        ['Yesterday’s invention', 'Choose a tool you have used for years. Explain its purpose to a child and invite a question.']
    ]
];
function activityLink() {
    const i = pathIndex, week = (new Date().getDay() + 6) % 7;
    return btn([badge('sprout'), h("span", null,
            h("small", null, "Away from the screen \u00B7 Today"),
            h("b", null, activityCards[i][week][0])), icon('right')], () => familyMission(week), 'row activityCard');
}
function familyMission(start) {
    const p = player(), i = pathIndex;
    const [title, body] = activityCards[i][start], code = i * 7 + start;
    const done = p.missions?.includes(code);
    const flip = (by) => familyMission((7 + start + by) % 7);
    mount(page([bar('Together time', home, voiceBtn(title + '. ' + body)), h("main", { class: "mission" },
            postcard((i * 7 + start) % 12),
            h("small", null,
                "Activity ",
                start + 1,
                " / 7 \u00B7 ",
                titles[i]),
            h("h2", null, title),
            h("p", null, body),
            h("p", { class: "note" }, "Put the screen down and try it together. Come back when you are ready."),
            done ? h("strong", null, "\u2713 Tried together") : btn('We tried it', () => { p.missions ?? (p.missions = []); if (!p.missions.includes(code))
                p.missions.push(code); save(); familyMission(start); }, 'primary markMission'),
            h("div", { class: "tools" },
                btn('Previous', () => flip(-1), 'pill'),
                btn('Next activity', () => flip(1), 'pill')),
            meter((p.missions || []).filter(x => Math.floor(x / 7) === i).length, 7))]), home);
}

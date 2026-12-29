// Ordered by recommended first activity. Other subjects remain available through Games.
const arcadeIds=['rally','balloons','bee','orbit','safari','cafe']
Object.assign(games, {
    rally:['Number rally','Race through the correct number gates','racer'],
    balloons:['Balloon pop','Pop the balloons in counting order','balloon'],
    bee:['Bee trail','Follow arrows to the right flower','honey'],
    orbit:['Star speller','Collect letters to spell a picture word','rocket'],
    safari:['Animal homes','Match animals to their habitats','world'],
    cafe:['Fruit café','Measure a fruit order with scoops','tea'],
    garden: ['Garden pipes', 'Turn the pipes to water a sunflower', 'sprout'],
    pizza: ['Pizza fractions', 'Build a fraction with slices', 'coin'],
    settime: ['Set the clock', 'Move the hour and minute hands', 'clock'],
    sentences: ['Sentence workshop', 'Put the words back in order', 'pencil'],
    lab: ['Everyday science', 'Find the science in ordinary things', 'lamp'],
    synonyms: ['Word neighbours', 'Find words with similar meanings', 'book'],
    calculate: ['Calculation lab', 'Enter your answer on the keypad', 'coin'],
    alphabet: ['Picture ABC', 'Learn letters and first words', 'pencil'],
    project: ['Project planner', 'Run an event within a budget and deadline', 'clock'],
    capitals: ['Capital cities', 'Travel between cities and countries', 'world'],
    elements: ['Element lab', 'Symbols, names and atomic numbers', 'lamp'],
    wildlife: ['Animal detectives', 'Identify an animal from its clues', 'sprout'],
    digital: ['Digital toolkit', 'From keyboards to code', 'robot'],
    riddles: ['What am I?', 'Solve a mystery from clues', 'book'],
    years: ['Year by year', 'Connect people, inventions and events', 'temple'],
    mirror: ['Mirror mosaic', 'Complete the reflection', 'blocks'],
    echo: ['Echo pads', 'Repeat a growing sequence', 'grid'],
    blend: ['Paint mixer', 'Make a new colour from two paints', 'paint'],
    spot: ['Spot the changes', 'Find what changed in the second picture', 'cards'],
    sliding: ['Sliding squares', 'Slide the numbers into place', 'puzzle'],
    tower: ['Tower crossing', 'Move a stack one disc at a time', 'temple'],
    pour: ['Water challenge', 'Measure the target with two jugs', 'tea'],
    wordsgrid: ['Word hunt', 'Find hidden words in a letter grid', 'book'],
    buildsum: ['Target tiles', 'Make a sum with number tiles', 'coin'],
    squares: ['Dots and boxes', 'Claim squares against a friend or the computer', 'pencil'],
    odd: ['Odd one out', 'Find the picture that is different', 'blocks'],
    repeat: ['Pattern parade', 'Which picture comes next?', 'puzzle'],
    amount: ['More or less', 'Compare groups of shapes', 'coin'],
    rainbow: ['Colour match', 'Pair matching colours and symbols', 'paint'],
    size: ['Big and small', 'Spot differences in size', 'sprout'],
    jigsaw: ['Picture tiles', 'Swap tiles to rebuild a picture', 'puzzle'],
    trailmix: ['Treasure maze', 'Find a path through the hedges', 'compass'],
    lights: ['Lanterns', 'Light up every tile together', 'lamp'],
    pyramid: ['Number pyramid', 'Use the two blocks below', 'temple'],
    clock: ['Tell the time', 'Read an analogue clock', 'clock'],
    tables: ['Times tables', 'Practise a multiplication family', 'grid'],
    missing: ['Missing sign', 'Pick the operation that works', 'grid'],
    units: ['Measure it', 'Convert lengths, mass and time', 'pencil'],
    area: ['Geometry', 'Calculate areas and perimeters', 'blocks'],
    percent: ['Percentage lab', 'Work out a part or a whole', 'coin'],
    roman: ['Roman numerals', 'Decode a number from the past', 'temple'],
    geo: ['World atlas', 'Places, maps and oceans', 'world'],
    space: ['Space science', 'Planets, moons and orbits', 'planet'],
    opposite: ['Opposite pairs', 'Find words with opposite meanings', 'book'],
    language: ['Language lab', 'Spelling, grammar and meaning', 'book'],
    code: ['Code reader', 'Trace the value of a variable', 'robot'],
    flags: ['Compass turns', 'Practise directions and turns', 'compass'],
    order: ['Number sort', 'Put numbers in order', 'cards'],
    balance: ['Balance puzzle', 'Make both sides equal', 'grid'],
    date: ['Calendar puzzles', 'Calculate dates and weekdays', 'clock']
});
const groups = {
    'Maths': ['rally', 'balloons', 'pizza', 'calculate', 'buildsum', 'count', 'amount', 'math', 'tables', 'balance', 'missing', 'order', 'pyramid', 'sequence', 'fractions', 'units', 'area', 'percent', 'algebra', 'roman'],
    'Puzzles': ['bee', 'garden', 'spot', 'echo', 'sliding', 'tower', 'pour', 'squares', 'shapes', 'size', 'repeat', 'odd', 'jigsaw', 'pairs', 'memory', 'lights', 'trailmix', 'sudoku', 'logic'],
    'Words': ['orbit', 'sentences', 'synonyms', 'alphabet', 'riddles', 'wordsgrid', 'abc', 'trace', 'words', 'opposite', 'language'],
    'History': ['years', 'history', 'timeline'],
    'Science': ['safari', 'lab', 'wildlife', 'capitals', 'elements', 'nature', 'space', 'geo', 'flags'],
    'Computers': ['digital', 'tech', 'code', 'route'],
    'Life skills': ['cafe', 'settime', 'project', 'clock', 'money', 'life', 'basket', 'date'],
    'Art': ['mirror', 'blend', 'paint', 'rainbow']
};
const category = (id) => Object.keys(groups).find(k => groups[k].includes(id)) || 'Review';
const suggested = [
    'trace paint count abc jigsaw pairs amount odd shapes repeat rainbow size trailmix memory',
    'math words clock tables jigsaw basket route history geo nature abc count shapes tech pairs repeat order opposite trace paint space amount flags balance odd size rainbow memory trailmix sequence',
    'history pyramid geo fractions route space tech tables units math basket nature words order missing area clock timeline code sudoku memory jigsaw language opposite roman lights trailmix flags paint sequence balance date pairs',
    'algebra lights code percent timeline logic space tech sudoku area pyramid date words money life route history balance geo missing fractions units language flags roman sequence jigsaw memory math basket nature order opposite paint clock tables pairs trailmix',
    'logic basket lights money language history date sudoku percent life timeline code words flags geo tech space area balance memory route algebra missing fractions units roman pyramid math nature sequence order paint jigsaw pairs clock opposite tables trailmix',
    'pairs words history clock jigsaw nature memory basket paint logic space geo date life opposite flags timeline math sudoku lights pyramid tech money balance language sequence area roman units fractions tables percent order trailmix missing code route'
];
const freshGames = ['spot mirror blend echo', 'wildlife spot mirror blend echo buildsum riddles wordsgrid digital capitals sliding squares', 'wildlife spot mirror blend echo buildsum riddles wordsgrid digital capitals sliding squares elements years pour tower', ...range(3).map(() => 'capitals wildlife elements digital riddles years mirror echo blend spot sliding tower pour wordsgrid buildsum squares project')];
suggested.forEach((s, i) => paths[i].games = (s + ' ' + freshGames[i] + ' calculate' + (i <= 1 ? ' alphabet' : '') + (i === 0 ? ' garden' : ' garden pizza settime sentences lab synonyms')).split(' '));
const titles = ['Play garden', 'Explorer camp', 'Discovery lab', 'Mission control', 'Daily practice', 'My garden'];
const names = { math: ['Number play', 'Maths meadow', 'Mental maths', 'Mental maths', 'Mental maths', 'Everyday numbers'], pairs: ['Find twins', 'Perfect pairs', 'Picture pairs', 'Pair recall', 'Pair recall', 'Picture pairs'], history: ['History', 'Time travellers', 'Time travellers', 'World history', 'World history', 'History stories'], memory: ['Find the stars', 'Firefly recall', 'Firefly recall', 'Visual recall', 'Visual recall', 'Remember the stars'], trace: ['Write ABC', 'Write ABC', 'Handwriting', 'Handwriting', 'Handwriting', 'Handwriting'], paint: ['Paint', 'Colour studio', 'Art studio', 'Sketchbook', 'Sketchbook', 'Painting'], logic: ['Clues', 'Clues', 'Logic lodge', 'Deduction', 'Deduction', 'Logic puzzles'] };
function gameName(id) { return gameTranslation(primary(), id) || names[id]?.[pathIndex] || games[id]?.[0] || 'Fact review'; }
function catalogue() { return paths[pathIndex].games; }
function subjects() { return Object.keys(groups).filter(n => groups[n].some(id => catalogue().includes(id))); }
function openRank(id) {
    const earned = player().unlocks?.[pathIndex + '-' + id] || 0;
    return Math.min(2, Math.max(earned, Math.floor(roadCount() / 10)));
}
function levelFor(id) { return Math.min(openRank(id), preferredRank(id)); }
function preferredRank(id) {
    const p = player(), manual = p.level[pathIndex + '-' + id];
    if (manual !== undefined)
        return manual;
    if (p.age <= 4)
        return 0;
    if (pathIndex === 0)
        return ['count', 'abc', 'pairs', 'repeat'].includes(id) ? 1 : 0;
    if (pathIndex === 1)
        return p.age === 8 && !['math', 'basket', 'clock', 'route'].includes(id) ? 1 : 0;
    if (pathIndex === 5)
        return ['history', 'geo', 'logic', 'words', 'life', 'money', 'tech', 'nature', 'space'].includes(id) ? 1 : 0;
    if (pathIndex === 3 && p.age <= 14)
        return 1;
    return defaults[pathIndex];
}
function recommend() {
    const p = player(), all = catalogue(), day = today(), seed = Array.from(day + nickOf()).reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 0);
    const score = (id, i) => {
        const k = pathIndex + '-' + id, stat = p.stats[k];
        return (p.today.includes(k) ? -100 : 0) + (p.interests?.includes(category(id)) ? 15 : 0) + (p.favourites?.includes(id) ? 5 : 0) + (stat ? Math.min(4, stat.total - stat.first) : 8) + (p.review.some(r => r.due <= Date.now() && r.id.startsWith(id + '-')) ? 20 : 0) + (p.stars === 0 ? -i * .35 : ((seed + 17 * i) % 23) * .12);
    };
    return all.map((id, i) => ({ id, score: score(id, i) })).sort((a, b) => b.score - a.score).map(x => x.id);
}
const easyNotes = [
    ['An apple starts with A', 'A', 'Trace a big A with your finger. Find something else that starts with A.', 'trace'],
    ['What has three sides?', 'A triangle', 'Point to each side. Count one, two, three.', 'shapes'],
    ['A pair means two', 'Two hands', 'Hold up a pair of hands. Can you find a pair of shoes?', 'pairs'],
    ['What comes next?', 'Red, blue, red, blue', 'A pattern repeats. Try a clap, a tap, a clap, then another tap.', 'repeat'],
    ['Can you see a circle?', 'A round shape', 'Draw a circle in the air. Look for one on a cup.', 'shapes'],
    ['Five fingers', 'One hand', 'Touch each finger as you count from one to five.', 'count'],
    ['A tiny seed', 'A little plant', 'A seed can grow into a plant. Paint a flower and choose its colours.', 'paint'],
    ['The first letter of sun', 'S', 'Make a curvy S. Can you see an S in sock?', 'trace'],
    ['More than one', 'Two', 'Put one toy beside another. Now there are two.', 'amount'],
    ['A rainbow', 'Many colours', 'Look for red, yellow and blue. Draw your own rainbow.', 'rainbow'],
    ['Big and small', 'An elephant and a mouse', 'Hold your arms wide for big. Bring your hands close for small.', 'size'],
    ['Pictures in pieces', 'A puzzle', 'Find the corners of a picture. Which parts should touch?', 'jigsaw']
];
function notesForPlayer(includeAll = false) {
    const early = easyNotes.map(([title, answer, body, game], i) => ({ id: 'little-' + i, title, answer, body, game }));
    if (!includeAll && pathIndex === 0)
        return early;
    const pool = bank.filter(f => includeAll || catalogue().includes(f.topic) && f.tier <= ([0, 0, 1, 2, 2, 2][pathIndex])).map(f => ({ id: f.id, title: f.ask, answer: f.answer, body: f.why, game: f.topic }));
    return includeAll || pathIndex === 1 ? [...pool, ...early] : pool;
}
function noteOfDay() {
    const notes = notesForPlayer(), p = player();
    const fresh = notes.filter(n => !p.read.includes(n.id));
    const fav = fresh.filter(n => p.interests?.includes(category(n.game)));
    const items = fav.length ? fav : fresh.length ? fresh : notes;
    return items[(new Date().getDate() + p.stars) % items.length];
}

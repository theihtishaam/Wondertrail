// Extra history items and practice problems. IDs stay stable for local review.
chronology.push([1957, 'Sputnik 1 enters orbit'], [1961, 'Yuri Gagarin orbits Earth'], [2011, 'Al Ain joins the World Heritage List'], [2020, 'The UAE launches Hope'], [2021, 'Perseverance lands on Mars']);
facts('history', 0, `
hope|Which planet did the UAE’s Hope probe travel to?|Mars|Jupiter|Venus|The UAE launched Hope in 2020. It began orbiting Mars in February 2021.|It is called the Red Planet.
satellite|What was Sputnik 1?|An artificial satellite|A boat|A steam engine|In 1957, Sputnik 1 became the first human-made satellite to orbit Earth.|It travelled around Earth.
orbitfirst|Who became the first person to orbit Earth?|Yuri Gagarin|Neil Armstrong|Wilbur Wright|In 1961, Yuri Gagarin flew around Earth aboard Vostok 1.|His first name starts with Y.
falaj|What was the purpose of ancient falaj channels at Al Ain?|Carrying water|Storing books|Sending radio signals|Water channels helped communities grow crops in a desert environment.|What do plants need in a dry place?
`);
facts('history', 1, `
print|How did movable type help printers make new pages?|They could rearrange the letters|They could only print one page|They could write without ink|Separate characters could be moved and reused. Gutenberg used movable metal type in Europe in the 1400s.|Think of rearranging letter tiles to form new words.
baghdad|What helped scholars share ideas in Abbasid Baghdad?|Translating works into Arabic|Closing all libraries|Hiding books at sea|Translations brought knowledge from several languages to Arabic readers. Scholars could compare and build on earlier ideas.|How could a reader use a book written in a different language?
heritage|Which UAE city has a group of cultural sites listed by UNESCO in 2011?|Al Ain|Cairo|Athens|Al Ain’s oases, tombs and ancient irrigation works preserve evidence of settlement in the desert.|Think of a UAE oasis city.
rover|Where did the rover Perseverance land in 2021?|Jezero Crater on Mars|Earth’s Moon|Venus|The rover landed on Mars on 18 February 2021. The UAE’s Hope probe was already orbiting the planet.|Its destination was the same planet as Hope’s.
`);
facts('history', 2, `
types|Why is “Gutenberg invented the world’s first printing” misleading?|Earlier printing existed in Asia|He only wrote by hand|He worked after the Web appeared|Movable metal type had been used in Korea before Gutenberg printed his Bible in Europe. Place and time matter.|Look for evidence beyond Europe.
mars|Hope entered Mars orbit on 9 February 2021. Perseverance landed there on 18 February. How much time separated those dates?|9 days|8 days|10 days|The elapsed calendar time is 18 minus 9. Orbiting and landing are also two different achievements.|Count from the 9th as day zero.
evidencewater|What do remains of ancient water channels at Al Ain best support?|People organised irrigation|Every resident grew the same crop|All homes had identical designs|Channels provide material evidence for moving water. Identifying a crop requires more evidence.|Which claim relates directly to the structure?
printsource|A library dates a book to about 1455. Which century is that?|15th century|14th century|16th century|The 15th century runs from 1401 through 1500. “About” also signals an estimate.|The first century ends in the year 100.
`);
facts('nature', 2, `
data|Plant A grew 4 cm and plant B grew 6 cm. What can you conclude from those measurements alone?|B grew 2 cm more|B always grows faster|A received less sunlight|The measurements show a difference in growth. Further evidence is needed to explain it.|Choose an observation you can calculate.
controlled|Only one plant grew faster in a light experiment. What would strengthen the evidence?|Repeat with more comparable plants|Report just the fastest plant|Use different soils as well|Repeating a fair comparison reduces the influence of one unusual plant.|Consider how to check that the result repeats.
hours|A planet completes one rotation every 12 Earth hours. How many rotations take 48 hours?|4|2|6|Divide 48 by 12 to get four complete rotations.|Count how many twelve-hour intervals fit.
eclipse|A lamp shines on a ball. Which part is illuminated directly?|The side facing the lamp|Only the side facing away|All sides equally|Light travels from the lamp to the near side. The opaque ball blocks direct light to the far side.|Imagine the ball casting a shadow.
`);
facts('life', 2, `
rate|A tap fills 3 litres in 2 minutes at a constant rate. How long for 15 litres?|10 minutes|9 minutes|5 minutes|Fifteen litres is five lots of three. Each lot takes two minutes.|Find how many batches of 3 litres you need.
bus|A bus leaves every 18 minutes from 8:00. You arrive at 8:40. How long until the next bus?|14 minutes|4 minutes|18 minutes|The departures are 8:00, 8:18, 8:36 and 8:54. From 8:40 to 8:54 is 14 minutes.|List departures until you pass 8:40.
area|A room is 4 m by 5 m. Each box covers 3 square metres. How many whole boxes cover the floor with no waste allowance?|7|6|8|The area is 20 square metres. Six boxes cover 18, so buy one more.|Find the area and round the box count up.
shift|An event runs from 22:45 to 01:15 the next day. How long is it?|2 h 30 min|3 h 30 min|2 h 15 min|There are 75 minutes on each side of midnight. The total is 150 minutes.|Split the interval at midnight.
recipe|A recipe uses 240 g for 6 servings. How much is needed for 9 servings?|360 g|300 g|420 g|One serving needs 40 g. Multiply by nine to get 360 g.|Divide by six before multiplying by nine.
`);
facts('logic', 2, `
odd|A jar has red, blue and green marbles. What is the fewest draws without replacement to guarantee two marbles of the same colour, if at least four marbles exist?|4|3|6|The first three could all differ. A fourth must repeat one of the three colours.|Consider the least helpful order.
four|Each child has a different number of shells. A has more than B. C has fewer than B. D has more than A. Who has the most?|D|A|B|From most to fewest the order is D, A, B, C.|First order A, B and C. Then insert D.
some|Every blue tile is square. No square is soft. Which claim must follow?|No blue tile is soft|All squares are blue|Every hard tile is blue|A blue tile must be a square and therefore cannot be soft. The converse need not hold.|Follow the rule from blue to square.
`);
facts('tech', 2, `
list|A list has five entries numbered from zero. What is the last index?|4|5|6|The five positions are 0, 1, 2, 3 and 4.|Write the labels starting at zero.
storage|A picture has 20 rows of 30 pixels. Each pixel takes 3 bytes with no extra storage. How many bytes?|1,800|600|1,500|There are 20 × 30 = 600 pixels. Three bytes for each gives 1,800.|Find the number of pixels first.
flags|Two switches each have an on and off state. How many different settings are possible?|4|2|3|The combinations are off-off, off-on, on-off and on-on.|For each position of the first switch, count the second switch’s choices.
`);
const examplesByTopic = {
    math: [['Cross a ten', '8 + 5', 'Move 2 from the 5 to the 8. Now you have 10 and 3 left. The total is 13.'], ['Equal groups', '24 ÷ 6', 'Six equal bags share 24 dates. Four fit in each bag because 6 × 4 = 24.'], ['Operation order', '7 + 4 × 3', 'Multiply 4 by 3 to get 12, then add 7. The result is 19.']],
    algebra: [['Undo addition', 'x + 4 = 9', 'Subtract 4 from both sides. The result is x = 5. Check that 5 + 4 makes 9.'], ['Undo two steps', '3x + 2 = 14', 'Subtract 2 on both sides. Then divide both sides by 3. You get x = 4.'], ['Gather like terms', '5x + 2 = 2x + 17', 'Subtract 2x and then 2 on both sides. Now 3x = 15, so x = 5.']],
    fractions: [['One equal share', '1/4 of 12', 'Split twelve into four equal groups. Each group contains three.'], ['Take several shares', '3/4 of 12', 'Each quarter contains three. Take three quarters to get 3 × 3 = 9.'], ['Equivalent fractions', '2/3 = ?/12', 'The bottom number grew four times larger. Multiply the top by four too. The answer is 8/12.']],
    money: [['Count up for change', '20 AED − 13 AED', 'From 13 to 15 is 2 more. From 15 to 20 is 5 more. Your change is 7 AED.'], ['Take a discount', '25% off 80 AED', 'A quarter of 80 is 20. Subtract 20 to find the sale price of 60 AED.'], ['Compare packs', '12 for 4 · 16 for 8', 'Divide the total price by the number of items. The first pack costs 3 per item. The second costs 2.']],
    sequence: [['Find the jump', '3, 5, 7, 9', 'Each number is 2 more than the last. One more jump gives 11.'], ['Look for a step', '6, 11, 16, 21', 'Compare neighbours by subtracting. Each step is 5. Add it again to reach 26.'], ['Changing jumps', '2, 5, 9, 14', 'The jumps are 3, then 4, then 5. Try a jump of 6 to reach 20. Some other puzzles double each term instead.']]
};
// Lead into each new problem family with a worked example at the selected level.
Object.assign(examplesByTopic, {
    clock: [
        ['Long hand, short hand', 'Half past two', 'The long hand points to 6, so 30 minutes have passed. The short hand is between 2 and 3. Write 2:30.'],
        ['A quarter hour', '3:45', 'The long hand at 9 means 9 × 5 minutes. The short hand is near 4, but 4 o’clock is still 15 minutes away.'],
        ['Just before the hour', '11:55', 'The minute hand points to 11. The hour hand is almost at 12. Five minutes later both hands will meet at the top.']
    ],
    tables: [
        ['Count in groups', '3 × 4', 'Draw three rows with four dots each. Add 4 + 4 + 4 to get 12.'],
        ['Use a fact you know', '9 × 7', 'Start with ten sevens, which make 70. Take away one seven. Nine sevens make 63.'],
        ['Split a factor', '12 × 18', 'Ten lots of 18 give 180. Two more lots give 36. Add the parts to get 216.']
    ],
    missing: [
        ['Make the target', '8 ? 3 = 5', 'The answer is smaller than 8. Count back three to get 5. The missing sign is minus.'],
        ['Check the operation', '12 ? 3 = 4', 'Can three equal groups share 12? Four in each group makes 12. Use division.'],
        ['Test the four signs', '24 ? 4 = 96', 'Adding gives 28. Subtracting or dividing gives less than 24. Four groups of 24 make 96, so multiply.']
    ],
    units: [
        ['From large to small', '2 hours in minutes', 'One hour has 60 minutes. Two hours have 60 + 60 = 120 minutes.'],
        ['Go the other way', '500 cm in metres', 'Each group of 100 centimetres makes one metre. Divide 500 by 100 to get 5 metres.'],
        ['Include a half', '2.5 kg in grams', 'Two kilograms give 2,000 grams. Half a kilogram adds 500 grams. That makes 2,500 grams.']
    ],
    area: [
        ['Cover the inside', '3 cm by 4 cm', 'Three rows of four square centimetres cover 12 square centimetres. Multiply the side lengths.'],
        ['Walk around the edge', '6 cm by 4 cm', 'The four sides are 6, 4, 6 and 4 cm. Add them to find a perimeter of 20 cm.'],
        ['Half a rectangle', 'Base 8 cm, height 5 cm', 'A rectangle with that base and height covers 40 square centimetres. A triangle with the same base and perpendicular height covers 20.']
    ],
    percent: [
        ['Half and half', '50% of 80', 'Fifty per hundred is one half. Split 80 equally between two groups to get 40 in each.'],
        ['Combine two parts', '15% of 200', 'Ten percent is 20. Five percent is half of 20. Add 20 and 10 to get 30.'],
        ['Recover the whole', '12 is 15% of what?', 'One percent is 12 ÷ 15, or 0.8. Multiply by 100 to get the original 80.']
    ],
    roman: [
        ['Read the symbols', 'VIII', 'V means 5 and each I adds 1. Add 5 + 1 + 1 + 1 to get 8.'],
        ['Look ahead', 'XIV', 'IV is 1 before 5, which represents 4. Add the preceding X to get 14.'],
        ['Read in groups', 'XCIX', 'XC is ten before a hundred, or 90. IX is 9. Together they represent 99.']
    ],
    pyramid: [
        ['Build up', 'Bottom row 2, 3, 1', 'Add 2 + 3 and 3 + 1. Your middle blocks are 5 and 4. Add them to get 9 at the top.'],
        ['Use the middle twice', 'Bottom row 3, 5, 2', 'Each pair shares the 5. Find 3 + 5 = 8, then 5 + 2 = 7. The top is 8 + 7 = 15.'],
        ['Work downwards', '11 above 4 and a gap', 'The two bottom numbers must add up to 11. Subtract 4 from 11 to recover the missing 7.']
    ],
    code: [
        ['Follow a loop', 'Start at 2. Add 3 twice.', 'After the first addition the value is 5. After the second it is 8. Stop there.'],
        ['Count the steps', 'Start at 5. Add 4 three times.', 'The variable takes the values 9, 13 and 17. You can also calculate 5 + 4 × 3.'],
        ['Sequence matters', 'Start at 4, add 2, then triple.', 'Adding changes the stored value to 6. Multiply that new value by 3 to get 18.']
    ],
    flags: [
        ['A quarter turn', 'North, then right', 'A 90-degree right turn moves clockwise. From north you now face east.'],
        ['A half turn', 'East, then 180°', 'A half turn reverses direction. Facing east, you finish facing west whether you turn left or right.'],
        ['Combine turns', 'West, 270° right, then 90° left', 'Three clockwise steps lead north, east, then south. One step back leaves you facing east.']
    ],
    balance: [
        ['Same on both sides', '2 + 5 = 3 + ?', 'The left side makes 7. Three needs 4 more to make 7.'],
        ['Shift an amount', '9 + 6 = 11 + ?', 'The first addend gained 2. The other must lose 2. Check that 11 + 4 equals 15.'],
        ['Subtract to balance', '26 + 13 = 17 + ?', 'Start with 39 on the left. Subtract 17 to find 22. Check with 17 + 22.']
    ],
    date: [
        ['Count from tomorrow', 'Monday plus two days', 'Do not count Monday as day one. Tuesday is one day later. Wednesday is two days later.'],
        ['Remove full weeks', 'Nine days after Friday', 'Seven days take you to Friday again. Count Saturday and Sunday to finish the remaining two days.'],
        ['Go backwards', '31 days before Wednesday', 'Remove four full weeks. Count back three days from Wednesday through Tuesday and Monday to Sunday.']
    ]
});
function study(questions, play) {
    const notes = questions.filter(q => q.id).map(q => [q.prompt, q.answer, q.why]);
    const example = examplesByTopic[active]?.[level];
    if (example)
        notes.push(example);
    if (!notes.length || active === 'review') {
        play();
        return;
    }
    let i = 0;
    function view() {
        const [heading, value, body] = notes[i], art = games[active][2];
        const speech = heading + '. ' + value + '. ' + body;
        scene([h("div", { class: "roundhead" },
                h("b", null, example ? 'Worked example' : 'Field notes · ' + (i + 1) + ' / ' + notes.length),
                voiceBtn(speech)), h("section", { class: 'study path' + pathIndex },
                badge(art),
                h("h3", null, heading),
                h("h2", null, value),
                h("p", null, body)), h("div", { class: "tools" },
                i > 0 && btn(icon('back'), () => { i--; view(); }, 'circle', 'Previous note'),
                !example && i < notes.length - 1 && btn('Next note', () => { i++; view(); }, 'pill'),
                btn(['Start quiz', icon('play')], play, 'primary skipStudy')), !example && h("small", null, "Read at your pace. The quiz uses these ideas in a different order.")]);
        speak(speech);
    }
    view();
}
for (const { year, title } of milestones) {
    if (!chronology.some(([y]) => y === Number(year)))
        chronology.push([Number(year), title]);
}
for (const f of bank.filter(f => ['wildlife', 'riddles', 'digital'].includes(f.topic))) {
    const word = f.answer.toUpperCase();
    if (/^[A-Z]{3,8}$/.test(word) && !vocabulary.flat().some(v => v[0] === word))
        vocabulary[word.length <= 4 ? 0 : word.length <= 6 ? 1 : 2].push([word, f.ask]);
}
function factQuestion(f) { return { id: f.id, prompt: f.ask, answer: f.answer, choices: shuffle(f.options), why: f.why, hint: f.hint }; }

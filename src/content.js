const paths = [
    { name: 'Little Sprouts', age: 'Ages 3–5', art: 'sprout', bg: '#dcf4c5', edge: '#9cca7a', tip: 'Try drawing a letter in the air together.', games: ['trace', 'paint', 'abc', 'count', 'pairs', 'shapes'] },
    { name: 'Explorers', age: 'Ages 6–8', art: 'pack', bg: '#ffe6b7', edge: '#f3bc68', tip: 'Make a pattern with three things around you.', games: ['math', 'basket', 'words', 'tech', 'route', 'trace', 'paint', 'pairs', 'sequence', 'nature', 'history'] },
    { name: 'Discoverers', age: 'Ages 9–12', art: 'world', bg: '#cfeeff', edge: '#84c5e4', tip: 'Tell someone one thing you discovered today.', games: ['history', 'math', 'basket', 'tech', 'fractions', 'route', 'timeline', 'nature', 'words', 'sequence', 'sudoku', 'memory', 'paint'] },
    { name: 'Inventors', age: 'Ages 13–17', art: 'rocket', bg: '#e8deff', edge: '#c0a4f1', tip: 'Explain a solution and see if you can find another way.', games: ['algebra', 'sudoku', 'logic', 'route', 'money', 'basket', 'tech', 'timeline', 'fractions', 'sequence', 'words', 'memory', 'history', 'nature', 'paint'] },
    { name: 'Trailblazers', age: 'Adults', art: 'compass', bg: '#ffdfd2', edge: '#f8a78f', tip: 'Try a puzzle together and compare how you thought about it.', games: ['basket', 'money', 'logic', 'sudoku', 'words', 'memory', 'life', 'timeline', 'route', 'algebra', 'sequence', 'tech', 'history', 'math', 'paint'] },
    { name: 'Golden Grove', age: 'Older adults', art: 'tea', bg: '#c9f1e9', edge: '#7ccfc2', tip: 'Share a word, a memory or a story with someone you know.', games: ['pairs', 'words', 'history', 'basket', 'money', 'paint', 'sudoku', 'life', 'nature', 'memory', 'math', 'timeline', 'logic', 'tech', 'sequence'] }
];
const games = {
    basket: ['Market basket', 'Find an exact total in AED', 'pack'], trace: ['Letter trail', 'Trace A–Z, a–z and 0–9', 'pencil'], paint: ['Colour studio', 'Fill a picture or draw freely', 'paint'], abc: ['ABC match', 'Pair big and small letters', 'book'], count: ['Count along', 'Tap and count the stars', 'coin'], shapes: ['Shape spotter', 'Find a matching shape', 'grid'], pairs: ['Perfect pairs', 'Turn over matching pictures', 'cards'],
    math: ['Maths meadow', 'Add, subtract, multiply or divide', 'grid'], words: ['Word builder', 'Unscramble the letters', 'book'], tech: ['Computer club', 'Learn how technology works', 'robot'], route: ['Robot routes', 'Plan a path around obstacles', 'robot'], nature: ['Nature notes', 'Discover the living world', 'sprout'], history: ['Time travellers', 'Meet people and inventions', 'world'], timeline: ['Time line', 'Order events from old to new', 'compass'], fractions: ['Fraction lab', 'Work with parts of a whole', 'grid'], sequence: ['Pattern peaks', 'Find the next number', 'rocket'], algebra: ['Find the unknown', 'Solve equations step by step', 'pencil'], money: ['Everyday maths', 'Prices, change and discounts', 'coin'], life: ['Smart choices', 'Plan your time and resources', 'pack'], logic: ['Logic lodge', 'Follow clues to a conclusion', 'compass'], memory: ['Firefly recall', 'Remember the glowing tiles', 'cards'], sudoku: ['Mini Sudoku', 'Solve a 4 × 4 number puzzle', 'grid']
};
const levels = ['Easy', 'Medium', 'Hard'];
const defaults = [0, 0, 1, 2, 2, 0];
const bank = [];
function facts(topic, tier, rows) {
    rows.trim().split('\n').forEach(row => {
        const [slug, ask, answer, x, y, why, hint] = row.split('|');
        if (!hint)
            throw Error(row);
        bank.push({ topic, tier, id: topic + '-' + slug, ask, answer, options: [answer, x, y], why, hint });
    });
}
facts('history', 0, `
uae|In which year was the United Arab Emirates formed?|1971|1903|1989|The federation was formed on 2 December 1971. Abu Dhabi is its capital.|It was two years after the 1969 Moon landing.
moon|What was the first mission to land people on the Moon?|Apollo 11|Apollo 8|Voyager 1|Apollo 11 landed in July 1969. Apollo 8 had orbited the Moon earlier.|Its number is one more than ten.
fly|What did the Wright brothers fly in 1903?|A powered aeroplane|A space capsule|A hot-air balloon|The Wright Flyer made a short powered flight in North Carolina.|It had wings and an engine.
stone|Which object helped scholars read Egyptian hieroglyphs?|The Rosetta Stone|A Roman coin|A silk map|A message in three scripts on the stone gave scholars a way to compare the writing.|Look for a stone carrying writing.
web|What did Tim Berners-Lee invent at CERN in 1989?|The World Wide Web|The keyboard|The telephone|The Web lets people follow links between pages on the internet.|A spider makes one too.
silk|What were the Silk Roads?|Trade routes|A single palace|A writing system|Merchants moved many goods on a network of land and sea routes. Ideas travelled too.|People used them to move goods between places.
first|Who first stepped onto the Moon?|Neil Armstrong|Michael Collins|Tim Berners-Lee|Armstrong stepped out first. Buzz Aldrin joined him while Collins stayed in lunar orbit.|Look for an astronaut whose surname begins with A.
pres|Who was the first president of the UAE?|Sheikh Zayed bin Sultan Al Nahyan|Neil Armstrong|Orville Wright|Sheikh Zayed led the new federation from 1971 to 2004.|Choose the Emirati leader.
`);
facts('history', 1, `
orbit|Which Apollo 11 astronaut stayed in lunar orbit?|Michael Collins|Buzz Aldrin|Neil Armstrong|Collins piloted the command module while the others landed in Eagle.|Two astronauts walked on the surface. Look for the third crew member.
primary|Which is a first-hand source for a historic flight?|The pilot’s diary from that day|A new classroom poster|A later fictional story|A diary written at the time is direct evidence of the pilot’s experience. It can still be biased.|Who was actually there?
greek|How did Greek help scholars study the Rosetta Stone?|It offered a known text to compare|It showed the stone’s weight|It named every Egyptian king|Greek was already understood. A similar message in different scripts gave clues about signs.|Think of comparing two versions of a story.
sea|Why is the name Silk Roads plural?|Many connected routes existed|Every trader made silk|It was one road with two names|People exchanged goods and ideas on many routes, even across seas.|A network offers several ways to travel.
evidence|Two witnesses describe an event differently. What helps most?|Check other records and viewpoints|Keep only the longer story|Believe the newest story|Comparing sources can reveal missing context or different perspectives.|Look for independent evidence.
sequence|Which happened before the UAE was formed?|People walked on the Moon|The Web was invented|The Web entered the public domain|Apollo 11 landed in 1969. The UAE formed in 1971, before the Web in 1989.|Compare 1969, 1971 and 1989.
`);
facts('history', 2, `
gap|How many calendar years separate the 1903 flight and 1969 Moon landing?|66|56|76|Subtract the years. 1969 minus 1903 equals 66.|Subtract 1900 from both years first.
limits|What can an old photograph establish most directly?|What was visible in its frame|What everyone believed|Every cause of the event|A photograph records a selected view. Motives need additional evidence.|Separate what you see from what you infer.
cern|Why did CERN’s 1993 public release of Web software matter?|Others could use it and spread the Web|It created the first computer|It replaced the internet|The release made it easier for others to adopt Web technology. The internet already existed.|Think about the effect of sharing a tool.
`);
facts('tech', 0, `
input|Which tool lets you type letters?|Keyboard|Printer|Speaker|A keyboard sends the keys you press into a computer. It is an input device.|Look for a tool with keys.
output|Which device makes a paper copy?|Printer|Mouse|Microphone|A printer turns a digital file into physical output on paper.|Think of ink on paper.
sound|Which device records your voice?|Microphone|Speaker|Monitor|A microphone takes sound in. A speaker sends sound out.|Choose the tool you talk into.
screen|Where do you see a computer’s picture?|Monitor|Keyboard|Router|A monitor displays visual output from the computer.|Think of a screen.
file|What helps organise files into groups?|A folder|A charger|A cursor|A folder can hold related files and more folders.|It shares a name with a paper organiser.
save|What should you do before closing an unsaved drawing?|Save it|Unplug the device|Turn off the screen|Saving writes the drawing to storage so you can open it again.|Keep a copy for later.
mouse|Which tool moves the pointer on a desktop computer?|Mouse|Printer|Speaker|Moving a mouse can move the pointer. A click selects an item.|It shares its name with an animal.
`);
facts('tech', 1, `
algo|What is an algorithm?|Ordered steps for a task|A broken screen|A file name|A recipe is an everyday example of an algorithm. Order and precision matter.|Think about following a recipe.
loop|How many steps result from repeating “move 3” four times?|12|7|9|A loop repeats the instruction. Four lots of three make twelve.|Add 3 four times.
browser|What kind of program displays web pages?|Web browser|Calculator|Audio recorder|A browser reads page content and presents links, text and images.|You use it to visit websites.
debug|A robot turns left instead of right. What is debugging?|Finding and correcting the error|Making the robot larger|Renaming the program|Testing each instruction can reveal the wrong turn. Change it and test again.|Inspect why the result differs from the plan.
ram|Where does a computer usually keep active working data temporarily?|RAM|A printed page|A microphone|RAM holds working data while programs run. Ordinary RAM loses its contents without power.|Look for short-term working memory.
bits|Which two digits does binary use?|0 and 1|1 and 2|2 and 9|Each binary digit has two possible states. Eight bits make one byte.|Start counting at zero and use only two symbols.
cpu|Which component executes program instructions?|CPU|Screen|Battery|The central processing unit carries out instructions. The screen shows output.|Look for the processing unit.
`);
facts('tech', 2, `
cond|A light turns on only if x > 5. What happens when x = 5?|It stays off|It turns on|It flashes twice|Strictly greater excludes equality. A rule using ≥ would include five.|Does five exceed itself?
bin|What is binary 101 in decimal?|5|3|6|The columns are 4, 2 and 1. One four plus zero twos plus one one makes five.|Read the place values from right to left as 1, 2 and 4.
nested|An outer loop runs 3 times. An inner loop prints 4 dots each time. How many dots?|12|7|16|Every outer step runs the whole inner loop. Multiply 3 by 4.|Draw three rows of four.
counter|Start at 2. Double the value three times. What is stored?|16|8|12|The successive values are 4, 8 and 16.|The starting value is not a doubling.
web|How does the Web relate to the internet?|The Web uses the internet|They are the same thing|The internet is one web page|The internet connects networks. The Web is one service that runs on them.|Email can use the internet without a web page.
`);
facts('nature', 0, `
roots|Which part of most land plants takes up water from soil?|Roots|Petals|Fruit|Roots absorb water and help anchor the plant.|Look below the soil.
sun|What gives green plants energy to make food?|Sunlight|Sand|Wind|Plants use light energy to make sugars from water and carbon dioxide.|Think of a bright day.
ice|What changes liquid water into ice?|Freezing|Melting|Evaporation|Cooling water enough turns it into a solid. Melting reverses the change.|What happens inside a freezer?
earth|Which planet do we live on?|Earth|Mars|Venus|Earth is the third planet from the Sun.|It is also a word for soil.
bee|What do bees carry between flowers that helps make seeds?|Pollen|Small stones|Salt|Moving pollen between flowers can help plants produce seeds.|Look for fine dust on a bee.
shadow|What makes a shadow?|Something blocks light|Air gets warmer|A sound gets louder|Less light reaches the surface behind the object.|Hold your hand between a lamp and a wall.
`);
facts('nature', 1, `
orbit|Why does the Moon look bright in the night sky?|It reflects sunlight|It burns like a star|It is made of ice|Sunlight bounces off the Moon. We see different portions lit as it orbits.|Think of a mirror.
day|What causes day and night on Earth?|Earth spins|Earth changes size|The Sun switches off|As Earth rotates, locations face towards and away from the Sun.|Imagine turning a globe beside a lamp.
gas|What is it called when liquid water becomes vapour at its surface?|Evaporation|Condensation|Freezing|Water molecules escape into the air. This is why a puddle shrinks.|Think of washing drying outside.
chain|Grass feeds a rabbit, which feeds a fox. Which is the producer?|Grass|Rabbit|Fox|Grass captures light energy to make food. Animals consume other organisms.|Find the organism that makes sugars using sunlight.
test|How can you fairly test the effect of light on seedlings?|Keep water and soil the same|Change light and water together|Use a different plant species each time|Changing one factor helps isolate its effect. Repeat with several seedlings.|Only the light should vary.
`);
facts('logic', 0, `
line|Mira stands before Ali. Ali stands before Noor. Who is first?|Mira|Ali|Noor|The order is Mira, Ali, Noor.|Put Ali in the middle.
box|A ball is in one of three boxes. Red and blue are empty. Where is it?|Green box|Blue box|Red box|Eliminating two empty boxes leaves the green one.|Cross out both empty boxes.
height|The oak is taller than the palm. The palm is taller than the rose. Which is shortest?|Rose|Palm|Oak|The height order is oak, palm, rose.|Find what is below the palm.
day|Today is Monday. Which day is two days later?|Wednesday|Tuesday|Thursday|One day later is Tuesday, then Wednesday.|Do not count today.
`);
facts('logic', 1, `
pets|Lina, Kai and Sam each have a different pet. Kai has the cat. Lina has no dog. Who has the fish?|Lina|Kai|Sam|Kai takes the cat. Lina cannot take the dog, so she takes the fish.|Only the dog and fish remain for Lina and Sam.
sets|All kites here are red. Some red things are toys. Must every kite be a toy?|We cannot tell|Yes, always|No kite can be a toy|The red toys could be kites or other objects. Colour alone is insufficient.|Imagine one red ball and one red kite.
seats|A, B and C sit in a row. C is at the left end. A is not next to C. Who sits in the middle?|B|A|C|Only the far right seat keeps A away from C. B must sit between them.|Seat C, then A.
socks|A drawer contains socks in just two colours. How many must you take blindly to guarantee a colour pair?|3|2|4|The first two might differ. A third must match one of them.|Consider the worst possible first two choices.
`);
facts('logic', 2, `
truth|Exactly one statement is true. A says “It is in B.” B says “It is not in B.” C says “It is in A.” The prize is in A, B or C. What is certain?|It is not in A|It is in C|It is in B|A and B contradict each other, so one is true. C must be false. Both B and C remain possible locations.|Two statements already guarantee one truth.
teams|In a group of 20, 12 play chess, 11 swim and 4 do neither. How many do both?|7|3|5|Sixteen do at least one. Counting 12 + 11 counts the overlap twice, so 23 − 16 = 7.|First remove the four who do neither.
race|You pass the runner in second place. What is your new position?|Second|First|Third|You take the place of the runner you pass. The leader remains ahead.|Who is still ahead of you?
`);
facts('life', 0, `
errand|A library closes at 4 pm. It takes 20 minutes to walk there. Which start gets you there before closing?|3:30 pm|3:45 pm|4:00 pm|Leaving at 3:30 means arriving at 3:50 with ten minutes left.|Add 20 minutes to each time.
budget|You have 30 AED. You need 12 for the bus and 10 for lunch. What remains?|8 AED|18 AED|12 AED|The two costs total 22 AED. Subtract 22 from 30.|Add the costs before subtracting.
list|A recipe for 2 uses 3 cups of flour. How much for 4 at the same ratio?|6 cups|5 cups|9 cups|Doubling the servings doubles the flour.|How many groups of two are in four?
unit|One packet has 6 pens for 12 AED. Another has 4 for 12 AED. Which costs less per pen?|The 6-pack|The 4-pack|Both equal|The 6-pack is 2 AED per pen and the 4-pack is 3 AED per pen.|The prices are equal. Compare the quantities.
time|A trip begins at 9:45 am and takes 35 minutes. When does it end?|10:20 am|10:10 am|10:30 am|Use 15 minutes to get to ten, then add the remaining 20 minutes.|Break the trip at the next hour.
`);
facts('life', 1, `
map|A map uses 1 cm for 5 km. Two places are 4 cm apart on the map. What distance is shown?|20 km|9 km|25 km|Each of four centimetres represents five kilometres. Multiply 4 by 5.|Repeat the scale four times.
work|Two tasks take 25 and 40 minutes. You have one hour. How much extra time do you need?|5 minutes|15 minutes|10 minutes|Together they need 65 minutes. One hour gives you 60.|Subtract the available time from the total.
compare|A pass costs 60 AED. A ride costs 8 AED. At how many rides is the pass first cheaper?|8 rides|7 rides|6 rides|Seven rides cost 56 AED. Eight cost 64 AED, more than the pass.|Find the first multiple of eight above sixty.
travel|A train travels 90 km in 1.5 hours. What is its average speed?|60 km/h|45 km/h|135 km/h|Divide distance by hours. 90 divided by 1.5 gives 60.|One and a half hours contains three half-hours.
`);
const chronology = [[1903, 'The Wright brothers fly their powered Flyer'], [1969, 'Apollo 11 lands on the Moon'], [1971, 'The UAE federation is formed'], [1989, 'Tim Berners-Lee proposes the Web'], [1993, 'CERN releases Web software into the public domain'], [2004, 'The presidency of Sheikh Zayed ends']];
const vocabulary = [
    'SUN|It lights our day;CAT|A pet that purrs;DOG|A pet that barks;BUS|It carries many passengers;SEA|A large body of salt water;MAP|It shows places;BEE|An insect that makes honey;HAT|You wear it on your head;FISH|It swims with fins;BIRD|It has feathers;TREE|It has a trunk and branches;BOOK|Read its pages;MOON|It orbits Earth;LEAF|A green part of a plant;STAR|A bright point in the night sky;RAIN|Water falling from clouds',
    'RIVER|Water flowing towards a lake or sea;APPLE|A fruit with a core;CLOUD|Tiny droplets in the sky;BRUSH|A tool for painting;LIGHT|It makes things visible;OCEAN|A vast area of salt water;ROBOT|A programmable machine;ISLAND|Land surrounded by water;PLANET|A world orbiting a star;BRIDGE|A crossing over a river;GARDEN|A place to grow flowers;PENCIL|A writing tool with graphite;FOREST|Land covered with trees;MIRROR|It shows a reflection;PUZZLE|Something to solve',
    'COMPASS|A tool that points north;JOURNEY|Travel from one place to another;GRAVITY|Attraction between masses;ECLIPSE|One heavenly body obscures another;HABITAT|The natural home of a species;LOGIC|Reasoning using rules;HORIZON|Where sky and land appear to meet;KEYBOARD|A set of keys for typing;LANGUAGE|A system of communication;FRACTION|A number expressed as a ratio of integers;TRIANGLE|A three-sided polygon;DISCOVER|Find out for the first time;PATTERN|A repeated design;ORCHESTRA|A large group of instrumentalists;CALENDAR|A chart of days and months'
].map(row => row.split(';').map(pair => pair.split('|')));

function parseTales(text) {
    return text.trim().split('\n\n').map(block => {
        const [head, ...lines] = block.split('\n'), [title, opening] = head.split('|');
        const branches = lines.map(line => {
            const [label, question, answer, other, ending] = line.split('|');
            if (!ending || !answer || !other || !question || answer === other)
                throw Error('Story route ' + title);
            return { label, question, answer, other, ending };
        });
        if (!opening || branches.length !== 2)
            throw Error(title);
        return { title, opening, branches };
    });
}
const stories = parseTales(`
The missing acorn|Pip the squirrel has lost the biggest acorn in the wood. Two trails run away from his tree. Which one will you follow?
Little footprints|The prints come in pairs. You find two pairs beside a log. How many prints are there?|Four|Three|Under the fourth print is a tiny door. A mouse rolls out the acorn. “I thought it was a football!” Pip invites her to a game.
A line of leaves|The leaves go red, gold, red, gold. One is upside down. What colour comes next?|Red|Gold|You turn the red leaf over. An acorn sits in a nest of moss. Pip plants it there and calls the spot Tomorrow’s Tree.

A forest after dark|The park needs a wildlife crossing. You have one evening to advise the ranger where to put it. Which records will you use?
Study tracks|There are 18 prints by the stream and 9 near the fence. Could one animal have left many prints?|Yes, count trails too|No, there were 27 animals|Two continuous trails explain most of the stream prints. Your report recommends checking the tracks again before picking a site.
Check cameras|One camera ran for 2 nights and saw 8 crossings. The other ran for 5 nights and saw 15. Which recorded more per night?|First camera|Second camera|Four crossings per night beats three. The ranger moves the cameras to check that the pattern survives a change of equipment.

The pearl parade|A tiny octopus wants to join the reef parade. She has no costume. What should we make?
A shell crown|The crown has two shells. Add one shiny shell. How many now?|Three|Five|Her three shells twinkle. A crab taps a beat on the sand and the parade begins.
A dancing ribbon|A little fish swims above the ribbon. A crab walks below. Who is closer to the seabed?|Crab|Fish|The crab ties a seaweed bow and dances sideways. The octopus waves a ribbon with every arm.

The silent reef|A brilliantly coloured patch of reef has turned pale. Your dive team can bring back only one kind of observation today.
Photograph the reef|How can you compare colour across weeks without confusing it with the lighting?|Use a reference colour card each time|Use a different filter each week|The reference makes the change easier to compare. Your team marks areas for another survey without touching the coral.
Read the water log|The new thermometer reads one degree higher in the same bucket. What should you do before comparing the logs?|Check both against a reference|Assume the whole reef warmed|A calibration check reveals an instrument offset. Your team keeps the old readings and documents the correction.

The singing dunes|A little camel hears a bell across the dunes. It is the sound of the picnic cart. Which way shall we go?
Follow the flags|The flag has three corners and three straight sides. Which shape is it?|Triangle|Circle|The triangle flaps in the breeze. Behind the dune, the picnickers have saved a cushion for you.
Follow the drums|Clap, clap, tap. Clap, clap, tap. Clap, clap… What next?|Tap|Clap|Your tap answers the drum. The musicians invite the camel to lead the next verse with its bell.

Water for the oasis|Three gardens share a water channel. The gatekeeper asks you to make the delivery fair before sunrise.
Divide the time|The gates have the same flow. The gardens need water in the ratio 1 to 2 to 3. How long does the largest get out of 60 minutes?|30 minutes|20 minutes|Six shares of ten minutes give the largest garden thirty. The gatekeeper scratches the new schedule onto a tile.
Find a leak|The channel receives 80 litres each minute and delivers 68. What percentage is missing along the way?|15%|12%|Twelve divided by eighty is 0.15. The gardeners compare sections of the channel and find a cracked lining.

Moon mail|A letter has arrived for the Moon. Your small rocket can carry a picture or a message. Which do you pack?
A picture|Draw a round Moon. Which shape will you use?|Circle|Square|Your circle becomes a window in the rocket. Through it, the Moon sees a little round Earth.
A message|The message starts with the first letter of Moon. Find it.|M|W|You draw a giant M in the moon dust. The return letter says “Meet me among the stars!”

The delayed signal|A rover is halfway through a rocky valley when the signal becomes patchy. Mission control asks you to choose a plan.
Send a new command|A signal takes 8 minutes each way. With an instant reply, when is the first confirmation possible?|16 minutes|8 minutes|The reply returns after two journeys. Your team puts a stop condition in the next set of commands so the rover can wait on its own.
Save the images|The rover has 96 MB left. A panorama uses 24 MB and each close-up takes 8 MB. How many close-ups fit after two panoramas?|Six|Nine|The panoramas take 48 MB. Six smaller images fill the rest and reveal a path around a ridge.

The fruit stall|Nora’s market basket is empty. She wants to share a snack with a friend. Pick a stall.
Buy apples|There are four apples for two friends. Share them equally. How many each?|Two|Three|Each friend takes two. They use the empty basket to carry painted paper flowers home.
Buy bananas|Three bananas hang on the left and one on the right. Which side has more?|Left|Right|You take one from each side. The seller stamps a yellow banana in your little market book.

A stall for one day|Your neighbourhood fair has a free stall. A local club wants to earn enough for a set of library books. What will you sell?
Printed postcards|The printer charges 30 AED to start and 2 AED per card. Each sells for 5 AED. How many must sell to cover the costs exactly?|10|6|Each card contributes 3 AED after printing. Ten cover the setup fee. The eleventh earns the first 3 AED towards the books.
Fruit cups|A tray makes 12 cups. You sell nine at 4 AED each. The whole tray costs 24 AED. What is left after that cost?|12 AED|36 AED|Sales bring in 36 AED and the tray costs 24. The club records 12 AED and gives the three spare cups to volunteers.

A kite on the peak|Wind carries a kite to the hilltop. Bear has the string and you have the tail. Pick a way up.
The stepping stones|The stones say 1, 2, 3, then a blank. Which number belongs there?|4|6|The fourth stone wobbles and rings like a bell. Bear hears it and comes down with the kite.
The pine trees|One pine is taller than Bear. The other is shorter. Which tree can Bear see over more easily?|The shorter one|The taller one|Behind the short tree is a bundle of bright cloth. You add a second tail and the kite dances.

The last cable car|A mapmaker needs a final photograph from the ridge before the cable car closes. How will you help?
Plan the walk|The walk takes 35 minutes and the photo takes 10. The car departs at 17:20. What is the latest start with a 5-minute buffer?|16:30|16:40|Allowing fifty minutes leaves five to spare. Cloud moves aside just as the camera clicks.
Read the map|The scale is 1 cm for 250 m. The marked trail is 6 cm long. What is its mapped length?|1.5 km|15 km|Six lots of 250 metres make 1,500 metres. The mapmaker marks an extra bend that was missing from the old map.

A garden for a bee|Bee wants a bright sign for her garden. She brings red, yellow and blue paint. What will you put on the sign?
A green leaf|In our paint game, which two colours make green?|Yellow and blue|Red and blue|You paint a leafy arrow. Bee follows it to the garden and finds the first blossom.
An orange sun|In our paint game, which two colours make orange?|Red and yellow|Blue and red|The painted sun glows over the gate. Bee calls the garden Sunrise Corner.

The mural committee|A group of neighbours wants a mural on a long blank wall. You can organise the design or the supplies.
Scale the sketch|A 20 cm sketch must become 4 metres wide. How wide will a 3 cm star become?|60 cm|12 cm|The scale factor is 400 divided by 20. The stars grow twenty times wider and stretch across the wall.
Count the paint|A wall is 6 m by 3 m. A window takes up 2 square metres. One tin covers 5 square metres. How many whole tins cover one coat?|Four|Three|Sixteen square metres need a little over three tins. The fourth tin finishes the corner and leaves some for touch-ups.

The runaway bookmark|A bookmark has slipped from its book and drifted through the library. What clue do you find?
A tiny rhyme|The book says “Look for a word that rhymes with cat.” Which word fits?|Hat|Cup|You lift the storyteller’s hat. Inside is the bookmark, curled up like a sleeping kitten.
A trail of letters|A, B, C and a blank. Which letter is missing?|D|P|The D points to the dragon shelf. A paper dragon has been using the bookmark as a scarf.

Two versions of a town|A local library is making an exhibition about an old harbour. Two sources disagree about the opening of its pier.
Check a diary|A diary says “The pier opened today.” What information is essential for placing this entry on a timeline?|The date of the entry|The colour of the cover|The dated entry describes the public opening. A second entry shows workers had used the pier much earlier.
Check a photograph|A photo shows a finished pier. Can the picture alone prove the public had permission to use it that day?|No, look for an opening notice|Yes, any finished pier is open|A notice in the archive gives a later date. The caption now separates construction from public access.

The robot who waved|Your robot wants to greet the visitors at the school fair. Pick a programme.
Wave hello|One wave means lift, then lower. The robot has just lifted its arm. What comes next?|Lower|Lift|The robot completes its very first wave. A line of happy visitors waves back.
Flash a light|The robot blinks twice, then twice more. How many flashes do you see?|Four|Two|Four lights flash. A child answers with four claps and the robot starts a new game.

The parcel robot|A sorting robot sometimes sends parcels to the wrong door. Choose a test for the next delivery.
Test a boundary|The rule sends parcels under 5 kg to A and all others to B. Where should exactly 5 kg go?|Door B|Door A|The test catches a rule that incorrectly included five. Correcting the comparison sends the package to the right place.
Test a loop|A counter starts at 1 and doubles three times. What number should the display show?|8|6|The values go 1, 2, 4, 8. The old display stopped one step early. A fourth test confirms the repaired loop.

A key in the castle|The castle keeper has two keys and two doors. Pick a door to open.
The round door|A note says “Use the longer key.” The gold key is longer than the silver key. Which fits?|Gold|Silver|A room full of clocks appears. Each clock ticks in a different rhythm.
The square door|Count the corners on a square door. How many are there?|Four|Three|You tap all four corners and the door swings wide. A tiny theatre is waiting for its first audience.

A label out of time|A museum is about to open. A visitor spots a mistake among the new display labels. Which gallery do you inspect?
Space gallery|The label says Apollo 11 landed in 1969, twelve years after Sputnik 1. What launch year does that give Sputnik?|1957|1961|The arithmetic matches the satellite record. The nearby date of 1961 belongs to Gagarin’s flight.
Printing room|One exhibit shows Ada Lovelace’s 1843 notes and another shows Bell’s 1876 patent. Which belongs first on the timeline?|Lovelace’s notes|Bell’s patent|The notes came 33 years earlier. The curator turns the timeline into a trail of ideas from computing to communication.

Boats at sunset|A paper boat waits at the little harbour. Who will join its journey across the pond?
The blue duck|The duck sees two boats and one more arrives. How many boats now?|Three|Two|The three boats sail in a row. The duck swims alongside and makes gentle waves.
The little crab|The crab walks two steps left and two right. Where is it now?|Back at the start|Four steps left|The boat is still beside the crab. It climbs aboard and holds the tiny paper sail.

A ferry connection|A visitor needs to meet a train across the harbour. The sign at the pier only shows departure times.
Take the fast ferry|It leaves at 09:45 and takes 35 minutes. The station is 8 minutes away on foot. When could you reach it?|10:28|10:18|The boat reaches the pier at 10:20. The walk leaves two minutes before the 10:30 train, so the visitor chooses a later train.
Compare group tickets|A return ticket is 18 AED each. A group return costs 65 AED for four. How much would four save?|7 AED|11 AED|Four individual returns cost 72 AED altogether. The group keeps 7 AED for the station café.

Festival of lights|The last lantern is ready. The street is waiting for you to choose the decorations.
Hang stars|The pattern is star, moon, star, moon. Which shape goes next?|Star|Moon|The fifth shape shines. Everyone points to a different constellation in the real sky.
Tie bows|One bow goes on each of five lanterns. You have three bows. How many more do you need?|Two|Four|You tie the last two bows. The lanterns sway like little boats on a river.

The neighbourhood finale|The festival can fit one last performance. The organisers want everyone to take part, including new visitors.
Arrange the seats|There are 48 places in six equal rows. Each row needs two spaces kept clear for equipment. How many seats remain?|36|46|Six rows each lose two places. You mark the twelve clear spaces and put the remaining seats in small groups.
Run a fair vote|Twenty people chose stories, twelve chose puzzles and eight chose art. Did stories win more than half the votes?|No, exactly half|Yes, more than half|Twenty of forty is exactly half. The organisers combine a story with puzzle clues and ask the artists to illustrate the ending.
`);

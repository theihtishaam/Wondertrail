// Each source row carries a distinct concept. Derived directions share that row.
const atlasText = `West Asia|United Arab Emirates:Abu Dhabi|Saudi Arabia:Riyadh|Oman:Muscat|Qatar:Doha|Bahrain:Manama|Kuwait:Kuwait City|Jordan:Amman|Lebanon:Beirut|Iraq:Baghdad|Armenia:Yerevan|Azerbaijan:Baku|Georgia:Tbilisi|Cyprus:Nicosia|Türkiye:Ankara
South Asia|Pakistan:Islamabad|India:New Delhi|Bangladesh:Dhaka|Afghanistan:Kabul|Nepal:Kathmandu|Bhutan:Thimphu|Maldives:Malé
Central Asia|Kazakhstan:Astana|Uzbekistan:Tashkent|Tajikistan:Dushanbe|Kyrgyzstan:Bishkek|Turkmenistan:Ashgabat
East Asia|Japan:Tokyo|China:Beijing|South Korea:Seoul|Mongolia:Ulaanbaatar|North Korea:Pyongyang
Southeast Asia|Thailand:Bangkok|Philippines:Manila|Vietnam:Hanoi|Cambodia:Phnom Penh|Laos:Vientiane|Myanmar:Naypyidaw|Brunei:Bandar Seri Begawan|Timor-Leste:Dili
Northern Europe|United Kingdom:London|Ireland:Dublin|Norway:Oslo|Finland:Helsinki|Sweden:Stockholm|Denmark:Copenhagen|Iceland:Reykjavík|Estonia:Tallinn|Latvia:Riga|Lithuania:Vilnius
Western Europe|France:Paris|Germany:Berlin|Austria:Vienna|Belgium:Brussels|Liechtenstein:Vaduz|Netherlands:Amsterdam
Southern Europe|Italy:Rome|Spain:Madrid|Greece:Athens|Portugal:Lisbon|Croatia:Zagreb|Slovenia:Ljubljana|Serbia:Belgrade|Albania:Tirana|North Macedonia:Skopje|Malta:Valletta|Andorra:Andorra la Vella|Montenegro:Podgorica|Bosnia and Herzegovina:Sarajevo
Eastern Europe|Poland:Warsaw|Ukraine:Kyiv|Hungary:Budapest|Bulgaria:Sofia|Romania:Bucharest|Czechia:Prague|Slovakia:Bratislava|Belarus:Minsk|Moldova:Chișinău
North Africa|Egypt:Cairo|Morocco:Rabat|Tunisia:Tunis|Libya:Tripoli|Algeria:Algiers
West Africa|Ghana:Accra|Nigeria:Abuja|Senegal:Dakar|Benin:Porto-Novo|Burkina Faso:Ouagadougou|Mali:Bamako|Guinea:Conakry|Liberia:Monrovia|Niger:Niamey|Sierra Leone:Freetown|Togo:Lomé|The Gambia:Banjul|Cabo Verde:Praia|Mauritania:Nouakchott|Guinea-Bissau:Bissau
East Africa|Kenya:Nairobi|Ethiopia:Addis Ababa|Tanzania:Dodoma|Rwanda:Kigali|Uganda:Kampala|Somalia:Mogadishu|Eritrea:Asmara|Burundi:Gitega|Madagascar:Antananarivo|Malawi:Lilongwe|Mauritius:Port Louis|Mozambique:Maputo|Seychelles:Victoria|Zambia:Lusaka|Zimbabwe:Harare|Comoros:Moroni|South Sudan:Juba
Central Africa|Cameroon:Yaoundé|Chad:N'Djamena|Gabon:Libreville|Angola:Luanda|Central African Republic:Bangui|Republic of the Congo:Brazzaville|Democratic Republic of the Congo:Kinshasa
Southern Africa|Botswana:Gaborone|Namibia:Windhoek|Lesotho:Maseru
North America|Canada:Ottawa|United States:Washington, D.C.|Mexico:Mexico City
Central America|Costa Rica:San José|Panama:Panama City|Guatemala:Guatemala City|Honduras:Tegucigalpa|Nicaragua:Managua|Belize:Belmopan|El Salvador:San Salvador
Caribbean|Cuba:Havana|Jamaica:Kingston|Dominican Republic:Santo Domingo|Haiti:Port-au-Prince|The Bahamas:Nassau|Barbados:Bridgetown|Grenada:St. George’s|Trinidad and Tobago:Port of Spain|Dominica:Roseau|Saint Lucia:Castries|Saint Kitts and Nevis:Basseterre|Saint Vincent and the Grenadines:Kingstown
South America|Brazil:Brasília|Argentina:Buenos Aires|Peru:Lima|Chile:Santiago|Colombia:Bogotá|Ecuador:Quito|Uruguay:Montevideo|Paraguay:Asunción|Guyana:Georgetown|Suriname:Paramaribo|Venezuela:Caracas
Oceania|Australia:Canberra|New Zealand:Wellington|Fiji:Suva|Samoa:Apia|Tonga:Nukuʻalofa|Papua New Guinea:Port Moresby|Solomon Islands:Honiara|Vanuatu:Port Vila|Marshall Islands:Majuro|Palau:Ngerulmud|Federated States of Micronesia:Palikir|Tuvalu:Funafuti`;
const atlas = atlasText.split('\n').flatMap(s => { const [region, ...rows] = s.split('|'); return rows.map(v => { const [country, city] = v.split(':'); return { region, country, city }; }); });
const elementList = `H Hydrogen|He Helium|Li Lithium|Be Beryllium|B Boron|C Carbon|N Nitrogen|O Oxygen|F Fluorine|Ne Neon|Na Sodium|Mg Magnesium|Al Aluminium|Si Silicon|P Phosphorus|S Sulfur|Cl Chlorine|Ar Argon|K Potassium|Ca Calcium|Sc Scandium|Ti Titanium|V Vanadium|Cr Chromium|Mn Manganese|Fe Iron|Co Cobalt|Ni Nickel|Cu Copper|Zn Zinc|Ga Gallium|Ge Germanium|As Arsenic|Se Selenium|Br Bromine|Kr Krypton|Rb Rubidium|Sr Strontium|Y Yttrium|Zr Zirconium|Nb Niobium|Mo Molybdenum|Tc Technetium|Ru Ruthenium|Rh Rhodium|Pd Palladium|Ag Silver|Cd Cadmium|In Indium|Sn Tin|Sb Antimony|Te Tellurium|I Iodine|Xe Xenon|Cs Caesium|Ba Barium|La Lanthanum|Ce Cerium|Pr Praseodymium|Nd Neodymium|Pm Promethium|Sm Samarium|Eu Europium|Gd Gadolinium|Tb Terbium|Dy Dysprosium|Ho Holmium|Er Erbium|Tm Thulium|Yb Ytterbium|Lu Lutetium|Hf Hafnium|Ta Tantalum|W Tungsten|Re Rhenium|Os Osmium|Ir Iridium|Pt Platinum|Au Gold|Hg Mercury|Tl Thallium|Pb Lead|Bi Bismuth|Po Polonium|At Astatine|Rn Radon|Fr Francium|Ra Radium|Ac Actinium|Th Thorium|Pa Protactinium|U Uranium|Np Neptunium|Pu Plutonium|Am Americium|Cm Curium|Bk Berkelium|Cf Californium|Es Einsteinium|Fm Fermium|Md Mendelevium|No Nobelium|Lr Lawrencium|Rf Rutherfordium|Db Dubnium|Sg Seaborgium|Bh Bohrium|Hs Hassium|Mt Meitnerium|Ds Darmstadtium|Rg Roentgenium|Cn Copernicium|Nh Nihonium|Fl Flerovium|Mc Moscovium|Lv Livermorium|Ts Tennessine|Og Oganesson`.split('|').map((pair, i) => { const [symbol, name] = pair.split(' '); return { symbol, name, no: i + 1 }; });
function addEntry(topic, slug, tier, ask, answer, alts, hint, why) {
    const other = [...new Set(alts.filter(v => v !== answer))];
    if (other.length < 2 || !answer || !why || !hint)
        throw Error('Incomplete ' + topic + ' ' + slug);
    bank.push({ topic, tier, id: topic + '-' + slug, ask, answer, options: [answer, other[0], other[1]], hint, why });
}
function spread(list, i) { return [list[(i + 1) % list.length], list[(i + list.length - 1) % list.length], list[(i + 2) % list.length]]; }
function slugOf(s) { return s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''); }
atlas.forEach(({ country, city, region }, i) => {
    const easy = ['United Arab Emirates', 'Saudi Arabia', 'Pakistan', 'Japan', 'France', 'Egypt', 'Italy', 'Germany', 'India', 'Australia', 'Canada', 'China', 'United Kingdom', 'Spain', 'United States', 'Oman', 'Qatar', 'Thailand', 'Greece', 'South Korea', 'Brazil', 'Kenya', 'Mexico', 'Ireland'];
    const l = easy.includes(country) ? 0 : i % 2 ? 1 : 2;
    const near = atlas.filter(t => t.region === region), other = spread(near, near.findIndex(x => x.country === country)), key = slugOf(country);
    const note = city + ' is the capital of ' + country + '. Find ' + region + ' on a map. Two other capitals in that region are ' + other[0].city + ' and ' + other[1].city + '.';
    addEntry('capitals', 'to' + key, l, 'What is the capital of ' + country + '?', city, other.map(x => x.city), 'The city starts with ' + city[0] + '.', note);
    addEntry('capitals', 'from' + key, Math.min(l + 1, 2), city + ' is the capital of which country?', country, other.map(x => x.country), 'Look in ' + region + '. Its name begins with ' + country[0] + '.', note);
});
elementList.forEach(({ symbol, name, no }, i) => {
    const ids = spread(elementList, i), basic = no <= 20 || [26, 29, 47, 79].includes(no), tier = basic ? 0 : no < 55 ? 1 : 2;
    const why = name + ' has the symbol ' + symbol + '. Its atomic number is ' + no + ', so each atom has ' + no + (no === 1 ? ' proton.' : ' protons.') + (symbol.length === 2 ? ' The second letter of the symbol is lowercase.' : ' Its symbol has just one letter.');
    addEntry('elements', 'symbol' + no, tier, 'Which symbol stands for ' + name.toLowerCase() + '?', symbol, ids.map(e => e.symbol), 'The symbol begins with ' + symbol[0] + '.', why);
    addEntry('elements', 'name' + no, Math.min(tier + 1, 2), 'Which element has the symbol ' + symbol + '?', name, ids.map(e => e.name), 'Look for a name starting with ' + name[0] + '.', why);
    addEntry('elements', 'number' + no, 2, 'An atom has ' + no + (no === 1 ? ' proton.' : ' protons.') + ' Which element is it?', name, ids.map(e => e.name), 'Atomic number equals proton count. Look for ' + symbol + '.', why);
});
// Independent quizzes built from original clue, solution and explanation triples.
function clueBook(topic, source) {
    const rows = source.trim().split('\n').map(line => line.split('|'));
    rows.forEach(([answer, ask, why], i) => {
        const choices = [rows[(i + 7) % rows.length][0], rows[(i + 13) % rows.length][0]];
        addEntry(topic, slugOf(answer), Math.min(2, Math.floor(3 * i / rows.length)), ask, answer, choices, 'Look for a word starting with ' + answer[0] + '.', why);
    });
}
clueBook('riddles', `
Clock|I have a face and hands, but I never clap. What am I?|The hands on a clock point to numbers to show the time.
Shoe|I have a tongue under my laces, but I cannot speak.|The tongue cushions the top of your foot.
Comb|I have a row of teeth and never eat. I glide through hair.|The teeth separate strands of hair.
Ball|I can bounce or roll. A kick sends me across the field.|A round ball can roll in many directions.
Book|I hold a whole adventure between two covers.|Turning a page reveals the next part of the story.
Umbrella|I open above your head when the rain falls.|My wide top directs water away from you.
Pencil|I grow shorter every time someone sharpens me.|The sharpener cuts away wood and the writing tip.
Mirror|Smile at me and a face smiles back at once.|A mirror reflects light from your face.
Bottle|I have a neck but no head. I can carry water.|The narrow top of a bottle is called its neck.
Door|I swing on hinges without going anywhere. Turn my handle.|The hinges let a door turn at its edge.
Glove|I have places for five fingers but I cannot wave on my own.|A glove has a separate space for each finger.
Kite|I sail in the sky while you hold a string.|Moving air helps lift a kite.
Sock|I hug your foot inside a shoe. I often lose my partner.|Socks usually come in pairs.
Toothbrush|I have bristles and visit your smile.|The little bristles brush the surfaces of teeth.
Nest|I can be a bowl of twigs with eggs inside.|Many birds weave a nest for their eggs.
Banana|Peel my yellow coat to find a curved snack.|A ripe banana often has a soft yellow peel.
Scissors|I have two loops and two blades that meet to cut paper.|The blades turn around a pivot.
Ladder|I have steps but no floor. Lean me against a wall.|A ladder has rungs between its sides.
Wheel|I go round and round under a bicycle.|A wheel rotates around an axle.
Button|I slip through a small hole to hold a shirt closed.|The button is wider than the slit when it lies flat.
Cloud|I drift overhead and carry tiny drops that can become rain.|Some clouds hold ice crystals too.
Shadow|I follow you in sunlight and stretch out before sunset.|A low light source casts a long shadow.
Candle|My tiny flame makes me shorter as I give light.|Melted wax travels up the wick and fuels the flame.
Towel|The more I dry you, the wetter I become.|The fibres take up water.
Stamp|I can cross an ocean while sticking to one corner of an envelope.|A postage stamp travels with the letter.
Needle|I have one eye and pull thread through cloth.|Thread passes through a small opening called the eye.
River|I have banks but no coins. I run downhill.|The land at the sides of a river forms its banks.
Echo|I repeat your shout without a mouth.|A reflected sound can return to your ears as an echo.
Sponge|I am full of holes, yet I can hold water.|Water fills the tiny connected spaces.
Map|I can show a hundred cities on one sheet of paper.|Symbols and scale let a map represent a much larger place.
Keyboard|I have a space and many keys. I can type a sentence.|The space bar separates words.
Anchor|I go down when a boat wants to stay still.|An anchor grips the bottom and holds the boat by a line.
Zipper|Two rows of teeth join when I slide up your jacket.|The slider guides the teeth together.
Envelope|A letter slips inside me before I go to the post office.|The envelope protects a message on its journey.
Compass|My needle helps you find north even when the sky is cloudy.|A magnetic needle aligns with the local magnetic field.
Piano|I have pedals and black and white keys, yet I stay in the music room.|The keys on an acoustic piano move hammers that strike strings.
Calendar|I show weeks in rows. One of my months changes length every leap year.|February has an extra day in a leap year.
Tunnel|I take a train through a mountain without climbing to the top.|A tunnel makes a passage under or through an obstacle.
Bridge|I connect two riverbanks and keep your feet above the water.|A bridge carries a path across a gap.
Rainbow|Look opposite the Sun after a shower to see my band of colours.|Droplets bend and reflect sunlight, separating its colours.
Horizon|I look like a line where sea meets sky. You never reach me.|The visible edge of the sea changes as you move.
Footprint|I stay behind in sand after the walker has gone.|A print is a mark left when something presses into a surface.
Minute|Sixty of my smaller friends make me, and sixty of me make an hour.|Sixty seconds make one minute.
Zero|Add me to a number and it stays the same. Multiply by me and it becomes me.|Zero is the additive identity.
Palindrome|Read “level” backwards and it stays the same. What kind of word is it?|A palindrome has the same sequence of letters in reverse.
Promise|I can be kept or broken even though you cannot hold me.|Keeping a promise means doing what you agreed to do.
Silence|Say my name aloud in a quiet room and I disappear.|Speech makes sound and ends the silence.
Secret|You can keep me without a box. Tell everyone and I am gone.|A secret stops being secret when everyone knows it.
Yesterday|I am one day behind today and two behind tomorrow.|If today is Friday, yesterday is Thursday and tomorrow is Saturday.
Temperature|I can rise without moving upwards. A thermometer measures me.|A higher reading means a higher temperature.
Fraction|My top counts selected parts and my bottom counts equal parts in a whole.|A numerator sits above a denominator in a stacked fraction.
Radius|I reach from the centre to the edge of a circle.|A radius is half the diameter.
Average|Add every value and divide by how many you added. What common measure is this?|This particular average is the arithmetic mean.
Perimeter|Walk around the boundary once and measure the full distance. What have you found?|A perimeter is the length of a closed outline.
Queue|Join me at the back and wait until you reach the front.|In a regular queue the first arrival is served first.
Index|At the back of a textbook, I give page numbers for topics in alphabetical order.|An index helps readers locate mentions of a topic.
Dictionary|Open me to look up definitions of unfamiliar words.|A dictionary groups entries by word.
Recipe|I list ingredients and guide you step by step to make a dish.|Quantities and an ordered method help another cook reproduce the dish.
Thermos|My vacuum layer helps hot drinks stay hot and cold drinks stay cold.|Insulation slows the transfer of heat.
Lighthouse|My beacon guides ships past a rocky coast after dark.|The pattern of flashes can help identify a lighthouse.
`);
clueBook('wildlife', `
Elephant|Which large land mammal uses a long trunk to pick up food?|Its trunk is a flexible extension of its nose and upper lip.
Giraffe|Which spotted animal reaches high leaves with a very long neck?|Its long tongue can reach around twigs to pull off leaves.
Zebra|Which relative of a horse wears black and white stripes?|Stripe patterns differ from one zebra to another.
Lion|Which big cat lives in a group called a pride?|Several related females may raise cubs in the same pride.
Kangaroo|Which Australian animal hops on strong hind legs and carries its joey in a pouch?|A powerful tail helps it balance.
Penguin|Which bird swims with flippers and cannot fly through the air?|Its wings are adapted to push against water.
Owl|Which bird is known for a hoot and eyes that face forwards?|Forward-facing eyes help many owls judge distances.
Rabbit|Which long-eared hopper nibbles plants with strong front teeth?|A rabbit’s incisors continue growing throughout its life.
Duck|Which pond bird has a broad bill, webbed feet and often quacks?|The webbing pushes water backwards with each kick.
Peacock|Which male bird can fan out a train decorated with eyespots?|The bright display feathers cover its shorter tail feathers.
Spider|Which eight-legged animal can spin silk?|Spiders use silk for tasks such as wrapping eggs and making webs.
Snail|Which slow crawler often carries a spiral shell and moves on one muscular foot?|Waves of muscle movement help a snail glide.
Bee|Which buzzing insect makes honey from flower nectar?|Honey bees store honey in wax cells.
Butterfly|A caterpillar forms a chrysalis. What winged insect can emerge?|The change in body form is called metamorphosis.
Frog|Which jumping amphibian often begins life as a tadpole?|Many tadpoles grow legs as they develop into frogs.
Camel|Which desert mammal stores fat in a hump?|Its hump is an energy reserve. Water is not stored in the hump.
Octopus|Which sea animal has eight arms lined with suckers?|An octopus can explore a surface with its flexible arms.
Tortoise|Which land reptile carries a hard shell and walks on sturdy legs?|The shell includes parts of its backbone and ribs.
Dolphin|Which ocean mammal can use clicks to locate fish and breathes through a blowhole?|Returning echoes carry information about distance and shape.
Parrot|Which bird has a curved beak and may imitate human speech?|Many parrots learn sounds from other members of their group.
Polar bear|Which Arctic bear often hunts seals from sea ice?|Wide paws distribute its weight over snow and aid swimming.
Panda|Which black and white bear spends much of its day eating bamboo?|A modified wrist bone helps the giant panda hold stems.
Sloth|Which slow-moving mammal often hangs upside down in rainforest trees?|Its long curved claws help it grip branches.
Cheetah|Which spotted cat is famous for extremely fast sprints on land?|A flexible spine helps lengthen each stride.
Rhinoceros|Which heavy mammal has one or two horns on its snout made of keratin?|Keratin also occurs in human hair and fingernails.
Crocodile|Which large aquatic reptile can float with its eyes and nostrils just above the water?|These features sit high on its head.
Koala|Which Australian tree-dwelling marsupial specialises in eucalyptus leaves?|Koalas spend much of their time resting between meals.
Flamingo|Which bird gets its pink colour from pigments in its food?|Pigments called carotenoids come from algae and small animals.
Beaver|Which large rodent builds dams with branches and mud?|A dam can deepen water around its lodge.
Bat|Which mammal uses wings made of skin stretched between long fingers for powered flight?|The wing shape can change as its fingers move.
Porcupine|Which rodent has defensive quills that are modified hairs?|Quills can detach on contact, but the animal cannot shoot them.
Hummingbird|Which tiny bird can hover at a flower and fly backwards?|Its wings sweep through a broad arc to maintain lift.
Seahorse|In which fish does the male carry developing young in a pouch?|The female transfers eggs into the male’s brood pouch.
Jellyfish|Which drifting animal moves by pulsing a soft bell and may have stinging tentacles?|A contracting bell pushes water out and propels it forward.
Starfish|Which sea animal often has five arms and hundreds of tiny tube feet?|Sea stars move by coordinating many tube feet.
Walrus|Which Arctic marine mammal has two long tusks and sensitive whiskers?|Whiskers help a walrus find food along the seabed.
Chameleon|Which lizard can move its eyes independently and shoot out a long tongue?|A fast, sticky tongue helps catch insects.
Hedgehog|Which small spiny mammal can roll into a tight ball for protection?|Curling up covers the soft underside with a shield of spines.
Ant|Which social insect follows chemical trails and often lives in a colony underground?|Trail chemicals can lead nest mates towards food.
Woodpecker|Which bird drums on tree trunks and digs nest holes with its beak?|Drumming can signal territory as well as attract a mate.
Axolotl|Which Mexican salamander keeps its feathery external gills into adulthood?|It normally lives its whole life in water.
Platypus|Which Australian mammal lays eggs and has a duck-like bill?|Its bill can sense tiny electrical signals from prey.
Narwhal|Which Arctic whale often has a single long spiral tusk?|The tusk is an elongated tooth.
Pangolin|Which insect-eating mammal has overlapping protective scales?|Keratin scales form armour when it curls up.
Okapi|Which forest relative of the giraffe has striped legs and a dark body?|Its long tongue helps gather leaves.
Orangutan|Which great ape with long red hair builds sleeping nests in Asian forests?|Individuals weave branches together to form sleeping platforms.
Meerkat|Which small African mongoose often stands upright as a lookout?|A lookout can warn the group while others search for food.
Dragonfly|Which insect starts as an aquatic hunter and later flies on two pairs of wings?|Its juvenile stage is called a nymph.
Manta ray|Which large flat fish glides on wing-like fins and filters tiny food from water?|The fins beside its mouth help direct water towards its gills.
Coral|Which tiny animals can build vast reefs by depositing hard skeletons?|Many coral polyps live together in colonies.
Ostrich|Which large flightless African bird has two toes on each foot?|Long powerful legs help it run quickly.
Armadillo|Which American mammal has bands of bony armour over its back?|Only some species can roll completely into a ball.
Peafowl|What collective species name covers both peacocks and peahens?|A peacock is a male and a peahen is a female.
Albatross|Which long-winged seabird can glide for great distances over open ocean?|It uses changes in wind speed over the waves to stay aloft.
Gecko|Which lizard family includes species that stick to glass using microscopic hairs on their toes?|Tiny structures bring the toes very close to the surface.
Fennec fox|Which small desert fox has enormous ears that help release heat?|Its ears also help detect prey beneath sand.
Wombat|Which burrowing Australian marsupial has a pouch opening towards its back?|The orientation helps keep dirt out while digging.
Manatee|Which slow marine mammal is sometimes called a sea cow and grazes aquatic plants?|Its flexible upper lip helps gather vegetation.
Kingfisher|Which bird often dives from a perch to catch small fish with a pointed bill?|Many species wait above water and watch for movement.
Cuttlefish|Which relative of the squid uses a cuttlebone to control buoyancy?|Changes in gas and liquid inside the structure help it float.
`);
const milestones = `1066|William wins the Battle of Hastings|William of Normandy became king of England after the battle.
1215|King John seals Magna Carta|The charter placed agreed limits on the power of the English king.
1271|Marco Polo leaves Venice on his journey east|He travelled with his father and uncle, and a later account described the journey.
1324|Mansa Musa visits Cairo on pilgrimage|The ruler of Mali travelled across North Africa on his way to Mecca.
1405|Zheng He begins his first great voyage|Fleets sent by the Ming dynasty sailed across the Indian Ocean.
1453|Constantinople falls to the Ottoman Empire|Mehmed II captured the city, ending the Byzantine Empire.
1492|Columbus reaches the Caribbean on his first Atlantic voyage|Indigenous communities already lived on the islands. The voyage began a period of sustained European colonisation.
1498|Vasco da Gama reaches Calicut by sea|The route around Africa connected Portugal with existing Indian Ocean trade networks.
1519|Magellan’s expedition sails from Spain|The expedition continued after Magellan died in the Philippines.
1522|The ship Victoria completes a voyage around the world|Juan Sebastián Elcano brought the surviving ship of Magellan’s fleet back to Spain.
1543|Copernicus publishes his major work on planetary motion|His model placed Earth in motion around the Sun.
1609|Galileo turns a telescope towards the sky|He improved an existing optical instrument and studied the Moon.
1610|Galileo observes four large moons of Jupiter|The observations showed objects orbiting a body other than Earth.
1687|Newton publishes the Principia|The book connects motion on Earth with the movements of planets.
1752|Britain adopts the Gregorian calendar|The change removed eleven dates from September in Britain and its colonies.
1776|The US Declaration of Independence is adopted|Delegates in Philadelphia adopted the document on 4 July.
1783|A crewed hot-air balloon makes a free flight over Paris|The balloon used heated air to lift its passengers.
1789|The Bastille is stormed in Paris|The event became a symbol of the French Revolution.
1799|The Rosetta Stone is found near Rashid|Its multilingual inscription eventually helped scholars read Egyptian hieroglyphs.
1804|A steam locomotive hauls a load at Penydarren|Richard Trevithick’s locomotive moved iron on rails in Wales.
1822|Champollion announces his breakthrough in reading hieroglyphs|Comparing names and scripts helped connect signs with spoken sounds.
1825|The Stockton and Darlington Railway opens|The railway used steam locomotives as well as horses in north-east England.
1839|The daguerreotype process is publicly described|Early photographs were made on specially prepared metal plates.
1843|Ada Lovelace publishes her notes on the Analytical Engine|One note describes a method for computing Bernoulli numbers.
1844|Morse sends a famous telegraph message from Washington to Baltimore|Electrical signals carried coded text between cities.
1851|The Great Exhibition opens in London|Visitors saw inventions and manufactured goods inside the Crystal Palace.
1859|Darwin publishes On the Origin of Species|The book argued that natural selection could explain how species change.
1869|The Suez Canal opens|Ships gained a direct water route between the Mediterranean and Red Sea.
1876|Alexander Graham Bell receives his US telephone patent|The patent describes a method of transmitting sound electrically.
1886|The Statue of Liberty is dedicated in New York Harbor|The statue was a gift from the people of France.
1889|The Eiffel Tower opens for the Paris exhibition|The iron structure served as a gateway to the fair.
1896|The first modern Olympic Games open in Athens|The international sporting event drew inspiration from ancient Greece.
1903|The Wright brothers fly at Kitty Hawk|At nearby Kill Devil Hills they made controlled, powered flights.
1911|Amundsen’s team reaches the South Pole|The Norwegian expedition reached the pole in December.
1914|The Panama Canal opens to traffic|The canal links the Atlantic and Pacific through Central America.
1922|The entrance to Tutankhamun’s tomb is uncovered|Howard Carter’s team found the entrance in Egypt’s Valley of the Kings.
1926|Robert Goddard launches his first liquid-fuelled rocket|The test took place in Massachusetts and lasted only seconds.
1927|Lindbergh flies solo nonstop from New York to Paris|The Spirit of St. Louis crossed the Atlantic in about 33 hours.
1932|Amelia Earhart makes her solo nonstop Atlantic flight|She flew from Newfoundland and landed in Northern Ireland.
1945|The United Nations officially comes into existence|The UN Charter came into force on 24 October.
1947|India and Pakistan become independent|The end of British rule and partition also displaced millions of people.
1953|Hillary and Norgay make the first confirmed ascent of Everest|Edmund Hillary and Tenzing Norgay reached the summit together.
1957|Sputnik 1 launches|The first artificial satellite orbited Earth and transmitted radio signals.
1961|Yuri Gagarin travels into space|Vostok 1 carried him on a flight around Earth.
1963|Valentina Tereshkova becomes the first woman in space|Her Vostok 6 mission orbited Earth for nearly three days.
1965|Alexei Leonov makes the first spacewalk|He left the Voskhod 2 spacecraft while connected by a tether.
1969|Apollo 11 lands people on the Moon|Two astronauts walked on the surface while the third remained in lunar orbit.
1971|The United Arab Emirates is formed|Six emirates formed the federation in December. Ras Al Khaimah joined the next year.
1977|The two Voyager probes launch|Voyager 2 left first even though its number is higher.
1981|The first Space Shuttle mission launches|Columbia flew the STS-1 mission and returned to a runway.
1989|Tim Berners-Lee proposes the World Wide Web|The initial proposal described a way to link information at CERN.
1990|The Hubble Space Telescope launches|Its orbit places it above most of the atmosphere.
1993|CERN releases Web software into the public domain|This step made it easier to build and share Web technology.
1998|The first International Space Station module launches|Zarya was the first major component placed in orbit.
2000|The first long-term crew arrives at the International Space Station|Expedition 1 began continuous human occupation of the station.
2004|Spirit and Opportunity land on Mars|The two rovers explored different parts of the planet.
2010|Burj Khalifa officially opens in Dubai|The tower opened in January after several years of construction.
2011|The cultural sites of Al Ain enter the World Heritage List|The sites include oases and traces of long-established human settlement.
2012|Curiosity lands on Mars|A rocket-powered sky crane lowered the rover onto the surface.
2015|New Horizons flies past Pluto|The spacecraft sent back close views of icy mountains and plains.
2019|The first image of a black hole’s shadow is released|The Event Horizon Telescope team combined data from observatories around Earth.
2020|The UAE launches the Hope probe|The Emirates Mars Mission set out to study the Martian atmosphere.
2021|The James Webb Space Telescope launches|The observatory uses infrared light to study distant objects.
2022|NASA releases the first full-colour Webb images|The images include a deep view of distant galaxies.
2023|Chandrayaan-3 lands on the Moon|India’s lander touched down in the Moon’s southern high latitudes.`.split('\n').map(row => { const [year, title, note] = row.split('|'); return { year, title, note }; });
milestones.forEach(({ year, title, note }, i) => {
    const other = spread(milestones, i);
    addEntry('years', 'y' + year, i % 3, 'In which year did this happen? ' + title + '.', year, other.map(x => x.year), 'Think of the ' + year.slice(0, 2) + '00s. ' + (i > 0 && i < milestones.length - 1 ? 'It was after ' + other[1].year + ' and before ' + other[0].year + '.' : ''), year + ' · ' + note);
    addEntry('years', 'e' + year, (i + 1) % 3, 'Which of these events took place in ' + year + '?', title, other.map(x => x.title), 'The event starts with “' + title.split(' ').slice(0, 2).join(' ') + '”.', note);
});
clueBook('digital', `
Mouse|Which handheld device moves a pointer as you slide it on a desk?|A sensor detects movement. Moving a mouse changes the position of the pointer.
Keyboard|Which input device lets you type using rows of keys?|Letters, numbers and special keys send input to an app.
Monitor|Which device displays a computer’s pictures on a screen?|It turns the computer’s display signal into visible pixels.
Printer|Which device puts a document on paper?|A printer turns a digital file into a physical copy.
Microphone|Which device changes sound into a signal for recording?|A moving diaphragm responds to sound waves.
Speakers|Which output devices let a room hear sound from a computer?|They make the surrounding air vibrate to produce sound.
Scanner|Which device can turn a paper drawing into an image file?|A scanner measures reflected light across the page.
Webcam|Which device captures live video for a video call?|It captures a sequence of images and sends them to the app.
Touchscreen|Which screen also acts as an input device when you tap it?|Touch sensors detect where a finger touches the display.
Folder|What groups files together so you can find them later?|A folder can also hold other folders to organise a project.
File|What is a named collection of saved data such as a photo or essay?|A file has a name and often an extension that suggests its format.
Cursor|What blinking marker shows where the next typed letter will appear?|A text cursor is also called an insertion point.
Icon|What small picture can stand for a tool or an app?|Recognisable pictures help people find actions quickly.
Scroll|What action moves a long page so you can see what is below?|Scrolling changes the part of the page in view.
Save|Which command writes your latest edits to storage?|Saving makes it possible to reopen a document later.
Undo|Which command reverses the last edit?|Undo is useful when a change was accidental.
Redo|Which command usually brings back a change you just undid?|Redo moves forward through recent editing history.
Copy|Which command puts selected text on the clipboard and leaves the source in place?|Paste can then insert a duplicate elsewhere.
Paste|Which command inserts a clipboard item at the current position?|The clipboard can hold text, pictures and other data.
Search|Which action uses a word or phrase to find matching items?|Adding a more specific word can narrow the result list.
Browser|Which kind of app displays websites and opens links?|A browser interprets page content and displays it on a device.
Download|What is transferring a file from a remote service to your device called?|Data moves towards your device in a download.
Upload|What is sending a file from your device to a remote service called?|Data moves away from your device in an upload.
Link|What clickable reference leads to another page or section?|A hyperlink connects a source to a destination.
Tab|What lets one browser window keep several pages open separately?|Each tab can have a different page and browsing history.
Bookmark|What browser feature saves a page address for later?|A bookmark stores a shortcut to a location.
Spreadsheet|Which tool organises values into cells and calculates totals?|A spreadsheet can recalculate formulas when its inputs change.
Cell|What is the box where one spreadsheet row and column meet?|For example, C4 is in column C and row 4.
Formula|What tells a spreadsheet how to calculate a value from other cells?|A formula such as =A1+B1 combines its inputs.
Pixel|What is one tiny picture element in a digital image called?|A grid of coloured pixels forms a raster image.
Resolution|What describes the number of pixels across and down an image?|A 600 by 400 image contains 240,000 pixels.
Backup|What is a separate copy kept in case the original is lost?|A backup helps recover data after an accidental loss.
Operating system|What software manages a device and provides services for other apps?|It coordinates access to memory, storage and hardware.
CPU|Which processor executes general-purpose program instructions?|The central processing unit performs calculations and controls many operations.
RAM|Which working memory usually loses its contents when power is removed?|Running programs use RAM for data they need quickly.
SSD|Which storage device uses flash memory and has no spinning disk?|A solid-state drive keeps files when power is removed.
Router|Which network device forwards packets between networks?|It selects a path towards the destination network.
Server|What computer or program responds to requests from clients?|For example, a web server can return the document a browser requested.
Client|What is the role of a browser when it requests a page from a web server?|A client initiates a request and receives a response.
URL|What abbreviation refers to the address of a web resource?|A web URL can contain a scheme, a host and a path.
HTML|Which markup language describes headings and paragraphs on a web page?|HTML gives a document its structure.
CSS|Which style language sets layout, colours and type sizes for web pages?|CSS rules describe how selected elements appear.
JavaScript|Which programming language can respond to clicks directly in a web page?|Scripts can change a page in response to events.
Algorithm|What is a precise sequence of steps for solving a problem?|A recipe with exact instructions resembles an algorithm.
Variable|What named place in a program can hold a changing score?|Updating a variable lets a program keep track of a value.
Loop|What programming structure repeats a set of instructions?|A loop can repeat a fixed number of times or while a condition holds.
Condition|What true-or-false test determines which branch runs?|A test such as score greater than five can control a decision.
Function|What reusable block of instructions can receive inputs and return a result?|Calling a function runs its steps with the supplied inputs.
Array|What ordered collection usually lets a program retrieve an item by its index?|In many languages the first index is zero.
Boolean|What data type has just the values true and false?|A Boolean value can record a yes or no decision.
String|What data type stores a sequence of characters as text?|The text “42” and the number 42 can behave differently.
Integer|What is the name for a whole number that may also be negative or zero?|Examples include −3, 0 and 12.
Binary|Which number system uses only zero and one as digits?|Each place represents a power of two.
Byte|What unit of digital information normally consists of eight bits?|Eight independent bits allow 256 patterns.
Database|What organised collection lets applications store and query records?|A library catalogue can use a database to find books by author.
Primary key|What field or set of fields uniquely identifies a row in a relational table?|A student number can distinguish students who share a name.
Cache|What stores a nearby copy of data to speed up later access?|A cache saves repeated work but may need refreshing.
Bandwidth|What describes how much data a connection can carry per unit of time?|A higher capacity can allow more data to be transferred each second.
Latency|What describes the delay before a response starts arriving?|A high-capacity connection can still have a noticeable delay.
Debugging|What is the process of locating and fixing mistakes in a program?|Reproduce the problem, isolate the cause and test the fix.
`);
// Each group has deliberately related distractors. The explanations also appear in Learn.
function collection(topic, tier, rows) {
    for (const row of rows.trim().split('\n')) {
        const [id, ask, bundle, hint, why] = row.split('|'), [a, b, c] = bundle.split(';');
        if (!id || !ask || !a || !b || !c || !why || !hint)
            throw new Error('Incomplete lesson ' + row);
        facts(topic, tier, [id, ask, a, b, c, why, hint].join('|'));
    }
}
collection('history', 0, `
wall|Which country is famous for the Great Wall?|China;Italy;Mexico|Look for a country in East Asia.|Many generations built and extended the wall to defend a northern frontier.
liberty|In which US city can you visit the Statue of Liberty?|New York City;Los Angeles;Chicago|It stands in a harbour on the east coast.|The statue stands on Liberty Island in New York Harbor. It was dedicated in 1886.
torch|What does the Statue of Liberty hold high?|A torch;A compass;A book|It gives light.|The torch is a symbol of light. A tablet rests in the other hand.
voyager|What type of explorer is Voyager 1?|A spacecraft;A diver;A cart|It travelled past Jupiter and Saturn.|Voyager 1 launched in 1977 to study the outer planets. It still travelled on after those encounters.
script|What did ancient Egyptian scribes use hieroglyphs for?|Writing;Measuring rain;Grinding grain|Think of letters and signs.|Hieroglyphic signs could stand for sounds, words or ideas.
oral|How can a family pass a story on without writing?|Telling it aloud;Hiding a page;Closing a book|Use your voice.|An oral history records memories shared by people. Ask what the speaker remembers directly.
source|What is a timeline for?|Ordering events by date;Weighing objects;Finding north|The name begins with time.|A timeline puts events in sequence. It can also show the gap between events.
`);
collection('history', 1, `
gift|Which country gave the Statue of Liberty to the United States?|France;Canada;Greece|Think of the country of Paris.|The monument was a gift from the people of France. The statue and its pedestal were built through efforts on both sides of the Atlantic.
discovery|In what year was the Rosetta Stone rediscovered?|1799;1903;1455|It was near the end of the 18th century.|The stone was found near Rashid in Egypt in 1799. The text itself is far older.
scripts|How many different scripts appear on the Rosetta Stone?|Three;Two;Five|Count hieroglyphic, Demotic and Greek.|There are three scripts but only two languages. Ancient Egyptian is shown in two writing systems.
walltime|How was the Great Wall built over time?|Many rulers extended it;One family finished it in a day;It was all built in 1903|Imagine the labour needed to cross mountains.|The Great Wall developed over many centuries. Sections differ in age and materials.
flightgap|Which event took place first?|The Statue of Liberty dedication;The Wright Flyer flight;The first human orbit|Think of the only event in the 1800s.|The statue was dedicated in 1886, the Flyer flew in 1903 and Gagarin orbited Earth in 1961.
voyage|Which giant planets did Voyager 1 visit?|Jupiter and Saturn;Mars and Venus;Mercury and Neptune|Choose the two largest planets.|Voyager 1 flew past Jupiter in 1979 and Saturn in 1980.
century|Which is a date in the 20th century?|1969;2004;1886|The century starts in 1901.|The twentieth century ran from 1901 to 2000, including the Moon landing.
`);
collection('history', 2, `
firstprobe|Which milestone did Voyager 1 reach in 2012?|Entered interstellar space;Landed on the Moon;Returned to Earth|It crossed the boundary of the solar wind bubble.|Voyager 1 crossed the heliopause, where the surrounding interstellar environment takes over from the solar wind.
written|A letter describes a battle its author never saw. Which conclusion is strongest?|It shows what the author reported;It proves the number of casualties;It tells us nothing|Separate the author’s words from direct observation.|A contemporary document can preserve beliefs and rumours without being an eyewitness account.
dating|A photo is reproduced in 2020 from an original made in 1886. Which date describes the scene?|1886;2020;The midpoint|Distinguish creation from reproduction.|The original image records the earlier scene. A reproduction may have been cropped or changed, so check the original.
compare|What can old maps reveal when compared with modern ones?|Changes in recorded routes;The beliefs of every traveller;The exact weather on every journey|Think of something a map explicitly marks.|A change in the drawn route is evidence about mapping and possibly transport. Look for another source to confirm what changed on the ground.
provenance|Why do historians ask who paid for a monument?|To examine its purpose and viewpoint;To calculate the city population;To date all buildings nearby|Consider what a sponsor wanted viewers to remember.|Knowing the sponsor can help explain which events and people are celebrated and which may be omitted.
`);
chronology.push([1799, 'The Rosetta Stone is rediscovered'], [1886, 'The Statue of Liberty is dedicated'], [1977, 'Voyager 1 launches'], [2012, 'Voyager 1 enters interstellar space']);
collection('space', 0, `
star|Which star is closest to Earth?|The Sun;Sirius;Polaris|It lights our days.|The Sun is the star at the centre of our solar system. Earth travels around it.
red|Which planet is known as the Red Planet?|Mars;Earth;Saturn|It is the destination of the Hope probe.|Iron minerals in Martian dust give the surface its rusty colour.
rings|Which planet is famous for its bright rings?|Saturn;Mercury;Mars|Its name starts with S.|Saturn has rings made of many pieces of ice and rock. Other giant planets also have rings.
count|How many planets orbit our Sun?|Eight;Six;Twelve|Count Mercury through Neptune.|The eight planets include four rocky inner worlds and four giant outer ones.
moon|What does the Moon go around most directly?|Earth;Mars;Jupiter|Think of our planet.|The Moon is Earth’s natural satellite. Together they travel around the Sun.
near|Which planet is closest to the Sun?|Mercury;Venus;Earth|Its name starts with M.|Mercury has the smallest orbit of the eight planets.
big|Which planet is largest?|Jupiter;Earth;Venus|It is a gas giant.|Jupiter has more than twice the mass of all the other planets combined.
`);
collection('space', 1, `
orbit|What is an orbit?|A path around another object;A cloud of dust;A crater|Planets follow these paths.|Gravity changes the direction of a moving body, allowing it to travel around another body.
dwarf|How is Pluto classified?|Dwarf planet;Gas giant;Star|It is round but has not cleared its orbital neighbourhood.|Pluto is one of the dwarf planets. It still orbits the Sun.
belt|Where is the main asteroid belt?|Between Mars and Jupiter;Inside the Sun;Between Earth and the Moon|Look between the inner planets and the giants.|Many small rocky objects orbit the Sun between the fourth and fifth planets.
icy|What can form a tail when close to the Sun?|A comet;A moon;A rocky mountain|Its ice warms and releases gas.|Sunlight heats a comet and gas and dust escape, creating a cloud and tails.
fourth|Which planet comes after Earth moving outwards?|Mars;Venus;Saturn|Earth is third.|Mercury, Venus, Earth and Mars are the four inner planets.
outer|Which of the eight planets is farthest from the Sun?|Neptune;Saturn;Uranus|Think of the eighth planet.|Neptune travels in a larger orbit than any of the other seven planets.
shadow|What blocks sunlight during a solar eclipse as seen from Earth?|The Moon;Saturn;The north pole|The smaller object passes between us and the Sun.|The Moon can cast its shadow on part of Earth during a solar eclipse.
`);
collection('space', 2, `
year|What sets the length of a planet’s year?|Time to orbit its star;Time for one spin;Number of moons|Separate rotation from revolution.|A year measures a full orbit. A rotation describes a spin around an axis.
phase|Why do Moon phases change?|Our view of its lit half changes;Earth casts a shadow every week;The Moon produces less light|Imagine viewing a lamp-lit ball from different angles.|The Sun lights about half the Moon. Its orbit changes how much of that half faces us.
hot|Why is Venus hotter on average than Mercury?|A strong greenhouse effect;It is nearer the Sun;It has more moons|Consider the thick atmosphere.|The dense atmosphere of Venus traps heat efficiently. Distance from the Sun alone does not set surface temperature.
giants|Which pair are ice giants?|Uranus and Neptune;Jupiter and Saturn;Mars and Venus|Consider the two outermost planets.|Uranus and Neptune contain a larger proportion of heavier compounds than Jupiter and Saturn.
light|A probe is 12 light-minutes away. What is the minimum time for a message and immediate reply?|24 minutes;12 minutes;6 minutes|There are two legs to the journey.|A light-minute is a distance. A radio signal moving at light speed takes twelve minutes each way.
`);
collection('geo', 0, `
equator|What divides Earth into northern and southern halves?|Equator;North Pole;A coastline|It circles Earth halfway between the poles.|The equator is an imaginary line at zero degrees latitude.
water|Which ocean is the largest?|Pacific;Arctic;Indian|Its name begins with P.|The Pacific is the largest ocean basin. It lies between the Americas and Asia and Australia.
island|What is land surrounded by water called?|Island;Valley;Desert|Think of a piece of land in the sea.|An island has water on all sides. Some islands are large enough for several cities.
map|Which tool helps you find a route?|A map;A ruler alone;A thermometer|It represents places on a surface.|Maps can show roads, rivers, mountains and borders using symbols.
capital|What is the capital of the UAE?|Abu Dhabi;Dubai;Sharjah|Its name starts with A.|Abu Dhabi city is the federal capital of the United Arab Emirates.
pole|Which direction is opposite north?|South;East;West|Look across a compass.|North and south are opposite directions. East and west form another opposite pair.
coast|Where do land and sea meet?|At a coast;At a summit;At a crater|Think of a beach.|A coastline marks the edge of land beside the sea. It can be rocky or sandy.
`);
collection('geo', 1, `
hemi|What does hemisphere mean?|Half of a sphere;A complete circle;A flat surface|Hemi means half.|An imaginary plane through Earth’s centre divides the globe into two hemispheres.
latitude|What does latitude describe?|Distance in degrees north or south;Height above sea level;Distance by road|Think of the equator as zero.|Latitude ranges from zero at the equator to ninety degrees at either pole.
delta|Where can river sediment form a delta?|Near a river mouth;At the centre of a glacier;Inside a volcano|Think of water slowing as it enters a sea.|Sediment carried downstream can settle and build up land where a river enters slower water.
key|What tells you the meaning of map symbols?|The legend;The title alone;The paper size|It is also called a key.|A map legend explains what colours, lines and symbols represent.
pen|What is a peninsula?|Land mostly surrounded by water;A chain of lakes;A river crossing|It is still connected to larger land.|The Arabian Peninsula is surrounded by water on several sides and connected to land to the north.
scale|On a map, 2 cm represents 10 km. What does 7 cm represent?|35 km;70 km;17 km|Find the distance for one centimetre.|Each centimetre represents 5 km. Seven times five is 35 km.
`);
collection('geo', 2, `
longitude|What does longitude measure?|Angle east or west of the prime meridian;Distance north of the equator;Depth of water|Think of lines meeting at the poles.|Meridians run from pole to pole. Longitude locates a position east or west of zero longitude.
west|Which location is farthest south?|42° S;27° S;80° N|Choose a southern latitude with a larger magnitude.|Degrees south increase towards the South Pole. A northern latitude is above the equator.
relief|Closely spaced contour lines usually indicate what?|A steep slope;A broad level field;A shallow river|Each line represents a different elevation.|Large elevation change across a short horizontal distance means steep terrain.
ratio|At a scale of 1 to 100,000, what does 1 cm represent?|1 km;10 km;100 m|First convert centimetres into metres.|100,000 cm is 1,000 metres, which equals one kilometre.
`);
collection('language', 0, `
noun|Which word names an animal?|Rabbit;Quickly;Under|Look for a living thing.|Rabbit is a noun. Nouns can name people, places, animals or things.
action|Which word is the action in “Birds fly high”?|Fly;Birds;High|What do the birds do?|Fly is a verb. It tells us what the birds do.
many|What is the plural of bus?|Buses;Buss;Busies|Add two letters.|Many nouns ending in s use es for the plural, as in buses.
start|Which is written as a complete sentence?|We sing.;we sing;we Sing|Look at both ends.|Start with a capital letter and end this statement with a full stop.
rhyme|Which word rhymes with light?|Night;Leaf;Look|Listen to the last sound.|Light and night share the same ending sound.
`);
collection('language', 1, `
adj|Find the adjective in “The quiet river flows.”|Quiet;River;Flows|Which word describes the river?|An adjective describes a noun. Quiet tells us what the river is like.
past|Which sentence is in the past?|We went home.;We go home.;We will go home.|Look for the past form of go.|Went is the irregular past tense of go.
their|Complete the sentence. “The twins carried ___ bags.”|their;there;they’re|Choose the word that shows ownership.|Their means belonging to them. There refers to a place and they’re means they are.
collect|Which word is the adverb in “Sara spoke softly”?|Softly;Sara;Spoke|How did Sara speak?|Softly modifies the verb spoke. It tells us how the action happened.
prefix|What does the prefix re- mean in rewrite?|Again;Before;Without|Imagine producing a second draft.|To rewrite is to write again, often with changes.
`);
collection('language', 2, `
agreement|Which sentence has correct subject and verb agreement?|The box of pencils is here.;The box of pencils are here.;The box of pencils were here.|Find the main noun before “of”.|The subject is the singular noun box. The nearby plural pencils does not determine the verb.
effect|Complete the sentence. “The change had a lasting ___.”|effect;affect;effective|A noun meaning result fits here.|In this sentence effect is a noun meaning result. Affect is commonly a verb meaning influence.
metaphor|Which sentence uses a metaphor?|The classroom was a zoo.;We visited the zoo.;The zoo opened at nine.|Look for a comparison that is not literal.|The classroom is compared directly to a zoo to suggest noise or disorder.
less|Which fits standard edited English? “There are ___ tickets today.”|fewer;less;little|Can the tickets be counted?|Fewer is used for a smaller number of individual countable items, such as tickets.
concise|Which phrase keeps the meaning of “at this point in time” most directly?|Now;Eventually;Before|Choose one word for the present moment.|Now expresses the same time reference in one word.
`);
const opposites = [
    'up/down hot/cold big/small open/closed full/empty fast/slow day/night dry/wet happy/sad near/far high/low old/new',
    'noisy/quiet brave/fearful narrow/wide shallow/deep early/late light/heavy soft/hard strong/weak smooth/rough arrive/leave begin/end enter/exit',
    'scarce/abundant expand/contract ancient/modern permanent/temporary transparent/opaque cautious/reckless include/exclude increase/decrease frequent/rare generous/stingy conceal/reveal precise/vague'
];
opposites.forEach((line, t) => {
    const items = line.split(' ').map(s => s.split('/'));
    items.forEach(([a, b], i) => facts('opposite', t, [String(12 * t + i), 'Which word is the opposite of “' + a + '”?', b, items[(i + 3) % items.length][1], items[(i + 7) % items.length][1], 'The contrasting pair is ' + a + ' and ' + b + '. Try using both in a sentence.', 'The matching word begins with ' + b[0].toUpperCase() + '.'].join('|')));
});

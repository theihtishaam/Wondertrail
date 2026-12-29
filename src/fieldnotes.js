// Each pair has two different distractors in each direction.
const nearPairs = [
    ['big', 'large', 'little', 'short'], ['small', 'tiny', 'wide', 'giant'], ['fast', 'quick', 'slow', 'rough'], ['glad', 'happy', 'cold', 'sad'], ['begin', 'start', 'finish', 'close'], ['end', 'finish', 'begin', 'open'],
    ['speak', 'talk', 'listen', 'sleep'], ['look', 'see', 'hide', 'touch'], ['gift', 'present', 'ticket', 'cloud'], ['ill', 'sick', 'strong', 'healthy'], ['child', 'kid', 'adult', 'parent'], ['rock', 'stone', 'pond', 'tree'],
    ['quiet', 'silent', 'loud', 'bright'], ['shout', 'yell', 'whisper', 'sleep'], ['leap', 'jump', 'sit', 'read'], ['neat', 'tidy', 'messy', 'heavy'], ['funny', 'amusing', 'sad', 'dull'], ['angry', 'mad', 'glad', 'kind'],
    ['clever', 'smart', 'slow', 'noisy'], ['beautiful', 'pretty', 'plain', 'rude'], ['scared', 'afraid', 'brave', 'warm'], ['wet', 'damp', 'dry', 'noisy'], ['near', 'close', 'far', 'high'], ['easy', 'simple', 'hard', 'tall'],
    ['brave', 'courageous', 'timid', 'bored'], ['build', 'construct', 'break', 'sell'], ['fix', 'repair', 'damage', 'forget'], ['choose', 'select', 'lose', 'drop'], ['collect', 'gather', 'scatter', 'hide'], ['enormous', 'huge', 'minute', 'narrow'],
    ['empty', 'vacant', 'occupied', 'busy'], ['polite', 'courteous', 'rude', 'tiny'], ['unusual', 'rare', 'common', 'frequent'], ['protect', 'guard', 'harm', 'ignore'], ['correct', 'right', 'wrong', 'left'], ['allow', 'permit', 'forbid', 'refuse'],
    ['reply', 'answer', 'question', 'erase'], ['mistake', 'error', 'prize', 'success'], ['centre', 'middle', 'edge', 'outside'], ['journey', 'trip', 'rest', 'arrival'], ['danger', 'risk', 'safety', 'comfort'], ['difficult', 'hard', 'simple', 'gentle'],
    ['idea', 'thought', 'object', 'colour'], ['calm', 'peaceful', 'angry', 'noisy'], ['help', 'assist', 'block', 'delay'], ['notice', 'observe', 'miss', 'ignore'], ['speedy', 'rapid', 'late', 'slow'], ['tired', 'weary', 'energetic', 'fresh'],
    ['accurate', 'precise', 'untrue', 'vague'], ['brief', 'concise', 'lengthy', 'repetitive'], ['adapt', 'adjust', 'resist', 'remain'], ['predict', 'forecast', 'recall', 'forget'], ['explain', 'clarify', 'confuse', 'conceal'], ['reliable', 'dependable', 'doubtful', 'careless'],
    ['abundant', 'plentiful', 'scarce', 'insufficient'], ['fragile', 'delicate', 'sturdy', 'solid'], ['ordinary', 'typical', 'unique', 'remarkable'], ['essential', 'necessary', 'optional', 'extra'], ['doubtful', 'uncertain', 'sure', 'definite'], ['swift', 'fleet', 'slow', 'gradual'],
    ['purchase', 'buy', 'lend', 'sell'], ['preserve', 'maintain', 'destroy', 'remove'], ['reduce', 'decrease', 'boost', 'expand'], ['increase', 'raise', 'lower', 'shrink'], ['conclusion', 'ending', 'introduction', 'opening'], ['frequent', 'common', 'rare', 'occasional'],
    ['require', 'need', 'avoid', 'reject'], ['hesitate', 'pause', 'hurry', 'rush'], ['obstacle', 'barrier', 'aid', 'shortcut'], ['constantly', 'continually', 'rarely', 'never'], ['local', 'nearby', 'remote', 'distant'], ['demonstrate', 'show', 'obscure', 'conceal']
];
nearPairs.forEach(([a, b, c, d], i) => {
    const tier = Math.floor(i / 24);
    for (const [q, answer] of [[a, b], [b, a]]) {
        addEntry('synonyms', slugOf(q), tier, 'Which word is closest in meaning to “' + q + '”?', answer, [c, d], 'The answer starts with ' + answer[0] + '.', '“' + q + '” and “' + answer + '” have similar meanings. Try using each in a sentence.');
    }
});
const everydayLab = `What pulls a dropped ball towards the ground?|Gravity|Sound|Light|Gravity pulls objects towards Earth.
What do roots take in from the soil?|Water|Sunlight|Birdsong|Roots absorb water and dissolved minerals.
What do we call frozen water?|Ice|Steam|Sand|Liquid water becomes solid ice when it freezes.
Which part of your body helps you hear?|Ears|Knees|Elbows|Sound waves enter the ear and make the eardrum vibrate.
Which object gives off its own visible light?|A lit lamp|A mirror|A spoon|The lamp produces light. The other objects reflect it.
What usually hatches from a chicken egg that develops fully?|A chick|A kitten|A frog|A chick grows inside the egg before it hatches.
Which of these is a liquid at room temperature?|Milk|Glass|Chalk|Milk flows and takes the shape of the bottom of a container.
What can a magnet pick up?|An iron nail|A wooden block|A rubber band|Iron is attracted to magnets.
What makes a shadow on a wall?|An object blocking light|An echo|A warm breeze|An opaque object stops light from reaching part of the wall.
Which animal has feathers?|A sparrow|A rabbit|A lizard|Birds have feathers that help with insulation and often flight.
What happens to ice in a warm room?|It melts|It grows fur|It turns into rock|Ice absorbs heat and becomes liquid water.
Which part of a plant usually holds it in the ground?|Roots|Petals|Fruit|Roots spread through the soil and anchor a plant.
What do we call moving air?|Wind|Snow|A wave of light|Air is invisible, but its motion can move leaves.
Which object is most likely to float in water?|A dry cork|An iron nail|A glass marble|A dry cork is less dense than water.
Which object helps you see your reflection?|A mirror|A towel|A pillow|A smooth mirror reflects light in an orderly way.
What do we call a young frog with a tail and no legs yet?|Tadpole|Lamb|Cub|Tadpoles grow legs as they develop into frogs.
Which sense helps you tell if a surface is rough?|Touch|Hearing|Smell|Your skin can detect changes in texture.
What does a caterpillar become after its pupa stage?|A butterfly or moth|A spider|A snail|A caterpillar is the larval stage of a butterfly or moth.
What change turns liquid water into water vapour at the surface?|Evaporation|Freezing|Condensation|Evaporation can happen even below the boiling point.
What causes a guitar string to make a sound?|Vibration|A shadow|A magnetic pole|A vibrating string sets the surrounding air in motion.
What does a thermometer measure?|Temperature|Distance|Time|A thermometer can show how warm or cool an object is.
Which material usually conducts electricity well?|Copper|Dry rubber|Glass|Moving electrons carry charge in copper.
What makes a wet floor more likely to be slippery?|Less friction|More sunlight|Less gravity|A wet layer can reduce the grip between shoes and a smooth floor.
Which gas do green plants use to make sugars in sunlight?|Carbon dioxide|Helium|Neon|During photosynthesis, plants use carbon dioxide and water to make sugars.
Which part of a flower produces pollen?|Anther|Root|Stem|Anthers at the tips of stamens produce pollen.
Why does a spoon look bent in a glass of water?|Light changes direction|The spoon melts|Gravity switches off|Refraction changes the direction of light passing between water and air.
What forms the droplets on the outside of a cold glass?|Condensation|Freezing inside the glass|Water passing through glass|Water vapour in the air cools and forms liquid droplets.
Which simple machine is a playground seesaw?|Lever|Screw|Pulley|A seesaw turns around a support called a fulcrum.
What do we call an animal that eats both plants and animals?|Omnivore|Herbivore|Producer|An omnivore can get food from both sources.
Why do we see the Moon at night?|It reflects sunlight|It burns like a star|It stores daylight|Sunlight bounces from the surface of the Moon towards Earth.
Which force slows a sliding book on a table?|Friction|Magnetism|Buoyancy|Friction between the cover and table opposes the sliding motion.
Which part of Earth is the outermost solid layer?|Crust|Outer core|Inner core|The crust is the thin rocky surface layer above the mantle.
What moves pollen between flowers?|A visiting bee|A deep root|A seed coat|Pollen can stick to a bee and travel to the next flower.
What process turns a solid directly into a gas?|Sublimation|Melting|Condensation|Dry ice changes directly from solid carbon dioxide to gas.
Why does a rubber ball rebound when dropped?|It springs back into shape|It gains mass|The air vanishes|As the ball compresses, some energy is stored and then released.
What is a repeating path around a planet called?|An orbit|An axis|An eclipse|A satellite follows an orbit around its planet.
What is mass divided by volume?|Density|Pressure|Speed|Equal volumes of different materials can have different masses.
What happens to the pitch when a string vibrates faster?|It rises|It falls|It always stays the same|Pitch increases with vibration frequency.
Which heat transfer can cross empty space?|Radiation|Conduction|Convection|Electromagnetic radiation can travel through a vacuum.
Which device converts movement into electrical energy?|Generator|Electric motor driving a fan|Loudspeaker|A generator can use a changing magnetic field to induce a current.
How does a white surface usually compare with a black one in sunlight?|It reflects more visible light|It absorbs all light|It creates more sunlight|A white surface reflects a broad range of visible wavelengths.
What is the main cause of the seasons on Earth?|The tilt of its axis|The phases of the Moon|Changes in its daily spin|Axial tilt changes the angle of sunlight and the length of daylight through the year.
What is the force per unit area on a surface?|Pressure|Density|Momentum|The same force over a smaller area produces greater pressure.
Which change increases the period of an ideal pendulum at a small swing angle?|A longer string|A heavier bob|A different paint colour|A longer pendulum takes more time for each complete swing.
Why is a metal spoon often cooler to the touch than wood in the same room?|It carries heat away faster|It creates cold|It has no mass|Metal conducts heat away from a warm hand more rapidly.
In a food chain, which organisms break down dead material?|Decomposers|Only predators|Only flowering plants|Fungi and bacteria can return nutrients to the environment.
Which quantity is the rate of change of velocity?|Acceleration|Distance|Energy|Velocity can change in size or direction.
Why do stars appear to move across the sky during one night?|Earth rotates|Earth changes size|The Moon pushes the stars|The turning Earth changes the direction an observer faces.
What is the unit of electrical resistance?|Ohm|Watt|Volt|A resistance of one ohm gives one ampere at one volt.
Which change usually speeds up the dissolving of sugar in water?|Stirring|Using a larger sugar lump|Keeping the water still|Stirring brings fresh water into contact with the sugar.
What does a prism reveal when it splits white light?|A spectrum of colours|Only ultraviolet light|Sound waves|Different wavelengths of visible light bend by different amounts.
What do we call the bending of waves around an edge?|Diffraction|Condensation|Convection|Waves can spread out after passing an obstacle or a narrow opening.
What directly supplies energy for most surface ocean waves?|Wind|Earthquakes alone|Moonlight|Wind transfers energy to the surface of the water.
What is conserved when water freezes in a sealed container?|Total mass|Liquid volume|Temperature at every moment|The same molecules remain in the container even as they change arrangement.`;
everydayLab.split('\n').forEach((s, i) => {
    const [prompt, answer, b, c, why] = s.split('|');
    addEntry('lab', 'inquiry' + i, Math.floor(i / 18), prompt, answer, [b, c], 'The answer begins with “' + answer.slice(0, 2) + '”.', why);
});

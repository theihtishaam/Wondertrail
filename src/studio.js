// Hand-built centre lines in a 100 by 120 writing area. A slash means a pen lift.
const glyphs = {
    A: '50 15L17 98/50 15L83 98/30 66H70', B: '24 15V98/24 15H51C84 15 84 54 51 54H24/24 54H54C91 54 91 98 54 98H24', C: '82 30C65 2 16 10 16 57S65 111 82 84', D: '24 15V98/24 15C100 8 100 105 24 98',
    E: '24 15V98/24 15H80/24 55H68/24 98H80', F: '24 15V98/24 15H80/24 55H68', G: '82 30C65 2 16 10 16 57S65 111 82 84V60H55', H: '20 15V98/80 15V98/20 55H80', I: '50 15V98/25 15H75/25 98H75', J: '68 15V76Q68 100 44 100T18 76/32 15H84',
    K: '23 15V98/78 15L23 61/43 45L80 98', L: '24 15V98H80', M: '15 98V15L50 70 85 15V98', N: '20 98V15L80 98V15', O: '50 15C5 15 5 99 50 99S95 15 50 15', P: '24 15V98/24 15H53C91 15 91 60 53 60H24', Q: '50 15C5 15 5 94 50 94S95 15 50 15/57 70L85 102',
    R: '24 15V98/24 15H53C91 15 91 57 53 57H24/50 57L81 98', S: '78 28C67 6 22 11 22 34C22 61 79 48 79 76C79 105 30 105 18 86', T: '15 15H85/50 15V98', U: '20 15V70C20 110 80 110 80 70V15', V: '16 15L50 98 84 15', W: '11 15L30 98 50 43 70 98 89 15', X: '18 15L82 98/82 15L18 98', Y: '16 15L50 57 84 15/50 57V98', Z: '20 15H80L20 98H80',
    a: '74 54C55 30 24 44 24 70S54 110 74 88/74 43V98', b: '24 15V98/24 55C44 30 76 44 76 70S43 109 24 86', c: '74 53C57 32 23 42 23 71S58 108 74 88', d: '75 53C57 30 24 44 24 70S55 109 75 87/75 15V98',
    e: '23 69H77C77 34 23 32 23 69S62 104 74 89', f: '75 20Q43 4 43 40V98/24 46H69', g: '74 50C55 26 24 37 24 62S56 98 74 78/74 37V91Q74 119 30 105',
    h: '24 15V98/24 60C36 35 74 38 74 65V98', i: '50 44V98/50 21v.3', j: '56 38V89Q56 118 29 103/56 17v.3', k: '26 15V98/73 44L26 78/45 65L77 98', l: '46 15V86Q46 98 59 98', m: '15 44V98/15 58Q30 29 49 56V98/49 58Q74 27 85 58V98', n: '24 44V98/24 60C36 35 74 38 74 65V98',
    o: '50 43C14 43 14 99 50 99S86 43 50 43', p: '24 36V108/24 47C43 22 76 36 76 60S44 96 24 75', q: '75 48C56 24 23 35 23 60S55 97 75 77/75 36V108', r: '31 44V98/31 64Q47 39 71 45', s: '70 52C57 36 29 41 29 57S71 66 71 84 39 104 26 90', t: '44 22V82Q44 104 68 95/25 46H69', u: '24 44V77C24 109 59 102 76 85/76 44V98',
    v: '22 44L50 98 78 44', w: '12 44L32 98 50 58 68 98 88 44', x: '25 44L75 98/75 44L25 98', y: '24 37L50 85/77 37L43 98Q37 112 24 105', z: '25 44H75L25 98H75',
    '0': '50 15C11 15 11 98 50 98S89 15 50 15', '1': '30 35L52 15V98', '2': '21 38C21 6 79 5 77 39Q76 53 20 98H80', '3': '23 28C40 6 77 11 77 34Q77 54 45 54Q79 54 79 77C79 103 39 107 20 87', '4': '63 16L16 73H84/64 16V98', '5': '77 15H28L24 53C87 27 96 100 49 100Q30 100 19 86',
    '6': '73 21C37 1 2 92 44 99C83 106 96 43 47 50Q32 52 22 69', '7': '19 15H81L37 98', '8': '50 55C-5 26 61 0 74 26C87 51 25 57 23 77C21 107 80 108 78 77Q77 65 50 55', '9': '76 51C74 7 20 3 20 41C20 71 62 78 76 51Q76 89 37 100'
};
const alphabets = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', '0123456789'];
const examples = 'apple bear cat duck egg fox goat house igloo jug kite lion moon nest orange pen queen rabbit sun tree umbrella van whale xylophone yo-yo zebra'.split(' ');
function trace(letter = 'A') {
    const alphabet = alphabets.find(a => a.includes(letter)), index = alphabet.indexOf(letter), digit = alphabet === alphabets[2];
    const label = digit ? 'Number ' + letter : letter + ' for ' + examples[index];
    const parts = glyphs[letter].split('/').map(p => 'M' + p);
    const board = pic(svg(`<path d="M0 15H100M0 98H100" stroke="#cbdee5" stroke-width=".8"/><path d="M0 44H100" stroke="#c8dce8" stroke-width=".7" stroke-dasharray="3 3"/>
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
 ${parts.map(p => '<path d="' + p + '" stroke="#e1eaf1" stroke-width="12"/>').join('')}
 ${parts.map(p => '<path class="guide" d="' + p + '" stroke="#849cad" stroke-dasharray="1.4 3" stroke-width="1.2"/>').join('')}
 ${parts.map(p => '<path class="ink" d="' + p + '" stroke="#0e9b85" stroke-width="9" visibility="hidden"/>').join('')}</g>
 <g class="cursor"><circle r="7" fill="#ffb32f" stroke="white" stroke-width="1.4"/><circle r="2.4" fill="#713c0b"/></g>
 <path class="direction" d="M-2-3L2 0-2 3" fill="none" stroke="#905117" stroke-width="1.7" stroke-linecap="round"/>
 <circle class="demo" r="5.6" opacity=".86" fill="#7960cc" stroke="white" visibility="hidden"/>`, '0 0 100 120'), 'traceboard');
    const guides = Array.from(board.querySelectorAll('.guide')), inks = Array.from(board.querySelectorAll('.ink'));
    const cursor = board.querySelector('.cursor'), direction = board.querySelector('.direction'), demo = board.querySelector('.demo');
    const status = h("div", { class: "traceinfo", role: "status" }), actions = h("div", { class: "tools" });
    const lengths = guides.map(p => p.getTotalLength());
    const table = guides.map((g, i) => range(Math.ceil(lengths[i] * 2) + 1).map(x => g.getPointAtLength(x / 2)));
    let step = 0, dist = 0, pointer = -1, animation = 0, previous;
    function stopDemo() { cancelAnimationFrame(animation); demo.setAttribute('visibility', 'hidden'); }
    function update() {
        if (step === parts.length) {
            cursor.setAttribute('visibility', 'hidden');
            direction.setAttribute('visibility', 'hidden');
            status.textContent = 'You traced ' + letter + '!';
            actions.replaceChildren(btn([icon('check'), 'Finish'], () => {
                if (!player().letters.includes(letter))
                    player().letters += letter;
                finish('You traced ' + letter + '!', 0, 0, () => trace(alphabet[(index + 1) % alphabet.length]));
            }, 'primary'), btn('Redo', () => trace(letter), 'pill'));
            speak('Well done! ' + label);
            return;
        }
        const path = guides[step], pos = path.getPointAtLength(dist), ahead = path.getPointAtLength(dist + 12), angle = Math.atan2(ahead.y - pos.y, ahead.x - pos.x) * 180 / Math.PI;
        cursor.setAttribute('transform', 'translate(' + pos.x + ' ' + pos.y + ')');
        direction.setAttribute('transform', 'translate(' + ahead.x + ' ' + ahead.y + ') rotate(' + angle + ')');
        direction.setAttribute('visibility', lengths[step] - dist < 15 ? 'hidden' : 'visible');
        status.textContent = (lengths[step] < 1 ? 'Tap the dot' : dist > 0 ? 'Keep following the dot' : 'Start at the orange dot') + ' · ' + (step + 1) + ' / ' + parts.length;
        if (dist > 0) {
            inks[step].setAttribute('visibility', 'visible');
            inks[step].setAttribute('stroke-dasharray', dist + ' ' + (lengths[step] + 1));
        }
    }
    function watch() {
        if (step >= parts.length)
            return;
        stopDemo();
        let s = step, t = performance.now();
        const draw = (now) => {
            const elapsed = now - t, ratio = Math.min(1, elapsed / Math.max(700, lengths[s] * 14)), pos = guides[s].getPointAtLength(lengths[s] * Math.max(0, ratio));
            demo.setAttribute('visibility', 'visible');
            demo.setAttribute('cx', String(pos.x));
            demo.setAttribute('cy', String(pos.y));
            if (ratio === 1) {
                s++;
                if (s === parts.length) {
                    stopDemo();
                    return;
                }
                t = now + 310;
            }
            animation = requestAnimationFrame(draw);
        };
        animation = requestAnimationFrame(draw);
    }
    function point(e) { const matrix = guides[0].getScreenCTM(); return new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse()); }
    function follow(pos) {
        if (step >= parts.length || pointer < 0)
            return;
        const path = guides[step], len = lengths[step];
        const near = (d) => { const p = table[step][Math.min(table[step].length - 1, Math.round(d * 2))]; return Math.hypot(pos.x - p.x, pos.y - p.y); };
        if (near(dist) > 12) {
            status.textContent = 'Come back to the orange dot';
            return;
        }
        let best = dist, err = near(dist);
        for (let d = dist + .5; d <= Math.min(dist + 10, len); d += .5) {
            let e = near(d);
            if (e < err) {
                best = d;
                err = e;
            }
        }
        dist = best;
        if (len < 1 || len - dist < 4 && near(len) < 6) {
            inks[step].removeAttribute('stroke-dasharray');
            inks[step].setAttribute('visibility', 'visible');
            step++;
            dist = 0;
            pointer = -1;
            pop();
        }
        update();
    }
    board.onpointerdown = e => {
        if (step >= parts.length || pointer !== -1)
            return;
        stopDemo();
        const p = point(e), mark = guides[step].getPointAtLength(dist);
        if (Math.hypot(p.x - mark.x, p.y - mark.y) > 12) {
            status.textContent = 'Start on the orange dot';
            return;
        }
        pointer = e.pointerId;
        board.setPointerCapture(pointer);
        previous = p;
        follow(p);
    };
    board.onpointermove = e => {
        if (pointer !== e.pointerId || !previous)
            return;
        const p = point(e), dx = p.x - previous.x, dy = p.y - previous.y, n = Math.ceil(Math.hypot(dx, dy) / 2);
        for (let i = 1; i <= n && pointer >= 0; i++)
            follow(new DOMPoint(previous.x + dx * i / n, previous.y + dy * i / n));
        previous = p;
    };
    board.onpointerup = board.onpointercancel = board.onlostpointercapture = e => {
        if (pointer === e.pointerId)
            pointer = -1;
    };
    actions.append(btn([icon('play'), 'Show me'], watch, 'pill'), btn([icon('again'), 'Restart'], () => trace(letter), 'pill'));
    const selector = h("div", { class: "glyphs" }, alphabet.split('').map(a => btn(a, () => trace(a), 'glyph ' + (a === letter ? 'current ' : player().letters.includes(a) ? 'traced' : ''))));
    if (currentStage) {
        scene([h("div", { class: "tracehead" },
                voiceBtn(label),
                h("h2", null, label)), status, board, actions], { difficulty: false });
    }
    else
        scene([h("div", { class: "levels" }, alphabets.map((a, i) => h("button", { "aria-pressed": String(alphabet === a), onclick: () => trace(a[0]) }, ['A–Z', 'a–z', '0–9'][i]))), h("div", { class: "tracehead" },
                btn(icon('back'), () => trace(alphabet[(index + alphabet.length - 1) % alphabet.length]), 'circle', 'Previous character'),
                h("h2", null, label),
                voiceBtn(label),
                btn(icon('right'), () => trace(alphabet[(index + 1) % alphabet.length]), 'circle', 'Next character')), status, board, actions, selector], { difficulty: false });
    update();
    cleanup = stopDemo;
    speak(label + '. Follow the orange dot.');
}
const roundPath = (x, y, r) => 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0';
const pictures = {
    'Butterfly': [['M145 140C55 -5 -44 80 44 164Q95 206 145 170Z'], ['M155 140C245 -5 344 80 256 164Q205 206 155 170Z'], ['M145 164C-15 164 74 338 146 210Z'], ['M155 164C315 164 226 338 154 210Z'], [roundPath(72, 110, 28)], [roundPath(228, 110, 28)], [roundPath(100, 213, 19)], [roundPath(200, 213, 19)], ['M143 110Q143 80 121 70M157 110Q157 80 179 70', 'line'], ['M136 112Q120 250 150 239Q180 250 164 112Z'], [roundPath(150, 108, 23)], [roundPath(142, 105, 2), 'black'], [roundPath(158, 105, 2), 'black'], ['M144 115Q150 122 156 115', 'line']],
    'Rocket': [['M112 152Q46 169 59 256L119 205Z'], ['M188 152Q254 169 241 256L181 205Z'], ['M120 203Q95 250 150 285Q205 250 180 203Z'], ['M139 206L150 255L161 206Z'], ['M106 211Q67 78 150 16Q233 78 194 211Z'], ['M105 73Q118 41 150 16Q182 41 195 73Z'], [roundPath(150, 125, 32)], [roundPath(150, 125, 21)], ['M103 184H197L194 211H106Z'], [roundPath(246, 49, 26)], [roundPath(42, 109, 15)]],
    'Cottage': [[roundPath(233, 57, 35)], ['M5 227Q102 193 295 223L295 295H5Z'], ['M47 140H226V257H47Z'], ['M65 103V55H96V110Z'], ['M20 147L135 46L252 147Z'], ['M85 256V187Q109 156 133 187V256Z'], [roundPath(122, 222, 4)], ['M157 171H208V218H157Z'], ['M182 171V218M157 195H208', 'line'], [roundPath(135, 105, 15)], ['M85 257L54 295H152L133 257Z']],
    'Flower': [['M147 119H157V280H147Z'], ['M147 241Q58 244 44 176Q129 176 147 241Z'], ['M157 250Q254 245 265 172Q182 177 157 250Z'], ...range(8).map((i) => [roundPath(152 + 62 * Math.cos(i * Math.PI / 4), 107 + 62 * Math.sin(i * Math.PI / 4), 33)]), [roundPath(152, 107, 42)], [roundPath(139, 102, 3), 'black'], [roundPath(165, 102, 3), 'black'], ['M140 116Q152 131 164 116', 'line']],
    'Fish': [['M95 150L21 81Q43 152 21 226Z'], ['M106 117Q93 68 159 47L196 104Z'], ['M106 190Q93 239 159 260L196 203Z'], ['M56 150Q162 4 278 148Q180 301 56 150Z'], ['M200 88Q155 149 200 211Q151 236 109 198Q70 145 109 101Q150 66 200 88Z'], [roundPath(225, 132, 15)], [roundPath(228, 129, 6), 'black'], ['M234 167Q249 176 266 163', 'line'], [roundPath(257, 67, 13)], [roundPath(220, 35, 9)]],
    'Sunrise': [[roundPath(152, 113, 68)], ['M5 165L75 65L180 185L5 221Z'], ['M44 110L75 65L117 113L81 98L66 119Z'], ['M125 169L218 54L295 154V217Z'], ['M179 102L218 54L263 112L232 99L208 115Z'], ['M5 180Q140 137 295 188V295H5Z'], ['M5 234Q110 172 295 226V295H5Z'], ['M98 295Q224 233 145 203Q281 216 212 295Z']],
    'Sailboat': [[roundPath(233, 65, 34)], ['M139 32H151V223H139Z'], ['M151 32L227 48L151 71Z'], ['M139 45L25 186H139Z'], ['M151 79Q242 100 266 183H151Z'], ['M151 142Q226 119 266 183H151Z'], ['M21 201H281L226 256H76Z'], [roundPath(103, 224, 10)], [roundPath(151, 224, 10)], [roundPath(199, 224, 10)], ['M4 258Q45 224 78 258Q114 224 151 258Q190 224 226 258Q262 224 296 258V296H4Z']],
    'Owl': [['M21 244L274 232L280 257L18 270Z'], ['M71 116Q53 245 155 244Q248 242 230 116Z'], ['M75 130Q7 143 44 226Q114 199 75 130Z'], ['M224 130Q293 143 256 226Q186 199 224 130Z'], ['M56 78L42 22L110 47Q150 39 190 47L258 22L244 78Q269 173 150 176Q31 173 56 78Z'], [roundPath(104, 106, 43)], [roundPath(196, 106, 43)], [roundPath(114, 103, 15), 'black'], [roundPath(186, 103, 15), 'black'], ['M129 134L150 121L171 134L150 159Z'], ['M105 188Q120 208 135 188Q150 208 165 188Q180 208 195 188M126 210Q136 225 150 210Q163 225 175 210', 'line'], [roundPath(113, 239, 13)], [roundPath(186, 239, 13)]],
    'Hot air balloon': [['M96 172L132 243H168L204 172', 'line'], ['M120 231H180L172 274H128Z'], ['M53 100C53 -8 247 -8 247 100Q247 143 180 201H120Q53 143 53 100Z'], ['M150 19C76 37 86 144 132 201H168C214 144 224 37 150 19Z'], ['M150 19Q115 107 144 201H156Q185 107 150 19Z'], ['M53 100Q150 135 247 100Q245 114 235 132Q150 163 65 132Q55 114 53 100Z'], ['M19 214C1 208 9 187 26 188C35 159 67 171 66 190C95 183 99 216 79 214Z']],
    'Ice cream': [['M58 142H242L150 282Z'], ['M100 150L175 242M144 150L195 214M200 150L126 242M156 150L105 214', 'line'], [roundPath(96, 119, 63)], [roundPath(204, 119, 63)], [roundPath(150, 82, 62)], ['M150 34Q155 15 181 8', 'line'], [roundPath(150, 36, 18)], ['M115 74L131 81M165 116L182 100M127 112L111 102M169 61L185 75M153 79L147 92M69 139L84 149M236 123L227 138', 'line']],
    'Rover': [['M121 62L88 22', 'line'], [roundPath(88, 22, 13)], ['M93 53H207V136H93Z'], ['M110 73H190V110H110Z'], [roundPath(134, 92, 7), 'black'], [roundPath(166, 92, 7), 'black'], ['M149 134V168M220 189L261 96L280 76M261 96L244 63', 'line'], ['M35 158H264L239 226H60Z'], ...[73, 150, 227].map((x) => [roundPath(x, 225, 34)]), ...[73, 150, 227].map((x) => [roundPath(x, 225, 15)]), ['M99 178H203', 'line'], ['M27 51L35 74L58 82L35 90L27 113L19 90L5 82L19 74Z']],
    'Cactus': [[roundPath(235, 52, 34)], ['M127 204V172Q41 174 41 124V97C41 67 83 67 83 97V114Q83 130 127 130V59C127 26 173 26 173 59V104Q217 104 217 88V81C217 60 259 60 259 87V99Q259 145 173 145V204Z'], ['M78 196H222L205 274H95Z'], ['M68 182H232V211H68Z'], ['M91 236L114 216L150 247L186 216L209 236L205 253L186 237L150 266L114 237L95 253Z'], [roundPath(142, 146, 4), 'black'], [roundPath(158, 146, 4), 'black'], ['M141 158Q150 171 159 158M143 81V102M156 65V84', 'line'], ...range(5).map((i) => [roundPath(115 + 20 * Math.cos(i * 2 * Math.PI / 5), 48 + 20 * Math.sin(i * 2 * Math.PI / 5), 13)]), [roundPath(115, 48, 13)]],
    'Train': [['M16 196H282V225H16Z'], ['M37 67H128V192H37Z'], ['M23 47H143V75H23Z'], ['M55 93H110V141H55Z'], ['M188 76H231V153H188Z'], ['M174 60H245V88H174Z'], ['M128 127H265V196H128Z'], ['M231 127H265V196H231Z'], [roundPath(81, 220, 44)], [roundPath(81, 220, 20)], [roundPath(176, 230, 34)], [roundPath(247, 230, 34)], [roundPath(173, 160, 16)], ['M5 266H295', 'line'], [roundPath(203, 31, 13)], [roundPath(164, 23, 16)]],
    'Butterfly kite': [['M150 207Q269 215 218 254Q174 277 279 283', 'line'], ['M149 20L256 88L150 223L44 88Z'], ['M149 20L256 88H149Z'], ['M44 88H149L150 223Z'], [roundPath(104, 112, 18)], [roundPath(196, 112, 18)], [roundPath(149, 67, 16)], ['M203 197L231 218L259 202L250 245L231 218L196 231Z'], ['M189 245L211 257L235 248L226 279L211 257L185 271Z'], ['M27 64C3 64 1 36 24 36C34 5 76 14 74 36C106 33 105 64 82 64Z']],
    'Ladybird': [['M8 275C10 117 121 27 289 12Q281 284 8 275Z'], ['M8 275L289 12M37 245L40 158M84 202L175 234M240 60L174 57', 'line'], ['M146 54Q122 33 110 28M188 60Q227 38 233 33', 'line'], [roundPath(110, 28, 9)], [roundPath(233, 33, 9)], [roundPath(166, 95, 56)], [roundPath(143, 77, 11)], [roundPath(188, 77, 11)], [roundPath(143, 76, 3), 'black'], [roundPath(188, 76, 3), 'black'], ['M162 99C71 92 53 252 162 226Z'], ['M162 99C253 92 271 252 162 226Z'], ...[121, 203].flatMap((x) => [[roundPath(x, 142, 13)], [roundPath(x, 185, 16)]])],
    'Rose window': [[roundPath(150, 150, 140)], [roundPath(150, 150, 123)], ...range(12).map((i) => [roundPath(150 + 95 * Math.cos(i * Math.PI / 6), 150 + 95 * Math.sin(i * Math.PI / 6), 24)]), ...range(6).map((i) => [roundPath(150 + 46 * Math.cos(i * Math.PI / 3), 150 + 46 * Math.sin(i * Math.PI / 3), 25)]), [roundPath(150, 150, 22)]],
    'Free drawing': []
};
const palette = ['#eb4747', '#ff8a26', '#ffcc30', '#71bb39', '#109988', '#2786dc', '#7953cd', '#ec65aa', '#945235', '#27354b', '#ffffff', '#95dcff'];
const colours = ['Red', 'Orange', 'Yellow', 'Green', 'Teal', 'Blue', 'Purple', 'Pink', 'Brown', 'Ink', 'White', 'Sky'];
function outline(name) { return svg(pictures[name].map(([d, t]) => '<path d="' + d + '" fill="' + (t === 'line' ? 'none' : t ? '#23405a' : 'white') + '" stroke="#23405a" stroke-width="5" stroke-linejoin="round"/>').join(''), '0 0 300 300'); }
function paintMenu() { scene([h("h2", null, "Choose a canvas"), h("div", { class: "pictures" }, Object.keys(pictures).map(name => btn([name === 'Free drawing' ? badge('paint') : pic(outline(name)), h("b", null, name)], () => paint(name), 'picture')))], { difficulty: false }); }
function paint(name) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 750;
    canvas.setAttribute('aria-label', name + ' drawing surface');
    const ctx = canvas.getContext('2d', { willReadFrequently: true }), paths = pictures[name].map(([d, t]) => ({ path: new Path2D(d), kind: t }));
    const free = !paths.length;
    let colour = palette[0], mode = free ? 'Brush' : 'Fill', pointer = -1, changed = false, history = [], width = 11;
    const paletteEl = h("div", { class: "palette" }), tools = h("div", { class: "tools" }), tip = h("small", null), modeEl = h("div", { class: "levels" });
    const template = document.createElement('canvas');
    template.width = template.height = 750;
    const pen = template.getContext('2d');
    pen.scale(2.5, 2.5);
    pen.lineWidth = 4;
    pen.strokeStyle = '#243953';
    pen.lineJoin = pen.lineCap = 'round';
    for (const x of paths) {
        if (x.kind !== 'line') {
            pen.globalCompositeOperation = 'destination-out';
            pen.fill(x.path);
            pen.globalCompositeOperation = 'source-over';
        }
        if (x.kind === 'black') {
            pen.fillStyle = '#243953';
            pen.fill(x.path);
        }
        pen.stroke(x.path);
    }
    function lines() { ctx.drawImage(template, 0, 0); }
    function clear() { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 750, 750); lines(); }
    function remember() {
        if (history.length >= 14)
            history.shift();
        history.push(ctx.getImageData(0, 0, 750, 750));
        changed = true;
    }
    function at(e) { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * 750 / r.width, (e.clientY - r.top) * 750 / r.height]; }
    function fill(x, y) {
        // Flood the connected colour area. Preserve the dark boundaries even after undo.
        const im = ctx.getImageData(0, 0, 750, 750), bytes = new Uint32Array(im.data.buffer);
        const start = Math.max(0, Math.min(749, Math.floor(y))) * 750 + Math.max(0, Math.min(749, Math.floor(x))), target = bytes[start];
        const temp = new Uint8ClampedArray([parseInt(colour.slice(1, 3), 16), parseInt(colour.slice(3, 5), 16), parseInt(colour.slice(5), 16), 255]);
        const replacement = new Uint32Array(temp.buffer)[0];
        if (target === replacement || im.data[4 * start] === 36 && im.data[4 * start + 1] === 57 && im.data[4 * start + 2] === 83)
            return;
        remember();
        const work = new Int32Array(bytes.length);
        let head = 0, tail = 0;
        function visit(i) {
            if (bytes[i] === target) {
                bytes[i] = replacement;
                work[tail++] = i;
            }
        }
        visit(start);
        while (head < tail) {
            const i = work[head++];
            if (i % 750)
                visit(i - 1);
            if (i % 750 < 749)
                visit(i + 1);
            visit(i - 750);
            visit(i + 750);
        }
        ctx.putImageData(im, 0, 0);
        lines();
    }
    canvas.onpointerdown = e => {
        if (pointer !== -1)
            return;
        const [x, y] = at(e);
        if (mode === 'Fill') {
            fill(x, y);
            return;
        }
        pointer = e.pointerId;
        canvas.setPointerCapture(pointer);
        remember();
        ctx.strokeStyle = mode === 'Eraser' ? '#fff' : colour;
        ctx.lineWidth = width * 2.5;
        ctx.lineCap = ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + .01, y);
        ctx.stroke();
    };
    canvas.onpointermove = e => {
        if (pointer !== e.pointerId)
            return;
        const [x, y] = at(e);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = e => {
        if (pointer === e.pointerId) {
            pointer = -1;
            lines();
        }
    };
    function controls() {
        modeEl.replaceChildren(...(free ? ['Brush', 'Eraser'] : ['Fill', 'Brush', 'Eraser']).map(m => h("button", { "aria-pressed": String(mode === m), onclick: () => { mode = m; controls(); } }, m)));
        paletteEl.replaceChildren(...palette.map((c, i) => h("button", { "aria-label": colours[i], "aria-pressed": String(colour === c), class: "swatch", onclick: () => {
                colour = c;
                if (mode === 'Eraser')
                    mode = 'Brush';
                controls();
            } },
            h("span", { style: 'background:' + c }, colour === c && icon('check')))));
        tip.textContent = mode === 'Fill' ? 'Tap a space to fill it.' : mode === 'Brush' ? 'Draw with your finger.' : 'Slide to erase.';
        tools.replaceChildren(btn([icon('undo'), 'Undo'], () => {
            const last = history.pop();
            if (last) {
                ctx.putImageData(last, 0, 0);
                if (!history.length)
                    changed = canvas.toDataURL() !== initial;
            }
        }, 'pill'), mode === 'Fill' ? btn('Clear', () => { remember(); clear(); changed = false; }, 'pill') : btn(width === 11 ? 'Medium' : width === 22 ? 'Thick' : 'Thin', () => { width = width === 11 ? 22 : width === 22 ? 4 : 11; controls(); }, 'pill', 'Change brush size'), btn('Finish', () => {
            if (!changed || canvas.toDataURL() === initial) {
                toast('Add some colour first.');
                return;
            }
            lines();
            const p = player(), previous = p.gallery;
            const png = canvas.toDataURL();
            const encoded = png.length < 150000 ? png : canvas.toDataURL('image/webp', .92);
            p.gallery = [encoded, ...p.gallery].slice(0, 6);
            if (!save() && previous.length && !quickGuest) {
                p.gallery = previous;
                const link = h("a", { href: png, class: "primary", download: "Wondertrail-picture.png" }, "Save to device");
                const overlay = h("div", { class: "modal" },
                    h("div", null,
                        h("h2", null, "Journal storage full"),
                        h("p", null, "Save a copy of this picture before leaving."),
                        link,
                        btn('Keep painting', () => overlay.remove(), 'pill'),
                        btn('Finish without saving', () => finish('Painting complete!'), 'quiet')));
                root.append(overlay);
                return;
            }
            finish(persistent ? 'Picture added to your journal!' : 'Picture kept for this session.');
        }, 'primary compact'));
    }
    clear();
    const initial = canvas.toDataURL();
    controls();
    function back() {
        if (!changed) {
            paintMenu();
            return;
        }
        const dialog = h("div", { class: "modal" },
            h("div", null,
                h("h2", null, "Leave this picture?"),
                h("p", null, "Finish it first to keep it in the journal."),
                btn('Keep painting', () => { dialog.remove(); goBack = back; }, 'primary'),
                btn('Discard picture', paintMenu, 'quiet')));
        root.append(dialog);
        goBack = () => { dialog.remove(); goBack = back; };
    }
    scene([modeEl, tip, canvas, paletteEl, tools], { difficulty: false, back });
}

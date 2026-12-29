// Original flat illustrations. Coordinates are shared by wide story art and small map tiles.
const destinations = ['Acorn Woods', 'Pearl Reef', 'Singing Dunes', 'Moon Station', 'Market Square', 'Kite Ridge', 'Sunrise Garden', 'Story House', 'Robot City', 'Castle of Time', 'Sunset Harbour', 'Lantern Lane'];
const travelTokens = ['Golden acorn', 'Pearl crown', 'Copper bell', 'Moon crystal', 'Market coin', 'Wind kite', 'Sunflower', 'Dragon bookmark', 'Robot badge', 'Castle key', 'Paper boat', 'Star lantern'];
const worldBadges = ['sprout', 'tea', 'temple', 'rocket', 'coin', 'mountain', 'paint', 'book', 'robot', 'clock', 'compass', 'lamp'];
const scenes = [
    ['#b7e6cb', '#ffdf80', '#73bc87', '#22856b', '#124c44'],
    ['#38c4d6', '#9ae6e9', '#219fb7', '#19668f', '#153960'],
    ['#79cce9', '#fff3aa', '#f5ae56', '#dd733c', '#983f31'],
    ['#282766', '#fac679', '#51469d', '#38336f', '#191d46'],
    ['#7dd9d8', '#ffe89c', '#f3b56e', '#bd4748', '#713441'],
    ['#89c8ee', '#fff5c6', '#87b2cf', '#49698e', '#264364'],
    ['#63ccc0', '#ffef9f', '#abd562', '#42964e', '#186151'],
    ['#ffb892', '#ffe198', '#d77851', '#a24658', '#612942'],
    ['#4f6fc5', '#93e9ff', '#4c65ab', '#354488', '#162955'],
    ['#b69ae6', '#ffe4a0', '#9277c7', '#524687', '#30285d'],
    ['#f78a6e', '#ffde95', '#e77654', '#4c7da3', '#244466'],
    ['#2e3067', '#f78f70', '#694472', '#53275d', '#281c43']
];
function postcardArt(k) {
    const [sky, sun, far, mid, front] = scenes[k];
    const path = (d, c) => '<path d="' + d + '" fill="' + c + '"/>';
    const rect = (x, y, w, h, c, r = 0) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + c + '"/>';
    const circle = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
    const at = (x, y, s, art, turn = 0) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ') scale(' + s + ')">' + art + '</g>';
    const many = (n, art) => range(n).map(art).join('');
    const night = [3, 8, 11].includes(k);
    const tree = (c) => path('M0 0L-16 0 -8 -14 -14 -14 -6 -27 -11 -27 0 -49 11 -27 6 -27 14 -14 8 -14 16 0Z', c);
    const star = path('M0 -9L2 -2 8 0 2 2 0 9 -2 2 -8 0 -2 -2Z', '#fff7c1');
    const cloud = path('M0 0q4 -11 15 -8a15 15 0 0 1 29 -2q12 -1 14 10Z', '#fffaeb');
    let bg = rect(0, 0, 360, 170, sky) + circle(k === 10 ? 177 : 92, k === 10 ? 88 : 60, k === 10 ? 57 : 35, sun);
    bg += night ? many(23, i => at((39 + i * 71) % 350, (i * 49) % 101, .23 + i % 4 * .16, star)) : at(35, 50, .78, cloud) + at(242, 39, .97, cloud) + at(301, 68, .5, cloud);
    bg += path('M0 89Q60 58 117 90T243 87Q300 51 360 85V170H0Z', far);
    let base = path('M0 117Q62 80 156 114T360 97V170H0Z', mid);
    let near = path('M0 147Q46 123 120 148T260 143T360 133V170H0Z', front);
    let art = '';
    if (k === 0 || k === 5) {
        if (k === 5) {
            base = path('M0 115L95 26 178 103 248 38 360 112V170H0Z', mid) + path('M42 76L95 26 150 77 113 61 95 73 83 57Z M202 81L248 38 298 77 266 68 250 80 233 64Z', '#f7f8f3');
            art = '<path d="M210 135q-55 -18 -22 -57T180 40" fill="none" stroke="white" stroke-width="2"/>' + at(177, 37, 1, path('M0 -26L24 -5 0 30 -23 -5Z', '#ff603b') + path('M0 -26V30L-23 -5Z', '#ffcd42') + path('M-23 -5H24L0 -26Z', '#fff3ce'), -14) + path('M174 74l17 6 -12 6zM178 98l-10 10 14 -1Z', '#ffcf4e');
        }
        else {
            base += many(9, i => at(i * 45, 128, .82 + (i * 7) % 4 * .24, tree('#388564')));
            art = path('M135 170Q245 145 179 131T206 111Q193 118 215 128T229 170Z', '#f0ba66') + at(121, 74, 1.08, path('M0 -20V-39L12 -54H17L6 -36V-17Z', '#593b25') + path('M-30 -4Q-34 35 1 49Q34 36 30 -4Z', '#f99d39') + path('M-8 43Q-28 28 -28 0H-7Z', '#ffcc67') + path('M-36 4Q-42 -35 0 -30Q42 -35 36 4Z', '#82422f') + circle(-10, 16, 3, '#332532') + circle(13, 16, 3, '#332532') + '<path d="M-6 24q7 9 13 0" stroke="#692921" stroke-width="3" fill="none"/>', -13);
        }
        near += many(9, i => at(i < 5 ? i * 19 : 356 - (i - 5) * 21, 165, 1.1 + i % 4 * .31, tree(front)));
    }
    if (k === 1) {
        bg = rect(0, 0, 360, 170, sky) + path('M50 0H110L20 137H0ZM190 0H220L98 170H65Z', '#73deea');
        art = at(177, 80, 1.05, path('M-69 4Q-47 -44 8 -36Q45 -31 62 -6Q76 -6 79 -27Q100 -24 98 -10Q114 -17 121 -8Q102 15 67 5Q28 54 -49 33Q-74 26 -69 4Z', '#255592') + path('M-68 14Q-18 34 51 5Q16 50 -49 33Q-63 29 -68 14', '#ffeaca') + circle(-39, 0, 5, '#122b54') + circle(-40, -1, 1.6, 'white') + path('M-10 7Q-6 44 25 27L9 8Z', '#5088d2'));
        art += many(11, i => { const x = (i * 73 + 22) % 353, y = (i * 41 + 23) % 137; return circle(x, y, 2 + i % 4, '#d4fdff') + circle(x, y, 1 + i % 4, sky); });
        near += many(7, i => at(i * 58 - 3, 169, .5 + i % 3 * .35, path('M-7 0V-16Q-29 -17 -23 -43L-17 -41Q-17 -27 -6 -28Q-5 -67 4 -49L6 -27Q16 -23 17 -41L23 -40Q29 -14 6 -16V0Z', i % 2 ? '#ff8170' : '#ffb551')));
    }
    if (k === 2) {
        base = path('M0 130Q110 60 225 119Q290 147 360 110V170H0Z', mid);
        art = at(176, 121, 1, path('M-48 4L-23 -45 -13 -60Q-7 -71 1 -62L21 -31 26 -12 35 -36Q42 -65 57 -76L80 -76 82 -67 63 -61 49 -9Q45 10 26 11L25 39H17L13 9H-24L-34 38H-42L-36 7Z', '#833d36') + circle(62, -71, 2, '#fff4b9') + path('M-38 -13H27V7H-28Z', '#0b8a93') + path('M-26 -11H12L-7 5Z', '#fed77b') + circle(56, -45, 6, '#ffca41'));
        near += path('M0 129Q82 165 176 150T360 130V170H0Z', '#bb5034');
    }
    if (k === 3) {
        bg += circle(102, 48, 6, '#fb9968') + circle(75, 71, 10, '#fb9968');
        art = at(202, 77, 1.09, objects.rocket ? at(-50, -50, 1, objects.rocket) : '', -10) + many(11, i => at(20 + 31 * i, i * 23 % 115, .35 + i % 3 * .25, star));
        near += circle(271, 162, 12, '#383576') + circle(298, 149, 6, '#383576');
    }
    if (k === 4 || k === 7) {
        art = rect(100, 67, 160, 78, '#ffdc8b', 6) + rect(116, 79, 128, 50, '#754155') + rect(103, 121, 154, 22, '#b35a36');
        if (k === 4)
            art += many(22, i => circle(123 + i % 11 * 11.3, 113 - 10 * Math.floor(i / 11), 7, ['#ff744b', '#faaf2f', '#91c152'][i % 3]));
        else
            art += many(15, i => rect(117 + i * 8.4, 86 + i % 4 * 5, 7, 35 - i % 4 * 5, ['#ff8147', '#f9d57c', '#37c4bf', '#8c9ceb'][i % 4], 2));
        art += many(9, i => path('M' + (109 + i * 16) + ' 34h16l' + (i - 3) * 2 + ' 30h-18Z', i % 2 ? '#fff4d9' : '#df4b49') + rect(103 + i * 18, 59, 18, 17, i % 2 ? '#fff4d9' : '#df4b49', 8));
        art += rect(108, 29, 148, 8, '#87454b', 4);
    }
    if (k === 6) {
        art = many(17, i => at(20 + i * 23, 108 + (i * 23) % 59, .62 + i % 4 * .19, rect(-2, 0, 4, 61, '#316741') + many(6, j => at(0, 0, 1, circle(0, -11, 7, ['#ff9262', '#f7e8ac', '#ffe052'][i % 3]), j * 60)) + circle(0, 0, 8, '#c75a37')));
        art += at(167, 56, 1.6, circle(-6, -15, 13, '#fcffff') + circle(12, -17, 12, '#fcffff') + rect(-23, -13, 48, 28, '#ffb623', 14) + rect(-14, -12, 6, 26, '#553531', 2) + rect(-3, -13, 6, 28, '#553531', 2) + circle(14, -2, 3, '#553531'), -15);
    }
    if (k === 8 || k === 9) {
        base += many(10, i => { const y = 45 + i * 21 % 60; return rect(i * 38, y, 33, 170, front, 2) + many(8, j => rect(i * 38 + 6 + j % 2 * 14, y + 9 + Math.floor(j / 2) * 13, 7, 6, '#ffc571')); });
        if (k === 8)
            art = at(107, 5, 1.42, objects.robot);
        else
            art = rect(110, 78, 140, 78, '#f5b378') + many(3, i => at(110 + i * 70, i === 1 ? 14 : 44, 1, rect(-20, 31, 40, 80, '#ffdb9b') + path('M-25 32L0 0 25 32Z', '#db5359') + rect(-6, 43, 12, 24, '#734466', 6) + path('M0 4v-20l27 6L0 -6', '#ffe475'))) + rect(163, 103, 34, 50, '#743e5d', 16);
    }
    if (k === 10) {
        base = rect(0, 92, 360, 78, mid) + many(8, i => rect(122 + i * 29 % 76, 97 + i * 7, 56 - i * 4, 3, '#ffc588', 2));
        art = at(176, 98, 1.2, path('M-65 0H67L42 21H-42Z', '#632d48') + rect(-3, -70, 4, 73, '#592b44') + path('M-8 -67L-60 -5H-8Z', '#fff3db') + path('M4 -52V-6H59Z', '#f44a40'));
    }
    if (k === 11) {
        art = many(7, i => at(15 + 54 * i, 20 + (i * 37) % 66, .65 + i % 3 * .23, rect(-1, -110, 2, 90, '#f7c093') + rect(-4, 13, 8, 23, '#ee8564') + rect(-10, -23, 20, 47, '#ffad38', 4) + rect(-19, -19, 38, 38, '#ff654d', 13) + rect(-9, -19, 18, 38, '#ffc341', 8) + star));
    }
    return svg(bg + base + art + near, '0 0 360 170', 'preserveAspectRatio="xMidYMid slice"');
}
function postcard(k) { return pic(postcardArt(k), 'postcard'); }

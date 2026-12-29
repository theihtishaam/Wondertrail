const svg = (body, view = '0 0 100 100', ext = '') => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + view + '" ' + ext + '>' + body + '</svg>';
const icons = {
    padlock: 'M5 10h14v11H5zM8 10V7a4 4 0 018 0v3M12 14v3',
    back: 'M14 5l-7 7 7 7', right: 'M9 5l7 7-7 7', arrow: 'M4 12h15m-6-6 6 6-6 6', check: 'M4 12l5 5L20 6', close: 'M6 6l12 12M6 18L18 6',
    trails: 'M2 18l6-13 5 9 3-6 6 11H2zM6 10l2 2 2-2', album: 'M12 6C9 4 6 4 2 5v14q5-2 10 0 5-2 10 0V5q-6-1-10 1v13', players: 'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 20c0-8 16-8 16 0M18 5q4 3 0 6m1 3q3 1 3 5',
    sound: 'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q6 7 0 14', mute: 'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
    settings: 'M10 3h4l.7 2.4 2 .9 2.3-1.1 2.1 3.5-1.8 2v2.6l1.8 2-2.1 3.5-2.3-1.1-2 .9L14 21h-4l-.7-2.4-2-.9L5 18.8l-2.1-3.5 1.8-2v-2.6l-1.8-2L5 5.2l2.3 1.1 2-.9zM15.2 12a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 1 1 6.4 0',
    again: 'M4 5v6h6M4 11A8 8 0 1 1 6 18', undo: 'M9 5l-6 6 6 6M4 11h10q7 0 6 8', play: 'M7 4l12 8-12 8z', star: 'M12 2l3 6.6 7 1-5 5 1.1 7-6.1-3.4-6.1 3.4 1.1-7-5-5 7-1z', bulb: 'M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8zM10 21h4',
    up: 'M12 20V4m-7 7 7-7 7 7', left: 'M20 12H4m7-7-7 7 7 7', down: 'M12 4v16m-7-7 7 7 7-7', forward: 'M4 12h16m-7-7 7 7-7 7',
    leaf: 'M5 18C0 7 16 6 20 3c1 15-5 18-15 15zm-2 3L15 9'
};
function icon(name) { return pic(svg('<path d="' + icons[name] + '"/>', '0 0 24 24', 'fill="' + (name === 'star' ? '#ffd356' : name === 'play' ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"'), 'icon ' + name); }
const sparkle = '<path d="M0-7Q1-1 6 0 1 1 0 7-1 1-6 0-1-1 0-7" fill="#fff9d7"/>';
const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0v-23h4V0" fill="#684944"/><path fill="${c}" d="M0-56Q-2-56-10-36h4l-8 15h5l-9 15q18 4 36 0L9-21h5L6-36h4Q2-56 0-56"/></g>`;
const cloud = (x, y, s) => `<path fill="#fff" opacity=".86" transform="translate(${x} ${y}) scale(${s})" d="M0 0q1-8 12-8 3-14 17-12 10 1 12 11 14-3 17 9z"/>`;
const fox = `<g stroke-linecap="round" stroke-linejoin="round">
<path d="M81 105Q112 105 118 78Q124 53 149 60Q137 68 143 90C151 118 121 138 91 122" fill="#e46929"/>
<path d="M118 80Q122 55 149 60Q136 70 144 91L134 86 132 95Z" fill="#fff2d5"/>
<rect x="77" y="71" width="33" height="47" rx="11" fill="#1b786d"/><rect x="94" y="84" width="18" height="22" rx="6" fill="#4db79b"/>
<path d="M42 129Q32 94 55 74H78Q100 91 91 129Z" fill="#f78933"/>
<ellipse cx="66" cy="114" rx="16" ry="20" fill="#fff2d5"/>
<path fill="#713a31" d="M44 121h15v11H35q-2-10 9-11M76 121h15q7 2 7 11H74z"/>
<path d="M45 89Q18 105 15 76" fill="none" stroke="#ff962d" stroke-width="14"/>
<path d="M15 79l-3-9" stroke="#77372d" stroke-width="14"/><path d="M10 71l-6-4m9 4-2-8m6 8 1-7" stroke="#77372d" stroke-width="5"/>
<path d="M82 84q-6 11 14 26l8-4-4-6q-13-3-13-19" fill="#006f75"/>
<path d="M37 77q26 16 56 0l-2 11q-24 14-51 0" fill="#1cae9e"/><path d="M45 87q15 6 26 4" stroke="#79dbbc" stroke-width="3" fill="none"/>
<g transform="rotate(-7 62 54)">
<path d="M24 48Q14 18 22 7 30 4 50 24Q67 19 81 25 104 4 110 11 115 29 103 51L114 61Q93 88 62 86 29 86 12 61Z" fill="#ff9437"/>
<path d="M27 17l14 12-12 9zm75 2-14 11 12 9z" fill="#923e2a"/>
<path d="M12 61Q37 43 62 68 82 43 114 61 99 84 62 86 28 85 12 61" fill="#fff5de"/>
<path d="M52 28l10 11 10-11" fill="#ffb44f"/>
<g fill="#352b30"><ellipse cx="42" cy="52" rx="5" ry="7.5"/><ellipse cx="82" cy="52" rx="5" ry="7.5"/><path d="M55 62q0-5 14-2 2 5-7 8-6-2-7-6"/></g>
<g fill="white"><circle cx="43" cy="49" r="2"/><circle cx="83" cy="49" r="2"/></g>
<path d="M54 69q8 10 17 0" fill="none" stroke="#452532" stroke-width="2.8"/>
<path d="M30 60h5m53 0h5" stroke="#ffac81" stroke-width="5"/></g></g>`;
function panorama() {
    return svg(`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b9e9fc"/><stop offset="1" stop-color="#fff5ce"/></linearGradient></defs>
 <path fill="url(#sky)" d="M0 0h420v252H0z"/>
 <circle cx="343" cy="111" r="53" fill="#fff0ad" opacity=".5"/><circle cx="343" cy="111" r="43" fill="#ffe191"/>
 ${cloud(186, 86, .74)}${cloud(356, 80, 1.4)}${cloud(-32, 101, .98)}${cloud(200, 149, 1.3)}
 <path d="M0 175L38 147 64 167 109 132 155 175 236 109 282 166 358 121 420 164V249H0" fill="#91cade"/>
 <path d="M205 135l31-26 25 31-16-8-8 6-11-12zM92 146l17-14 16 15-11-5-7 4-5-5" fill="#fff"/>
 <path d="M0 175Q65 151 150 197Q232 130 335 169L420 139V250H0" fill="#58afa7"/>
 ${[0, 1, 2, 3, 4, 5, 6, 7].map((n) => pine(173 + n * 21, 193 - 12 * Math.sin(n), .42 + .18 * Math.cos(n * 7), '#439c95')).join('')}
 <path d="M0 190Q89 161 176 191T420 157V246H0" fill="#9bce65"/>
 <path d="M0 184Q70 185 174 216T420 178V250H0" fill="#68b66f"/>
 <path d="M181 191Q260 195 213 207T210 239H116Q111 215 189 205T181 191" fill="#ffdd95"/>
 ${pine(7, 218, 1.25, '#258a73')}${pine(32, 224, .72, '#338c73')}${pine(414, 221, 1.67, '#13776b')}${pine(390, 220, 1, '#259779')}
 <path d="M0 203Q103 237 231 215T420 199V250H0" fill="#409d69"/>
 <g transform="translate(242 75) scale(1.09)">${fox}</g>
 ${range(13).map(n => `<g transform="translate(${n * 38 + 4} ${223 - 7 * Math.sin(n * 2)})"><path stroke="#9cde6e" fill="none" stroke-width="3" d="M0 3l-5-7m5 7 4-8"/><circle cy="-4" r="3.4" fill="${n % 2 ? '#ffce4f' : 'white'}"/></g>`).join('')}
 <path d="M0 218 Q90 241 208 226T420 216V253H0" fill="#fffbef"/>
 <path stroke="#438893" fill="none" stroke-linecap="round" stroke-width="2.3" d="M231 66q6-2 9 4 3-7 9-6m-29 11q4-1 6 3 1-4 6-4"/>
 `, '0 0 420 250', 'preserveAspectRatio="none"');
}
const objects = {
    sprout: `<path d="M48 63Q51 38 73 24M47 60Q40 44 27 36" stroke="#24764e" stroke-width="6" fill="none"/><path d="M50 46Q46 9 88 11 88 48 50 46" fill="#359e58"/><path d="M44 52Q15 58 11 25 46 22 44 52" fill="#80ca37"/><path d="M24 56h52l-6 30Q46 96 30 86" fill="#d96642"/><rect x="18" y="52" width="64" height="13" rx="6" fill="#ff9951"/><path d="M40 72v2m20-2v2m-14 3q4 6 8 0" stroke="#532f34" stroke-width="4" fill="none"/>`,
    pack: `<path d="M38 26Q35 3 53 8 65 8 62 26" fill="none" stroke="#965634" stroke-width="7"/><rect x="10" y="52" width="80" height="33" rx="10" fill="#128586"/><rect x="19" y="17" width="62" height="74" rx="17" fill="#db6933"/><rect x="19" y="17" width="62" height="36" rx="15" fill="#ffa433"/><rect x="29" y="58" width="42" height="26" rx="7" fill="#ffd461"/><path d="M34 45v10m32-10v10" stroke="#814129" stroke-width="7"/><path fill="#fff0c9" d="M50 22l11 10-11 11-11-11z"/><path d="M34 66h32" stroke="#ca6122" stroke-width="4"/>`,
    world: `<path d="M16 67A42 42 0 0 0 83 17M50 77v12M30 92h40" stroke="#275074" fill="none" stroke-width="6"/><circle cx="46" cy="40" r="34" fill="#349fe1"/><path d="M15 26q11-23 34-20l8 10-9 7-11-5-9 7 8 8-5 9-8-5zM23 44l16-2 13 12-8 6-7 12-9-5 1-9zM77 26L61 24 50 37l10 10 7 18Q86 50 77 26" fill="#89d45a"/><path d="M21 28Q27 15 41 13" stroke="white" opacity=".58" stroke-width="5" fill="none"/>`,
    rocket: `<g transform="rotate(35 50 50)"><path d="M40 70Q33 83 50 98 65 83 60 70" fill="#ff8530"/><path d="M45 72l5 17 6-17" fill="#ffed6b"/><path d="M34 45Q11 51 20 82L41 66H62l19 16Q87 53 64 45" fill="#e34e4b"/><path d="M35 72Q16 29 50 3 84 29 65 72" fill="#fff"/><path d="M33 26Q38 12 50 3 61 12 67 26M34 65h32l-1 8H35z" fill="#ff6955"/><circle cx="50" cy="43" r="11" fill="#55c9eb" stroke="#3c4a87" stroke-width="5"/><path d="M45 41l4-4" stroke="white" stroke-width="3"/></g><g transform="translate(18 24)">${sparkle}</g>`,
    compass: `<circle cx="50" cy="14" r="9" stroke="#ab6526" stroke-width="6" fill="none"/><circle cx="50" cy="55" r="40" fill="#cd7028"/><circle cx="50" cy="52" r="39" fill="#ffbe43"/><circle cx="50" cy="52" r="31" fill="#fff8df"/><path d="M50 25v5M23 52h5m44 0h5M50 74v5" stroke="#274e61" stroke-width="4"/><path d="M70 31L43 45 30 73 57 59" fill="#24617b"/><path d="M70 31L43 45 57 59" fill="#f36242"/><circle cx="50" cy="52" r="4" fill="#ffa724"/>`,
    tea: `<path d="M33 29q-10-7-1-13m15 12q-9-7 0-20m14 20q-6-7 0-13" stroke="#fff" stroke-width="5" fill="none"/><path d="M69 46Q95 36 90 56 88 69 69 68" stroke="#188c88" stroke-width="8" fill="none"/><ellipse cx="48" cy="83" rx="42" ry="8" fill="#47978a"/><path d="M12 42h63q0 41-22 41H37Q14 81 12 42" fill="#24ad99"/><ellipse cx="44" cy="42" rx="29" ry="7" fill="#97502f" stroke="#fff7db" stroke-width="5"/><path fill="#ffe597" d="M43 73Q23 60 36 55q5-2 7 4 4-6 9-4 11 6-9 18"/>`,
    book: `<path d="M5 24q20-9 45 6 22-15 45-6v59q-20-5-45 6-20-11-45-6" fill="#176d84"/><path d="M10 15q22-7 40 6 18-13 40-6v58q-20-5-40 8-20-13-40-8" fill="#fff6d5"/><path stroke="#d69747" stroke-width="4" d="M50 24v54M20 31l20 5M20 43l20 5m20-12 20-5M60 48l20-5M20 55l20 5m20 0 20-5"/>`,
    paint: `<path fill="#e9a342" d="M52 8C4 4-11 74 31 87Q57 97 50 75Q48 61 68 65Q103 69 89 37 80 13 52 8"/><circle cx="34" cy="70" r="7" fill="#fffae8"/>${['#da4638', '#ffed9e', '#168979', '#286fc2'].map((c, i) => `<circle cx="${23 + i * 15}" cy="${[45, 29, 25, 35][i]}" r="8" fill="${c}"/>`).join('')}<g transform="rotate(36 72 60)"><path d="M70 64Q60 0 75 8q7 4 4 56" fill="#1b6677"/><path d="M65 74q-6 11 9 22 14-15 8-22" fill="#df5847"/><path d="M66 61h16v14H66" fill="#eee"/></g>`,
    pencil: `<g transform="rotate(38 51 50)"><rect x="36" y="4" width="28" height="73" rx="6" fill="#ff836c"/><path d="M36 18h28v56H36" fill="#ffbd32"/><path d="M36 74h28L50 98" fill="#ffe4aa"/><path d="M44 88h12l-6 10" fill="#263e56"/><path d="M36 17h28v9H36" fill="#4a859f"/><path d="M45 28v42" stroke="#fff29f" stroke-width="6"/></g>`,
    robot: `<path d="M50 30V12" stroke="#206981" stroke-width="5"/><circle cx="50" cy="11" r="7" fill="#ff813a"/><rect x="4" y="45" width="92" height="22" rx="7" fill="#25728a"/><rect x="12" y="25" width="76" height="59" rx="16" fill="#53bfd7"/><rect x="22" y="35" width="56" height="33" rx="11" fill="#1f3d55"/><path stroke="#fff" stroke-width="7" d="M36 48v7m28-7v7"/><path stroke="#206882" stroke-width="4" d="M43 75h14"/>`,
    cards: `<rect x="13" y="12" width="51" height="70" rx="9" fill="#528de3" transform="rotate(-14 40 45)"/><rect x="35" y="18" width="52" height="71" rx="9" fill="#fff9df" stroke="#ef9053" stroke-width="5" transform="rotate(11 59 50)"/><path fill="#f46446" d="M57 70Q30 39 52 38q7 0 9 9 14-15 19 0 3 9-23 23"/>`,
    grid: `${range(4).map(i => `<rect x="${9 + i % 2 * 44}" y="${9 + (i >> 1) * 44}" width="38" height="38" rx="9" fill="${['#247d98', '#e4773d', '#886cc5', '#299879'][i]}"/><text text-anchor="middle" x="${28 + i % 2 * 44}" y="${36 + (i >> 1) * 44}" fill="white" font-size="26" font-weight="700">${['+', '−', '×', '=', ''][i]}</text>`).join('')}`,
    coin: `<circle cx="50" cy="54" r="41" fill="#ce7427"/><circle cx="50" cy="48" r="40" fill="#ffdc64"/><circle cx="50" cy="48" r="31" fill="#ffbb29" stroke="#e99124" stroke-width="3"/><path d="M50 23l7 15 17 2-13 12 4 17-15-9-16 9 5-17-13-12 17-2z" fill="#fff4ae"/>`
};
function object(name) { return svg('<g stroke-linecap="round" stroke-linejoin="round">' + objects[name] + '</g>'); }
function badge(name) { return pic(object(name), 'badge'); }
const animals = ['Fox', 'Panda', 'Cat', 'Bear', 'Frog', 'Owl'];
function avatar(i) {
    const c = ['#f9933c', '#fff', '#ecb24d', '#b97b46', '#6ac688', '#a580da'][i], dark = '#263949';
    const ears = i === 0 || i === 2 || i === 5 ? '<path d="M13 49L11 6Q12 0 37 21H63Q90 0 89 6L87 49" fill="' + c + '"/>' : '<g fill="' + (i === 1 ? dark : c) + '"><circle cx="21" cy="28" r="18"/><circle cx="79" cy="28" r="18"/></g>';
    return pic(svg(ears + '<ellipse cx="50" cy="54" rx="45" ry="39" fill="' + c + '"/><ellipse cx="50" cy="70" rx="29" ry="20" fill="#fff6d9"/>' + [31, 69].map(x => `<circle cx="${x}" cy="48" r="15" fill="${i === 1 ? dark : i === 5 || i === 4 ? 'white' : c}"/><circle cx="${x}" cy="48" r="7" fill="${i === 1 ? 'white' : dark}"/><circle cx="${x + 2}" cy="46" r="2" fill="${i === 1 ? dark : 'white'}"/>`).join('') + '<path d="M43 61h14q-7 14-14 0" fill="' + dark + '"/><path d="M41 72q9 9 18 0" stroke="' + dark + '" fill="none" stroke-width="3.5" stroke-linecap="round"/>'), 'avatar');
}

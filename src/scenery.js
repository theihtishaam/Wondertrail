function landscape(i) {
    const night = i === 3, desert = i === 2;
    const pal = [['#9fdefe', '#ffedab', '#85bf62', '#398f63'], ['#99e3f2', '#fff9c4', '#74bd74', '#217e70'], ['#9edafa', '#ffe4af', '#e19b59', '#ba6846'], ['#171f52', '#6a56c6', '#5039ac', '#242d73'], ['#b4dbde', '#ffecba', '#498c93', '#104c52'], ['#ffe2b9', '#fff7d7', '#9eb77f', '#37654e']][i];
    const art = night ? range(27).map(x => `<g transform="translate(${x * 79 % 415} ${20 + x * 47 % 110}) scale(${.23 + x % 3 * .16})">${sparkle}</g>`).join('') : cloud(61, 68, 1) + cloud(359, 54, 1.6);
    return pic(svg(`<defs><linearGradient id="scene" x2="0" y2="1"><stop stop-color="${pal[0]}"/><stop offset="1" stop-color="${pal[1]}"/></linearGradient></defs><rect width="420" height="180" fill="url(#scene)"/>
 <circle cx="320" cy="76" r="44" fill="${night ? '#c9b8fa' : '#ffdb84'}"/>${art}
 <path d="M0 163L106 90 175 122 218 80 259 111 346 55 420 101V180H0" fill="${pal[2]}"/>
 ${i === 4 ? '<path d="M296 87L346 55 384 79 354 73 342 84 329 74Z" fill="#fff5df"/>' : ''}
 <path d="M0 124Q110 181 219 130T420 140V180H0" fill="${pal[3]}"/>
 ${desert ? '<path d="M192 150L258 67 318 150Z" fill="#efb759"/><path d="M258 67L283 150H318Z" fill="#d07836"/><path d="M273 159L346 93 406 159Z" fill="#f5d07f"/><path d="M346 93L366 159H406Z" fill="#d68443"/>' : night ? '<g transform="translate(242 12) scale(1.32)">' + objects.rocket + '</g>' : i === 0 ? '<g transform="translate(230 19) scale(1.07)">' + fox + '</g>' : i === 1 ? balloon(292, 59, 1.02) + balloon(360, 61, .49) : i === 5 ? '<g transform="translate(251 35) scale(1.27)">' + objects.tea + '</g>' : pine(363, 170, 1.6, pal[3]) + pine(390, 180, 2, pal[3]) + pine(253, 165, 1, pal[3])}
 `, '0 0 420 180', 'preserveAspectRatio="xMidYMid slice"'), 'vista');
}

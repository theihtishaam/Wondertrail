// Every board has at least one solution. All equally good combinations count.
const groceries = ['Pears', 'Milk', 'Bread', 'Rice', 'Tea', 'Dates', 'Eggs', 'Apples', 'Carrots', 'Corn', 'Lentils', 'Oranges'];
function shoppingList(l) {
    const n = [6, 8, 9][l], need = l + 2, items = shuffle(groceries).slice(0, n);
    const prices = shuffle(range([9, 16, 25][l]).map(i => i + 1)).slice(0, n);
    const witness = shuffle(range(n)).slice(0, need), target = witness.reduce((v, i) => v + prices[i], 0);
    return { items, prices, target, need };
}
function makeChange() {
    const { items, prices, target, need } = shoppingList(level);
    const chosen = new Set();
    const tray = h("div", { class: "market" }), amount = h("div", { class: "balance", role: "status" }), status = h("p", { role: "status", class: "note" }), tools = h("div", { class: "tools" });
    const buttons = items.map((name, i) => btn([h("span", null, name), h("b", null,
            prices[i],
            " AED"), h("span", { class: "cartmark" }, icon('check'))], () => {
        if (chosen.has(i))
            chosen.delete(i);
        else if (chosen.size < need)
            chosen.add(i);
        else {
            status.textContent = 'Tap a selected item to remove it first.';
            return;
        }
        pop();
        draw();
    }, 'product'));
    const sum = (xs) => xs.reduce((s, i) => s + prices[i], 0);
    function hint() {
        // Choose a solution that keeps as much of the current basket as possible.
        let best = [], overlap = -1;
        for (let mask = 1; mask < 1 << items.length; mask++) {
            const pick = range(items.length).filter(i => mask & (1 << i));
            if (pick.length !== need || sum(pick) !== target)
                continue;
            const same = pick.filter(i => chosen.has(i)).length;
            if (same > overlap) {
                best = pick;
                overlap = same;
            }
        }
        const remove = [...chosen].find(i => !best.includes(i)), add = best.find(i => !chosen.has(i));
        status.textContent = remove !== undefined ? 'Try removing ' + items[remove].toLowerCase() + '.' : add !== undefined ? 'Try adding ' + items[add].toLowerCase() + '.' : 'You have the exact amount!';
    }
    function draw() {
        const total = sum([...chosen]), diff = target - total, count = chosen.size, solved = count === need && diff === 0;
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(chosen.has(i))));
        amount.replaceChildren(h("span", null,
            count,
            " / ",
            need,
            " items"), h("b", null,
            total,
            " / ",
            target,
            " AED"));
        status.textContent = solved ? [...chosen].map(i => prices[i]).join(' + ') + ' = ' + target + ' AED. Exact total!' : count === need ? 'Swap an item. You are ' + Math.abs(diff) + ' AED ' + (diff < 0 ? 'over.' : 'short.') : diff <= 0 ? 'Try removing an item to free up some money.' : diff + ' AED left for ' + (need - count) + (need - count === 1 ? ' item.' : ' items.');
        tools.replaceChildren(btn('Clear', () => { chosen.clear(); draw(); }, 'pill'), solved ? btn('Finish', () => finish('Right on budget!'), 'primary') : btn([icon('bulb'), 'Hint'], hint, 'pill'));
    }
    tray.append(...buttons);
    draw();
    const goal = 'Choose ' + need + ' items for exactly ' + target + ' AED.';
    scene([h("h2", null, goal), amount, tray, status, tools, h("small", null, "Tap an item to add or remove it. Prices are for this puzzle.")]);
    speak(goal);
}

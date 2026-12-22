// Food Truck Tycoon : prévoir les courses et le prix d'une journée, puis comparer le bénéfice au meilleur possible.
(() => {
    const TEXT = {
        fr: {
            title: 'Food Truck Tycoon', begin: 'Prépare ta journée, puis ouvre le camion.',
            pitch: 'À toi de gérer le camion ! Achète juste ce qu\'il faut, choisis ton prix et fais le meilleur bénéfice.',
            about: ['Adapter une recette au nombre de clients.', 'Acheter par paquets et choisir le prix le plus rentable.', 'Promotions en pourcentage et météo.', 'Moyenne des ventes, hausses et baisses successives : tout est à calculer.'],
            rules: ['Regarde combien de clients viendront et ce que demande la recette.', "Achète les ingrédients. S'il en manque un, tu ne peux plus servir. S'il en reste, tu perds de l'argent.", 'Quand tu peux choisir le prix, compare : moins cher attire plus de monde, mais chaque vente rapporte moins.', 'Bénéfice = argent des ventes − coût des courses.'],
            day: (i, n) => `Jour ${i} sur ${n}`, clients: 'Clients prévus', recipe: (n, food) => `Recette pour ${n} ${food}`, shop: 'Courses', price: 'Prix de vente',
            fixed: (p) => `Prix de vente : ${p}`, table: 'Clients prévus selon le prix', each: (food) => `Chaque client achète 1 ${food}.`,
            pack: (q, u, p) => `${q} ${u} pour ${p}`, deal: (d, n) => `−${d} % sur le tout dès ${n} paquets`, bought: 'Achetés', open: 'Ouvrir le camion', cost: 'Courses', hidden: 'à toi de calculer',
            weather: { rain: (p) => `Il pleut : ${p} % de clients en moins par rapport à la prévision.`, sun: (p) => `Grand soleil : ${p} % de clients en plus par rapport à la prévision.` },
            average: (list) => `Ventes des derniers jours : ${list}. On attend la moyenne.`, then: (up, down) => `Une affiche attire ${up} % de clients en plus. Puis la pluie en fait partir ${down} %.`, forecast: (n) => `Prévision : ${n} clients.`,
            result: (sold, food, profit) => `${sold} ${food} vendus, bénéfice ${profit}.`, best: (p) => `Le meilleur possible était ${p}.`, top: 'Meilleur bénéfice possible !',
            short: (item, n) => `${item} : il n'y en avait que pour ${n}.`, waste: 'Tu as acheté plus que nécessaire.', badPrice: (p) => `Le prix le plus rentable était ${p}.`, retry: 'Même journée, nouvel essai !',
            lost: 'Le camion doit fermer.', perfect: 'Gestion parfaite !', avg: (n) => `Tu as atteint ${n} % du bénéfice possible.`,
            hClients: (n) => `Tu attends ${n} clients.`, hTable: (p, n) => `Au prix de ${p}, tu aurais ${n} clients.`, hNeed: (n, list) => `Pour ${n} : ${list}.`,
            unit: { piece: '', g: 'g', ml: 'mL' },
            foods: { crepe: ['crêpe', 'crêpes'], burger: ['burger', 'burgers'], smoothie: ['smoothie', 'smoothies'], pizza: ['pizza', 'pizzas'], taco: ['taco', 'tacos'] },
            items: { egg: 'Œufs', flour: 'Farine', milk: 'Lait', bun: 'Pains', steak: 'Steaks', tomato: 'Tomates', banana: 'Bananes', berry: 'Fraises', dough: 'Pâtes', cheese: 'Fromage', tortilla: 'Galettes', chicken: 'Poulet', pepper: 'Poivrons' }
        },
        en: {
            title: 'Food Truck Tycoon', begin: 'Plan your day, then open the truck.',
            pitch: 'You run the truck! Buy exactly what you need, choose your price and make the best profit.',
            about: ['Scale a recipe to the number of customers.', 'Buy in packs and choose the most profitable price.', 'Percentage discounts and weather.', 'Average sales, increases then decreases: work it all out.'],
            rules: ['Check how many customers will come and what the recipe needs.', 'Buy the ingredients. If one runs out, you cannot serve. If some is left over, you lose money.', 'When you can choose the price, compare: cheaper brings more people, but each sale earns less.', 'Profit = money from sales − cost of shopping.'],
            day: (i, n) => `Day ${i} of ${n}`, clients: 'Expected customers', recipe: (n, food) => `Recipe for ${n} ${food}`, shop: 'Shopping', price: 'Selling price',
            fixed: (p) => `Selling price: ${p}`, table: 'Expected customers for each price', each: (food) => `Each customer buys 1 ${food}.`,
            pack: (q, u, p) => `${q} ${u} for ${p}`, deal: (d, n) => `−${d}% on all of them from ${n} packs`, bought: 'Bought', open: 'Open the truck', cost: 'Shopping', hidden: 'work it out',
            weather: { rain: (p) => `It is raining: ${p}% fewer customers than forecast.`, sun: (p) => `Bright sunshine: ${p}% more customers than forecast.` },
            average: (list) => `Sales over the last few days: ${list}. Expect the average.`, then: (up, down) => `A poster brings ${up}% more customers. Then rain drives ${down}% of them away.`, forecast: (n) => `Forecast: ${n} customers.`,
            result: (sold, food, profit) => `${sold} ${food} sold, profit ${profit}.`, best: (p) => `The best possible was ${p}.`, top: 'Best possible profit!',
            short: (item, n) => `${item}: there was only enough for ${n}.`, waste: 'You bought more than you needed.', badPrice: (p) => `The most profitable price was ${p}.`, retry: 'Same day, try again!',
            lost: 'The truck has to close.', perfect: 'Perfect management!', avg: (n) => `You reached ${n}% of the possible profit.`,
            hClients: (n) => `You expect ${n} customers.`, hTable: (p, n) => `At ${p}, you would have ${n} customers.`, hNeed: (n, list) => `For ${n}: ${list}.`,
            unit: { piece: '', g: 'g', ml: 'mL' },
            foods: { crepe: ['pancake', 'pancakes'], burger: ['burger', 'burgers'], smoothie: ['smoothie', 'smoothies'], pizza: ['pizza', 'pizzas'], taco: ['taco', 'tacos'] },
            items: { egg: 'Eggs', flour: 'Flour', milk: 'Milk', bun: 'Buns', steak: 'Patties', tomato: 'Tomatoes', banana: 'Bananas', berry: 'Strawberries', dough: 'Dough bases', cheese: 'Cheese', tortilla: 'Tortillas', chicken: 'Chicken', pepper: 'Peppers' }
        },
        es: {
            title: 'Food Truck Tycoon', begin: 'Prepara el día y abre el camión.',
            pitch: '¡Tú diriges el camión! Compra lo justo, elige el precio y consigue el mejor beneficio.',
            about: ['Adaptar una receta al número de clientes.', 'Comprar por paquetes y elegir el precio más rentable.', 'Descuentos en porcentaje y tiempo.', 'Media de ventas, subidas y bajadas sucesivas: todo por calcular.'],
            rules: ['Mira cuántos clientes vendrán y qué pide la receta.', 'Compra los ingredientes. Si falta uno, no puedes servir. Si sobra, pierdes dinero.', 'Cuando puedas elegir el precio, compara: más barato atrae a más gente, pero cada venta da menos.', 'Beneficio = dinero de las ventas − coste de la compra.'],
            day: (i, n) => `Día ${i} de ${n}`, clients: 'Clientes previstos', recipe: (n, food) => `Receta para ${n} ${food}`, shop: 'Compra', price: 'Precio de venta',
            fixed: (p) => `Precio de venta: ${p}`, table: 'Clientes previstos según el precio', each: (food) => `Cada cliente compra 1 ${food}.`,
            pack: (q, u, p) => `${q} ${u} por ${p}`, deal: (d, n) => `−${d} % en todos desde ${n} paquetes`, bought: 'Comprados', open: 'Abrir el camión', cost: 'Compra', hidden: 'calcúlalo tú',
            weather: { rain: (p) => `Llueve: ${p} % de clientes menos de lo previsto.`, sun: (p) => `Mucho sol: ${p} % de clientes más de lo previsto.` },
            average: (list) => `Ventas de los últimos días: ${list}. Se espera la media.`, then: (up, down) => `Un cartel atrae a un ${up} % más de clientes. Luego la lluvia echa a un ${down} %.`, forecast: (n) => `Previsión: ${n} clientes.`,
            result: (sold, food, profit) => `Ventas: ${sold} ${food}. Beneficio: ${profit}.`, best: (p) => `El mejor posible era ${p}.`, top: '¡El mejor beneficio posible!',
            short: (item, n) => `${item}: solo alcanzaba para ${n}.`, waste: 'Has comprado más de lo necesario.', badPrice: (p) => `El precio más rentable era ${p}.`, retry: '¡Mismo día, otro intento!',
            lost: 'El camión tiene que cerrar.', perfect: '¡Gestión perfecta!', avg: (n) => `Has logrado el ${n} % del beneficio posible.`,
            hClients: (n) => `Esperas ${n} clientes.`, hTable: (p, n) => `A ${p}, tendrías ${n} clientes.`, hNeed: (n, list) => `Para ${n}: ${list}.`,
            unit: { piece: '', g: 'g', ml: 'mL' },
            foods: { crepe: ['crepe', 'crepes'], burger: ['hamburguesa', 'hamburguesas'], smoothie: ['batido', 'batidos'], pizza: ['pizza', 'pizzas'], taco: ['taco', 'tacos'] },
            items: { egg: 'Huevos', flour: 'Harina', milk: 'Leche', bun: 'Panes', steak: 'Carnes', tomato: 'Tomates', banana: 'Plátanos', berry: 'Fresas', dough: 'Masas', cheese: 'Queso', tortilla: 'Tortillas', chicken: 'Pollo', pepper: 'Pimientos' }
        }
    };

    // Recettes : portions, puis [ingrédient, quantité, unité, paquet, prix du paquet].
    const FOODS = {
        crepe: { icon: '🥞', serves: 10, price: 3, items: [['egg', 4, 'piece', 6, 2], ['flour', 250, 'g', 500, 1], ['milk', 500, 'ml', 1000, 1.5]] },
        burger: { icon: '🍔', serves: 4, price: 5, items: [['bun', 4, 'piece', 6, 2], ['steak', 4, 'piece', 4, 6], ['tomato', 2, 'piece', 5, 2]] },
        smoothie: { icon: '🥤', serves: 6, price: 3, items: [['banana', 3, 'piece', 5, 1.5], ['berry', 300, 'g', 500, 4], ['milk', 900, 'ml', 1000, 1.5]] },
        pizza: { icon: '🍕', serves: 2, price: 7, items: [['dough', 2, 'piece', 3, 4], ['tomato', 3, 'piece', 5, 2], ['cheese', 250, 'g', 500, 5]] },
        taco: { icon: '🌮', serves: 8, price: 4, items: [['tortilla', 8, 'piece', 10, 2.5], ['chicken', 600, 'g', 500, 5], ['pepper', 2, 'piece', 3, 2]] }
    };
    const FACES = ['🧑', '👩', '👨', '👧', '👦', '👵', '👴', '🧔', '👱', '🧑‍🦱'];

    // Une étape : multiples de la recette, nombre d'ingrédients, puis options.
    const S = (times, items, more = {}) => ({ times, items, ...more });
    const LEVELS = [
        [S([2, 2], 1), S([2, 3], 2), S([3, 5], 2), S([2, 5], 3), S([4, 8], 3), S([.5, 1.5], 2), S([1.5, 3.5], 2), S([1.5, 4.5], 3), S([5, 9], 3), S([2.5, 7.5], 3)],
        [S([2, 4], 2, { packs: 1 }), S([2, 5], 3, { packs: 1 }), S([2, 5], 2, { packs: 1, prices: 3 }), S([2.5, 5.5], 3, { packs: 1 }), S([3, 6], 3, { packs: 1, prices: 3 }), S([2.5, 6.5], 2, { packs: 1, prices: 4 }), S([3, 7], 3, { packs: 1, prices: 4 }), S([3.5, 7.5], 3, { packs: 1, prices: 4 }), S([4, 9], 3, { packs: 1, prices: 4, chart: 1 }), S([4.5, 9.5], 3, { packs: 1, prices: 5, chart: 1 })],
        [S([2, 5], 2, { packs: 1, weather: 1 }), S([3, 6], 2, { packs: 1, deal: 1 }), S([3, 6], 3, { packs: 1, weather: 1 }), S([3, 6], 2, { packs: 1, deal: 1, prices: 3 }), S([3, 7], 3, { packs: 1, deal: 1, weather: 1 }), S([4, 8], 2, { packs: 1, weather: 1, prices: 3 }), S([4, 8], 3, { packs: 1, deal: 1, prices: 4 }), S([4, 9], 3, { packs: 1, weather: 1, prices: 4, chart: 1 }), S([5, 9], 3, { packs: 1, deal: 1, weather: 1, prices: 3 }), S([5, 10], 3, { packs: 1, deal: 1, weather: 1, prices: 4 })],
        [S([3, 6], 2, { packs: 1, average: 3 }), S([4, 8], 2, { packs: 1, twice: 1 }), S([4, 8], 3, { packs: 1, average: 4 }), S([4, 9], 3, { packs: 1, twice: 1, deal: 1 }), S([4, 9], 3, { packs: 1, average: 4, deal: 1 }), S([5, 10], 2, { packs: 1, twice: 1, prices: 3 }), S([5, 10], 3, { packs: 1, average: 5, deal: 1 }), S([5, 10], 3, { packs: 1, twice: 1, deal: 1, prices: 3 }), S([6, 12], 3, { packs: 1, average: 5, deal: 1 }), S([6, 12], 3, { packs: 1, twice: 1, deal: 1, prices: 5 })]
    ];
    const DAYS = 3, PASS = [.8, .75, .75, .75];

    let t, level, stage, spec, day, index, cart, price, lives, scores, busy = false;
    const $ = (id) => document.getElementById(id);
    const cents = (n) => Math.round(n * 100) / 100;
    const euro = (n) => `${Kit.number(cents(n), Number.isInteger(cents(n)) ? 0 : 2).replace('-', '−')}\u00a0€`;
    const amount = (n, unit) => `${Kit.number(Math.round(n * 100) / 100)} ${t.unit[unit]}`.trim();
    const need = (item, n) => item.q * n / day.serves;
    const packCost = (item, n) => cents(n * item.cost * (item.deal && n >= item.deal.from ? 1 - item.deal.off / 100 : 1));
    const TRUCK = `<svg viewBox="0 0 170 110" aria-hidden="true"><g stroke="#14213d" stroke-width="4" stroke-linejoin="round"><path d="M8 26h112v64H8z" fill="#e4572e"/><path d="M120 42h26l16 24v24h-42z" fill="#ffb627"/><path d="M130 50h13l10 16h-23z" fill="#bfe8ff"/><path d="M22 42h70v26H22z" fill="#fff8ea"/><path d="M14 26 22 8h70l8 18z" fill="#fff8ea"/><path d="M34 8l-6 18M52 8l-2 18M70 8l3 18" fill="none"/><circle cx="38" cy="92" r="13" fill="#4a5778"/><circle cx="134" cy="92" r="13" fill="#4a5778"/></g></svg>`;

    // Meilleur bénéfice possible, pour tous les prix et toutes les quantités utiles.
    function optimum() {
        let best = { profit: -Infinity };
        for (const p of day.prices) {
            for (let n = 1; n <= p.clients; n++) {
                const packs = day.items.map((item) => {
                    const least = Math.ceil(need(item, n) / item.pack - 1e-9);
                    // Prendre un paquet de plus peut coûter moins cher grâce à la promotion.
                    return item.deal && least < item.deal.from && packCost(item, item.deal.from) < packCost(item, least) ? item.deal.from : least;
                });
                const profit = cents(n * p.price - day.items.reduce((sum, item, i) => sum + packCost(item, packs[i]), 0));
                if (profit > best.profit) best = { profit, n, price: p.price, packs };
            }
        }
        return best;
    }

    function makeDay(previous) {
        for (;;) {
            const id = Kit.pick(Object.keys(FOODS).filter((k) => k !== previous)), food = FOODS[id];
            let base = Math.round(Kit.rand(spec.times[0] * 2, spec.times[1] * 2) / 2 * food.serves);
            const info = [];
            // Variations successives, en pourcentage, appliquées à la prévision.
            let changes = [];
            if (spec.weather) changes = [(Math.random() < .5 ? -1 : 1) * Kit.pick([10, 20, 25, 30, 50])];
            if (spec.twice) changes = [Kit.pick([10, 20, 25, 50]), -Kit.pick([10, 20, 25, 50])];
            const apply = (n) => changes.reduce((list, c) => [...list, cents(list.at(-1) * (1 + c / 100))], [n]);
            const whole = (n) => apply(n).every(Number.isInteger);
            // La prévision est un multiple qui évite les fractions de client.
            const grain = Array.from({ length: 20 }, (_, i) => i + 1).find(whole);
            if (!grain) continue;
            if (changes.length) base = Math.max(grain, Math.round(base / grain) * grain);
            const clients = apply(base).at(-1);
            if (spec.average) {
                const list = Array.from({ length: spec.average - 1 }, () => Math.max(1, base + Kit.rand(-Math.ceil(base / 3), Math.ceil(base / 3))));
                const last = base * spec.average - list.reduce((sum, n) => sum + n, 0);
                if (last < 1 || last > base * 2) continue;
                info.push(t.average(Kit.shuffle([...list, last]).join(', ')));
            }
            if (changes.length && !spec.prices) info.push(t.forecast(base));
            if (spec.weather) info.push(t.weather[changes[0] < 0 ? 'rain' : 'sun'](Math.abs(changes[0])));
            if (spec.twice) info.push(t.then(changes[0], -changes[1]));
            if (clients < 2) continue;
            const items = Kit.shuffle(food.items).slice(0, spec.items).map(([name, q, unit, pack, cost]) => ({
                name, q, unit,
                // Sans paquets, on achète par demi-recette, ou à l'unité si la quantité est impaire.
                pack: spec.packs ? pack : q % 2 ? 1 : q / 2,
                cost: spec.packs ? cost : unit !== 'piece' ? .5 : q % 2 ? .5 : q / 4
            }));
            if (spec.deal) {
                const item = Kit.pick(items);
                item.deal = { off: Kit.pick([10, 20, 25, 50]), from: Math.max(2, Math.ceil(item.q * clients / food.serves / item.pack) - Kit.rand(-1, 1)) };
            }
            if (!spec.packs && items.some((i) => i.unit === 'piece' && !Number.isInteger(i.q * clients / food.serves))) continue;
            const count = spec.prices || 1, step = food.price >= 5 ? 1 : .5, drop = Kit.pick([.12, .18, .24, .3]);
            const prices = Array.from({ length: count }, (_, i) => {
                const rank = i - Math.floor(count / 2), shown = Math.max(grain, Math.round(base * (1 - rank * drop) / grain) * grain);
                return { price: food.price + rank * step, shown, clients: apply(shown).at(-1) };
            });
            // Un prix plus haut doit toujours attirer moins de monde.
            if (prices.some((p, i) => i && p.shown >= prices[i - 1].shown)) continue;
            day = { id, icon: food.icon, serves: food.serves, items, prices, info, clients };
            day.best = optimum();
            if (day.best.profit > 1) return;
        }
    }

    function play(l, s) {
        level = l; stage = s; spec = LEVELS[l][s]; t = TEXT[Kit.lang];
        index = 0; lives = 3; scores = [];
        Kit.hearts(lives);
        next();
    }

    function next() {
        busy = false;
        makeDay(day?.id);
        cart = day.items.map(() => 0);
        price = day.prices.length === 1 ? day.prices[0] : null;
        render();
        $('board').scrollTop = 0;
    }

    function render() {
        const [one, many] = t.foods[day.id];
        const table = spec.chart
            ? `<div class="bars" role="img" aria-label="${day.prices.map((p) => `${euro(p.price)} : ${p.shown}`).join(', ')}">${day.prices.map((p) => `<div>${p.shown}<i style="height:${p.shown / Math.max(...day.prices.map((q) => q.shown)) * 44}px"></i>${euro(p.price)}</div>`).join('')}</div>`
            : `<table><tr><th scope="row">${t.price}</th>${day.prices.map((p) => `<td>${euro(p.price)}</td>`).join('')}</tr><tr><th scope="row">👥</th>${day.prices.map((p) => `<td>${p.shown}</td>`).join('')}</tr></table>`;
        const info = day.info.map((i) => `<p>${i}</p>`).join('');
        const crowd = day.prices.length > 1 ? `<h2>${t.table}</h2>${table}${info}` : `<h2>${t.clients}</h2>${info || `<p><b>👥 ${day.clients}</b></p>`}`;
        $('board').innerHTML = `<div class="day">
            <div class="scene">${TRUCK}<div class="queue" id="queue" aria-hidden="true"></div></div>
            <section class="card">${crowd}<p>${t.each(one)}</p>
                <h2>${day.icon} ${t.recipe(day.serves, many)}</h2>
                <ul class="recipe">${day.items.map((i) => `<li><b>${amount(i.q, i.unit)}</b> ${t.items[i.name].toLowerCase()}</li>`).join('')}</ul></section>
            <section class="card"><h2>${t.shop}</h2>${day.items.map((item, i) => `
                <div class="buy"><div><b>${t.items[item.name]}</b><small>${t.pack(item.pack, t.unit[item.unit], euro(item.cost)).replace('  ', ' ')}</small>
                    ${item.deal ? `<small class="deal">${t.deal(item.deal.off, item.deal.from)}</small>` : ''}</div>
                    <div class="stepper"><button data-item="${i}" data-by="-1" aria-label="− ${t.items[item.name]}">−</button><output id="n${i}"></output><button data-item="${i}" data-by="1" aria-label="+ ${t.items[item.name]}">+</button></div></div>`).join('')}
                <h2 style="margin-top:10px">${day.prices.length > 1 ? t.price : t.fixed(euro(day.prices[0].price))}</h2>
                ${day.prices.length > 1 ? `<div class="prices">${day.prices.map((p, i) => `<button data-price="${i}">${euro(p.price)}</button>`).join('')}</div>` : ''}</section></div>`;
        $('tools').innerHTML = `<span>${t.day(index + 1, DAYS)}</span><span>${t.cost} : <b id="cost"></b></span><button class="btn go" data-open>🚚 ${t.open}</button>`;
        update();
    }

    const spent = () => cents(day.items.reduce((sum, item, i) => sum + packCost(item, cart[i]), 0));
    function update() {
        // La quantité totale est affichée chez les plus jeunes ; ensuite, c'est au joueur de la calculer.
        day.items.forEach((item, i) => { $(`n${i}`).textContent = spec.packs ? cart[i] : amount(cart[i] * item.pack, item.unit); });
        document.querySelectorAll('[data-price]').forEach((b) => b.setAttribute('aria-pressed', day.prices[b.dataset.price] === price));
        $('cost').textContent = level < 2 ? euro(spent()) : t.hidden;
    }

    async function openTruck() {
        if (!price) return Kit.say(t.price, 'hint');
        busy = true;
        const possible = day.items.map((item, i) => Math.floor(cart[i] * item.pack * day.serves / item.q + 1e-9));
        const made = Math.min(...possible), sold = Math.min(made, price.clients), profit = cents(sold * price.price - spent());
        const ratio = Math.max(0, profit) / day.best.profit, ok = ratio >= PASS[level], top = profit >= day.best.profit - .001;
        // Animation du service : un visage représente plusieurs clients.
        const crowd = Math.min(12, price.clients), served = Math.round(crowd * sold / price.clients);
        $('board').scrollTop = 0;
        $('queue').innerHTML = Array.from({ length: crowd }, () => `<span>${Kit.pick(FACES)}</span>`).join('');
        const current = day, alive = () => current === day && busy && !$('play').hidden;
        for (let i = 0; i < crowd; i++) {
            await Kit.wait(Kit.calm ? 20 : 110);
            if (!alive()) return;
            const face = $('queue').children[i];
            if (i < served) { face.textContent = day.icon; Kit.sound('tap'); } else face.classList.add('gone');
        }
        const lines = [t.result(sold, t.foods[day.id][1], euro(profit))];
        if (top) lines.push(t.top);
        else {
            const weak = possible.indexOf(made);
            const target = price.price === day.best.price ? day.best.n : price.clients;
            if (made < Math.min(target, price.clients)) lines.push(t.short(t.items[day.items[weak].name], made));
            else if (price.price !== day.best.price) lines.push(t.badPrice(euro(day.best.price)));
            else lines.push(t.waste);
        }
        Kit.sound(ok ? 'good' : 'bad');
        if (!ok) {
            lives--;
            Kit.hearts(lives);
            if (lives <= 0) return Kit.lose(`${lines.join(' ')} ${t.best(euro(day.best.profit))}<br>${t.lost}`);
            scores.push(ratio);
            Kit.say(`${lines.join(' ')} ${t.retry}`, 'bad');
            $('queue').innerHTML = '';
            busy = false;
            return;
        }
        scores.push(ratio);
        if (!top) lines.push(t.best(euro(day.best.profit)));
        Kit.say(lines.join(' '), 'good');
        await Kit.wait(top ? 2300 : 4200);
        if (!alive()) return;
        index++;
        if (index === DAYS) {
            const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
            return Kit.finish({ stars: mean > .995 ? 3 : mean >= .88 ? 2 : 1, detail: mean > .995 ? t.perfect : t.avg(Math.floor(mean * 100)) });
        }
        Kit.say(t.begin);
        next();
    }

    function hint() {
        if (busy) return '';
        const target = price || day.prices[Math.floor(day.prices.length / 2)];
        const needs = day.items.map((i) => `${amount(need(i, target.clients), i.unit)} ${t.items[i.name].toLowerCase()}`).join(', ');
        const intro = day.prices.length > 1 ? t.hTable(euro(target.price), target.clients) : t.hClients(target.clients);
        return `${intro} ${t.hNeed(target.clients, needs)}`;
    }

    function buy(button) {
        const i = button.dataset.item;
        cart[i] = Math.max(0, Math.min(200, cart[i] + Number(button.dataset.by)));
        Kit.sound('tap');
        update();
    }

    // Un appui long répète l'achat.
    let hold, held = false;
    document.addEventListener('pointerdown', (e) => {
        const button = e.target.closest('[data-item]');
        held = false;
        clearInterval(hold);
        if (!button) return;
        let beats = 0;
        hold = setInterval(() => {
            if (busy || !button.isConnected) return clearInterval(hold);
            if (++beats < 4) return;
            held = true;
            buy(button);
        }, 110);
    });
    for (const type of ['pointerup', 'pointercancel', 'blur']) addEventListener(type, () => clearInterval(hold));

    document.addEventListener('click', (e) => {
        if (busy) return;
        const button = e.target.closest('button');
        if (!button) return;
        if (button.dataset.item !== undefined) {
            // Après un appui long, le clic final ne compte pas une fois de plus.
            if (!held) buy(button);
        } else if (button.dataset.price !== undefined) { price = day.prices[button.dataset.price]; Kit.sound('tap'); update(); } else if (button.dataset.open !== undefined) openTruck();
    });

    Kit.start({ id: 'food_truck', art: TRUCK, text: TEXT, lessons: LESSONS, play, stop: () => { busy = false; }, hint });
})();

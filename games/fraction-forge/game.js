// La Forge des fractions : remplir exactement un moule en choisissant et en coupant des lingots.
(() => {
    const TEXT = {
        fr: {
            title: 'La Forge des fractions',
            pitch: 'Coupe les lingots et remplis chaque moule exactement. Trop de métal déborde, pas assez et la pièce casse !',
            about: [
                'Demis, tiers et quarts, avec un moule gradué.',
                'Des fractions plus grandes que 1, sans graduations.',
                "Les lingots sont en caisse : il faut calculer. Commandes en décimaux et en pourcentages.",
                'Dénominateurs variés, commandes à calculer et aucune coupe de trop.'
            ],
            rules: [
                'Touche un lingot pour le mettre dans le moule. Touche-le encore pour le reprendre.',
                'Choisis une scie, puis un lingot : la scie ÷2 change 1/2 en deux morceaux de 1/4.',
                "Quand le moule contient exactement la bonne quantité, touche « Forger ».",
                "Pour avoir 3 étoiles, ne rate aucune pièce et n'utilise que les coupes nécessaires."
            ],
            begin: 'Remplis le moule avec la quantité demandée.',
            need: 'de lingot', mould: 'Moule', stock: 'Tes lingots', forge: 'Forger', reset: 'Recommencer', cuts: (n) => `${n} coupe${n > 1 ? 's' : ''}`,
            noCuts: "Tu n'as plus de coupe. Touche « Recommencer » pour reprendre cette pièce.", choose: 'Choisis le lingot à couper.',
            empty: 'Le moule est vide.', good: 'Pièce parfaite !', over: 'trop de métal, il y en a en trop :', under: 'pas assez, il manque :',
            order: (i) => `Commande ${i} sur 3`, lost: 'Le métal est gâché.', perfect: 'Trois pièces parfaites !',
            fails: (n) => `${n} pièce${n > 1 ? 's' : ''} ratée${n > 1 ? 's' : ''}.`, extra: (n) => `${n} coupe${n > 1 ? 's' : ''} de trop.`,
            common: 'Compte tout avec le même dénominateur :', target: 'commande', of: 'de'
        },
        en: {
            title: 'Fraction Forge',
            pitch: 'Cut the ingots and fill each mould exactly. Too much metal spills over, too little and the piece breaks!',
            about: [
                'Halves, thirds and quarters, with a marked mould.',
                'Fractions bigger than 1, with no marks to help.',
                'Ingots come in crates: you have to calculate. Orders in decimals and percentages.',
                'Mixed denominators, orders to work out and no spare cuts.'
            ],
            rules: [
                'Tap an ingot to put it in the mould. Tap it again to take it back.',
                'Pick a saw, then an ingot: the ÷2 saw turns 1/2 into two pieces of 1/4.',
                'When the mould holds exactly the right amount, tap "Forge".',
                'For 3 stars, never spoil a piece and only use the cuts you need.'
            ],
            begin: 'Fill the mould with the amount ordered.',
            need: 'of an ingot', mould: 'Mould', stock: 'Your ingots', forge: 'Forge', reset: 'Start over', cuts: (n) => `${n} cut${n === 1 ? '' : 's'}`,
            noCuts: 'No cuts left. Tap "Start over" to redo this piece.', choose: 'Choose the ingot to cut.',
            empty: 'The mould is empty.', good: 'Perfect piece!', over: 'too much metal, extra:', under: 'not enough, missing:',
            order: (i) => `Order ${i} of 3`, lost: 'The metal is wasted.', perfect: 'Three perfect pieces!',
            fails: (n) => `${n} spoiled piece${n > 1 ? 's' : ''}.`, extra: (n) => `${n} extra cut${n > 1 ? 's' : ''}.`,
            common: 'Count everything with the same denominator:', target: 'order', of: 'of'
        },
        es: {
            title: 'La Forja de fracciones',
            pitch: 'Corta los lingotes y llena cada molde exactamente. ¡Si sobra metal se derrama, si falta la pieza se rompe!',
            about: [
                'Medios, tercios y cuartos, con un molde graduado.',
                'Fracciones mayores que 1, sin marcas.',
                'Los lingotes vienen en cajas: hay que calcular. Pedidos en decimales y porcentajes.',
                'Denominadores variados, pedidos por calcular y ningún corte de más.'
            ],
            rules: [
                'Toca un lingote para ponerlo en el molde. Tócalo otra vez para recuperarlo.',
                'Elige una sierra y luego un lingote: la sierra ÷2 convierte 1/2 en dos trozos de 1/4.',
                'Cuando el molde tenga la cantidad exacta, toca «Forjar».',
                'Para 3 estrellas, no falles ninguna pieza y usa solo los cortes necesarios.'
            ],
            begin: 'Llena el molde con la cantidad pedida.',
            need: 'de lingote', mould: 'Molde', stock: 'Tus lingotes', forge: 'Forjar', reset: 'Empezar de nuevo', cuts: (n) => `${n} corte${n === 1 ? '' : 's'}`,
            noCuts: 'No quedan cortes. Toca «Empezar de nuevo» para repetir esta pieza.', choose: 'Elige el lingote que quieres cortar.',
            empty: 'El molde está vacío.', good: '¡Pieza perfecta!', over: 'demasiado metal, sobra:', under: 'no alcanza, falta:',
            order: (i) => `Pedido ${i} de 3`, lost: 'El metal se ha echado a perder.', perfect: '¡Tres piezas perfectas!',
            fails: (n) => `${n} pieza${n > 1 ? 's' : ''} fallida${n > 1 ? 's' : ''}.`, extra: (n) => `${n} corte${n > 1 ? 's' : ''} de más.`,
            common: 'Cuenta todo con el mismo denominador:', target: 'pedido', of: 'de'
        }
    };

    // --- Fractions exactes ---
    const fr = (n, d = 1) => { const g = Kit.gcd(n, d) || 1; return { n: n / g, d: d / g }; };
    const add = (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
    const sub = (a, b) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
    const mul = (a, b) => fr(a.n * b.n, a.d * b.d);
    const val = (a) => a.n / a.d;
    const same = (a, b) => a.n === b.n && a.d === b.d;
    const total = (list) => list.reduce(add, fr(0));
    const lcm = (a, b) => a * b / Kit.gcd(a, b);
    const show = (a) => Kit.fraction(a.n, a.d);

    // Une étape : lingots possibles, scies, coupes nécessaires, lingots entiers utilisés, intrus, maximum, plus grand dénominateur, écritures.
    const S = (from, saws, cuts, whole, extra, max, den, styles = ['frac']) => ({ from, saws, cuts, whole, extra, max, den, styles });
    const LEVELS = [
        {
            visible: true, grid: true, spare: 1, stages: [
                S(['1/2', '1/4', '1/4', '1/3'], [], 0, 2, 1, 1, 4),
                S(['1/2', '1/4', '1/3', '1/6'], [], 0, 2, 2, 1, 6),
                S(['1', '1/2', '1/3'], [2, 4], 1, 0, 1, 1, 8),
                S(['1', '1/2'], [2, 3], 1, 0, 1, 1, 6),
                S(['1', '1/2', '1/4'], [2, 3], 1, 1, 1, 1, 8),
                S(['1', '1/2', '1/3'], [2, 3], 1, 1, 1, 1, 6),
                S(['1', '1/2'], [2, 4], 1, 1, 1, 1, 8),
                S(['1', '1/2', '1/4'], [2, 3], 1, 1, 2, 1, 8),
                S(['1', '1/5', '2/5'], [2, 5], 1, 1, 1, 1, 10),
                S(['1', '1/2', '1/3', '1/4'], [2, 3], 2, 0, 1, 1, 12)
            ]
        },
        {
            visible: true, grid: false, spare: 1, stages: [
                S(['1', '1/2', '3/4', '1/4'], [2], 1, 1, 1, 2, 8),
                S(['1', '1/2', '1/3', '2/3'], [2], 1, 1, 1, 2, 6),
                S(['1', '1/2', '3/4', '1/4'], [2, 3], 1, 2, 1, 2.5, 8, ['frac', 'mixed']),
                S(['1', '2/5', '1/5', '1/2'], [2, 5], 1, 1, 2, 2, 10, ['frac', 'mixed']),
                S(['1', '1/2', '3/4', '2/3'], [2, 3], 2, 1, 1, 2, 12, ['mixed']),
                S(['1', '3/8', '1/4', '1/2'], [2, 3], 1, 2, 2, 2, 8, ['mixed', 'frac']),
                S(['1', '3/2', '1/3', '5/6'], [2, 3], 1, 2, 1, 3, 12, ['mixed']),
                S(['1', '3/5', '1/2', '3/10'], [2, 5], 1, 2, 2, 2.5, 10, ['dec', 'frac']),
                S(['1', '3/4', '5/4', '1/2'], [2, 3, 5], 2, 1, 1, 2.5, 12, ['mixed', 'frac']),
                S(['1', '3/2', '2/3', '3/4', '1/6'], [2, 3], 2, 1, 2, 3, 12, ['mixed'])
            ]
        },
        {
            visible: false, grid: false, spare: 1, stages: [
                S(['1/2', '1/3', '1/4', '1/6'], [2], 0, 3, 2, 2, 12),
                S(['1/2', '3/4', '1/5', '3/10'], [2], 1, 1, 2, 2, 20, ['dec']),
                S(['1/2', '2/3', '3/4', '5/6'], [2, 3], 1, 1, 2, 2, 12),
                S(['1', '1/2', '1/4', '2/5'], [2, 5], 1, 1, 2, 1, 20, ['pct']),
                S(['1', '2/3', '3/4', '1/2'], [2, 3], 2, 1, 1, 2, 12, ['frac', 'mixed']),
                S(['3/2', '4/5', '1/2', '1/10'], [2, 4], 1, 2, 2, 2.5, 20, ['dec', 'pct']),
                S(['5/3', '1/2', '5/6', '1/4'], [2, 3], 1, 2, 2, 3, 24, ['mixed']),
                S(['1', '3/8', '3/4', '1/2'], [2, 3], 2, 1, 2, 2, 16, ['frac', 'mixed']),
                S(['6/5', '3/4', '1/2', '3/10'], [2, 3], 2, 1, 2, 2, 20, ['dec', 'pct']),
                S(['3/2', '5/6', '2/3', '3/4', '1/3'], [2, 3], 2, 2, 2, 3, 24, ['mixed', 'diff'])
            ]
        },
        {
            visible: false, grid: false, spare: 0, stages: [
                S(['1/2', '2/3', '3/5', '1/4'], [2, 3], 1, 1, 2, 2, 30),
                S(['3/4', '5/6', '2/3', '1/2'], [2, 5], 1, 2, 2, 3, 30, ['diff']),
                S(['3/7', '1/2', '5/7', '3/14'], [2, 3], 1, 2, 2, 2, 28),
                S(['4/5', '2/3', '7/10', '1/6'], [2, 4], 2, 1, 2, 2, 30, ['diff', 'frac']),
                S(['3/4', '5/6', '7/8', '2/3'], [2, 3], 2, 2, 1, 3, 48, ['of', 'diff']),
                S(['4/3', '3/5', '5/6', '1/2'], [2, 3, 4], 2, 1, 2, 3, 60, ['frac', 'mixed']),
                S(['9/8', '3/4', '2/3', '5/12'], [3, 5], 2, 1, 2, 3, 60, ['of', 'mixed']),
                S(['6/5', '7/10', '3/4', '1/8'], [2, 3], 2, 2, 2, 3, 40, ['dec', 'pct', 'diff']),
                S(['8/9', '5/6', '2/3', '1/2'], [2, 4], 2, 2, 2, 3, 72, ['frac', 'diff']),
                S(['9/7', '3/2', '5/6', '4/3', '3/4'], [2, 3, 5], 3, 1, 1, 4, 84, ['of', 'diff', 'mixed'])
            ]
        }
    ];

    // Nombre minimal de coupes pour atteindre exactement la cible.
    function solve(pieces, target, saws, limit) {
        let states = [pieces];
        for (let depth = 0; depth <= limit; depth++) {
            const next = new Map();
            for (const list of states) {
                if (reaches(list, target)) return depth;
                if (depth === limit) continue;
                list.forEach((p, i) => saws.forEach((k) => {
                    const cut = [...list.slice(0, i), ...list.slice(i + 1), ...Array(k).fill(fr(p.n, p.d * k))];
                    next.set(cut.map((c) => `${c.n}/${c.d}`).sort().join(), cut);
                }));
            }
            states = [...next.values()];
        }
        return Infinity;
    }
    function reaches(list, target) {
        const unit = [...list, target].reduce((d, p) => lcm(d, p.d), 1), goal = target.n * unit / target.d;
        const sums = new Set([0]);
        for (const p of list) {
            const v = p.n * unit / p.d;
            for (const s of [...sums]) if (s + v <= goal) sums.add(s + v);
        }
        return sums.has(goal);
    }

    // Écritures possibles de la commande ; null si l'écriture ne convient pas à la valeur.
    const WRITE = {
        frac: (a) => (a.d > 1 ? show(a) : null),
        mixed: (a) => (a.d > 1 && a.n > a.d ? `${Math.floor(val(a))} + ${show(fr(a.n % a.d, a.d))}` : null),
        dec: (a) => (100 % a.d === 0 ? Kit.number(val(a)) : null),
        pct: (a) => (100 % a.d === 0 ? `${100 * val(a)} %` : null),
        diff: (a) => {
            if (a.d === 1) return null;
            const top = Math.floor(val(a)) + 1 + (val(a) < 1 && Math.random() < .5 ? 1 : 0);
            return `${top} − ${show(sub(fr(top), a))}`;
        },
        of: (a, t) => {
            const options = [[2, 3], [3, 4], [2, 5], [3, 5], [5, 6]].map(([n, d]) => [fr(n, d), mul(a, fr(d, n))]).filter(([, other]) => other.d <= 12 && other.d > 1 && other.n <= 12);
            if (!options.length) return null;
            const [part, other] = Kit.pick(options);
            return `${show(part)} ${t.of} ${show(other)}`;
        }
    };

    function makeOrder(level, stage, t, previous) {
        const cfg = LEVELS[level], spec = cfg.stages[stage];
        const read = (text) => { const [n, d = 1] = text.split('/').map(Number); return fr(n, d); };
        for (let tries = 0; tries < 3000; tries++) {
            const bag = Kit.shuffle([...spec.from, ...spec.from]).map(read);
            const pieces = bag.slice(0, spec.cuts + spec.whole + spec.extra);
            const used = [];
            for (let i = 0; i < spec.cuts; i++) {
                const k = Kit.pick(spec.saws);
                for (let j = Kit.rand(1, k - 1); j > 0; j--) used.push(fr(pieces[i].n, pieces[i].d * k));
            }
            used.push(...pieces.slice(spec.cuts, spec.cuts + spec.whole));
            const target = total(used);
            if (val(target) > spec.max || target.d > spec.den || val(target) < .2 || previous.some((p) => same(p, target))) continue;
            const label = WRITE[Kit.pick(spec.styles)](target, t);
            if (!label || solve(pieces, target, spec.saws, spec.cuts) !== spec.cuts) continue;
            return { target, label, pieces: Kit.shuffle(pieces), par: spec.cuts };
        }
        throw new Error(`Aucune commande trouvée pour ${level}/${stage}`);
    }

    const ITEMS = [
        '<path class="metal" d="M50 4 62 18v44H38V18z"/><path class="metal" d="M24 62h52v9H24z"/><path class="metal" d="M44 71h12v18H44z"/><circle class="metal" cx="50" cy="92" r="6"/>',
        '<path class="metal" fill-rule="evenodd" d="M28 28a22 22 0 1 1 28 21v45h-12v-8H32V74h12V62h-8V50A22 22 0 0 1 28 28zm22-9a9 9 0 1 0 .1 0z"/>',
        '<path class="metal" d="M50 6 88 18v28c0 24-16 40-38 48C28 86 12 70 12 46V18z"/><path d="M50 20v58M26 42h48" fill="none"/>',
        '<path class="metal" d="M12 78 8 28l22 20 20-34 20 34 22-20-4 50z"/><path class="metal" d="M12 82h76v10H12z"/>',
        '<path class="metal" d="M22 92C6 60 8 8 50 8s44 52 28 84H62c14-30 12-62-12-62S24 62 38 92z"/>',
        '<path class="metal" d="M44 18h12v76H44z"/><path class="metal" d="M56 12c24-6 36 8 36 24S78 62 56 52z"/><path class="metal" d="M44 22H28v22h16z"/>'
    ];

    const itemSvg = (shape) => `<svg viewBox="-2 -2 104 104" aria-hidden="true"><g stroke="#14213d" stroke-width="4" stroke-linejoin="round">${shape}</g></svg>`;

    let t, cfg, spec, level, stage, round, order, stock, mould, saw, cutsLeft, lives, fails, extra, items, targets, busy = false;
    const $ = (id) => document.getElementById(id);

    function play(l, s) {
        level = l; stage = s; t = TEXT[Kit.lang]; cfg = LEVELS[l]; spec = cfg.stages[s];
        round = 0; lives = 3; fails = 0; extra = 0; targets = [];
        items = Kit.shuffle(ITEMS);
        Kit.hearts(lives);
        nextOrder();
    }

    function nextOrder() {
        busy = false;
        order = makeOrder(level, stage, t, targets);
        targets.push(order.target);
        resetOrder();
    }

    function resetOrder() {
        stock = [...order.pieces];
        mould = [];
        saw = 0;
        cutsLeft = order.par ? order.par + cfg.spare : 0;
        render();
    }

    function render(done = false) {
        const board = $('board');
        const room = Math.min(board.clientWidth - 40, 760);
        const unit = room / Math.max(1, val(order.target) * 1.3, ...order.pieces.map(val));
        board.className = saw ? 'sawing' : '';
        const label = (p, width) => (width > 26 ? show(p) : '');
        const mouldHtml = cfg.visible
            ? `<div class="mould" style="width:${Math.max(val(order.target), val(total(mould))) * unit}px">
                <div class="slot" style="width:${val(order.target) * unit}px"></div>
                <div class="poured">${mould.map((p, i) => `<button data-mould="${i}" style="width:${val(p) * unit}px" aria-label="${p.n}/${p.d}">${label(p, val(p) * unit)}</button>`).join('')}</div>
                <div class="edge" style="width:${val(order.target) * unit + 10}px">${cfg.grid ? ticks(unit) : ''}</div></div>`
            : `<div class="mould closed">${mould.map((p, i) => crate(p, `data-mould="${i}"`)).join('')}</div>`;
        const pieceHtml = (p, i) => (cfg.visible
            ? `<button class="ingot" data-stock="${i}"><i style="width:${val(p) * unit}px"></i>${show(p)}</button>`
            : crate(p, `data-stock="${i}"`));
        board.innerHTML = `
            <div class="order ${done ? 'done' : ''}">
                ${itemSvg(items[round])}
                <div class="card"><small>${t.order(round + 1)}</small><b class="amount">${order.label}</b><small>${t.need}</small></div>
            </div>
            <div class="mould-row"><p class="zone-title">${t.mould}</p>${mouldHtml}</div>
            <div><p class="zone-title">${t.stock}</p><div class="stock">${stock.map(pieceHtml).join('')}</div></div>`;
        $('tools').innerHTML = `${spec.saws.length && order.par ? `<div class="saws">${spec.saws.map((k) =>
            `<button class="btn saw" data-saw="${k}" aria-pressed="${saw === k}">🪚 ÷${k}</button>`).join('')}<span class="left">${t.cuts(cutsLeft)}</span></div>` : ''}
            <button class="btn" data-do="reset" style="color:var(--ink)">${t.reset}</button>
            <button class="btn go" data-do="forge">🔥 ${t.forge}</button>`;
    }

    const crate = (p, attr) => `<button class="ingot crate" ${attr}>${show(p)}</button>`;

    // Graduations du niveau Explorateur : une marque par part du dénominateur commun.
    function ticks(unit) {
        const d = order.target.d, marks = [];
        for (let i = 1; i / d < val(order.target) - 1e-9; i++) marks.push(`<i style="left:${i / d * unit}px"></i>`);
        return marks.join('');
    }

    async function forge() {
        if (!mould.length) return Kit.say(t.empty, 'hint');
        const sum = total(mould);
        const text = mould.length > 1 ? `${mould.map(show).join(' + ')} = ${show(sum)}` : show(sum);
        if (same(sum, order.target)) {
            busy = true;
            const used = (order.par ? order.par + cfg.spare : 0) - cutsLeft;
            extra += Math.max(0, used - order.par);
            Kit.sound('good');
            Kit.say(`${t.good} ${text}`, 'good');
            render(true);
            const current = order;
            await Kit.wait(1700);
            if (current !== order || $('play').hidden || !busy) return;
            round++;
            if (round === 3) return end();
            Kit.say(t.begin);
            return nextOrder();
        }
        fails++;
        lives--;
        Kit.hearts(lives);
        Kit.sound('bad');
        const over = val(sum) > val(order.target);
        const why = `${text} : ${over ? t.over : t.under} ${show(over ? sub(sum, order.target) : sub(order.target, sum))}`;
        if (lives <= 0) return Kit.lose(`${t.lost}<br>${why}`);
        Kit.say(why, 'bad');
        $('board').querySelector('.mould').classList.add('shake');
    }

    function end() {
        busy = false;
        const stars = fails === 0 && extra === 0 ? 3 : fails <= 1 ? 2 : 1;
        const parts = [];
        if (fails) parts.push(t.fails(fails));
        if (extra) parts.push(t.extra(extra));
        Kit.finish({ stars, detail: parts.join(' ') || t.perfect });
    }

    // L'indice réécrit la commande et les lingots avec un dénominateur commun.
    function hint() {
        if (busy) return '';
        const pieces = [...new Map([...stock, ...mould].map((p) => [`${p.n}/${p.d}`, p])).values()];
        const unit = [...pieces, order.target].reduce((d, p) => lcm(d, p.d), 1);
        const same = (p) => `${show(p)} = ${Kit.fraction(p.n * unit / p.d, unit)}`;
        return `${t.common} ${t.target} ${Kit.fraction(order.target.n * unit / order.target.d, unit)} ; ${pieces.filter((p) => p.d !== unit).map(same).join(', ')}`;
    }

    document.addEventListener('click', (e) => {
        if (busy) return;
        const button = e.target.closest('button');
        if (!button) return;
        const { stock: from, mould: back, saw: tool, do: action } = button.dataset;
        if (tool) {
            if (!cutsLeft) return Kit.say(t.noCuts, 'hint');
            saw = saw === Number(tool) ? 0 : Number(tool);
            Kit.sound('tap');
            if (saw) Kit.say(t.choose);
            render();
        } else if (from !== undefined) {
            const piece = stock[from];
            if (saw) {
                stock.splice(from, 1, ...Array(saw).fill(fr(piece.n, piece.d * saw)));
                Kit.say(`${show(piece)} ÷ ${saw} = ${show(fr(piece.n, piece.d * saw))}`);
                saw = 0;
                cutsLeft--;
                Kit.sound('hit');
            } else {
                stock.splice(from, 1);
                mould.push(piece);
                Kit.sound('tap');
            }
            render();
        } else if (back !== undefined) {
            stock.push(...mould.splice(back, 1));
            Kit.sound('tap');
            render();
        } else if (action === 'reset') { Kit.say(t.begin); resetOrder(); } else if (action === 'forge') forge();
    });
    addEventListener('resize', () => { if (order && !busy && !$('play').hidden) render(); });

    Kit.start({ id: 'fraction_forge', art: [2, 0, 3].map((i) => itemSvg(ITEMS[i])).join(''), text: TEXT, lessons: LESSONS, play, stop: () => { busy = false; }, hint });
})();

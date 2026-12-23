// La Balance du dragon : trouver le poids d'un œuf en faisant la même chose des deux côtés.
// Un côté vaut m × (a œufs + b). Un b négatif est dessiné comme un ballon qui tire vers le haut.
(() => {
    const TEXT = {
        fr: {
            title: 'La Balance du dragon', begin: "Combien pèse l'œuf ?",
            pitch: "La balance est en équilibre. Découvre le poids de l'œuf mystère pour le faire éclore !",
            about: [
                "Trouve le nombre caché dans l'égalité.",
                'Plusieurs œufs identiques : allège les deux plateaux.',
                "Des œufs des deux côtés, et des poids à virgule. L'œuf s'appelle maintenant x.",
                'Ballons négatifs et sacs à ouvrir : de vraies équations.'
            ],
            rules: [
                'Les deux plateaux pèsent toujours la même chose, et tous les œufs ont le même poids.',
                "Quand tu connais le poids de l'œuf, écris-le et touche « 🥚 = ».",
                "Si tu as des boutons d'action, écris un nombre puis choisis l'action : elle s'applique aux deux côtés.",
                'Un ballon marqué −5 allège son plateau de 5.'
            ],
            both: 'Des deux côtés :', eggs: 'œufs', open: 'Ouvrir les sacs', type: "Écris d'abord un nombre.",
            wrong: (l, r) => `Avec ce poids, un côté pèserait ${l} et l'autre ${r}.`,
            noEggs: "Il n'y a pas assez d'œufs des deux côtés.", noWeight: 'Un des plateaux ne contient pas assez de poids.',
            noShare: (n) => `On ne peut pas tout partager en ${n} parts entières.`, sacks: "Ouvre ou partage d'abord les sacs.", tooMuch: 'Ce nombre est trop grand.',
            hatch: (x) => `L'œuf pèse ${x} : il éclot !`, count: (i, n) => `Œuf ${i} sur ${n}`, lost: "L'œuf est resté fermé.", answer: (x) => `Il pesait ${x}.`,
            perfect: 'Tous les dragons sont nés du premier coup !', errors: (n) => `${n} erreur${n > 1 ? 's' : ''}.`,
            hBoth: "Il y a des œufs des deux côtés. Enlèves-en autant à gauche qu'à droite, pour n'en garder que d'un côté.",
            hWeight: (b) => `Un poids de ${b} accompagne les œufs. Que reste-t-il de l'autre côté si tu l'enlèves des deux côtés ?`,
            hBalloon: (b) => `Le ballon enlève ${b}. Ajoute ${b} des deux côtés pour l'annuler.`,
            hShare: (a, d) => `${a} œufs identiques pèsent ${d} en tout. Partage en ${a}.`,
            hSack: (m) => `Il y a ${m} sacs identiques. Partage les deux côtés en ${m}, ou ouvre les sacs.`, hDone: "L'œuf est seul : lis son poids sur l'autre plateau.",
            hSum: 'Additionne d\'abord tous les poids posés ensemble.'
        },
        en: {
            title: 'Dragon Scales', begin: 'How much does the egg weigh?',
            pitch: 'The scales are balanced. Work out the weight of the mystery egg to make it hatch!',
            about: [
                'Find the number hidden in the equality.',
                'Several identical eggs: lighten both pans.',
                'Eggs on both sides, and decimal weights. The egg is now called x.',
                'Negative balloons and sacks to open: real equations.'
            ],
            rules: [
                'Both pans always weigh the same, and all eggs have the same weight.',
                'When you know the weight of the egg, type it and tap "🥚 =".',
                'If you have action buttons, type a number and choose the action: it applies to both sides.',
                'A balloon marked −5 makes its pan 5 lighter.'
            ],
            both: 'On both sides:', eggs: 'eggs', open: 'Open the sacks', type: 'Type a number first.',
            wrong: (l, r) => `With that weight, one side would weigh ${l} and the other ${r}.`,
            noEggs: 'There are not enough eggs on both sides.', noWeight: 'One of the pans does not hold enough weight.',
            noShare: (n) => `You cannot share everything into ${n} whole parts.`, sacks: 'Open or share the sacks first.', tooMuch: 'That number is too big.',
            hatch: (x) => `The egg weighs ${x}: it hatches!`, count: (i, n) => `Egg ${i} of ${n}`, lost: 'The egg stayed shut.', answer: (x) => `It weighed ${x}.`,
            perfect: 'Every dragon hatched first time!', errors: (n) => `${n} mistake${n > 1 ? 's' : ''}.`,
            hBoth: 'There are eggs on both sides. Remove the same number from each, so that only one side has any.',
            hWeight: (b) => `A weight of ${b} sits with the eggs. What is left on the other side if you remove it from both?`,
            hBalloon: (b) => `The balloon takes away ${b}. Add ${b} to both sides to cancel it.`,
            hShare: (a, d) => `${a} identical eggs weigh ${d} in total. Share by ${a}.`,
            hSack: (m) => `There are ${m} identical sacks. Share both sides by ${m}, or open the sacks.`, hDone: 'The egg is alone: read its weight on the other pan.',
            hSum: 'First add up all the weights sitting together.'
        },
        es: {
            title: 'La Balanza del dragón', begin: '¿Cuánto pesa el huevo?',
            pitch: 'La balanza está en equilibrio. ¡Descubre el peso del huevo misterioso para que nazca el dragón!',
            about: [
                'Encuentra el número escondido en la igualdad.',
                'Varios huevos idénticos: aligera los dos platos.',
                'Huevos en ambos lados y pesos con decimales. Ahora el huevo se llama x.',
                'Globos negativos y sacos por abrir: ecuaciones de verdad.'
            ],
            rules: [
                'Los dos platos pesan siempre lo mismo y todos los huevos pesan igual.',
                'Cuando sepas el peso del huevo, escríbelo y toca «🥚 =».',
                'Si tienes botones de acción, escribe un número y elige la acción: se aplica a los dos lados.',
                'Un globo marcado −5 aligera su plato en 5.'
            ],
            both: 'En los dos lados:', eggs: 'huevos', open: 'Abrir los sacos', type: 'Escribe primero un número.',
            wrong: (l, r) => `Con ese peso, un lado pesaría ${l} y el otro ${r}.`,
            noEggs: 'No hay suficientes huevos en los dos lados.', noWeight: 'Uno de los platos no tiene suficiente peso.',
            noShare: (n) => `No se puede repartir todo en ${n} partes enteras.`, sacks: 'Primero abre o reparte los sacos.', tooMuch: 'Ese número es demasiado grande.',
            hatch: (x) => `El huevo pesa ${x}: ¡nace el dragón!`, count: (i, n) => `Huevo ${i} de ${n}`, lost: 'El huevo sigue cerrado.', answer: (x) => `Pesaba ${x}.`,
            perfect: '¡Todos los dragones han nacido a la primera!', errors: (n) => `${n} error${n > 1 ? 'es' : ''}.`,
            hBoth: 'Hay huevos en los dos lados. Quita los mismos de cada lado para dejarlos solo en uno.',
            hWeight: (b) => `Un peso de ${b} acompaña a los huevos. ¿Qué queda al otro lado si lo quitas de los dos?`,
            hBalloon: (b) => `El globo quita ${b}. Suma ${b} en los dos lados para anularlo.`,
            hShare: (a, d) => `${a} huevos idénticos pesan ${d} en total. Reparte entre ${a}.`,
            hSack: (m) => `Hay ${m} sacos idénticos. Reparte los dos lados entre ${m} o abre los sacos.`, hDone: 'El huevo está solo: lee su peso en el otro plato.',
            hSum: 'Primero suma todos los pesos que están juntos.'
        }
    };

    // Une étape : œufs à gauche, poids à gauche, œufs à droite, poids de l'œuf, options.
    const S = (a, b, c, x, more = {}) => ({ a, b, c, x, step: 1, ...more });
    const LEVELS = [
        [
            S([1, 1], [2, 9], [0, 0], [2, 10]), S([2, 3], [0, 0], [0, 0], [2, 10]), S([1, 1], [10, 40], [0, 0], [5, 40]),
            S([3, 6], [0, 0], [0, 0], [3, 10]), S([2, 2], [1, 10], [0, 0], [2, 10]), S([1, 1], [15, 60], [0, 0], [10, 80], { split: true }),
            S([2, 5], [1, 10], [0, 0], [2, 10]), S([6, 9], [0, 0], [0, 0], [4, 10]), S([3, 5], [5, 20], [0, 0], [3, 10], { split: true }), S([2, 3], [1, 9], [1, 1], [2, 10])
        ],
        [
            S([2, 4], [2, 15], [0, 0], [3, 12]), S([3, 6], [5, 30], [0, 0], [4, 12]), S([2, 3], [1, 10], [1, 1], [3, 12]),
            S([4, 8], [10, 50], [0, 0], [5, 15]), S([3, 5], [2, 20], [1, 2], [3, 12]), S([2, 5], [12, 60], [0, 0], [11, 25]),
            S([4, 7], [3, 25], [1, 3], [4, 15]), S([2, 4], [1, 9], [0, 0], [1, 9], { step: .5 }), S([5, 9], [10, 60], [2, 4], [5, 20]), S([4, 6], [2, 20], [1, 3], [1, 12], { step: .5 })
        ],
        [
            S([3, 6], [3, 30], [1, 2], [5, 20]), S([3, 6], [2, 20], [1, 2], [1, 10], { step: .5 }), S([5, 9], [10, 60], [2, 4], [8, 30]),
            S([4, 8], [1, 15], [1, 3], [1, 8], { step: .25 }), S([2, 5], [1, 9], [0, 0], [2, 9], { sacks: true }), S([6, 9], [20, 90], [2, 5], [10, 40]),
            S([2, 4], [2, 12], [0, 0], [1, 9], { sacks: true, step: .5 }), S([5, 9], [2, 20], [1, 4], [1, 6], { step: .2 }), S([3, 6], [2, 12], [0, 0], [5, 20], { sacks: true }), S([6, 9], [5, 40], [2, 5], [1, 15], { step: .25 })
        ],
        [
            S([2, 6], [-20, -3], [0, 0], [4, 15]), S([3, 7], [-15, -2], [1, 2], [3, 14]), S([2, 6], [2, 15], [0, 0], [-9, -2]),
            S([3, 8], [-20, 20], [1, 2], [-10, 10]), S([2, 5], [-9, 9], [0, 0], [-8, 12], { sacks: true }), S([4, 9], [-30, 30], [1, 3], [-12, 12]),
            S([3, 8], [-15, 15], [1, 2], [-6, 6], { step: .5 }), S([3, 6], [-9, 9], [1, 2], [-8, 12], { sacks: true }), S([5, 9], [-40, 40], [2, 4], [-9, 9], { step: .5 }), S([4, 8], [-12, 12], [1, 3], [-10, 10], { sacks: true })
        ]
    ];
    const COUNT = 4;

    const round = (n) => Math.round(n * 1000) / 1000;
    const num = (n) => Kit.number(round(n)).replace('-', '−');
    const weigh = (s, x) => round(s.m * (s.a * x + s.b));
    const sign = () => (level < 2 ? '🥚' : '<i>x</i>');

    let t, level, stage, spec, sides, x, index, lives, errors, busy = false;
    const $ = (id) => document.getElementById(id);
    const EGG = (extra = '') => `<svg class="egg ${extra}" viewBox="0 0 60 76" aria-hidden="true"><path d="M30 3c15 0 26 24 26 42 0 17-11 28-26 28S4 62 4 45C4 27 15 3 30 3z" fill="#7fd1ae" stroke="#14213d" stroke-width="4"/><g fill="#3f9d78"><circle cx="21" cy="30" r="5"/><circle cx="40" cy="41" r="6"/><circle cx="23" cy="56" r="4"/></g></svg>`;
    const DRAGON = `<svg class="egg hatched" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#14213d" stroke-width="4" stroke-linejoin="round"><path d="M22 52 2 34l4 30zM78 52l20-18-4 30z" fill="#ffb627"/><path d="M50 14c20 0 30 14 30 32S68 86 50 86 20 66 20 46s10-32 30-32z" fill="#7fd1ae"/><path d="M34 18 28 2l14 11zM66 18l6-16-14 11z" fill="#fff8ea"/><circle cx="39" cy="40" r="8" fill="#fff"/><circle cx="61" cy="40" r="8" fill="#fff"/><path d="M12 70l12 10 10-10 11 11 10-11 11 11 10-11 12 9c-4 16-20 19-38 19S16 88 12 70z" fill="#fff8ea"/></g><circle cx="41" cy="41" r="4"/><circle cx="59" cy="41" r="4"/><path d="M42 57q8 7 16 0" fill="none" stroke="#14213d" stroke-width="4"/></svg>`;

    function makeSides(l, s) {
        const cfg = LEVELS[l][s];
        for (;;) {
            const pickX = Kit.rand(cfg.x[0] / cfg.step, cfg.x[1] / cfg.step) * cfg.step;
            const a = Kit.rand(...cfg.a), b = Kit.rand(...cfg.b), c = Kit.rand(...cfg.c);
            if (cfg.step < 1 && Number.isInteger(round(pickX))) continue;
            if (l === 3 && (b === 0 || pickX === 0)) continue;
            const left = cfg.sacks ? { m: a, a: 1, b } : { m: 1, a, b };
            if (left.m * left.a <= c) continue;
            const d = round(weigh(left, pickX) - c * pickX);
            if (l < 3 && d < 0) continue;
            const right = { m: 1, a: c, b: d };
            if (cfg.split && d > 4) right.parts = [Kit.rand(1, d - 1)];
            return { x: round(pickX), sides: Math.random() < .5 ? [left, right] : [right, left] };
        }
    }

    function play(l, s) {
        level = l; stage = s; spec = LEVELS[l][s]; t = TEXT[Kit.lang];
        index = 0; lives = 3; errors = 0; busy = false;
        Kit.hearts(lives);
        const ops = [];
        if (level > 0) {
            ops.push(['sub', '−'], ['sube', `− 🥚`], ['div', '÷']);
            if (level === 3) ops.splice(1, 0, ['add', '+']);
            if (spec.sacks) ops.push(['open', t.open]);
        }
        $('tools').innerHTML = `<div class="side"><div class="pad-out" id="pad-out">?</div>
            ${ops.length ? `<p>${t.both}</p><div class="ops">${ops.map(([op, label]) => `<button class="btn" data-op="${op}">${label}</button>`).join('')}</div>` : ''}
            <button class="btn go" data-op="answer">🥚 =</button></div>${Kit.pad.html([level > 2 ? '±' : '', level > 0 ? ',' : ''].filter(Boolean))}`;
        next();
    }

    function next() {
        busy = false;
        ({ x, sides } = makeSides(level, stage));
        Kit.pad.clear();
        render();
    }

    function expression(s) {
        const eggs = s.a === 0 ? '' : s.a === 1 ? sign() : level < 2 ? `${s.a} × 🥚` : `${s.a}${sign()}`;
        const parts = s.parts ? [s.parts[0], round(s.b - s.parts[0])] : [s.b];
        let text = eggs;
        for (const p of parts) if (p || !text) text += text ? ` ${p < 0 ? '−' : '+'} ${num(Math.abs(p))}` : num(p);
        return s.m > 1 ? `${s.m}${level < 2 ? ' × ' : ''}(${text})` : text;
    }

    function pan(s) {
        const things = (parts) => Array(s.a).fill(EGG()).join('') + parts.filter(Boolean).map((p) => `<span class="weight ${p < 0 ? 'balloon' : ''}">${num(p)}</span>`).join('');
        const parts = s.parts ? [s.parts[0], s.b - s.parts[0]] : [s.b];
        return s.m > 1 ? Array(s.m).fill(`<span class="sack">${things(parts)}</span>`).join('') : things(parts);
    }

    function render(tilt = '', hatched = false) {
        $('board').innerHTML = `<div class="equation"><small>${t.count(index + 1, COUNT)}</small>${expression(sides[0])} = ${expression(sides[1])}</div>
            <div class="scale ${tilt}">
                <svg class="beam" viewBox="0 0 400 64" aria-hidden="true"><g stroke="#14213d" stroke-width="4" stroke-linejoin="round">
                    <path d="M192 14h16l6 38h-28z" fill="#c9ccd6"/><path d="M140 52h120v10H140z" fill="#ffb627"/>
                    <g class="arm"><path d="M50 9h300v10H50z" fill="#ffb627"/></g><circle cx="200" cy="14" r="10" fill="#fff8ea"/></g></svg>
                <div class="pan left">${hatched ? DRAGON : pan(sides[0])}</div><div class="pan right">${hatched ? `<span class="weight">${num(x)}</span>` : pan(sides[1])}</div></div>`;
    }

    function refuse(text) { errors++; Kit.sound('bad'); Kit.say(text, 'bad'); }

    async function answer(value) {
        const [l, r] = sides.map((s) => weigh(s, value));
        if (value === x) {
            busy = true;
            Kit.sound('good');
            Kit.say(t.hatch(num(x)), 'good');
            render('', true);
            const current = sides;
            await Kit.wait(1500);
            if (current !== sides || !busy || $('play').hidden) return;
            index++;
            if (index === COUNT) {
                busy = false;
                return Kit.finish({ stars: errors === 0 ? 3 : errors <= 2 ? 2 : 1, detail: errors ? t.errors(errors) : t.perfect });
            }
            Kit.say(t.begin);
            return next();
        }
        lives--;
        Kit.hearts(lives);
        refuse(t.wrong(num(l), num(r)));
        render(l > r ? 'tilt-left' : 'tilt-right');
        Kit.pad.clear();
        if (lives <= 0) Kit.lose(`${t.lost} ${t.answer(num(x))}`);
    }

    function act(op) {
        const n = Kit.pad.value;
        if (op === 'open') {
            sides = sides.map((s) => ({ m: 1, a: s.m * s.a, b: round(s.m * s.b) }));
            Kit.sound('hit');
            return render();
        }
        if (n === null) return Kit.say(t.type, 'hint');
        if (op === 'answer') return answer(n);
        const amount = Math.abs(n);
        if (!amount) return Kit.say(t.type, 'hint');
        if (op !== 'div' && sides.some((s) => s.m > 1)) return refuse(t.sacks);
        let after;
        if (op === 'div') {
            after = sides.map((s) => (s.m > 1 && s.m % amount === 0 ? { ...s, m: s.m / amount } : { m: s.m, a: s.a / amount, b: s.b / amount }));
            // Des œufs entiers, et des poids qui s'écrivent sans arrondi.
            if (after.some((s) => !Number.isInteger(s.a) || !Number.isInteger(s.m) || Math.abs(s.b - round(s.b)) > 1e-9)) return refuse(t.noShare(num(amount)));
        } else if (op === 'sube') {
            if (sides.some((s) => s.a < amount) || !Number.isInteger(amount)) return refuse(t.noEggs);
            after = sides.map((s) => ({ m: 1, a: s.a - amount, b: s.b }));
        } else {
            const change = op === 'add' ? amount : -amount;
            after = sides.map((s) => ({ m: 1, a: s.a, b: round(s.b + change) }));
            if (level < 3 && after.some((s) => s.b < 0)) return refuse(t.noWeight);
            if (after.some((s) => Math.abs(s.b) > 9999)) return refuse(t.tooMuch);
        }
        sides = after.map((s) => ({ ...s, b: round(s.b) }));
        Kit.sound('hit');
        Kit.pad.clear();
        Kit.say(`${expression(sides[0])} = ${expression(sides[1])}`);
        render();
    }

    function hint() {
        if (busy) return '';
        const [one, two] = sides;
        const sack = sides.find((s) => s.m > 1);
        if (sides.some((s) => s.parts)) return t.hSum;
        if (one.a && two.a) return t.hBoth;
        if (sack) return t.hSack(sack.m);
        const eggs = one.a ? one : two, other = one.a ? two : one;
        if (eggs.b > 0) return t.hWeight(num(eggs.b));
        if (eggs.b < 0) return t.hBalloon(num(-eggs.b));
        return eggs.a > 1 ? t.hShare(eggs.a, num(other.b)) : t.hDone;
    }

    document.addEventListener('click', (e) => {
        const button = e.target.closest('[data-op]');
        if (button && !busy) act(button.dataset.op);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && sides && !busy && !$('play').hidden && !Kit.paused && !e.target.closest('button')) act('answer');
    });

    Kit.start({ id: 'dragon_scale', art: DRAGON + EGG() + EGG(), text: TEXT, lessons: LESSONS, play, stop: () => { busy = false; }, hint });
})();

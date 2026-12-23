// Le compte est bon : atteindre la cible avec 6 nombres et les opérations.
(() => {
    const TEXT = {
        fr: {
            title: 'Le compte est bon', begin: 'Combine les nombres pour atteindre la cible.',
            rules: ['Écris un calcul dont le résultat est le nombre de la cible.', 'Chaque nombre sert une seule fois. Tu n\'es pas obligé de tous les utiliser.', 'Les parenthèses se calculent en premier, puis × et ÷, puis + et −.', 'Pas de résultat négatif ni à virgule en chemin.', 'Tout près de la cible, tu marques aussi des points !'],
            target: 'Cible', empty: 'Touche les nombres et les signes pour écrire ton calcul.', clear: 'Effacer', undo: 'Annuler', submit: 'Valider', pause: 'Pause', paused: 'Partie en pause', resume: 'Reprendre',
            building: 'Calcul à compléter…', zero: 'On ne peut pas diviser par zéro.', negative: 'Pas de résultat négatif en chemin.', fraction: 'La division ne tombe pas juste.',
            perfect: 'Le compte est bon !', close: 'Tout proche !', far: 'Pas mal !', exact: 'Tu as trouvé le compte exact !', gap: (d) => `Il manquait seulement ${d}. Essaie de tomber pile dessus !`, tooFar: (d) => `Tu es à ${d} de la cible. Rapproche-toi !`,
            reward: (xp, coins) => `+${xp} XP, +${coins} pièces`, next: 'Calcul suivant', timeUp: 'Temps écoulé !', solution: 'Une solution', best: 'Au plus près'
        },
        en: {
            title: 'Target Sum', begin: 'Combine the numbers to reach the target.',
            rules: ['Write a calculation whose result is the target number.', 'Each number can be used once. You do not have to use them all.', 'Brackets come first, then × and ÷, then + and −.', 'No negative or decimal results along the way.', 'Getting very close to the target scores points too!'],
            target: 'Target', empty: 'Tap numbers and signs to write your calculation.', clear: 'Clear', undo: 'Undo', submit: 'Check', pause: 'Pause', paused: 'Game paused', resume: 'Resume',
            building: 'Keep building…', zero: 'You cannot divide by zero.', negative: 'No negative results along the way.', fraction: 'That division does not come out even.',
            perfect: 'Exact match!', close: 'So close!', far: 'Not bad!', exact: 'You hit the target exactly!', gap: (d) => `You were only ${d} away. Try to land right on it!`, tooFar: (d) => `You are ${d} away from the target. Get closer!`,
            reward: (xp, coins) => `+${xp} XP, +${coins} coins`, next: 'Next puzzle', timeUp: "Time's up!", solution: 'One solution', best: 'Closest'
        },
        es: {
            title: 'Suma objetivo', begin: 'Combina los números para llegar al objetivo.',
            rules: ['Escribe un cálculo cuyo resultado sea el número objetivo.', 'Cada número se usa una sola vez. No hace falta usarlos todos.', 'Primero los paréntesis, luego × y ÷, y después + y −.', 'Sin resultados negativos ni decimales por el camino.', '¡Si te acercas mucho, también ganas puntos!'],
            target: 'Objetivo', empty: 'Toca los números y los signos para escribir tu cálculo.', clear: 'Borrar', undo: 'Deshacer', submit: 'Comprobar', pause: 'Pausa', paused: 'Partida en pausa', resume: 'Seguir',
            building: 'Cálculo por completar…', zero: 'No se puede dividir entre cero.', negative: 'Sin resultados negativos por el camino.', fraction: 'La división no es exacta.',
            perfect: '¡Exacto!', close: '¡Muy cerca!', far: '¡Nada mal!', exact: '¡Has llegado justo al objetivo!', gap: (d) => `Te faltaban solo ${d}. ¡Intenta dar en el blanco!`, tooFar: (d) => `Estás a ${d} del objetivo. ¡Acércate más!`,
            reward: (xp, coins) => `+${xp} XP, +${coins} monedas`, next: 'Siguiente', timeUp: '¡Se acabó el tiempo!', solution: 'Una solución', best: 'Lo más cercano'
        }
    };
    const t = TEXT[Kit.lang];
    const LEVEL = Kit.difficulty;
    const SECONDS = { easy: 90, medium: 60, hard: 45 }[LEVEL];
    const SIGNS = { easy: ['+', '−', '×'], medium: ['+', '−', '×'], hard: ['+', '−', '×', '÷'] }[LEVEL];
    // Récompenses : pile dessus, à 5 près, à 10 près
    const REWARDS = {
        easy: [[30, 5], [10, 1], [5, 0]], medium: [[60, 10], [25, 3], [10, 0]], hard: [[100, 15], [45, 5], [20, 0]]
    }[LEVEL];
    const $ = (id) => document.getElementById(id);

    let target, numbers, tokens, best, left, timer; // tokens : { text, value, index } pour un nombre, { text } pour un signe

    // Cherche le calcul le plus proche de la cible, en combinant les nombres deux par deux.
    function solve(list, goal) {
        let found = null, gap = Infinity, count = 0;
        (function search(items) {
            if (++count > 6000) return false; // évite de bloquer la page
            for (const item of items) {
                const d = Math.abs(item.value - goal);
                if (d < gap) { gap = d; found = item; }
                if (!d) return true;
            }
            for (let i = 0; i < items.length; i++) {
                for (let j = i + 1; j < items.length; j++) {
                    const [a, b] = items[i].value >= items[j].value ? [items[i], items[j]] : [items[j], items[i]];
                    const rest = items.filter((_, n) => n !== i && n !== j);
                    const results = [[a.value + b.value, '+']];
                    if (a.value !== b.value) results.push([a.value - b.value, '−']);
                    if (LEVEL !== 'easy' && b.value > 1) results.push([a.value * b.value, '×']);
                    if (LEVEL === 'hard' && b.value > 1 && a.value % b.value === 0) results.push([a.value / b.value, '÷']);
                    if (results.some(([value, op]) => search([...rest, { value, text: `(${a.text} ${op} ${b.text})` }]))) return true;
                }
            }
            return false;
        })(list.map((value) => ({ value, text: String(value) })));
        return found;
    }

    function draw() {
        const { rand, pick } = Kit;
        if (LEVEL === 'easy') return [rand(15, 94), Array.from({ length: 6 }, () => rand(1, 10))];
        if (LEVEL === 'medium') return [rand(80, 429), [...Array.from({ length: 4 }, () => rand(1, 10)), pick([10, 20, 25, 50]), pick([10, 20, 25, 50])]];
        const small = Array.from({ length: 20 }, (_, i) => Math.floor(i / 2) + 1);
        return [rand(100, 998), Kit.shuffle([...small, 25, 50, 75, 100]).slice(0, 6)];
    }

    // Lit le calcul avec les priorités habituelles. Renvoie { value } ou { error }.
    function evaluate() {
        let i = 0;
        const fail = (message) => { throw new Error(message); };
        const sum = () => {
            let v = product();
            while (['+', '−'].includes(tokens[i]?.text)) {
                const plus = tokens[i++].text === '+', right = product();
                v = plus ? v + right : v - right;
                if (v < 0) fail(t.negative);
            }
            return v;
        };
        const product = () => {
            let v = factor();
            while (['×', '÷'].includes(tokens[i]?.text)) {
                const times = tokens[i++].text === '×', right = factor();
                if (!times && !right) fail(t.zero);
                if (!times && v % right) fail(t.fraction);
                v = times ? v * right : v / right;
            }
            return v;
        };
        const factor = () => {
            const token = tokens[i++];
            if (token?.value !== undefined) return token.value;
            if (token?.text !== '(') fail(t.building);
            const v = sum();
            if (tokens[i++]?.text !== ')') fail(t.building);
            return v;
        };
        try {
            const value = sum();
            return i < tokens.length ? { error: t.building } : { value };
        } catch (e) { return { error: e.message }; }
    }

    const kind = (token) => (token.value !== undefined ? '' : '()'.includes(token.text) ? ' par' : ' op');

    function render() {
        const { value, error } = tokens.length ? evaluate() : { error: '' };
        $('formula').innerHTML = tokens.length ? tokens.map((k) => `<span class="block${kind(k)}">${k.text}</span>`).join('') : `<p>${t.empty}</p>`;
        $('result').className = `result${value === undefined ? ' off' : value === target ? ' exact' : ''}`;
        $('result').textContent = value === undefined ? error || '= ?' : `= ${value}${value === target ? ' 🎯' : ''}`;
        document.querySelectorAll('[data-number]').forEach((b) => { b.disabled = tokens.some((k) => k.index === Number(b.dataset.number)); });
        document.querySelector('[data-do="submit"]').disabled = value === undefined;
    }

    function showTime() {
        $('time').textContent = `⏱️ ${left} s`;
        $('time').classList.toggle('low', left <= 10);
    }

    const solution = () => {
        const text = best.text.replace(/^\((.*)\)$/, '$1');
        return `${best.value === target ? t.solution : t.best} : ${text} = ${best.value}`;
    };

    function submit() {
        const { value } = evaluate();
        if (value === undefined) return;
        const gap = Math.abs(value - target);
        if (gap > 10) {
            Kit.sound('bad');
            return Kit.say(t.tooFar(gap), 'bad');
        }
        const rank = gap === 0 ? 0 : gap <= 5 ? 1 : 2;
        const [xp, coins] = REWARDS[rank];
        Kit.end({
            win: rank < 2, title: [t.perfect, t.close, t.far][rank],
            detail: `${gap ? `${t.gap(gap)}<br>${solution()}` : t.exact}<br><b>${t.reward(xp, coins)}</b>`,
            reward: { xp, coins }, next: { label: t.next, action: () => play() }
        });
    }

    const ACTIONS = {
        clear: () => { tokens = []; },
        undo: () => { tokens.pop(); },
        pause: () => Kit.open(`<h1 id="dialog-title">${t.paused}</h1>`, [['ok', `▶️ ${t.resume}`, 'primary']]),
        submit
    };

    function stop() { clearInterval(timer); }

    function play() {
        stop();
        for (let tries = 0; tries < 15; tries++) {
            [target, numbers] = draw();
            best = solve(numbers, target);
            if (Math.abs(best.value - target) <= (LEVEL === 'easy' ? 0 : 3)) break;
        }
        tokens = [];
        left = SECONDS;
        $('board').innerHTML = `<div class="target"><div class="bullseye"><small>${t.target}</small>${target}</div>
            <div class="work panel"><div class="formula" id="formula"></div><p class="result" id="result"></p></div></div>`;
        const button = (action, label, cls = '') => `<button class="btn ${cls}" data-do="${action}">${label}</button>`;
        $('tools').innerHTML = `
            <div>${numbers.map((n, i) => `<button class="block" data-number="${i}">${n}</button>`).join('')}</div>
            <div>${SIGNS.map((s) => `<button class="block op" data-sign="${s}">${s}</button>`).join('')}${['(', ')'].map((s) => `<button class="block par" data-sign="${s}">${s}</button>`).join('')}
                <span class="badge time" id="time"></span>${button('pause', '⏸️')}</div>
            <div>${button('clear', t.clear)}${button('undo', `↩️ ${t.undo}`)}${button('submit', `🎯 ${t.submit}`, 'go')}</div>`;
        document.querySelector('[data-do="pause"]').setAttribute('aria-label', t.pause);
        Kit.say(t.begin);
        render();
        showTime();
        // Le temps s'arrête quand une fenêtre est ouverte (règles, pause).
        timer = setInterval(() => {
            if (Kit.paused) return;
            left--;
            showTime();
            if (left <= 0) Kit.end({ win: false, title: t.timeUp, detail: solution(), next: { label: t.next, action: () => play() } });
        }, 1000);
    }

    document.addEventListener('click', (e) => {
        const number = e.target.closest('[data-number]'), sign = e.target.closest('[data-sign]'), action = e.target.closest('[data-do]');
        if (number) tokens.push({ text: String(numbers[number.dataset.number]), value: numbers[number.dataset.number], index: Number(number.dataset.number) });
        else if (sign) tokens.push({ text: sign.dataset.sign });
        else if (action) { ACTIONS[action.dataset.do](); if (action.dataset.do === 'submit') return; } else return;
        Kit.sound('tap');
        render();
    });

    Kit.classic({ id: 'target_sum', text: TEXT, play, stop, hint: solution });
})();

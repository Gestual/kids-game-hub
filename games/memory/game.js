// Mémory Pro : retrouver les paires d'animaux.
(() => {
    const TEXT = {
        fr: {
            title: 'Mémory Pro', begin: 'Retourne deux cartes pour trouver une paire.',
            rules: ['Touche une carte pour la retourner, puis une deuxième.', 'Si les deux animaux sont identiques, la paire est gagnée.', 'Sinon, les cartes se cachent à nouveau : retiens bien leur place !', 'Trouve toutes les paires avec le moins de coups possible.'],
            pairs: 'Paires', moves: 'Coups', found: 'Bien joué, une paire !', missed: 'Pas les mêmes. Retiens leur place !', win: 'Quelle mémoire !', result: (n) => `Tu as tout trouvé en ${n} coups.`,
            card: (n) => `Carte ${n}`, animals: ['chien', 'chat', 'renard', 'panda', 'lion', 'grenouille', 'koala', 'manchot', 'hibou', 'lapin', 'tigre', 'singe']
        },
        en: {
            title: 'Memory Match', begin: 'Turn over two cards to find a pair.',
            rules: ['Tap a card to turn it over, then tap a second one.', 'If the two animals are the same, you win the pair.', 'If not, the cards are hidden again: remember where they are!', 'Find every pair in as few moves as you can.'],
            pairs: 'Pairs', moves: 'Moves', found: 'Well done, a pair!', missed: 'Not the same. Remember where they are!', win: 'What a memory!', result: (n) => `You found them all in ${n} moves.`,
            card: (n) => `Card ${n}`, animals: ['dog', 'cat', 'fox', 'panda', 'lion', 'frog', 'koala', 'penguin', 'owl', 'rabbit', 'tiger', 'monkey']
        },
        es: {
            title: 'Emparejar Pro', begin: 'Da la vuelta a dos cartas para encontrar una pareja.',
            rules: ['Toca una carta para darle la vuelta y luego otra.', 'Si los dos animales son iguales, ganas la pareja.', 'Si no, las cartas se esconden de nuevo: ¡recuerda dónde están!', 'Encuentra todas las parejas con el menor número de jugadas.'],
            pairs: 'Parejas', moves: 'Jugadas', found: '¡Bien hecho, una pareja!', missed: 'No son iguales. ¡Recuerda dónde están!', win: '¡Qué memoria!', result: (n) => `Lo has encontrado todo en ${n} jugadas.`,
            card: (n) => `Carta ${n}`, animals: ['perro', 'gato', 'zorro', 'panda', 'león', 'rana', 'koala', 'pingüino', 'búho', 'conejo', 'tigre', 'mono']
        }
    };
    const t = TEXT[Kit.lang];
    const FILES = ['dog', 'cat', 'fox', 'panda', 'lion', 'frog', 'koala', 'penguin', 'owl', 'rabbit', 'tiger', 'monkey'];
    const { pairs: PAIRS, xp: XP } = { easy: { pairs: 4, xp: 40 }, medium: { pairs: 8, xp: 60 }, hard: { pairs: 12, xp: 60 } }[Kit.difficulty];
    const $ = (id) => document.getElementById(id);

    let cards, open, found, moves, round = 0;

    // Colonnes et lignes selon la forme de l'écran
    function layout() {
        const grid = document.querySelector('.cards');
        if (!grid) return;
        const { clientWidth: w, clientHeight: h } = $('board');
        const total = PAIRS * 2;
        const options = [2, 3, 4, 6, 8, 12].filter((c) => total % c === 0);
        const size = (c) => Math.min(w / c, h / (total / c) / 1.15);
        const cols = options.reduce((a, b) => (size(b) > size(a) ? b : a));
        grid.style.setProperty('--cols', cols);
        grid.style.setProperty('--rows', total / cols);
    }

    function status() {
        $('tools').innerHTML = `<span class="badge">${Kit.label(t.pairs, `${found}/${PAIRS}`)}</span><span class="badge">${Kit.label(t.moves, moves)}</span>`;
    }

    function show(i, up) {
        const card = document.querySelector(`[data-card="${i}"]`);
        card.classList.toggle('up', up);
        card.setAttribute('aria-label', up ? t.animals[cards[i]] : t.card(i + 1));
    }

    async function flip(i) {
        if (open.length === 2 || open.includes(i) || document.querySelector(`[data-card="${i}"]`).classList.contains('found')) return;
        Kit.sound('tap');
        show(i, true);
        open.push(i);
        if (open.length < 2) return;
        moves++;
        const current = round;
        const [a, b] = open;
        if (cards[a] === cards[b]) {
            found++;
            [a, b].forEach((n) => document.querySelector(`[data-card="${n}"]`).classList.add('found'));
            open = [];
            Kit.sound('good');
            Kit.say(t.found, 'good');
            Kit.xp(XP);
            status();
            if (found < PAIRS) return;
            await Kit.wait(700);
            if (current === round) Kit.end({ title: t.win, detail: t.result(moves), reward: { xp: 200 } });
            return;
        }
        status();
        Kit.say(t.missed);
        await Kit.wait(1000);
        if (current !== round) return;
        [a, b].forEach((n) => show(n, false));
        open = [];
    }

    function play() {
        round++;
        const animals = Kit.shuffle(FILES.map((_, i) => i)).slice(0, PAIRS);
        cards = Kit.shuffle([...animals, ...animals]);
        open = [];
        found = moves = 0;
        $('board').innerHTML = `<div class="cards">${cards.map((animal, i) => `
            <button class="card" data-card="${i}" aria-label="${t.card(i + 1)}"><span>
                <i class="back" aria-hidden="true">⭐</i>
                <i class="face"><img src="assets/${FILES[animal]}.webp" alt=""></i>
            </span></button>`).join('')}</div>`;
        status();
        layout();
    }

    document.addEventListener('click', (e) => {
        const card = e.target.closest('[data-card]');
        if (card) flip(Number(card.dataset.card));
    });
    addEventListener('resize', layout);

    Kit.classic({ id: 'memory', text: TEXT, play });
})();

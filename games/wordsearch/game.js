// Mots mêlés : retrouver les mots cachés dans la grille.
(() => {
    const TEXT = {
        fr: {
            title: 'Mots mêlés', begin: "Glisse d'un bout à l'autre d'un mot de la liste.",
            rules: ['Cherche dans la grille les mots écrits en bas.', "Pose le doigt sur la première lettre et glisse jusqu'à la dernière.", 'Facile : les mots vont vers la droite ou vers le bas.', 'Moyen et difficile : ils vont dans tous les sens, même en diagonale et à l\'envers !'],
            found: (w) => `${w}, trouvé !`, missed: "Ce n'est pas un mot de la liste. Continue !", hint: (w) => `Le mot ${w} commence par la lettre en jaune.`, win: 'Tous les mots sont trouvés !', result: (n) => `Tu as trouvé les ${n} mots de la grille.`
        },
        en: {
            title: 'Word Search', begin: 'Drag from one end of a listed word to the other.',
            rules: ['Look in the grid for the words written below.', 'Put your finger on the first letter and drag to the last one.', 'Easy: words go right or down.', 'Medium and hard: they go every way, even diagonally and backwards!'],
            found: (w) => `${w}, found it!`, missed: 'That is not a word from the list. Keep looking!', hint: (w) => `The word ${w} starts with the yellow letter.`, win: 'You found every word!', result: (n) => `You found all ${n} words in the grid.`
        },
        es: {
            title: 'Sopa de letras', begin: 'Desliza de un extremo a otro de una palabra de la lista.',
            rules: ['Busca en la cuadrícula las palabras escritas abajo.', 'Pon el dedo en la primera letra y desliza hasta la última.', 'Fácil: las palabras van hacia la derecha o hacia abajo.', 'Medio y difícil: ¡van en todas las direcciones, incluso en diagonal y al revés!'],
            found: (w) => `¡${w}, encontrada!`, missed: 'No es una palabra de la lista. ¡Sigue buscando!', hint: (w) => `La palabra ${w} empieza por la letra amarilla.`, win: '¡Todas las palabras encontradas!', result: (n) => `Has encontrado las ${n} palabras.`
        }
    };
    // Utilisés si le dictionnaire ne se charge pas
    const FALLBACK = {
        fr: ['CHAT', 'CHIEN', 'OISEAU', 'SOLEIL', 'LUNE', 'BLEU', 'ROSE', 'MAISON', 'ECOLE', 'LIVRE', 'POMME', 'JOUE', 'SAUTE', 'COURS', 'ARBRE', 'LAIT', 'OURS', 'TIGRE', 'LION', 'VERT', 'ROUGE', 'JAUNE', 'GATEAU', 'CADEAU', 'FLEUR', 'TABLE', 'CHAISE'],
        en: ['BIRD', 'FISH', 'STAR', 'BLUE', 'HOME', 'KIDS', 'SMILE', 'APPLE', 'HAPPY', 'PLAY', 'JUMP', 'BOOK', 'TREE', 'MILK', 'WATER', 'BEAR', 'TIGER', 'LION', 'GREEN', 'YELLOW', 'PIZZA', 'CAKE', 'PARTY', 'GIFT'],
        es: ['GATO', 'PERRO', 'PAJARO', 'LUNA', 'AZUL', 'ROSA', 'CASA', 'MANZANA', 'JUEGA', 'SALTA', 'CORRE', 'LIBRO', 'ARBOL', 'AGUA', 'LECHE', 'TIGRE', 'LEON', 'VERDE', 'ROJO', 'AMARILLO', 'PASTEL', 'REGALO', 'FLOR', 'MESA']
    };
    const t = TEXT[Kit.lang];
    const { size: SIZE, count: COUNT, min: MIN, xp: XP } = {
        easy: { size: 8, count: 8, min: 3, xp: 50 }, medium: { size: 10, count: 12, min: 4, xp: 100 }, hard: { size: 12, count: 16, min: 4, xp: 150 }
    }[Kit.difficulty];
    const ALL = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0], [-1, -1], [-1, 1]];
    const DIRECTIONS = Kit.difficulty === 'easy' ? ALL.slice(0, 2) : ALL;
    const $ = (id) => document.getElementById(id);

    let dictionary, words, letters, found, chosen, from = null, round = 0;

    const usable = (list) => [...new Set(list)].filter((w) => w.length >= MIN && w.length <= SIZE && /^[A-Z]+$/.test(w));
    async function loadDictionary() {
        if (dictionary) return;
        try {
            const response = await fetch(`../../data/words/${Kit.lang}.txt`);
            if (!response.ok) throw new Error(response.status);
            dictionary = usable((await response.text()).split('\n').map((w) => w.trim().toUpperCase()));
        } catch { /* dictionnaire indisponible : liste de secours */ }
        if (!dictionary || dictionary.length < COUNT) dictionary = usable(FALLBACK[Kit.lang]);
    }

    // Toutes les cases d'un mot, ou null s'il ne tient pas à cet endroit
    function fit(word, r, c, [dr, dc]) {
        const cells = [...word].map((_, i) => [r + dr * i, c + dc * i]);
        const [lr, lc] = cells.at(-1);
        if (lr < 0 || lr >= SIZE || lc < 0 || lc >= SIZE) return null;
        const indexes = cells.map(([y, x]) => y * SIZE + x);
        return indexes.every((i, n) => !letters[i] || letters[i] === word[n]) ? indexes : null;
    }

    function place(word) {
        for (let tries = 0; tries < 400; tries++) {
            const cells = fit(word, Kit.rand(0, SIZE - 1), Kit.rand(0, SIZE - 1), Kit.pick(DIRECTIONS));
            if (!cells) continue;
            cells.forEach((i, n) => { letters[i] = word[n]; });
            return cells;
        }
        return null;
    }

    // Un mot qui ne tient pas est remplacé par un autre : la liste ne contient que des mots présents dans la grille.
    function build() {
        letters = Array(SIZE * SIZE).fill('');
        words = [];
        for (const word of Kit.shuffle(dictionary)) {
            if (words.length === COUNT) break;
            if (words.some((w) => w.word.includes(word) || word.includes(w.word))) continue;
            const cells = place(word);
            if (cells) words.push({ word, cells });
        }
        letters = letters.map((l) => l || String.fromCharCode(Kit.rand(65, 90)));
    }

    function renderWords() {
        $('tools').innerHTML = words.map(({ word }) => `<span class="word${found.includes(word) ? ' found' : ''}">${word}</span>`).join('');
    }

    const cellAt = (e) => {
        const cell = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-cell]');
        return cell ? Number(cell.dataset.cell) : null;
    };
    function select(cells) {
        chosen = cells;
        document.querySelectorAll('[data-cell]').forEach((el, i) => el.classList.toggle('chosen', cells.includes(i)));
    }

    // Cases entre deux points alignés ; sinon la sélection ne change pas.
    function line(a, b) {
        const dr = Math.floor(b / SIZE) - Math.floor(a / SIZE), dc = (b % SIZE) - (a % SIZE);
        if (dr && dc && Math.abs(dr) !== Math.abs(dc)) return null;
        const steps = Math.max(Math.abs(dr), Math.abs(dc));
        return Array.from({ length: steps + 1 }, (_, i) => a + i * (Math.sign(dr) * SIZE + Math.sign(dc)));
    }

    function check() {
        const text = chosen.map((i) => letters[i]).join(''), back = [...text].reverse().join('');
        const match = words.find(({ word }) => (word === text || word === back) && !found.includes(word));
        const cells = chosen;
        select([]);
        if (!match) {
            if (cells.length > 1) { Kit.sound('bad'); Kit.say(t.missed); }
            return;
        }
        found.push(match.word);
        cells.forEach((i) => document.querySelector(`[data-cell="${i}"]`).classList.add('found'));
        renderWords();
        Kit.sound('good');
        Kit.say(t.found(match.word), 'good');
        Kit.xp(XP);
        if (found.length === words.length) Kit.end({ title: t.win, detail: t.result(words.length), reward: { xp: 200 } });
    }

    function hint() {
        const next = words.find(({ word }) => !found.includes(word));
        if (!next) return '';
        select([next.cells[0]]);
        return t.hint(next.word);
    }

    async function play() {
        const current = ++round;
        await loadDictionary();
        if (current !== round) return;
        found = [];
        chosen = [];
        from = null;
        build();
        $('board').innerHTML = `<div class="grid panel" style="--n:${SIZE}">${letters.map((l, i) => `<div class="cell" data-cell="${i}">${l}</div>`).join('')}</div>`;
        renderWords();
    }

    $('game').addEventListener('pointerdown', (e) => {
        const cell = e.target.closest('[data-cell]');
        if (!cell) return;
        from = Number(cell.dataset.cell);
        select([from]);
    });
    document.addEventListener('pointermove', (e) => {
        if (from === null) return;
        const to = cellAt(e), cells = to === null ? null : line(from, to);
        if (cells) select(cells);
    });
    document.addEventListener('pointerup', () => {
        if (from === null) return;
        from = null;
        check();
    });
    document.addEventListener('pointercancel', () => {
        if (from === null) return;
        from = null;
        select([]);
    });

    Kit.classic({ id: 'wordsearch', text: TEXT, play, hint });
})();

// SudoKids : sudoku 4 × 4, 6 × 6 ou 9 × 9.
(() => {
    const TEXT = {
        fr: {
            title: 'SudoKids', begin: 'Choisis une case vide, puis le bon nombre.',
            rules: (n) => [`Chaque ligne contient tous les nombres de 1 à ${n}, une seule fois.`, `Chaque colonne aussi, et chaque bloc entouré d'un trait épais aussi.`, 'Touche une case vide, puis un nombre. Tu peux aussi utiliser le clavier.', 'Cherche les lignes, les colonnes ou les blocs où il manque peu de nombres.'],
            wrong: (v) => `${v} ne va pas ici. Regarde la ligne, la colonne et le bloc.`, row: (v) => `Il y a déjà un ${v} dans cette ligne.`, col: (v) => `Il y a déjà un ${v} dans cette colonne.`, box: (v) => `Il y a déjà un ${v} dans ce bloc.`,
            hint: (v) => `Ici, seul le ${v} convient.`, hintMore: 'Cette case est une bonne case pour commencer. Quels nombres manquent autour ?', win: 'Grille résolue !', result: (n) => (n ? `Avec ${n} erreur${n > 1 ? 's' : ''}. Vise zéro la prochaine fois !` : 'Sans aucune erreur, bravo !'),
            left: 'Cases vides', cell: (r, c, v) => `Ligne ${r}, colonne ${c}, ${v || 'vide'}`
        },
        en: {
            title: 'SudoKids', begin: 'Choose an empty square, then the right number.',
            rules: (n) => [`Every row contains all the numbers from 1 to ${n}, once each.`, 'So does every column, and so does every block with a thick outline.', 'Tap an empty square, then a number. You can also use the keyboard.', 'Look for rows, columns or blocks with only a few numbers missing.'],
            wrong: (v) => `${v} does not go here. Check the row, the column and the block.`, row: (v) => `There is already a ${v} in this row.`, col: (v) => `There is already a ${v} in this column.`, box: (v) => `There is already a ${v} in this block.`,
            hint: (v) => `Only ${v} fits here.`, hintMore: 'This is a good square to work on. Which numbers are missing around it?', win: 'Puzzle solved!', result: (n) => (n ? `With ${n} mistake${n > 1 ? 's' : ''}. Aim for zero next time!` : 'Without a single mistake, bravo!'),
            left: 'Empty squares', cell: (r, c, v) => `Row ${r}, column ${c}, ${v || 'empty'}`
        },
        es: {
            title: 'SudoKids', begin: 'Elige una casilla vacía y luego el número correcto.',
            rules: (n) => [`Cada fila contiene todos los números del 1 al ${n}, una sola vez.`, 'Cada columna también, y cada bloque con borde grueso también.', 'Toca una casilla vacía y luego un número. También puedes usar el teclado.', 'Busca filas, columnas o bloques a los que les falten pocos números.'],
            wrong: (v) => `El ${v} no va aquí. Mira la fila, la columna y el bloque.`, row: (v) => `Ya hay un ${v} en esta fila.`, col: (v) => `Ya hay un ${v} en esta columna.`, box: (v) => `Ya hay un ${v} en este bloque.`,
            hint: (v) => `Aquí solo cabe el ${v}.`, hintMore: 'Esta es una buena casilla para empezar. ¿Qué números faltan alrededor?', win: '¡Sudoku resuelto!', result: (n) => (n ? `Con ${n} error${n > 1 ? 'es' : ''}. ¡La próxima vez, cero!` : '¡Sin ningún error, bravo!'),
            left: 'Casillas vacías', cell: (r, c, v) => `Fila ${r}, columna ${c}, ${v || 'vacía'}`
        }
    };
    const { n: N, rows: R, cols: C, empty: EMPTY } = {
        easy: { n: 4, rows: 2, cols: 2, empty: 4 }, medium: { n: 6, rows: 2, cols: 3, empty: 12 }, hard: { n: 9, rows: 3, cols: 3, empty: 30 }
    }[Kit.difficulty];
    for (const text of Object.values(TEXT)) text.rules = text.rules(N);
    const t = TEXT[Kit.lang];
    const $ = (id) => document.getElementById(id);
    const range = (n) => Array.from({ length: n }, (_, i) => i);

    const box = (r, c) => Math.floor(r / R) * R + Math.floor(c / C);
    const row = (i) => Math.floor(i / N);
    const col = (i) => i % N;
    const PEERS = range(N * N).map((i) => range(N * N).filter((j) => j !== i &&
        (row(i) === row(j) || col(i) === col(j) || box(row(i), col(i)) === box(row(j), col(j)))));

    let solution, grid, given, chosen, mistakes, over;

    const candidates = (g, i) => range(N).map((v) => v + 1).filter((v) => !PEERS[i].some((j) => g[j] === v));

    // Part d'une grille régulière, puis mélange les nombres, les lignes et les colonnes sans casser les règles.
    function solved() {
        const numbers = Kit.shuffle(range(N).map((v) => v + 1));
        const order = (size, groups) => Kit.shuffle(range(groups)).flatMap((g) => Kit.shuffle(range(size)).map((i) => g * size + i));
        const rows = order(R, N / R), cols = order(C, N / C);
        return rows.flatMap((r) => cols.map((c) => numbers[(Math.floor(r / R) + (r % R) * C + c) % N]));
    }

    // Compte les solutions, sans dépasser 2 : une bonne grille n'en a qu'une.
    function solutions(g) {
        let target = -1, options = null;
        for (let i = 0; i < g.length; i++) {
            if (g[i]) continue;
            const found = candidates(g, i);
            if (!options || found.length < options.length) { target = i; options = found; }
            if (found.length < 2) break;
        }
        if (target < 0) return 1;
        let count = 0;
        for (const v of options) {
            g[target] = v;
            count += solutions(g);
            if (count > 1) break;
        }
        g[target] = 0;
        return count;
    }

    function generate() {
        solution = solved();
        grid = [...solution];
        let removed = 0;
        for (const i of Kit.shuffle(range(N * N))) {
            if (removed === EMPTY) break;
            grid[i] = 0;
            if (solutions([...grid]) === 1) removed++;
            else grid[i] = solution[i];
        }
        given = grid.map(Boolean);
    }

    function render() {
        $('board').innerHTML = `<div class="grid panel" style="--n:${N}">${grid.map((v, i) => {
            const r = row(i), c = col(i);
            const classes = ['cell', given[i] && 'given', c === N - 1 ? 'last-col' : c % C === C - 1 && 'box-right', r === N - 1 ? 'last-row' : r % R === R - 1 && 'box-bottom',
                i === chosen ? 'chosen' : chosen !== null && grid[chosen] && v === grid[chosen] ? 'same' : chosen !== null && PEERS[chosen].includes(i) && 'peer'].filter(Boolean).join(' ');
            return `<button class="${classes}" data-cell="${i}" aria-label="${t.cell(r + 1, c + 1, v)}">${v || ''}</button>`;
        }).join('')}</div>`;
        $('left').textContent = Kit.label(t.left, grid.filter((v) => !v).length);
    }

    function choose(i) {
        chosen = i;
        render();
        document.querySelector(`[data-cell="${i}"]`).focus({ preventScroll: true });
    }

    function conflict(v) {
        const same = PEERS[chosen].filter((j) => grid[j] === v);
        if (same.some((j) => row(j) === row(chosen))) return t.row(v);
        if (same.some((j) => col(j) === col(chosen))) return t.col(v);
        return same.length ? t.box(v) : t.wrong(v);
    }

    function put(v) {
        if (over || chosen === null || grid[chosen]) return Kit.say(t.begin);
        if (v !== solution[chosen]) {
            mistakes++;
            Kit.sound('bad');
            Kit.say(conflict(v), 'bad');
            const cell = document.querySelector(`[data-cell="${chosen}"]`);
            cell.classList.add('wrong', 'shake');
            setTimeout(() => cell.classList.remove('wrong', 'shake'), 500);
            return;
        }
        grid[chosen] = v;
        Kit.sound('hit');
        Kit.say(t.begin);
        render();
        if (grid.includes(0)) return;
        over = true;
        Kit.end({ title: t.win, detail: t.result(mistakes), reward: { xp: 200 } });
    }

    // Montre la case la plus facile ; si une seule valeur est possible, l'indice la donne.
    function hint() {
        const empty = range(N * N).filter((i) => !grid[i]);
        if (!empty.length) return '';
        const easiest = empty.reduce((a, b) => (candidates(grid, b).length < candidates(grid, a).length ? b : a));
        choose(easiest);
        return candidates(grid, easiest).length === 1 ? t.hint(solution[easiest]) : t.hintMore;
    }

    function play() {
        generate();
        chosen = null;
        mistakes = 0;
        over = false;
        $('tools').innerHTML = `<span class="badge" id="left"></span>${range(N).map((v) => `<button class="btn num" data-num="${v + 1}">${v + 1}</button>`).join('')}`;
        render();
    }

    document.addEventListener('click', (e) => {
        const cell = e.target.closest('[data-cell]'), num = e.target.closest('[data-num]');
        if (cell) choose(Number(cell.dataset.cell));
        if (num) put(Number(num.dataset.num));
    });
    document.addEventListener('keydown', (e) => {
        if (Kit.paused || over) return;
        const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -N, ArrowDown: N }[e.key];
        if (step) {
            e.preventDefault();
            const next = chosen === null ? 0 : chosen + step;
            if (next >= 0 && next < N * N && (Math.abs(step) > 1 || chosen === null || row(next) === row(chosen))) choose(next);
        } else if (e.key >= '1' && e.key <= String(N)) put(Number(e.key));
    });

    Kit.classic({ id: 'sudokids', text: TEXT, play, hint });
})();

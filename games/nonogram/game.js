// Nonogramme : colorier les bonnes cases grâce aux nombres pour découvrir une image.
(() => {
    const TEXT = {
        fr: {
            title: 'Nonogramme', begin: 'Les nombres indiquent combien de cases colorier à la suite.', choose: 'Résous une grille pour découvrir le dessin caché !',
            rules: ['Le nombre au début d\'une ligne indique combien de cases colorier à la suite.', '« 2 1 » veut dire : 2 cases, puis au moins un trou, puis 1 case.', 'Au-dessus des colonnes, c\'est pareil, de haut en bas.', 'Avec « Marquer », pose une croix sur les cases qui doivent rester vides. Un groupe de nombres pâlit quand sa ligne est bonne.'],
            fill: 'Colorier', mark: 'Marquer', win: 'Image trouvée !', hint: 'Une case correcte est coloriée en doré.', noHint: 'Toutes les bonnes cases sont coloriées. Enlève celles en trop !', cell: (r, c) => `Ligne ${r}, colonne ${c}`, detail: 'Le dessin est complet !'
        },
        en: {
            title: 'Nonogram', begin: 'The numbers tell you how many squares to colour in a row.', choose: 'Solve a puzzle to reveal the hidden picture!',
            rules: ['The number at the start of a row tells you how many squares to colour side by side.', '"2 1" means: 2 squares, then at least one gap, then 1 square.', 'It works the same way above the columns, from top to bottom.', 'Use "Mark" to put a cross on squares that must stay empty. The numbers fade when their line is right.'],
            fill: 'Colour', mark: 'Mark', win: 'Picture found!', hint: 'A correct square is now coloured in gold.', noHint: 'Every right square is coloured. Remove the extra ones!', cell: (r, c) => `Row ${r}, column ${c}`, detail: 'The picture is complete!'
        },
        es: {
            title: 'Nonograma', begin: 'Los números indican cuántas casillas seguidas hay que colorear.', choose: '¡Resuelve una cuadrícula para descubrir el dibujo!',
            rules: ['El número al principio de una fila indica cuántas casillas seguidas hay que colorear.', '«2 1» quiere decir: 2 casillas, al menos un hueco y 1 casilla.', 'Encima de las columnas es igual, de arriba abajo.', 'Con «Marcar», pon una cruz en las casillas que deben quedar vacías. Los números se aclaran cuando su línea es correcta.'],
            fill: 'Colorear', mark: 'Marcar', win: '¡Imagen encontrada!', hint: 'Una casilla correcta está coloreada en dorado.', noHint: 'Todas las casillas buenas están coloreadas. ¡Quita las que sobran!', cell: (r, c) => `Fila ${r}, columna ${c}`, detail: '¡El dibujo está completo!'
        }
    };
    const t = TEXT[Kit.lang];
    const SIZE = { easy: 5, medium: 10, hard: 15 }[Kit.difficulty];
    const DONE = 'nonogram_completed';
    const $ = (id) => document.getElementById(id);
    const read = (text, fallback) => { try { return JSON.parse(text) || fallback; } catch { return fallback; } };

    // Les grilles du jeu, puis celles que les parents ont dessinées
    const PUZZLES = [
        ...window.NONOGRAM_DATA.filter((p) => p.size === SIZE),
        ...(read(localStorage.getItem('custom_nonograms'), {})[Kit.difficulty] || []).map((grid, i) => ({ id: `custom_${Kit.difficulty}_${i}`, size: grid.length, grid, custom: true }))
    ];

    let puzzle, board, mode = 'fill', over; // board : 0 vide, 1 coloriée, 2 croix

    const column = (g, c) => g.map((line) => line[c]);
    function clues(line) {
        const groups = line.map((v) => (v === 1 ? 1 : ' ')).join('').split(/\s+/).filter(Boolean).map((g) => g.length);
        return groups.length ? groups : [0];
    }
    const lineOk = (mine, target) => clues(mine).join() === clues(target).join();

    function menu() {
        const done = read(Players.read(DONE), []);
        return `<p class="menu-title">${t.choose}</p><div class="items">${PUZZLES.map((p, i) =>
            `<button class="stage${done.includes(p.id) ? ' done' : ''}" data-item="${i}">${p.custom ? '✏️' : ''}${i + 1}<small>${done.includes(p.id) ? '✓' : '&nbsp;'}</small></button>`).join('')}</div>`;
    }

    function render() {
        const { size, grid } = puzzle;
        const tops = grid[0].map((_, c) => clues(column(grid, c))), sides = grid.map(clues);
        const depth = (list) => Math.max(...list.map((l) => l.length));
        const clue = (list, kind, i) => `<div class="clue ${kind}" data-${kind}="${i}">${list.map((n) => `<span>${n}</span>`).join('')}</div>`;
        $('board').innerHTML = `<div class="grid panel" style="--n:${size};--top:${depth(tops)};--left:${depth(sides) * 1.3}"><div></div>
            ${tops.map((l, c) => clue(l, 'top', c)).join('')}
            ${grid.map((line, r) => clue(sides[r], 'side', r) + line.map((_, c) =>
                `<button class="${['cell', !c && 'first-col', !r && 'first-row', (c === size - 1 || c % 5 === 4) && 'five-right', (r === size - 1 || r % 5 === 4) && 'five-bottom'].filter(Boolean).join(' ')}" data-r="${r}" data-c="${c}" aria-label="${t.cell(r + 1, c + 1)}"></button>`).join('')).join('')}</div>`;
        refreshClues();
    }

    function refreshClues() {
        puzzle.grid.forEach((line, i) => {
            document.querySelector(`[data-side="${i}"]`).classList.toggle('ok', lineOk(board[i], line));
            document.querySelector(`[data-top="${i}"]`).classList.toggle('ok', lineOk(column(board, i), column(puzzle.grid, i)));
        });
    }

    function paint(r, c, value, hinted = false) {
        board[r][c] = value;
        const cell = document.querySelector(`[data-r="${r}"][data-c="${c}"]`);
        cell.classList.toggle('filled', value === 1);
        cell.classList.toggle('hinted', hinted);
        cell.textContent = value === 2 ? '✕' : '';
        refreshClues();
        // Toute image qui respecte les nombres est acceptée, même si une autre était prévue.
        const solved = puzzle.grid.every((line, i) => lineOk(board[i], line) && lineOk(column(board, i), column(puzzle.grid, i)));
        if (solved) win();
    }

    async function win() {
        over = true;
        const { id, size, grid } = puzzle, current = puzzle;
        const done = read(Players.read(DONE), []);
        if (!done.includes(id)) Players.write(DONE, JSON.stringify([...done, id]));
        Kit.sound('good');
        await Kit.wait(500);
        if (current !== puzzle) return;
        Kit.end({
            title: t.win, detail: t.detail, reward: { xp: size * 20 },
            art: `<div class="picture" style="grid-template:repeat(${size},1fr)/repeat(${size},1fr)">${grid.flat().map((v) => `<i class="${v ? 'on' : ''}"></i>`).join('')}</div>`
        });
    }

    function hint() {
        const missing = puzzle.grid.flatMap((line, r) => line.flatMap((v, c) => (v && board[r][c] !== 1 ? [[r, c]] : [])));
        if (over) return '';
        if (!missing.length) return t.noHint;
        const [r, c] = Kit.pick(missing);
        Kit.sound('hit');
        paint(r, c, 1, true);
        return t.hint;
    }

    function renderTools() {
        $('tools').innerHTML = [['fill', '🟪'], ['mark', '✕']].map(([m, icon]) =>
            `<button class="btn" data-mode="${m}" aria-pressed="${m === mode}">${icon} ${t[m]}</button>`).join('');
    }

    function play(i) {
        puzzle = PUZZLES[i];
        board = puzzle.grid.map((line) => line.map(() => 0));
        mode = 'fill';
        over = false;
        render();
        renderTools();
    }

    document.addEventListener('click', (e) => {
        const cell = e.target.closest('[data-r]'), chosen = e.target.closest('[data-mode]');
        if (chosen) { mode = chosen.dataset.mode; renderTools(); }
        if (!cell || over) return;
        const r = Number(cell.dataset.r), c = Number(cell.dataset.c), value = mode === 'fill' ? 1 : 2;
        Kit.sound('tap');
        paint(r, c, board[r][c] === value ? 0 : value);
    });

    Kit.classic({ id: 'nonogram', text: TEXT, menu, play, hint, stop: () => { puzzle = null; } });
})();

// Défi 2048 : faire glisser les tuiles et réunir les nombres égaux.
(() => {
    const TEXT = {
        fr: {
            title: 'Défi 2048', begin: 'Fais glisser les tuiles pour réunir deux nombres égaux.',
            rules: ['Glisse le doigt sur la grille, ou utilise les flèches du clavier : toutes les tuiles bougent ensemble.', 'Deux tuiles égales qui se touchent se réunissent : 2 + 2 = 4, 4 + 4 = 8, et ainsi de suite.', 'Une nouvelle tuile arrive à chaque coup. Quand la grille est pleine et que rien ne peut se réunir, la partie est finie.', 'Le but : fabriquer la tuile 2048 !'],
            score: 'Score', best: 'Record', over: 'Partie finie !', result: (s, top) => `Score : ${s}. Ta plus grande tuile est ${top}.`, record: 'Nouveau record !',
            goal: 'Tu as fabriqué la tuile 2048 ! Tu peux continuer pour battre ton record.'
        },
        en: {
            title: '2048 Challenge', begin: 'Slide the tiles to join two equal numbers.',
            rules: ['Swipe on the grid, or use the arrow keys: all the tiles move together.', 'Two equal tiles that touch join up: 2 + 2 = 4, 4 + 4 = 8, and so on.', 'A new tile arrives after every move. When the grid is full and nothing can join, the game is over.', 'The goal: make the 2048 tile!'],
            score: 'Score', best: 'Best', over: 'Game over!', result: (s, top) => `Score: ${s}. Your biggest tile is ${top}.`, record: 'New record!',
            goal: 'You made the 2048 tile! Keep going to beat your record.'
        },
        es: {
            title: 'Reto 2048', begin: 'Desliza las fichas para unir dos números iguales.',
            rules: ['Desliza el dedo por la cuadrícula o usa las flechas del teclado: todas las fichas se mueven juntas.', 'Dos fichas iguales que se tocan se unen: 2 + 2 = 4, 4 + 4 = 8, y así sucesivamente.', 'Llega una ficha nueva en cada jugada. Si la cuadrícula está llena y nada se puede unir, se acaba la partida.', 'El objetivo: ¡conseguir la ficha 2048!'],
            score: 'Puntos', best: 'Récord', over: '¡Fin de la partida!', result: (s, top) => `Puntos: ${s}. Tu ficha más grande es ${top}.`, record: '¡Nuevo récord!',
            goal: '¡Has conseguido la ficha 2048! Sigue para batir tu récord.'
        }
    };
    const t = TEXT[Kit.lang];
    const BEST = '2048_hero_best';
    const FOUR = { easy: .1, medium: .2, hard: .3 }[Kit.difficulty]; // chance d'obtenir un 4
    const $ = (id) => document.getElementById(id);

    // Cases de chaque ligne, dans l'ordre où les tuiles s'entassent
    const LINES = {
        left: [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => r * 4 + c)),
        up: [0, 1, 2, 3].map((c) => [0, 1, 2, 3].map((r) => r * 4 + c))
    };
    LINES.right = LINES.left.map((line) => [...line].reverse());
    LINES.down = LINES.up.map((line) => [...line].reverse());

    let board, score, added, reached, over;
    const best = () => Number(localStorage.getItem(BEST)) || 0;

    function addTile() {
        added = Kit.pick(board.flatMap((v, i) => (v ? [] : [i])));
        board[added] = Math.random() < FOUR ? 4 : 2;
    }

    function render() {
        $('board').innerHTML = `<div class="grid">${board.map((v, i) =>
            `<div class="tile${i === added ? ' new' : ''}"${v ? ` data-v="${v}"` : ''}>${v || ''}</div>`).join('')}</div>`;
        $('score').textContent = score;
        $('best').textContent = Math.max(score, best());
    }

    function slide(values) {
        const out = values.filter(Boolean);
        for (let i = 0; i < out.length - 1; i++) {
            if (out[i] !== out[i + 1]) continue;
            out[i] *= 2;
            score += out[i];
            out.splice(i + 1, 1);
        }
        return [...out, 0, 0, 0, 0].slice(0, 4);
    }

    function move(dir) {
        if (over || Kit.paused) return;
        const before = board.join();
        const scored = score;
        for (const line of LINES[dir]) {
            const values = slide(line.map((i) => board[i]));
            line.forEach((i, n) => { board[i] = values[n]; });
        }
        if (board.join() === before) return;
        addTile();
        render();
        Kit.sound(score > scored ? 'hit' : 'tap');
        if (!reached && board.includes(2048)) {
            reached = true;
            Kit.sound('win');
            Kit.say(t.goal, 'good');
        }
        if (!canMove()) finish();
    }

    const canMove = () => board.includes(0) || board.some((v, i) => (i % 4 < 3 && v === board[i + 1]) || (i < 12 && v === board[i + 4]));

    function finish() {
        over = true;
        const record = score > best();
        if (record) localStorage.setItem(BEST, score);
        Kit.end({
            win: record || reached, title: record ? t.record : t.over,
            detail: t.result(Kit.number(score), Kit.number(Math.max(...board))), reward: { xp: Math.floor(score / 10) }
        });
    }

    function play() {
        board = Array(16).fill(0);
        score = 0;
        reached = over = false;
        $('tools').innerHTML = `<span class="badge">${Kit.label(t.score, '<span id="score"></span>')}</span><span class="badge">🏆 ${Kit.label(t.best, '<span id="best"></span>')}</span>`;
        addTile();
        addTile();
        render();
    }

    let from = null;
    document.addEventListener('pointerdown', (e) => { from = e.target.closest('#board') ? { x: e.clientX, y: e.clientY } : null; });
    document.addEventListener('pointerup', (e) => {
        if (!from) return;
        const dx = e.clientX - from.x, dy = e.clientY - from.y;
        from = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;
        if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
        else move(dy > 0 ? 'down' : 'up');
    });
    document.addEventListener('keydown', (e) => {
        const dir = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[e.key];
        if (dir) { e.preventDefault(); move(dir); }
    });

    Kit.classic({ id: '2048', text: TEXT, play });
})();

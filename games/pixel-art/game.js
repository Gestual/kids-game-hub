// Pixel Art : chaque calcul donne le numéro de la couleur.
(() => {
    const TEXT = {
        fr: {
            title: 'Pixel Art', begin: 'Choisis une couleur, puis les cases dont le calcul donne son numéro.', choose: 'Choisis un dessin à colorier !',
            rules: ['Chaque couleur a un numéro.', 'Choisis une couleur, puis cherche les cases dont le calcul donne ce numéro : 1 + 2 donne la couleur 3.', 'Glisse le doigt pour colorier plusieurs cases d\'affilée.', 'Colorie toutes les cases pour voir le dessin.'],
            progress: 'Dessin', wrong: (sum) => `${sum} ne donne pas ce numéro. Calcule encore !`, win: "Chef-d'œuvre terminé !", hint: (sum, id) => `${sum} = ${id} : c'est la couleur ${id}.`, color: (n) => `Couleur ${n}`
        },
        en: {
            title: 'Pixel Art', begin: 'Choose a colour, then the squares whose sum gives its number.', choose: 'Pick a picture to colour!',
            rules: ['Every colour has a number.', 'Choose a colour, then look for the squares whose sum gives that number: 1 + 2 is colour 3.', 'Drag your finger to colour several squares in a row.', 'Colour every square to see the picture.'],
            progress: 'Picture', wrong: (sum) => `${sum} does not give that number. Work it out again!`, win: 'Masterpiece complete!', hint: (sum, id) => `${sum} = ${id}: that is colour ${id}.`, color: (n) => `Colour ${n}`
        },
        es: {
            title: 'Pixel Art', begin: 'Elige un color y luego las casillas cuyo cálculo da su número.', choose: '¡Elige un dibujo para colorear!',
            rules: ['Cada color tiene un número.', 'Elige un color y busca las casillas cuyo cálculo da ese número: 1 + 2 es el color 3.', 'Desliza el dedo para colorear varias casillas seguidas.', 'Colorea todas las casillas para ver el dibujo.'],
            progress: 'Dibujo', wrong: (sum) => `${sum} no da ese número. ¡Calcula otra vez!`, win: '¡Obra maestra terminada!', hint: (sum, id) => `${sum} = ${id}: es el color ${id}.`, color: (n) => `Color ${n}`
        }
    };
    const t = TEXT[Kit.lang];
    const SIZE = { easy: 8, medium: 12, hard: 16 }[Kit.difficulty];
    const DONE = 'pixel_art_completed';
    const PICTURES = window.PIXEL_ART_DATA.filter((p) => p.size === SIZE);
    const $ = (id) => document.getElementById(id);
    const completed = () => { try { return JSON.parse(localStorage.getItem(DONE)) || []; } catch { return []; } };

    let picture, cells, color, over, painting = false; // cells : { id, sum, done } ou null si la case est vide

    function makeSum(id) {
        if (Math.random() > .5) {
            const a = Kit.rand(0, id - 1);
            return `${a}+${id - a}`;
        }
        const b = Kit.rand(1, 5);
        return `${id + b}−${b}`;
    }

    function menu() {
        const done = completed();
        return `<p class="menu-title">${t.choose}</p><div class="items">${PICTURES.map((p, i) =>
            `<button class="stage${done.includes(p.id) ? ' done' : ''}" data-item="${i}">${i + 1}<small>${done.includes(p.id) ? '✓' : '&nbsp;'}</small></button>`).join('')}</div>`;
    }

    const percent = (part) => `${Math.floor(part * 100)}${Kit.lang === 'en' ? '' : '\u00a0'}%`;

    function renderTools() {
        const used = [...new Set(cells.filter(Boolean).map((c) => c.id))].sort((a, b) => a - b);
        const left = (id) => cells.some((c) => c && c.id === id && !c.done);
        const all = cells.filter(Boolean);
        $('tools').innerHTML = `<span class="badge">${Kit.label(t.progress, percent(all.filter((c) => c.done).length / all.length))}</span>
            ${used.map((id) => `<button class="color${left(id) ? '' : ' finished'}" data-color="${id}" style="background:${picture.palette[id]}" aria-label="${t.color(id)}" aria-pressed="${id === color}"><b>${id}</b></button>`).join('')}`;
    }

    // first : premier contact. En glissant, les cases d'une autre couleur sont ignorées.
    async function paint(el, first) {
        const cell = cells[el.dataset.cell];
        if (!cell || cell.done || over) return;
        if (cell.id !== color) {
            if (!first) return;
            Kit.sound('bad');
            Kit.say(t.wrong(cell.sum), 'bad');
            el.classList.add('wrong');
            setTimeout(() => el.classList.remove('wrong'), 400);
            return;
        }
        cell.done = true;
        el.classList.add('done');
        el.style.background = picture.palette[cell.id];
        el.textContent = '';
        Kit.sound('tap');
        Kit.xp(Math.max(1, Math.floor(80 / SIZE)));
        renderTools();
        if (cells.some((c) => c && !c.done)) return;
        over = true;
        const current = picture, done = completed();
        if (!done.includes(picture.id)) localStorage.setItem(DONE, JSON.stringify([...done, picture.id]));
        await Kit.wait(500);
        if (current !== picture) return;
        Kit.end({
            title: t.win, detail: '', reward: { xp: SIZE * 10 },
            art: `<div class="picture" style="grid-template:repeat(${SIZE},1fr)/repeat(${SIZE},1fr)">${current.grid.flat().map((id) => `<i${id ? ` style="background:${current.palette[id]}"` : ''}></i>`).join('')}</div>`
        });
    }

    function hint() {
        const next = cells.find((c) => c && !c.done);
        if (!next) return '';
        color = next.id;
        renderTools();
        return t.hint(next.sum, next.id);
    }

    function play(i) {
        picture = PICTURES[i];
        cells = picture.grid.flat().map((id) => (id ? { id, sum: makeSum(id), done: false } : null));
        color = Math.min(...cells.filter(Boolean).map((c) => c.id));
        over = painting = false;
        $('board').innerHTML = `<div class="grid panel" style="--n:${SIZE}">${cells.map((c, n) => (c ? `<button class="cell" data-cell="${n}">${c.sum}</button>` : '<span class="cell blank"></span>')).join('')}</div>`;
        renderTools();
    }

    // Une case se colorie au toucher, à la souris ou au clavier (touche Entrée).
    document.addEventListener('pointerdown', (e) => {
        const cell = e.target.closest('[data-cell]');
        if (!cell) return;
        painting = true;
        paint(cell, true);
    });
    document.addEventListener('pointermove', (e) => {
        if (!painting) return;
        const cell = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-cell]');
        if (cell) paint(cell, false);
    });
    for (const type of ['pointerup', 'pointercancel']) document.addEventListener(type, () => { painting = false; });
    document.addEventListener('click', (e) => {
        const chosen = e.target.closest('[data-color]'), cell = e.target.closest('[data-cell]');
        if (chosen) { color = Number(chosen.dataset.color); Kit.sound('tap'); renderTools(); }
        if (cell && e.detail === 0) paint(cell, true);
    });

    Kit.classic({ id: 'pixel_art', text: TEXT, menu, play, hint, stop: () => { picture = null; } });
})();

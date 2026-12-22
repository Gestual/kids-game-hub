// Sous-marin Abysse : placer le sous-marin au bon endroit sur une droite graduée, puis dans un repère.
(() => {
    const TEXT = {
        fr: {
            title: 'Sous-marin Abysse', begin: "Glisse le sous-marin jusqu'à la bonne position.",
            pitch: 'Le sonar a repéré un trésor. Amène le sous-marin exactement à la bonne position, puis lance la pince !',
            about: ["Se repérer sur une ligne graduée jusqu'à 1 000.", 'Viser entre deux graduations avec des nombres à virgule et des fractions.', "Sous le niveau de la mer : les nombres négatifs et les coordonnées.", 'Calculer avec des nombres relatifs pour trouver la position.'],
            rules: ['Lis la position donnée par le sonar.', 'Glisse le sous-marin sur la ligne. Les flèches permettent de régler finement.', "Dans un repère, le premier nombre se lit à l'horizontale et le second à la verticale.", 'Lance la pince quand tu es prêt.'],
            sonar: (i, n) => `Trésor ${i} sur ${n}`, grab: 'Lancer la pince', up: 'Un peu plus haut', down: 'Un peu plus bas',
            hit: 'Trésor trouvé !', bull: 'Pile dessus !', miss: (a, b) => `Tu es à ${a}. Le trésor était à ${b}.`,
            missXY: (a, b) => `Tu es en ${a}. Le trésor était en ${b}.`, opposite: (b) => `Attention au signe : ${b} est de l'autre côté de 0.`,
            swapped: "Tu as inversé les deux nombres : d'abord l'horizontale, ensuite la verticale.", equals: 'Le calcul donne', lost: "Plus d'oxygène, il faut remonter.",
            perfect: 'Tous les trésors du premier coup !', misses: (n) => `${n} trésor${n > 1 ? 's' : ''} manqué${n > 1 ? 's' : ''}.`, bulls: (n) => `${n} tir${n > 1 ? 's' : ''} parfait${n > 1 ? 's' : ''}.`,
            hBetween: (a, b) => `La position se trouve entre ${a} et ${b}.`, hCalc: (v) => `Le résultat du calcul est ${v}.`, hXY: (x, y) => `Pars de 0 : va jusqu'à ${x} à l'horizontale, puis jusqu'à ${y} à la verticale.`
        },
        en: {
            title: 'Abyss Submarine', begin: 'Drag the submarine to the right position.',
            pitch: 'Sonar has found a treasure. Take the submarine to the exact position, then launch the claw!',
            about: ['Find your way on a number line up to 1,000.', 'Aim between two marks with decimals and fractions.', 'Below sea level: negative numbers and coordinates.', 'Calculate with negative numbers to find the position.'],
            rules: ['Read the position given by the sonar.', 'Drag the submarine along the line. The arrows let you fine-tune.', 'On a grid, the first number is read across and the second one up or down.', 'Launch the claw when you are ready.'],
            sonar: (i, n) => `Treasure ${i} of ${n}`, grab: 'Launch the claw', up: 'A little higher', down: 'A little lower',
            hit: 'Treasure found!', bull: 'Bullseye!', miss: (a, b) => `You are at ${a}. The treasure was at ${b}.`,
            missXY: (a, b) => `You are at ${a}. The treasure was at ${b}.`, opposite: (b) => `Watch the sign: ${b} is on the other side of 0.`,
            swapped: 'You swapped the two numbers: across first, then up or down.', equals: 'The calculation gives', lost: 'Out of oxygen, time to surface.',
            perfect: 'Every treasure first time!', misses: (n) => `${n} treasure${n > 1 ? 's' : ''} missed.`, bulls: (n) => `${n} bullseye${n > 1 ? 's' : ''}.`,
            hBetween: (a, b) => `The position is between ${a} and ${b}.`, hCalc: (v) => `The result of the calculation is ${v}.`, hXY: (x, y) => `Start at 0: go across to ${x}, then up or down to ${y}.`
        },
        es: {
            title: 'Submarino Abismo', begin: 'Arrastra el submarino hasta la posición correcta.',
            pitch: 'El sonar ha detectado un tesoro. Lleva el submarino a la posición exacta y lanza la pinza.',
            about: ['Orientarse en una recta graduada hasta 1000.', 'Apuntar entre dos marcas con decimales y fracciones.', 'Bajo el nivel del mar: números negativos y coordenadas.', 'Calcular con números negativos para hallar la posición.'],
            rules: ['Lee la posición que da el sonar.', 'Arrastra el submarino por la recta. Las flechas permiten ajustar.', 'En una cuadrícula, el primer número se lee en horizontal y el segundo en vertical.', 'Lanza la pinza cuando quieras.'],
            sonar: (i, n) => `Tesoro ${i} de ${n}`, grab: 'Lanzar la pinza', up: 'Un poco más arriba', down: 'Un poco más abajo',
            hit: '¡Tesoro encontrado!', bull: '¡Justo encima!', miss: (a, b) => `Estás en ${a}. El tesoro estaba en ${b}.`,
            missXY: (a, b) => `Estás en ${a}. El tesoro estaba en ${b}.`, opposite: (b) => `Cuidado con el signo: ${b} está al otro lado del 0.`,
            swapped: 'Has cambiado el orden: primero la horizontal, luego la vertical.', equals: 'El cálculo da', lost: 'Sin oxígeno, hay que subir.',
            perfect: '¡Todos los tesoros a la primera!', misses: (n) => `${n} tesoro${n > 1 ? 's' : ''} fallado${n > 1 ? 's' : ''}.`, bulls: (n) => `${n} tiro${n > 1 ? 's' : ''} perfecto${n > 1 ? 's' : ''}.`,
            hBetween: (a, b) => `La posición está entre ${a} y ${b}.`, hCalc: (v) => `El resultado del cálculo es ${v}.`, hXY: (x, y) => `Empieza en 0: ve hasta ${x} en horizontal y luego hasta ${y} en vertical.`
        }
    };

    const round = (n) => Math.round(n * 10000) / 10000;
    const num = (n) => Kit.number(round(n)).replace('-', '−');
    const par = (n) => (n < 0 ? `(${num(n)})` : num(n));
    const point = (p) => `(${num(p.x)} ; ${num(p.y)})`;

    // Droite : bornes, pas des graduations, pas des étiquettes, pas des valeurs demandées.
    const L = (min, max, tick, label, step, ask = 'plain') => ({ min, max, tick, label, step, ask });
    // Repère : bornes et pas des points.
    const G = (size, step = 1, ask = 'plain') => ({ size, step, ask, plane: true });
    const LEVELS = [
        [L(0, 20, 1, 5, 1), L(0, 100, 10, 50, 10), L(0, 100, 5, 20, 5), L(0, 100, 10, 50, 1), L(0, 200, 10, 100, 5), L(0, 500, 50, 100, 10), L(0, 1000, 100, 500, 50), L(200, 300, 10, 50, 1), L(0, 1000, 100, 500, 10), L(500, 1000, 50, 250, 5)],
        [L(0, 5, .5, 1, .5), L(0, 2, .1, 1, .1), L(0, 10, 1, 5, .1), L(3, 4, .1, 1, .01), L(0, 3, .25, 1, .25, 'frac'), L(0, 1, .1, .5, .01), L(6, 8, .1, 1, .05), L(0, 2, .2, 1, .1, 'frac'), L(0, 10, 1, 5, .25), L(2, 3, .1, .5, .005)],
        [L(-10, 10, 1, 5, 1), L(-50, 50, 10, 50, 5), G(5), L(-5, 5, 1, 5, .5), L(-100, 20, 10, 50, 1), G(6), L(-2, 2, .5, 1, .1), L(-3, 3, .5, 1, .25, 'frac'), G(4, .5), L(-1, 1, .1, .5, .01)],
        [L(-20, 20, 5, 10, 1, 'add'), L(-30, 30, 5, 10, 1, 'sub'), G(6, 1, 'add'), L(-10, 10, 1, 5, .5, 'add'), L(-40, 40, 5, 20, 1, 'mix'), L(-60, 60, 10, 30, 1, 'mul'), G(6, 1, 'sub'), L(-5, 5, 1, 5, .1, 'sub'), G(5, .5, 'mix'), L(-60, 60, 10, 30, 1, 'big')]
    ];
    const COUNT = 6;

    let t, level, stage, cfg, index, lives, misses, bulls, goal, pos, busy = false, seen;
    const $ = (id) => document.getElementById(id);
    const SUB = `<svg viewBox="0 0 120 80" aria-hidden="true"><g stroke="#14213d" stroke-width="4" stroke-linejoin="round"><path d="M50 22V8h22v14z" fill="#ffb627"/><path d="M14 32 2 22v40l12-10z" fill="#e4572e"/><rect x="12" y="20" width="102" height="46" rx="23" fill="#ffb627"/><circle cx="46" cy="42" r="10" fill="#bfe8ff"/><circle cx="76" cy="42" r="10" fill="#bfe8ff"/></g></svg>`;

    function expressionFor(v, ask, span) {
        if (ask === 'plain') return { html: num(v) };
        if (ask === 'frac') {
            const d = [2, 4, 5, 10, 8].find((k) => Number.isInteger(round(v * k))) || 100, n = Math.abs(round(v * d));
            return { html: Number.isInteger(v) ? num(v) : `${v < 0 ? '−' : ''}${Kit.fraction(n, d)}` };
        }
        const kind = ask === 'mix' ? Kit.pick(['add', 'sub']) : ask;
        const step = cfg.step, some = (max) => Kit.rand(-max / step, max / step) * step;
        if (kind === 'mul' || kind === 'big') {
            const options = [2, 3, 4, 5, 6, 7, 8, 9].filter((k) => v % k === 0 && Math.abs(v / k) > 1);
            if (kind === 'big' || !options.length) {
                const a = Kit.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = Kit.pick([-7, -5, -4, -3, 3, 4, 6]), rest = v - a * b;
                return { html: `${num(a)} × ${par(b)} ${rest < 0 ? '−' : '+'} ${num(Math.abs(rest))}`, calc: true };
            }
            const k = Kit.pick(options) * Kit.pick([-1, 1]);
            return { html: `${num(k)} × ${par(v / k)}`, calc: true };
        }
        let a;
        do a = round(some(span)); while (a === 0 || a === v);
        return kind === 'add' ? { html: `${num(a)} + ${par(round(v - a))}`, calc: true } : { html: `${num(a)} − ${par(round(a - v))}`, calc: true };
    }

    function makeGoal() {
        for (let tries = 0; ; tries++) {
            const draw = (min, max) => round(Kit.rand(Math.ceil(min / cfg.step), Math.floor(max / cfg.step)) * cfg.step);
            let g;
            if (cfg.plane) {
                g = { x: draw(-cfg.size, cfg.size), y: draw(-cfg.size, cfg.size) };
                if (g.x === g.y || !g.x || !g.y) continue;
                const ex = expressionFor(g.x, cfg.ask, cfg.size), ey = expressionFor(g.y, cfg.ask, cfg.size);
                g.html = `<span class="axis">(${ex.html} ;</span> <span class="axis">${ey.html})</span>`;
                g.calc = ex.calc || ey.calc;
            } else {
                const v = draw(cfg.min, cfg.max);
                if (v === cfg.min || v === cfg.max || v === 0) continue;
                // Une valeur étiquetée se lit sans réfléchir : on l'évite.
                if (Number.isInteger(round(v / cfg.label)) && tries < 200) continue;
                g = { v, ...expressionFor(v, cfg.ask, (cfg.max - cfg.min) / 2) };
            }
            const id = cfg.plane ? point(g) : String(g.v);
            if (seen.includes(id) && tries < 200) continue;
            seen.push(id);
            return g;
        }
    }

    function play(l, s) {
        level = l; stage = s; cfg = LEVELS[l][s]; t = TEXT[Kit.lang];
        index = 0; lives = 3; misses = 0; bulls = 0; seen = [];
        Kit.hearts(lives);
        $('tools').innerHTML = `${cfg.plane ? '' : `<button class="btn nudge" data-nudge="1" aria-label="${t.up}">▲</button><button class="btn nudge" data-nudge="-1" aria-label="${t.down}">▼</button>`}
            <button class="btn go" data-grab>🦾 ${t.grab}</button>`;
        next();
    }

    function next() {
        busy = false;
        goal = makeGoal();
        pos = cfg.plane ? { x: 0, y: 0 } : cfg.min < 0 ? 0 : (cfg.min + cfg.max) / 2;
        render();
    }

    // --- Géométrie : valeur <-> pixels ---
    const PAD = { top: 98, bottom: 30 };
    function box() {
        const sea = $('sea'), w = sea.clientWidth, h = sea.clientHeight, top = h < 330 ? 84 : PAD.top;
        if (!cfg.plane) return { w, h, x: Math.max(74, w * .24), y: (v) => top + (cfg.max - v) / (cfg.max - cfg.min) * (h - top - PAD.bottom) };
        const cell = Math.min((h - top - 26) / 2, (w - 40) / 2) / cfg.size, cx = w / 2, cy = top + (h - top - 26) / 2;
        return { w, h, cell, cx, cy, px: (v) => cx + v * cell, y: (v) => cy - v * cell };
    }

    function render() {
        $('board').innerHTML = `<div class="sea" id="sea"><svg class="world" id="world" aria-hidden="true"></svg>
            <div class="contact"><small>📡 ${t.sonar(index + 1, COUNT)}</small><b>${goal.html}</b></div>
            <div id="marks"></div><div class="sub" id="sub">${SUB}</div></div>`;
        drawWorld();
        moveSub();
    }

    function drawWorld() {
        const b = box(), parts = [], line = (x1, y1, x2, y2, kind) => parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${kind}"/>`);
        const text = (x, y, value, anchor = 'end') => parts.push(`<text x="${x}" y="${y}" text-anchor="${anchor}">${num(value)}</text>`);
        const surface = cfg.plane || cfg.min < 0 ? b.y(0) : 0;
        parts.push(`<rect width="${b.w}" height="${b.h}" fill="#7cc6e6"/><rect y="${surface}" width="${b.w}" height="${b.h - surface}" fill="#0f6c8c"/>
            <path d="M0 ${b.h}V${b.h - 16}q${b.w * .2}-22 ${b.w * .4} 0t${b.w * .6} -4V${b.h}z" fill="#d9b96e"/>`);
        for (let i = 0; i < 7; i++) parts.push(`<circle cx="${b.w * (.45 + (i * 37 % 50) / 100)}" cy="${surface + (b.h - surface) * (.2 + (i * 29 % 65) / 100)}" r="${3 + i % 4 * 2}" fill="#fff" opacity=".22"/>`);
        if (cfg.plane) {
            for (let i = -cfg.size; i <= cfg.size; i++) {
                line(b.px(i), b.y(-cfg.size), b.px(i), b.y(cfg.size), i ? 'grid' : 'axis');
                line(b.px(-cfg.size), b.y(i), b.px(cfg.size), b.y(i), i ? 'grid' : 'axis');
            }
            for (const i of [-cfg.size, -1, 1, cfg.size]) { text(b.px(i), b.y(0) + 18, i, 'middle'); text(b.px(0) - 6, b.y(i) + 6, i); }
        } else {
            line(b.x, b.y(cfg.min), b.x, b.y(cfg.max), 'axis');
            const n = Math.round((cfg.max - cfg.min) / cfg.tick);
            for (let i = 0; i <= n; i++) {
                const v = round(cfg.min + i * cfg.tick), big = Number.isInteger(round(v / cfg.label));
                line(b.x - (big ? 14 : 8), b.y(v), b.x + (big ? 14 : 8), b.y(v), big ? 'axis' : 'minor');
                if (big) text(b.x - 20, b.y(v) + 6, v);
            }
        }
        const svg = $('world');
        svg.setAttribute('viewBox', `0 0 ${b.w} ${b.h}`);
        svg.innerHTML = parts.join('');
    }

    function moveSub() {
        const b = box(), sub = $('sub');
        if (cfg.plane) {
            const s = Math.max(.36, Math.min(.7, b.cell / 60));
            sub.style.transform = `translate(${b.px(pos.x) - 42 * s}px, ${b.y(pos.y) - 30 * s}px) scale(${s})`;
            sub.style.transformOrigin = '0 0';
        } else sub.style.transform = `translate(${b.x + 16}px, ${b.y(pos) - 30}px)`;
    }

    // Montre où se trouvait le trésor.
    function mark(icon, at, label) {
        const b = box(), el = document.createElement('div');
        el.className = 'mark';
        el.innerHTML = `${icon}<span>${label}</span>`;
        $('marks').append(el);
        const x = cfg.plane ? b.px(at.x) : b.x + 128, y = b.y(cfg.plane ? at.y : at);
        el.style.transform = `translate(${Math.max(2, Math.min(b.w - el.offsetWidth - 2, x - (cfg.plane ? el.offsetWidth / 2 : 0)))}px, ${Math.min(b.h - el.offsetHeight, y - 18)}px)`;
    }

    async function grab() {
        busy = true;
        let ok, bull = false, text;
        if (cfg.plane) {
            ok = pos.x === goal.x && pos.y === goal.y;
            text = ok ? t.hit : pos.x === goal.y && pos.y === goal.x ? t.swapped : t.missXY(point(pos), point(goal));
        } else {
            const gap = Math.abs(pos - goal.v) / (cfg.max - cfg.min);
            ok = gap <= .028;
            bull = gap <= .009;
            const shown = Number(pos.toPrecision(3));
            const mirrored = !ok && Math.abs(pos + goal.v) / (cfg.max - cfg.min) <= .028;
            text = ok ? (bull ? t.bull : t.hit) : mirrored ? t.opposite(num(goal.v)) : t.miss(num(shown), num(goal.v));
        }
        if (ok && goal.calc) text += ` ${t.equals} ${cfg.plane ? point(goal) : num(goal.v)}.`;
        mark(ok ? '💎' : '🧰', cfg.plane ? goal : goal.v, cfg.plane ? point(goal) : num(goal.v));
        if (bull) bulls++;
        if (!ok) { misses++; lives--; Kit.hearts(lives); }
        Kit.sound(ok ? 'good' : 'bad');
        Kit.say(text, ok ? 'good' : 'bad');
        const current = goal;
        await Kit.wait(ok ? 1500 : 3200);
        if (current !== goal || !busy || $('play').hidden) return;
        if (lives <= 0) return Kit.lose(`${t.lost}<br>${text}`);
        index++;
        if (index === COUNT) {
            const parts = [misses ? t.misses(misses) : t.perfect];
            if (bulls) parts.push(t.bulls(bulls));
            return Kit.finish({ stars: misses === 0 ? 3 : misses === 1 ? 2 : 1, detail: parts.join(' ') });
        }
        Kit.say(t.begin);
        next();
    }

    function hint() {
        if (busy) return '';
        if (goal.calc) return t.hCalc(cfg.plane ? point(goal) : num(goal.v));
        if (cfg.plane) return t.hXY(num(goal.x), num(goal.y));
        const low = Math.floor(round(goal.v / cfg.tick)) * cfg.tick;
        return t.hBetween(num(low), num(low + cfg.tick));
    }

    function pointer(e) {
        const sea = e.target.closest('#sea');
        if (!sea || busy || (e.type === 'pointermove' && !e.buttons)) return;
        const r = sea.getBoundingClientRect(), b = box(), x = e.clientX - r.left, y = e.clientY - r.top;
        const limit = (v, min, max) => Math.max(min, Math.min(max, v));
        if (cfg.plane) {
            const snap = (v) => round(limit(Math.round(v / b.cell / cfg.step) * cfg.step, -cfg.size, cfg.size)) + 0;
            pos = { x: snap(x - b.cx), y: snap(b.cy - y) };
        } else pos = limit(cfg.max - (y - b.y(cfg.max)) / (b.y(cfg.min) - b.y(cfg.max)) * (cfg.max - cfg.min), cfg.min, cfg.max);
        moveSub();
    }
    function nudge(dx, dy) {
        const limit = (v, min, max) => round(Math.max(min, Math.min(max, v)));
        if (cfg.plane) pos = { x: limit(pos.x + dx * cfg.step, -cfg.size, cfg.size), y: limit(pos.y + dy * cfg.step, -cfg.size, cfg.size) };
        else pos = Math.max(cfg.min, Math.min(cfg.max, pos + dy * (cfg.max - cfg.min) / 200));
        moveSub();
    }

    document.addEventListener('pointerdown', pointer);
    document.addEventListener('pointermove', pointer);
    document.addEventListener('click', (e) => {
        if (busy) return;
        const arrow = e.target.closest('[data-nudge]');
        if (arrow) nudge(0, Number(arrow.dataset.nudge));
        if (e.target.closest('[data-grab]')) grab();
    });
    document.addEventListener('keydown', (e) => {
        if (busy || !goal || $('play').hidden || Kit.paused) return;
        const move = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
        if (move) { e.preventDefault(); nudge(...move); }
    });
    addEventListener('resize', () => { if (goal && !$('play').hidden) { $('marks').innerHTML = ''; drawWorld(); moveSub(); } });

    Kit.start({ id: 'abyss_sub', art: SUB, text: TEXT, lessons: LESSONS, play, stop: () => { busy = false; }, hint });
})();

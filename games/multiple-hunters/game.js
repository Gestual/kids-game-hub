// Chasseurs de multiples : une arme ne blesse un monstre que si elle divise son nombre.
// Le monstre garde le quotient ; il disparaît à 1. Le bouclier bat un nombre qu'aucune arme ne divise.
(() => {
    const TEXT = {
        fr: {
            title: 'Chasseurs de multiples',
            pitch: "Des monstres attaquent le château. Une arme ne les touche que si elle divise leur nombre !",
            about: [
                'Les tables de 2 à 9.',
                'Les critères de divisibilité, et le bouclier contre les nombres indivisibles.',
                "Trouve le chemin le plus court : chaque coup en trop te coûte.",
                'Décompose chaque monstre en nombres premiers.'
            ],
            rules: [
                "Touche une arme pour attaquer le monstre visé. L'arme 7 transforme 42 en 6, car 42 ÷ 7 = 6.",
                "Continue jusqu'à 1 pour le faire disparaître.",
                "Si aucune arme ne divise le nombre, utilise le bouclier quand tu l'as.",
                'Touche un autre monstre pour changer de cible.'
            ],
            begin: 'Choisis une arme qui divise le nombre visé.',
            shield: 'Aucune ne marche', calm: 'Mode tranquille : les monstres attendent',
            miss: (n, w, q, r) => `${n} n'est pas divisible par ${w} : ${w} × ${q} = ${w * q}, il reste ${r}.`,
            missShield: (n, w) => `Une arme marchait : ${n} = ${w} × ${n / w}.`,
            inDoor: (n) => `Le monstre ${n} a atteint le château !`,
            shielded: (n, prime) => (prime ? `Bien vu : ${n} est un nombre premier.` : `Bien vu : aucune arme ne divise ${n}.`),
            best: (n) => `${n} coup${n > 1 ? 's' : ''} min.`,
            perfect: 'Aucune erreur, bravo !', mistakes: (n) => `${n} erreur${n > 1 ? 's' : ''}.`, detours: (n) => `${n} coup${n > 1 ? 's' : ''} en trop.`,
            remember: 'À retenir :', lost: 'Le château est tombé.', boss: 'Le chef arrive !',
            none: (n) => `Teste chaque arme : ${n} tombe-t-il juste avec l'une d'elles ?`,
            rule: {
                2: (n) => `${n} se termine par ${n % 10} : c'est un nombre pair.`,
                3: (n, s) => `Additionne les chiffres de ${n} : tu trouves ${s}, qui est dans la table de 3.`,
                4: (n) => `Regarde les deux derniers chiffres de ${n} : ${n % 100} est dans la table de 4.`,
                5: (n) => `${n} se termine par ${n % 10}. Quelle table finit toujours par 0 ou 5 ?`,
                6: (n) => `${n} est pair, et il est aussi dans la table de 3.`,
                9: (n, s) => `Additionne les chiffres de ${n} : tu trouves ${s}, qui est dans la table de 9.`,
                10: (n) => `${n} se termine par 0.`
            },
            split: (n, a, b) => `Découpe ${n} en ${a} + ${b}. Les deux morceaux sont dans la même table.`
        },
        en: {
            title: 'Multiple Hunters',
            pitch: 'Monsters are attacking the castle. A weapon only hits if it divides their number!',
            about: [
                'Times tables from 2 to 9.',
                'Divisibility rules, plus the shield against numbers nothing divides.',
                'Find the shortest path: every extra hit costs you.',
                'Break each monster down into prime numbers.'
            ],
            rules: [
                'Tap a weapon to attack the targeted monster. Weapon 7 turns 42 into 6, because 42 ÷ 7 = 6.',
                'Keep going down to 1 to make it vanish.',
                'If no weapon divides the number, use the shield when you have it.',
                'Tap another monster to change target.'
            ],
            begin: 'Choose a weapon that divides the targeted number.',
            shield: 'None of them works', calm: 'Calm mode: monsters wait for you',
            miss: (n, w, q, r) => `${n} is not divisible by ${w}: ${w} × ${q} = ${w * q}, remainder ${r}.`,
            missShield: (n, w) => `One weapon did work: ${n} = ${w} × ${n / w}.`,
            inDoor: (n) => `Monster ${n} reached the castle!`,
            shielded: (n, prime) => (prime ? `Well spotted: ${n} is a prime number.` : `Well spotted: no weapon divides ${n}.`),
            best: (n) => `min. ${n} hit${n > 1 ? 's' : ''}`,
            perfect: 'No mistakes, bravo!', mistakes: (n) => `${n} mistake${n > 1 ? 's' : ''}.`, detours: (n) => `${n} extra hit${n > 1 ? 's' : ''}.`,
            remember: 'Remember:', lost: 'The castle has fallen.', boss: 'Here comes the boss!',
            none: (n) => `Try each weapon in your head: does one of them divide ${n} exactly?`,
            rule: {
                2: (n) => `${n} ends in ${n % 10}: it is an even number.`,
                3: (n, s) => `Add up the digits of ${n}: you get ${s}, which is in the 3 times table.`,
                4: (n) => `Look at the last two digits of ${n}: ${n % 100} is in the 4 times table.`,
                5: (n) => `${n} ends in ${n % 10}. Which table always ends in 0 or 5?`,
                6: (n) => `${n} is even, and it is also in the 3 times table.`,
                9: (n, s) => `Add up the digits of ${n}: you get ${s}, which is in the 9 times table.`,
                10: (n) => `${n} ends in 0.`
            },
            split: (n, a, b) => `Split ${n} into ${a} + ${b}. Both parts are in the same times table.`
        },
        es: {
            title: 'Cazadores de múltiplos',
            pitch: '¡Los monstruos atacan el castillo! Un arma solo les da si divide su número.',
            about: [
                'Las tablas del 2 al 9.',
                'Los criterios de divisibilidad y el escudo contra los números indivisibles.',
                'Encuentra el camino más corto: cada golpe de más te cuesta.',
                'Descompón cada monstruo en números primos.'
            ],
            rules: [
                'Toca un arma para atacar al monstruo elegido. El arma 7 convierte 42 en 6, porque 42 ÷ 7 = 6.',
                'Sigue hasta llegar a 1 para que desaparezca.',
                'Si ningún arma divide el número, usa el escudo cuando lo tengas.',
                'Toca otro monstruo para cambiar de objetivo.'
            ],
            begin: 'Elige un arma que divida el número elegido.',
            shield: 'Ninguna sirve', calm: 'Modo tranquilo: los monstruos esperan',
            miss: (n, w, q, r) => `${n} no es divisible por ${w}: ${w} × ${q} = ${w * q}, sobran ${r}.`,
            missShield: (n, w) => `Un arma sí servía: ${n} = ${w} × ${n / w}.`,
            inDoor: (n) => `¡El monstruo ${n} ha llegado al castillo!`,
            shielded: (n, prime) => (prime ? `Bien visto: ${n} es un número primo.` : `Bien visto: ningún arma divide ${n}.`),
            best: (n) => `mín. ${n} golpe${n > 1 ? 's' : ''}`,
            perfect: '¡Ningún error, bravo!', mistakes: (n) => `${n} error${n > 1 ? 'es' : ''}.`, detours: (n) => `${n} golpe${n > 1 ? 's' : ''} de más.`,
            remember: 'Recuerda:', lost: 'El castillo ha caído.', boss: '¡Llega el jefe!',
            none: (n) => `Prueba cada arma: ¿alguna divide ${n} exactamente?`,
            rule: {
                2: (n) => `${n} termina en ${n % 10}: es un número par.`,
                3: (n, s) => `Suma las cifras de ${n}: da ${s}, que está en la tabla del 3.`,
                4: (n) => `Mira las dos últimas cifras de ${n}: ${n % 100} está en la tabla del 4.`,
                5: (n) => `${n} termina en ${n % 10}. ¿Qué tabla acaba siempre en 0 o 5?`,
                6: (n) => `${n} es par y también está en la tabla del 3.`,
                9: (n, s) => `Suma las cifras de ${n}: da ${s}, que está en la tabla del 9.`,
                10: (n) => `${n} termina en 0.`
            },
            split: (n, a, b) => `Divide ${n} en ${a} + ${b}. Las dos partes están en la misma tabla.`
        }
    };

    // Pour chaque niveau : armes de chaque étape, nombre de facteurs, valeur maximale, temps de traversée en secondes.
    const LEVELS = [
        {
            arsenals: [[2, 5], [2, 3, 5], [2, 3, 4], [3, 4, 5], [2, 3, 4, 5], [2, 3, 6, 7], [6, 7, 8], [7, 8, 9], [2, 3, 8, 9], [2, 3, 5, 7, 8, 9]],
            factors: [2, 3], max: [50, 81], time: [32, 22], shield: false
        },
        {
            arsenals: [[2, 5, 10], [2, 3, 5], [3, 5, 9], [2, 3, 4, 5], [2, 3, 5, 10], [4, 5, 9], [2, 3, 7], [3, 4, 5, 9], [2, 5, 9, 10], [2, 3, 5, 7]],
            factors: [2, 3], max: [150, 400], time: [36, 27], shield: true
        },
        {
            arsenals: [[2, 3, 4], [2, 3, 6], [2, 3, 4, 8], [3, 5, 9], [2, 3, 4, 5, 6], [2, 4, 5, 10], [4, 6, 9], [3, 7, 9], [5, 6, 8, 12], [2, 3, 4, 6, 7, 9]],
            factors: [2, 3], max: [300, 900], time: [44, 32], shield: true, efficient: true
        },
        {
            arsenals: [[2, 3, 5], [2, 3, 7], [2, 3, 5, 7], [3, 5, 7], [2, 3, 5, 7], [2, 3, 11], [2, 5, 7, 11], [3, 7, 11, 13], [2, 3, 5, 7, 11], [2, 3, 5, 7, 11, 13]],
            factors: [3, 4], max: [400, 1800], time: [52, 38], shield: true
        }
    ];
    const ICONS = { 2: '🗡️', 3: '🔱', 4: '🪓', 5: '🏹', 6: '🔨', 7: '⚔️', 8: '⛏️', 9: '🪃', 10: '💣', 11: '🔥', 12: '⚡', 13: '❄️' };
    const COLORS = ['#7bc86c', '#c77dff', '#5fc9e8', '#ff8fab', '#ffd166', '#9ad1b3'];
    const LANES = 3;

    const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

    // Nombre minimal de coups pour vaincre n (Infinity si c'est impossible).
    function minHits(n, arsenal, shield) {
        if (n === 1) return 0;
        const options = arsenal.filter((w) => n % w === 0);
        if (!options.length) return shield ? 1 : Infinity;
        return 1 + Math.min(...options.map((w) => minHits(n / w, arsenal, shield)));
    }
    // Sans bouclier, aucun choix valable ne doit mener à une impasse.
    function safe(n, arsenal) {
        if (n === 1) return true;
        const options = arsenal.filter((w) => n % w === 0);
        return options.length > 0 && options.every((w) => safe(n / w, arsenal));
    }

    function makeNumber(level, stage, boss) {
        const cfg = LEVELS[level], arsenal = cfg.arsenals[stage];
        const max = (cfg.max[0] + (cfg.max[1] - cfg.max[0]) * stage / 9) * (boss ? 2 : 1);
        for (let tries = 0; tries < 400; tries++) {
            let n = 1;
            const count = Kit.rand(...cfg.factors) + (boss ? 1 : 0);
            for (let i = 0; i < count; i++) n *= Kit.pick(arsenal);
            if (cfg.shield && !boss && Math.random() < .35) {
                const stranger = Kit.pick([7, 11, 13, 17, 19, 23, 29, 31].filter((p) => arsenal.every((w) => p % w)));
                n = Math.random() < .5 ? stranger * Kit.pick(arsenal) : stranger;
            }
            if (n > max || n < (boss ? max * .3 : 4)) continue;
            if (cfg.shield ? minHits(n, arsenal, true) <= 6 : safe(n, arsenal)) return n;
        }
        return arsenal[0] * arsenal[arsenal.length - 1];
    }

    function monsterSvg(color, boss) {
        const horns = Kit.pick([
            '<path d="M26 26 14 6l24 13zM74 26 86 6 62 19z"/>',
            '<path d="M50 18 44 2h12z"/><path d="M34 22 24 8l18 9zM66 22 76 8l-18 9z"/>',
            '<circle cx="30" cy="8" r="6"/><circle cx="70" cy="8" r="6"/><path d="M32 12l6 14M68 12l-6 14" fill="none"/>'
        ]);
        const eyes = Kit.pick([
            '<circle cx="38" cy="36" r="9" fill="#fff"/><circle cx="62" cy="36" r="9" fill="#fff"/><circle cx="35" cy="37" r="4"/><circle cx="59" cy="37" r="4"/>',
            '<circle cx="50" cy="34" r="13" fill="#fff"/><circle cx="46" cy="35" r="6"/>',
            '<path d="M28 30l18 6-2 7a9 9 0 0 1-16-6zM72 30l-18 6 2 7a9 9 0 0 0 16-6z" fill="#fff"/><circle cx="37" cy="39" r="3"/><circle cx="61" cy="39" r="3"/>'
        ]);
        const crown = boss ? '<path d="M30 14 26-8l14 10L50-12l10 14L74-8l-4 22z" fill="#ffb627"/>' : '';
        return `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#14213d" stroke-width="3.5" stroke-linejoin="round" fill="#14213d">
            <g fill="#fff8ea">${horns}</g>
            <path fill="${color}" d="M50 16c26 0 38 18 38 42 0 22-6 36-12 36-5 0-6-6-12-6s-8 6-14 6-8-6-14-6-7 6-12 6c-6 0-12-14-12-36 0-24 12-42 38-42z"/>
            <g>${eyes}</g><path d="M34 78c8 7 24 7 32 0" fill="none"/>${crown}</g></svg>`;
    }

    let t, level, stage, cfg, arsenal, monsters, target, queue, lives, mistakes, detours, lessons, frame, last, spawnIn, running, calmMode = false;
    const board = () => document.getElementById('board');
    const lanes = () => document.getElementById('lanes');

    function play(l, s) {
        level = l; stage = s; t = TEXT[Kit.lang]; cfg = LEVELS[l]; arsenal = cfg.arsenals[s];
        monsters = []; target = null; lives = 3; mistakes = 0; detours = 0; lessons = []; spawnIn = 0;
        const hasBoss = s % 5 === 4;
        queue = [];
        for (let i = 0; i < 7 + Math.floor(s / 3); i++) {
            let n;
            do n = makeNumber(l, s, false); while (n === queue[i - 1] && Math.random() < .9);
            queue.push(n);
        }
        if (hasBoss) queue.push({ boss: makeNumber(l, s, true) });
        Kit.hearts(lives);

        board().innerHTML = `
            <svg class="hills" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 34 14 18l12 14 16-20 18 21 14-13 26 16v64H0z" fill="#7b5e8c"/>
                <path d="M0 40c20-8 40 2 60-4s30-2 40 0v64H0z" fill="#4f8a5b"/>
                <path d="M0 52h100v3H0zM0 75h100v3H0z" fill="#417a4e"/></svg>
            <svg class="castle" viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 10h10v10h10V10h12v10h10V10h12v190H0z" fill="#c9ccd6" stroke="#14213d" stroke-width="3"/>
                <path d="M10 90a14 14 0 0 1 28 0v44H10z" fill="#6b4226" stroke="#14213d" stroke-width="3"/>
                <path d="M4 40h14M26 56h18M6 160h16M28 178h16" stroke="#8c92a5" stroke-width="3"/></svg>
            <div class="lanes" id="lanes"></div>`;
        document.getElementById('tools').innerHTML = arsenal.map((w, i) =>
            `<button class="weapon" data-weapon="${w}" aria-keyshortcuts="${i + 1}"><i aria-hidden="true">${ICONS[w]}</i>${w}</button>`).join('')
            + (cfg.shield ? `<button class="weapon shield" data-weapon="0"><i aria-hidden="true">🛡️</i>${t.shield}</button>` : '')
            + `<div class="calm"><label><input type="checkbox" id="calm" ${calmMode ? 'checked' : ''}>${t.calm}</label></div>`;
        document.getElementById('calm').onchange = (e) => { calmMode = e.target.checked; };
        running = true;
        last = performance.now();
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(tick);
    }

    function stop() { running = false; cancelAnimationFrame(frame); }

    function tick(now) {
        if (!running) return;
        const dt = Math.min(.1, (now - last) / 1000);
        last = now;
        if (!Kit.paused) {
            spawnIn -= dt;
            const boss = monsters.some((m) => m.boss);
            const limit = calmMode || level === 0 && stage < 2 ? 2 : LANES;
            if (queue.length && !boss && (monsters.length === 0 || (spawnIn <= 0 && monsters.length < limit))) {
                if (!queue[0].boss || monsters.length === 0) spawn(queue.shift());
            }
            const full = cfg.time[0] + (cfg.time[1] - cfg.time[0]) * stage / 9;
            for (const m of [...monsters]) {
                if (!calmMode || m.at < .25) m.at += dt / (m.boss ? full * 1.6 : full);
                if (m.at >= 1) reachCastle(m);
            }
            draw();
        }
        if (running) frame = requestAnimationFrame(tick);
    }

    function spawn(item) {
        const boss = Boolean(item.boss), n = boss ? item.boss : item;
        const used = monsters.map((m) => m.lane);
        const lane = boss ? 1 : Kit.pick([0, 1, 2].filter((i) => !used.includes(i)));
        const el = document.createElement('button');
        el.className = 'monster';
        el.innerHTML = `${monsterSvg(Kit.pick(COLORS), boss)}<span class="num"></span>${cfg.efficient ? '<span class="pips"><span></span></span>' : ''}`;
        const m = { n, first: n, lane, at: 0, boss, el, hits: 0, best: minHits(n, arsenal, cfg.shield), slips: 0 };
        el.onclick = () => aim(m);
        lanes().append(el);
        monsters.push(m);
        relabel(m);
        if (!target) aim(m);
        if (boss) Kit.say(t.boss);
        spawnIn = (cfg.time[0] + (cfg.time[1] - cfg.time[0]) * stage / 9) * .36;
    }

    function relabel(m) {
        m.el.querySelector('.num').textContent = m.n;
        m.el.setAttribute('aria-label', m.n);
        if (cfg.efficient) m.el.querySelector('.pips span').textContent = t.best(minHits(m.n, arsenal, cfg.shield));
    }

    function aim(m) {
        target = m;
        monsters.forEach((other) => other.el.classList.toggle('target', other === m));
    }

    function draw() {
        const box = lanes(), h = box.clientHeight, w = box.clientWidth;
        const size = Math.min(h / LANES * .98, w * .3, 130);
        for (const m of monsters) {
            const s = m.boss ? Math.min(h * .85, w * .42, 230) : size;
            m.el.style.setProperty('--size', `${s}px`);
            const x = (1 - m.at) * (w - s), y = m.boss ? (h - s) / 2 : h / LANES * (m.lane + .5) - s / 2;
            m.x = x + s / 2; m.y = y;
            m.el.style.transform = `translate(${x}px, ${y}px)`;
        }
    }

    function float(m, text) {
        const el = document.createElement('div');
        el.className = 'float';
        el.textContent = text;
        lanes().append(el);
        const x = Math.max(0, Math.min(lanes().clientWidth - el.offsetWidth, m.x - el.offsetWidth / 2)), y = Math.max(4, m.y - 14);
        el.animate([{ transform: `translate(${x}px, ${y}px)`, opacity: 1 }, { transform: `translate(${x}px, ${y - (Kit.calm ? 0 : 34)}px)`, opacity: 1, offset: .75 },
            { transform: `translate(${x}px, ${y - (Kit.calm ? 0 : 40)}px)`, opacity: 0 }], 1300).onfinish = () => el.remove();
    }

    function remove(m) {
        monsters = monsters.filter((other) => other !== m);
        const x = m.el.style.transform;
        m.el.disabled = true;
        m.el.animate([{ transform: x, opacity: 1 }, { transform: `${x} scale(${Kit.calm ? 1 : .2})`, opacity: 0 }], 260).onfinish = () => m.el.remove();
        if (target === m) {
            target = null;
            const next = [...monsters].sort((a, b) => b.at - a.at)[0];
            if (next) aim(next);
        }
        if (!monsters.length && !queue.length) end();
    }

    function mistake(m, text, lesson) {
        mistakes++;
        m.slips++;
        lessons.push(lesson);
        Kit.sound('bad');
        Kit.say(text, 'bad');
        m.at = Math.min(.97, m.at + .07);
        m.el.classList.add('stun');
        setTimeout(() => m.el.classList.remove('stun'), 200);
        // Courte recharge : essayer toutes les armes au hasard ne paie pas.
        document.querySelectorAll('.weapon').forEach((b) => { b.disabled = true; });
        setTimeout(() => document.querySelectorAll('.weapon').forEach((b) => { b.disabled = false; }), 1100);
    }

    function attack(w) {
        const m = target;
        if (!running || !m || Kit.paused) return;
        const divisor = arsenal.find((a) => m.n % a === 0);
        if (w === 0) {
            if (divisor) return mistake(m, t.missShield(m.n, divisor), `${m.n} = ${divisor} × ${m.n / divisor}`);
            Kit.sound('good');
            Kit.say(t.shielded(m.n, isPrime(m.n)), 'good');
            m.hits++;
            return defeat(m);
        }
        if (m.n % w) {
            const q = Math.floor(m.n / w);
            return mistake(m, t.miss(m.n, w, q, m.n % w), `${m.n} = ${w} × ${q} + ${m.n % w}`);
        }
        float(m, `${m.n} ÷ ${w} = ${m.n / w}`);
        m.n /= w;
        m.hits++;
        m.at = Math.max(0, m.at - .05);
        relabel(m);
        if (m.n === 1) { Kit.sound('good'); defeat(m); } else Kit.sound('hit');
    }

    function defeat(m) {
        if (cfg.efficient) detours += Math.max(0, m.hits - m.best);
        remove(m);
    }

    function reachCastle(m) {
        lives--;
        Kit.hearts(lives);
        Kit.sound('bad');
        Kit.say(t.inDoor(m.n), 'bad');
        const w = arsenal.find((a) => m.n % a === 0);
        lessons.push(w ? `${m.n} = ${w} × ${m.n / w}` : t.shielded(m.n, isPrime(m.n)));
        if (lives <= 0) {
            stop();
            Kit.lose(`${t.lost} ${recap()}`);
        } else remove(m);
    }

    const recap = () => (lessons.length ? `<br>${t.remember} <b>${lessons.slice(-2).join(' · ')}</b>` : '');

    async function end() {
        stop();
        const run = { level, stage };
        await Kit.wait(500);
        if (run.level !== level || run.stage !== stage || document.getElementById('play').hidden) return;
        const slips = mistakes + (3 - lives) * 2 + (detours > 1 ? 1 : 0);
        const stars = slips === 0 ? 3 : slips <= 2 ? 2 : 1;
        const parts = [mistakes ? t.mistakes(mistakes) : t.perfect];
        if (detours) parts.push(t.detours(detours));
        Kit.finish({ stars, detail: parts.join(' ') + recap() });
    }

    // L'indice donne le critère à appliquer, pas le nom de l'arme quand c'est possible.
    function hint() {
        if (!target) return '';
        const n = target.n, options = arsenal.filter((w) => n % w === 0);
        if (!options.length) return t.none(n);
        const w = options.reduce((a, b) => (minHits(n / b, arsenal, cfg.shield) < minHits(n / a, arsenal, cfg.shield) ? b : a));
        const digits = String(n).split('').reduce((a, b) => a + Number(b), 0);
        if (t.rule[w] && n > 9) return t.rule[w](n, digits);
        const half = Math.floor(n / w / 2) * w;
        return half ? t.split(n, half, n - half) : t.none(n);
    }

    document.addEventListener('click', (e) => {
        const button = e.target.closest('[data-weapon]');
        if (button) attack(Number(button.dataset.weapon));
    });
    document.addEventListener('keydown', (e) => {
        if (!running || e.repeat) return;
        const button = document.querySelectorAll('.weapon')[Number(e.key) - 1];
        if (button && !button.disabled) button.click();
    });

    const art = [2, 0, 1].map((i) => monsterSvg(COLORS[i], i === 0)).join('');
    Kit.start({ id: 'multiple_hunters', art, text: TEXT, lessons: LESSONS, play, stop, hint });
})();

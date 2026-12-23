// Aventure Code : écrire un petit programme pour guider le robot jusqu'au portail.
(() => {
    const TEXT = {
        fr: {
            title: 'Aventure Code', begin: 'Écris ton programme, puis lance-le.',
            rules: ['Guide le robot jusqu\'au portail en ramassant toutes les étoiles.', 'Touche les commandes dans l\'ordre pour écrire ton programme. Touche une étape du programme pour l\'enlever.', '« Tourner » change la direction du robot, sans le faire avancer. La flèche jaune montre où il regarde.', '« Encore 2 fois » répète 2 fois de plus la commande juste avant : Avancer + Encore 2 fois = 3 pas.', 'Évite les extraterrestres ! En difficile, la mémoire du robot est limitée : il faut un programme court.'],
            forward: 'Avancer', left: 'Tourner à gauche', right: 'Tourner à droite', loop2: 'Encore 2 fois', empty: "Ton programme est vide. Touche une commande pour l'ajouter.", run: 'Lancer', reset: 'Tout effacer', remove: (n, c) => `Enlever l'étape ${n} : ${c}`,
            running: 'Le programme tourne…', crash: (n) => `Aïe ! Le robot s'est cogné à l'étape ${n}. Corrige ton programme.`, noStars: 'Le portail est fermé : il manque des étoiles.', short: "Le robot n'a pas atteint le portail. Ajoute des étapes !",
            mission: (n) => `Mission ${n}`, win: 'Mission réussie !', detail: (n, best) => (n > best ? `Ton programme fait ${n} étapes. Le plus court en fait ${best} : à toi de le trouver !` : `Ton programme fait ${n} étapes. Impossible de faire plus court, bravo !`), beginLimit: (n) => `Mémoire limitée : ${n} étapes au maximum. Pense à « Encore 2 fois » !`, full: (n) => `La mémoire est pleine : ${n} étapes au maximum. Enlève une étape ou utilise « Encore 2 fois ».`, memory: 'Mémoire', next: 'Mission suivante', last: 'Recommencer les missions', hint: (n, c) => `Étape ${n} : essaie « ${c} ».`, hintFix: (n) => `Ton programme est bon jusqu'à l'étape ${n}. Corrige la suivante.`, hintStart: 'La première étape est à corriger.', hintRun: 'Ton programme est complet : lance-le !'
        },
        en: {
            title: 'Coding Adventure', begin: 'Write your program, then run it.',
            rules: ['Guide the robot to the portal and collect every star.', 'Tap the commands in order to write your program. Tap a step in the program to remove it.', '"Turn" changes the way the robot faces without moving it. The yellow arrow shows where it is looking.', '"2 more times" repeats the command just before it 2 more times: Forward + 2 more times = 3 steps.', 'Stay away from the aliens! On hard, the robot has limited memory: you need a short program.'],
            forward: 'Forward', left: 'Turn left', right: 'Turn right', loop2: '2 more times', empty: 'Your program is empty. Tap a command to add it.', run: 'Run', reset: 'Clear all', remove: (n, c) => `Remove step ${n}: ${c}`,
            running: 'The program is running…', crash: (n) => `Ouch! The robot crashed at step ${n}. Fix your program.`, noStars: 'The portal is closed: some stars are missing.', short: 'The robot did not reach the portal. Add some steps!',
            mission: (n) => `Mission ${n}`, win: 'Mission complete!', detail: (n, best) => (n > best ? `Your program has ${n} steps. The shortest one has ${best}: can you find it?` : `Your program has ${n} steps. Nothing shorter is possible, well done!`), beginLimit: (n) => `Limited memory: ${n} steps at most. Remember "2 more times"!`, full: (n) => `The memory is full: ${n} steps at most. Remove a step or use "2 more times".`, memory: 'Memory', next: 'Next mission', last: 'Start the missions again', hint: (n, c) => `Step ${n}: try "${c}".`, hintFix: (n) => `Your program is right up to step ${n}. Fix the next one.`, hintStart: 'The first step needs fixing.', hintRun: 'Your program is complete: run it!'
        },
        es: {
            title: 'Aventura Código', begin: 'Escribe tu programa y ejecútalo.',
            rules: ['Guía al robot hasta el portal y recoge todas las estrellas.', 'Toca las órdenes en orden para escribir tu programa. Toca un paso del programa para quitarlo.', '«Girar» cambia la dirección del robot sin moverlo. La flecha amarilla muestra hacia dónde mira.', '«2 veces más» repite 2 veces más la orden anterior: Avanzar + 2 veces más = 3 pasos.', '¡Evita a los extraterrestres! En difícil, la memoria del robot es limitada: hace falta un programa corto.'],
            forward: 'Avanzar', left: 'Girar a la izquierda', right: 'Girar a la derecha', loop2: '2 veces más', empty: 'Tu programa está vacío. Toca una orden para añadirla.', run: 'Ejecutar', reset: 'Borrar todo', remove: (n, c) => `Quitar el paso ${n}: ${c}`,
            running: 'El programa se está ejecutando…', crash: (n) => `¡Ay! El robot ha chocado en el paso ${n}. Corrige tu programa.`, noStars: 'El portal está cerrado: faltan estrellas.', short: 'El robot no ha llegado al portal. ¡Añade pasos!',
            mission: (n) => `Misión ${n}`, win: '¡Misión cumplida!', detail: (n, best) => (n > best ? `Tu programa tiene ${n} pasos. El más corto tiene ${best}: ¡encuéntralo!` : `Tu programa tiene ${n} pasos. No se puede hacer más corto, ¡bravo!`), beginLimit: (n) => `Memoria limitada: ${n} pasos como máximo. ¡Piensa en «2 veces más»!`, full: (n) => `La memoria está llena: ${n} pasos como máximo. Quita un paso o usa «2 veces más».`, memory: 'Memoria', next: 'Siguiente misión', last: 'Repetir las misiones', hint: (n, c) => `Paso ${n}: prueba «${c}».`, hintFix: (n) => `Tu programa está bien hasta el paso ${n}. Corrige el siguiente.`, hintStart: 'Hay que corregir el primer paso.', hintRun: 'Tu programa está completo: ¡ejecútalo!'
        }
    };
    const t = TEXT[Kit.lang];
    // S départ (robot tourné vers la droite), P portail, * étoile, . chemin, # extraterrestre
    // Le chemin ne se touche jamais lui-même : il n'y a qu'une seule route.
    const MISSIONS = {
        easy: [
            ['S.*P', '####', '####', '####'],
            ['####', 'P**#', '##.#', '#S.#'],
            ['S.*##', '##.##', '##*.P', '#####', '#####'],
            ['S.###', '#.###', '*.###', '*####', '.P###'],
            ['S.*###', '##.###', '##..*#', '####.#', '####*P', '######'],
            ['S#####', '.#####', '*#####', '..*.##', '###.##', '###*.P']
        ],
        medium: [
            ['####.P', '####.#', '####.#', '#S.#*#', '##*#*#', '##...#'],
            ['##..*.', '.*.##.', 'P####.', '##S..*', '######', '######'],
            ['...###', '*#S###', '.#####', '*#####', '..####', '#..*P#'],
            ['##....', '##S##.', '###*..', '###*##', '###.##', '###*.P'],
            ['....##S', '.##*...', '***####', '##.####', '##.####', '##.P###', '#######'],
            ['P######', '*...###', '###*###', '###.###', '##..##S', '##.#.*.', '##*..##']
        ],
        hard: [
            ['S...*', '####.', '*....', '.####', '..*.P'],
            ['#######', '#######', '#####S.', '##..*#.', '##.#*#.', '##.#.#*', 'P.*#...'],
            ['####*..', '####.#.', 'P...*#.', '#####**', '##....#', '##.####', '#S.####'],
            ['#....*.#', '*.####.#', 'S#.....#', '##.#####', '##.#*P##', '##*.*###', '########', '########'],
            ['#####...', '#####*#.', 'S####.#.', '...**.#.', '#######.', '#######.', '##P##*.*', '##....##'],
            ['S......*', '#######.', '*...*.#.', '.####.#*', '.#P##.#.', '.#*...#.', '.######.', '...*....']
        ]
    }[Kit.difficulty];
    const SAVED = `coding_adventure_mission_${Kit.difficulty}`;
    const ICONS = { forward: '⬆️', left: '↩️', right: '↪️', loop2: '🔁' };
    const HEADINGS = ['up', 'right', 'down', 'left'];
    const ARROWS = { up: '↑', right: '→', down: '↓', left: '←' };
    const MOVES = { up: [-1, 0], right: [0, 1], down: [1, 0], left: [0, -1] };
    const $ = (id) => document.getElementById(id);

    let mission = Number(localStorage.getItem(SAVED)) || 0, limit, map, robot, stars, program, running, round = 0;

    const find = (char) => map.flatMap((line, r) => [...line].flatMap((ch, c) => (ch === char ? [`${r},${c}`] : [])));
    const at = (r, c) => map[r]?.[c] ?? '#';

    // Chaque commande à exécuter, avec l'étape du programme d'où elle vient
    function expand(steps) {
        const out = [];
        steps.forEach((command, step) => {
            if (command !== 'loop2') out.push({ command, step });
            else if (out.length) out.push({ command: out.at(-1).command, step }, { command: out.at(-1).command, step });
        });
        return out;
    }

    function home() {
        const [r, c] = find('S')[0].split(',').map(Number);
        robot = { r, c, heading: 'right' };
        stars = new Set();
    }

    function act(who, command) {
        if (command === 'forward') {
            who.r += MOVES[who.heading][0];
            who.c += MOVES[who.heading][1];
        } else who.heading = HEADINGS[(HEADINGS.indexOf(who.heading) + (command === 'right' ? 1 : 3)) % 4];
    }

    function renderMap(crash = false) {
        // Un robot sorti de la carte reste dessiné au bord.
        const row = Math.min(Math.max(robot.r, 0), map.length - 1), col = Math.min(Math.max(robot.c, 0), map.length - 1);
        $('board').innerHTML = `<div class="map panel" style="--n:${map.length}">${map.map((line, r) => [...line].map((ch, c) => {
            const here = r === row && c === col;
            const image = ch === '#' ? 'alien' : ch === 'P' ? 'portal' : ch === '*' && !stars.has(`${r},${c}`) ? 'star' : '';
            return `<div class="spot ${ch === '#' ? 'alien' : 'path'}${here && crash ? ' crash' : ''}">${image && !(here && image === 'star') ? `<img src="assets/${image}.webp" alt="">` : ''}
                ${here ? `<img class="robot" src="assets/robot.webp" alt=""><span class="heading ${robot.heading}">${ARROWS[robot.heading]}</span>` : ''}</div>`;
        }).join('')).join('')}</div>`;
    }

    function renderTools(now = -1) {
        const off = running ? ' disabled' : '';
        $('tools').innerHTML = `
            <div class="commands">${Object.keys(ICONS).map((c) => `<button class="btn" data-command="${c}"${off}>${ICONS[c]} ${t[c]}</button>`).join('')}</div>
            <div class="program" id="program">${program.length ? program.map((c, i) => `<button class="step${i === now ? ' now' : ''}" data-step="${i}" aria-label="${t.remove(i + 1, t[c])}">${i + 1}. ${ICONS[c]}</button>`).join('') : `<p>${t.empty}</p>`}</div>
            <div class="actions">${limit < Infinity ? `<span class="badge" role="img" aria-label="${Kit.label(t.memory, `${program.length}/${limit}`)}">💾 ${program.length}/${limit}</span>` : ''}<button class="btn" data-do="reset"${off}>${t.reset}</button><button class="btn go" data-do="run"${running || !program.length ? ' disabled' : ''}>▶️ ${t.run}</button></div>`;
        const step = now >= 0 ? document.querySelector('.step.now') : $('program').lastElementChild;
        if (step) $('program').scrollTop = step.offsetTop - $('program').offsetTop;
    }

    async function run() {
        running = true;
        const current = round;
        home();
        Kit.say(t.running);
        renderMap();
        for (const { command, step } of expand(program)) {
            renderTools(step);
            await Kit.wait(550);
            if (current !== round) return;
            act(robot, command);
            const spot = at(robot.r, robot.c), crash = spot === '#';
            if (spot === '*' && !stars.has(`${robot.r},${robot.c}`)) {
                stars.add(`${robot.r},${robot.c}`);
                Kit.sound('hit');
            } else if (!crash) Kit.sound('tap');
            renderMap(crash);
            if (crash) return stopAt(t.crash(step + 1));
        }
        if (at(robot.r, robot.c) !== 'P') return stopAt(t.short);
        if (stars.size < find('*').length) return stopAt(t.noStars);
        running = false;
        const last = mission === MISSIONS.length - 1;
        const following = last ? 0 : mission + 1;
        localStorage.setItem(SAVED, following);
        Kit.end({
            title: t.win, detail: t.detail(program.length, shortest()), reward: { xp: 15, coins: 10 },
            next: { label: last ? t.last : t.next, action: () => { mission = following; play(); } }
        });
    }

    function stopAt(message) {
        running = false;
        Kit.sound('bad');
        Kit.say(message, 'bad');
        renderTools();
    }

    // Le chemin est unique : on le suit case par case pour connaître les commandes attendues.
    function solution() {
        const [r, c] = find('S')[0].split(',').map(Number);
        const who = { r, c, heading: 'right' }, out = [], seen = new Set([`${r},${c}`]);
        while (at(who.r, who.c) !== 'P') {
            const heading = HEADINGS.find((h) => {
                const [y, x] = [who.r + MOVES[h][0], who.c + MOVES[h][1]];
                return at(y, x) !== '#' && !seen.has(`${y},${x}`);
            });
            const turn = (HEADINGS.indexOf(heading) - HEADINGS.indexOf(who.heading) + 4) % 4;
            if (turn) out.push(turn === 3 ? 'left' : 'right');
            out.push('forward');
            out.slice(turn ? -2 : -1).forEach((command) => act(who, command));
            seen.add(`${who.r},${who.c}`);
        }
        return out;
    }

    // Nombre d'étapes du programme le plus court : « Encore 2 fois » remplace deux pas dans une ligne droite.
    function shortest() {
        const lines = solution().join(' ').split(/left|right/).map((line) => line.split('forward').length - 1).filter(Boolean);
        const turns = solution().filter((command) => command !== 'forward').length;
        return turns + lines.reduce((sum, n) => sum + 1 + Math.floor((n - 1) / 2) + (n - 1) % 2, 0);
    }

    function hint() {
        if (running) return '';
        const mine = expand(program), good = solution();
        const wrong = mine.findIndex(({ command }, i) => command !== good[i]);
        if (wrong >= 0) return mine[wrong].step ? t.hintFix(mine[wrong].step) : t.hintStart;
        if (mine.length === good.length) return t.hintRun;
        if (program.length >= limit) return t.full(limit);
        const next = good.slice(mine.length, mine.length + 2);
        const again = good[mine.length - 1] === 'forward' && next.length === 2 && next.every((command) => command === 'forward');
        return t.hint(program.length + 1, t[again ? 'loop2' : next[0]]);
    }

    function play() {
        round++;
        map = MISSIONS[mission];
        program = [];
        running = false;
        home();
        $('title').textContent = `${t.mission(mission + 1)}/${MISSIONS.length}`;
        // En difficile, une seule étape de plus que le programme le plus court
        limit = Kit.difficulty === 'hard' ? shortest() + 1 : Infinity;
        Kit.say(limit < Infinity ? t.beginLimit(limit) : t.begin);
        renderMap();
        renderTools();
    }

    document.addEventListener('click', (e) => {
        const command = e.target.closest('[data-command]'), step = e.target.closest('[data-step]'), action = e.target.closest('[data-do]');
        if (running || !(command || step || action)) return;
        if (action?.dataset.do === 'run') return run();
        if (command && program.length >= limit) {
            Kit.sound('bad');
            Kit.say(t.full(limit), 'bad');
            return;
        }
        if (command) program.push(command.dataset.command);
        else if (step) program.splice(Number(step.dataset.step), 1);
        else program = [];
        Kit.sound('tap');
        home();
        renderMap();
        renderTools();
    });

    Kit.classic({ id: 'coding_adventure', text: TEXT, play, hint });
})();

// Aventure Code : écrire un petit programme pour guider le robot jusqu'au portail.
(() => {
    const TEXT = {
        fr: {
            title: 'Aventure Code', begin: 'Écris ton programme, puis lance-le.',
            rules: ['Guide le robot jusqu\'au portail en ramassant toutes les étoiles.', 'Touche les commandes dans l\'ordre pour écrire ton programme. Touche une étape du programme pour l\'enlever.', '« Tourner » change la direction du robot, sans le faire avancer. La flèche jaune montre où il regarde.', '« Encore 2 fois » répète 2 fois de plus la commande juste avant : Avancer + Encore 2 fois = 3 pas.', 'Évite les extraterrestres !'],
            forward: 'Avancer', left: 'Tourner à gauche', right: 'Tourner à droite', loop2: 'Encore 2 fois', empty: "Ton programme est vide. Touche une commande pour l'ajouter.", run: 'Lancer', reset: 'Tout effacer', remove: (n, c) => `Enlever l'étape ${n} : ${c}`,
            running: 'Le programme tourne…', crash: (n) => `Aïe ! Le robot s'est cogné à l'étape ${n}. Corrige ton programme.`, noStars: 'Le portail est fermé : il manque des étoiles.', short: "Le robot n'a pas atteint le portail. Ajoute des étapes !",
            mission: (n) => `Mission ${n}`, win: 'Mission réussie !', detail: (n) => `Ton programme fait ${n} étapes. Peux-tu en écrire un plus court ?`, next: 'Mission suivante', last: 'Recommencer les missions', hint: (n, c) => `Étape ${n} : essaie « ${c} ».`, hintFix: (n) => `Ton programme est bon jusqu'à l'étape ${n}. Corrige la suivante.`, hintStart: 'La première étape est à corriger.', hintRun: 'Ton programme est complet : lance-le !'
        },
        en: {
            title: 'Coding Adventure', begin: 'Write your program, then run it.',
            rules: ['Guide the robot to the portal and collect every star.', 'Tap the commands in order to write your program. Tap a step in the program to remove it.', '"Turn" changes the way the robot faces without moving it. The yellow arrow shows where it is looking.', '"2 more times" repeats the command just before it 2 more times: Forward + 2 more times = 3 steps.', 'Stay away from the aliens!'],
            forward: 'Forward', left: 'Turn left', right: 'Turn right', loop2: '2 more times', empty: 'Your program is empty. Tap a command to add it.', run: 'Run', reset: 'Clear all', remove: (n, c) => `Remove step ${n}: ${c}`,
            running: 'The program is running…', crash: (n) => `Ouch! The robot crashed at step ${n}. Fix your program.`, noStars: 'The portal is closed: some stars are missing.', short: 'The robot did not reach the portal. Add some steps!',
            mission: (n) => `Mission ${n}`, win: 'Mission complete!', detail: (n) => `Your program has ${n} steps. Can you write a shorter one?`, next: 'Next mission', last: 'Start the missions again', hint: (n, c) => `Step ${n}: try "${c}".`, hintFix: (n) => `Your program is right up to step ${n}. Fix the next one.`, hintStart: 'The first step needs fixing.', hintRun: 'Your program is complete: run it!'
        },
        es: {
            title: 'Aventura Código', begin: 'Escribe tu programa y ejecútalo.',
            rules: ['Guía al robot hasta el portal y recoge todas las estrellas.', 'Toca las órdenes en orden para escribir tu programa. Toca un paso del programa para quitarlo.', '«Girar» cambia la dirección del robot sin moverlo. La flecha amarilla muestra hacia dónde mira.', '«2 veces más» repite 2 veces más la orden anterior: Avanzar + 2 veces más = 3 pasos.', '¡Evita a los extraterrestres!'],
            forward: 'Avanzar', left: 'Girar a la izquierda', right: 'Girar a la derecha', loop2: '2 veces más', empty: 'Tu programa está vacío. Toca una orden para añadirla.', run: 'Ejecutar', reset: 'Borrar todo', remove: (n, c) => `Quitar el paso ${n}: ${c}`,
            running: 'El programa se está ejecutando…', crash: (n) => `¡Ay! El robot ha chocado en el paso ${n}. Corrige tu programa.`, noStars: 'El portal está cerrado: faltan estrellas.', short: 'El robot no ha llegado al portal. ¡Añade pasos!',
            mission: (n) => `Misión ${n}`, win: '¡Misión cumplida!', detail: (n) => `Tu programa tiene ${n} pasos. ¿Puedes escribir uno más corto?`, next: 'Siguiente misión', last: 'Repetir las misiones', hint: (n, c) => `Paso ${n}: prueba «${c}».`, hintFix: (n) => `Tu programa está bien hasta el paso ${n}. Corrige el siguiente.`, hintStart: 'Hay que corregir el primer paso.', hintRun: 'Tu programa está completo: ¡ejecútalo!'
        }
    };
    const t = TEXT[Kit.lang];
    // S départ (robot tourné vers la droite), P portail, * étoile, . chemin, # extraterrestre
    const MISSIONS = [
        ['S.*##', '##.##', '##*.P', '#####', '#####'],
        ['S.*###', '##.###', '##..*#', '####.#', '####*P', '######'],
        ['S#####', '.#####', '*#####', '..*.##', '###.##', '###*.P']
    ];
    const ICONS = { forward: '⬆️', left: '↩️', right: '↪️', loop2: '🔁' };
    const HEADINGS = ['up', 'right', 'down', 'left'];
    const ARROWS = { up: '↑', right: '→', down: '↓', left: '←' };
    const MOVES = { up: [-1, 0], right: [0, 1], down: [1, 0], left: [0, -1] };
    const $ = (id) => document.getElementById(id);

    let mission = 0, map, robot, stars, program, running, round = 0;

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
            <div class="actions"><button class="btn" data-do="reset"${off}>${t.reset}</button><button class="btn go" data-do="run"${running || !program.length ? ' disabled' : ''}>▶️ ${t.run}</button></div>`;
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
        Kit.end({
            title: t.win, detail: t.detail(program.length), reward: { xp: 15, coins: 10 },
            next: { label: last ? t.last : t.next, action: () => { mission = last ? 0 : mission + 1; play(); } }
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

    function hint() {
        if (running) return '';
        const mine = expand(program), good = solution();
        const wrong = mine.findIndex(({ command }, i) => command !== good[i]);
        if (wrong >= 0) return mine[wrong].step ? t.hintFix(mine[wrong].step) : t.hintStart;
        return mine.length < good.length ? t.hint(program.length + 1, t[good[mine.length]]) : t.hintRun;
    }

    function play() {
        round++;
        map = MISSIONS[mission];
        program = [];
        running = false;
        home();
        $('title').textContent = `${t.title} · ${t.mission(mission + 1)}`;
        Kit.say(t.begin);
        renderMap();
        renderTools();
    }

    document.addEventListener('click', (e) => {
        const command = e.target.closest('[data-command]'), step = e.target.closest('[data-step]'), action = e.target.closest('[data-do]');
        if (running || !(command || step || action)) return;
        if (action?.dataset.do === 'run') return run();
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

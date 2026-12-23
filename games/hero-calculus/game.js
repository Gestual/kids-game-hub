// Calcul Héros : une bonne réponse, un monstre de moins sur la route du château.
(() => {
    const TEXT = {
        fr: {
            title: 'Calcul Héros', begin: 'Choisis la bonne réponse pour repousser le monstre.',
            rules: ['Un monstre barre la route du château. Résous le calcul pour le repousser.', 'Prends ton temps : le monstre attend ta réponse.', 'Facile : additions et soustractions. Moyen : additions et multiplications. Difficile : multiplications et divisions.', 'Repousse 10 monstres pour atteindre le château !'],
            good: ['Bien visé !', 'Monstre repoussé !', 'La route est libre !'], bad: 'Pas tout à fait. Recalcule et essaie encore !', monsters: 'Monstres', win: 'Tu as atteint le château !', first: (n) => `${n} bonnes réponses du premier coup sur 10.`,
            hint: { '+': (a, b) => `Commence par ${a} + ${b - (b % 10) || b}${b > 10 && b % 10 ? `, puis ajoute ${b % 10}` : ''}.`, '−': (a, b) => `Combien faut-il ajouter à ${b} pour arriver à ${a} ?`, '×': (a, b) => (a > 10 ? `Calcule 10 × ${b}, puis ajoute ${a - 10} × ${b}.` : `Pense à la table de ${b} : ${a} fois ${b}.`), '÷': (a, b) => `Dans la table de ${b}, quel nombre donne ${a} ?` }
        },
        en: {
            title: 'Hero Calculus', begin: 'Pick the right answer to drive the monster away.',
            rules: ['A monster blocks the road to the castle. Solve the sum to drive it away.', 'Take your time: the monster waits for your answer.', 'Easy: adding and subtracting. Medium: adding and multiplying. Hard: multiplying and dividing.', 'Drive away 10 monsters to reach the castle!'],
            good: ['Great shot!', 'Monster driven away!', 'The road is clear!'], bad: 'Not quite. Work it out again!', monsters: 'Monsters', win: 'You reached the castle!', first: (n) => `${n} right answers first time out of 10.`,
            hint: { '+': (a, b) => `Start with ${a} + ${b - (b % 10) || b}${b > 10 && b % 10 ? `, then add ${b % 10}` : ''}.`, '−': (a, b) => `How much do you add to ${b} to get to ${a}?`, '×': (a, b) => (a > 10 ? `Work out 10 × ${b}, then add ${a - 10} × ${b}.` : `Think of the ${b} times table: ${a} times ${b}.`), '÷': (a, b) => `In the ${b} times table, which number gives ${a}?` }
        },
        es: {
            title: 'Cálculo Héroe', begin: 'Elige la respuesta correcta para ahuyentar al monstruo.',
            rules: ['Un monstruo bloquea el camino al castillo. Resuelve el cálculo para ahuyentarlo.', 'Tómate tu tiempo: el monstruo espera tu respuesta.', 'Fácil: sumas y restas. Medio: sumas y multiplicaciones. Difícil: multiplicaciones y divisiones.', '¡Ahuyenta a 10 monstruos para llegar al castillo!'],
            good: ['¡Buen golpe!', '¡Monstruo ahuyentado!', '¡El camino está libre!'], bad: 'No del todo. ¡Vuelve a calcular!', monsters: 'Monstruos', win: '¡Has llegado al castillo!', first: (n) => `${n} respuestas correctas a la primera de 10.`,
            hint: { '+': (a, b) => `Empieza por ${a} + ${b - (b % 10) || b}${b > 10 && b % 10 ? ` y luego suma ${b % 10}` : ''}.`, '−': (a, b) => `¿Cuánto hay que sumar a ${b} para llegar a ${a}?`, '×': (a, b) => (a > 10 ? `Calcula 10 × ${b} y suma ${a - 10} × ${b}.` : `Piensa en la tabla del ${b}: ${a} por ${b}.`), '÷': (a, b) => `En la tabla del ${b}, ¿qué número da ${a}?` }
        }
    };
    const t = TEXT[Kit.lang];
    const MONSTERS = ['blue', 'green', 'orange', 'purple', 'red', 'teal'];
    const COUNT = 10;
    const XP = Kit.difficulty === 'easy' ? 20 : 50;
    const $ = (id) => document.getElementById(id);

    let beaten, first, tries, problem, monster, busy, round = 0;

    function makeProblem() {
        const { rand } = Kit;
        const op = Kit.pick({ easy: ['+', '−'], medium: ['×', '+'], hard: ['÷', '×'] }[Kit.difficulty]);
        if (op === '÷') {
            const b = rand(2, 10), answer = rand(1, 12);
            return { a: answer * b, b, op, answer };
        }
        if (op === '×') {
            const [a, b] = Kit.difficulty === 'medium' ? [rand(1, 12), rand(2, 11)] : [rand(5, 24), rand(2, 16)];
            return { a, b, op, answer: a * b };
        }
        let [a, b] = Kit.difficulty === 'easy' ? [rand(1, 20), rand(1, 20)] : [rand(10, 59), rand(10, 59)];
        if (op === '−' && a < b) [a, b] = [b, a];
        return { a, b, op, answer: op === '+' ? a + b : a - b };
    }

    // Réponses proches de la bonne : une dizaine d'écart, une ligne de table voisine, une petite erreur
    function choices({ a, b, op, answer }) {
        const near = op === '×' ? [answer + b, answer - b, answer + a, answer + 10, answer - 10] : [answer + 10, answer - 10, answer + 1, answer - 1, answer + 2];
        const wrong = Kit.shuffle([...new Set(near)].filter((v) => v >= 0 && v !== answer)).slice(0, 2);
        return Kit.shuffle([answer, ...wrong]);
    }

    function next() {
        problem = makeProblem();
        tries = 0;
        busy = false;
        monster = Kit.pick(MONSTERS.filter((m) => m !== monster));
        // Le héros avance vers le château : le monstre suivant est un peu plus près du centre.
        $('board').innerHTML = `<div class="question panel">${problem.a} ${problem.op} ${problem.b} = ?</div>
            <div class="actor hero" id="hero"><img src="assets/hero.webp" alt=""></div>
            <div class="actor monster" id="monster" style="right:${6 + (beaten % 3) * 5}%"><img src="../multiple-hunters/assets/monster-${monster}.webp" alt=""></div>`;
        $('tools').innerHTML = `${choices(problem).map((v) => `<button class="btn answer" data-answer="${v}">${v}</button>`).join('')}
            <span class="badge">👾 ${Kit.label(t.monsters, `${beaten}/${COUNT}`)}</span>`;
    }

    async function answer(button) {
        if (busy || button.disabled) return;
        if (Number(button.dataset.answer) !== problem.answer) {
            tries++;
            button.disabled = true;
            button.classList.add('wrong');
            $('hero').classList.remove('hurt');
            void $('hero').offsetWidth; // relance l'animation
            $('hero').classList.add('hurt');
            Kit.sound('bad');
            Kit.say(t.bad, 'bad');
            return;
        }
        busy = true;
        const current = round;
        beaten++;
        if (!tries) first++;
        $('hero').classList.add('attack');
        $('monster').classList.add('gone');
        $('monster').insertAdjacentHTML('beforeend', '<span class="boom">💥</span>');
        Kit.sound('good');
        Kit.say(Kit.pick(t.good), 'good');
        Kit.xp(XP);
        await Kit.wait(600);
        if (current !== round) return;
        if (beaten === COUNT) Kit.end({ title: t.win, detail: t.first(first), reward: {} });
        else next();
    }

    function play() {
        round++;
        beaten = first = 0;
        next();
    }

    document.addEventListener('click', (e) => {
        const button = e.target.closest('[data-answer]');
        if (button) answer(button);
    });

    Kit.classic({ id: 'hero_calculus', text: TEXT, play, hint: () => t.hint[problem.op](problem.a, problem.b) });
})();

// Détective Express : lire les indices, éliminer, puis désigner le coupable.
// Chaque suspect a une valeur différente par catégorie ; les indices sont choisis pour n'accuser qu'une personne.
(() => {
    const time = (h, half, lang) => (lang === 'en' ? `${h > 12 ? h - 12 : h}${half ? ':30' : ''} pm` : lang === 'es' ? `${h}:${half ? '30' : '00'}` : `${h} h${half ? ' 30' : ''}`);
    const TEXT = {
        fr: {
            title: 'Détective Express', begin: 'Lis bien chaque indice avant d\'accuser.',
            pitch: 'Un vol, des suspects et des indices à lire de près. À toi de trouver qui a fait le coup !',
            about: ['Trois suspects et des indices directs.', "Des indices à interpréter : le texte ne dit pas tout.", 'Plus de suspects, des liens entre indices et des horaires à calculer.', 'Attention : un des témoignages est faux !'],
            rules: ["Lis l'affaire, puis tous les indices. Deux suspects n'ont jamais la même réponse.", 'Touche un indice pour le barrer quand tu l\'as utilisé.', 'Dans le carnet, touche une case : ✗ pour non, ✓ pour oui.', 'Quand tu es sûr de toi, accuse un suspect en bas.'],
            count: (i, n) => `Affaire ${i} sur ${n}`, clues: 'Indices', statements: 'Témoignages', notes: 'Ton carnet', tip: 'Touche une case pour noter ✗ ou ✓.', ask: 'Qui est coupable ?',
            liar: 'Un seul de ces témoignages est faux.', right: (n) => `Bravo ! C'était bien ${n}.`, wrong: (n) => `Ce n'est pas ${n}.`, reread: (i) => `Relis l'indice ${i}.`, rereadAll: 'Combine plusieurs indices.',
            lost: (n) => `L'affaire est classée. C'était ${n}.`, solution: 'La solution', perfect: 'Aucune fausse accusation !', errors: (n) => `${n} fausse${n > 1 ? 's' : ''} accusation${n > 1 ? 's' : ''}.`,
            hImplicit: (i, v) => `L'indice ${i} parle sans le dire de : ${v}.`, hStart: (i) => `Commence par l'indice ${i}, il est très précis.`, hLiar: (i) => `Le témoignage ${i} est vrai.`, hNote: (s, v) => `Tu peux noter ✓ : ${s}, ${v}.`,
            crimes: ["On a volé le gâteau d'anniversaire !", 'Le trophée du tournoi a disparu !', 'Quelqu\'un a pris le carnet secret !', 'La clé du grenier a disparu !', 'Le dernier paquet de bonbons a été volé !'],
            thief: 'La personne coupable', link: (a) => `La personne qui ${a}`, or: (s, a, b) => `${s} ${a} ou ${b}.`,
            before: (a, b) => `La photo ${a === 'Inès' ? `d'${a}` : `de ${a}`} a été prise avant celle ${b === 'Inès' ? `d'${b}` : `de ${b}`}.`,
            place: [['Cuisine', 'était dans la cuisine', "n'était pas dans la cuisine", "sentait l'oignon et avait de la farine sur les manches"], ['Jardin', 'était dans le jardin', "n'était pas dans le jardin", 'avait de la terre sous les semelles et un pétale dans les cheveux'], ['Bibliothèque', 'était dans la bibliothèque', "n'était pas dans la bibliothèque", 'parlait à voix basse, un marque-page à la main'], ['Garage', 'était dans le garage', "n'était pas dans le garage", 'avait du cambouis sur les doigts'], ['Piscine', 'était à la piscine', "n'était pas à la piscine", 'laissait des traces de pas mouillées et portait une serviette']],
            object: [['Parapluie', 'portait un parapluie', "n'avait pas de parapluie", 'avait de quoi rester au sec pendant l\'averse'], ['Lampe', 'portait une lampe de poche', "n'avait pas de lampe de poche", 'avait de quoi avancer dans un couloir sans lumière'], ['Appareil photo', 'portait un appareil photo', "n'avait pas d'appareil photo", 'avait de quoi garder un souvenir en image'], ['Guitare', 'portait une guitare', "n'avait pas de guitare", 'avait de quoi accompagner une chanson'], ['Loupe', 'portait une loupe', "n'avait pas de loupe", 'avait de quoi lire de minuscules lettres']],
            photo: (h) => `est sur la photo de ${h}`, notPhoto: (h) => `n'est pas sur la photo de ${h}`, after: (d, h) => `est sur la photo prise ${d} après ${h}`, earlier: (d, h) => `est sur la photo prise ${d} avant ${h}`
        },
        en: {
            title: 'Express Detective', begin: 'Read every clue carefully before you accuse.',
            pitch: 'A theft, some suspects and clues to read closely. Work out who did it!',
            about: ['Three suspects and direct clues.', 'Clues to interpret: the text does not say everything.', 'More suspects, linked clues and times to work out.', 'Careful: one of the statements is false!'],
            rules: ['Read the case, then every clue. Two suspects never share the same answer.', 'Tap a clue to cross it out once you have used it.', 'In the notebook, tap a box: ✗ for no, ✓ for yes.', 'When you are sure, accuse a suspect at the bottom.'],
            count: (i, n) => `Case ${i} of ${n}`, clues: 'Clues', statements: 'Statements', notes: 'Your notebook', tip: 'Tap a box to mark ✗ or ✓.', ask: 'Who is guilty?',
            liar: 'Exactly one of these statements is false.', right: (n) => `Well done! It was ${n}.`, wrong: (n) => `It is not ${n}.`, reread: (i) => `Read clue ${i} again.`, rereadAll: 'Combine several clues.',
            lost: (n) => `Case closed. It was ${n}.`, solution: 'The solution', perfect: 'No false accusations!', errors: (n) => `${n} false accusation${n > 1 ? 's' : ''}.`,
            hImplicit: (i, v) => `Clue ${i} hints at: ${v}.`, hStart: (i) => `Start with clue ${i}, it is very precise.`, hLiar: (i) => `Statement ${i} is true.`, hNote: (s, v) => `You can mark ✓: ${s}, ${v}.`,
            crimes: ['Someone stole the birthday cake!', 'The tournament trophy has vanished!', 'Someone took the secret notebook!', 'The attic key has disappeared!', 'The last bag of sweets was stolen!'],
            thief: 'The guilty person', link: (a) => `The person who ${a}`, or: (s, a, b) => `${s} ${a} or ${b}.`,
            before: (a, b) => `The photo of ${a} was taken before the one of ${b}.`,
            place: [['Kitchen', 'was in the kitchen', 'was not in the kitchen', 'smelled of onions and had flour on both sleeves'], ['Garden', 'was in the garden', 'was not in the garden', 'had muddy soles and a petal in their hair'], ['Library', 'was in the library', 'was not in the library', 'was whispering, bookmark in hand'], ['Garage', 'was in the garage', 'was not in the garage', 'had engine grease on their fingers'], ['Pool', 'was at the pool', 'was not at the pool', 'left wet footprints and was wearing a towel']],
            object: [['Umbrella', 'was carrying an umbrella', 'did not have an umbrella', 'had something to stay dry in the shower'], ['Torch', 'was carrying a torch', 'did not have a torch', 'had something to help in a corridor with no lights'], ['Camera', 'was carrying a camera', 'did not have a camera', 'had something to turn a moment into a picture'], ['Guitar', 'was carrying a guitar', 'did not have a guitar', 'had something to accompany a song'], ['Magnifier', 'was carrying a magnifying glass', 'did not have a magnifying glass', 'had something to read tiny letters']],
            photo: (h) => `is in the ${h} photo`, notPhoto: (h) => `is not in the ${h} photo`, after: (d, h) => `is in the photo taken ${d} after ${h}`, earlier: (d, h) => `is in the photo taken ${d} before ${h}`
        },
        es: {
            title: 'Detective Exprés', begin: 'Lee bien cada pista antes de acusar.',
            pitch: 'Un robo, sospechosos y pistas que hay que leer con atención. ¡Descubre quién ha sido!',
            about: ['Tres sospechosos y pistas directas.', 'Pistas que hay que interpretar: el texto no lo dice todo.', 'Más sospechosos, pistas enlazadas y horas que calcular.', '¡Cuidado: uno de los testimonios es falso!'],
            rules: ['Lee el caso y todas las pistas. Dos sospechosos nunca tienen la misma respuesta.', 'Toca una pista para tacharla cuando la hayas usado.', 'En el cuaderno, toca una casilla: ✗ para no, ✓ para sí.', 'Cuando lo tengas claro, acusa a un sospechoso abajo.'],
            count: (i, n) => `Caso ${i} de ${n}`, clues: 'Pistas', statements: 'Testimonios', notes: 'Tu cuaderno', tip: 'Toca una casilla para marcar ✗ o ✓.', ask: '¿Quién es culpable?',
            liar: 'Solo uno de estos testimonios es falso.', right: (n) => `¡Bravo! Era ${n}.`, wrong: (n) => `No es ${n}.`, reread: (i) => `Vuelve a leer la pista ${i}.`, rereadAll: 'Combina varias pistas.',
            lost: (n) => `Caso cerrado. Era ${n}.`, solution: 'La solución', perfect: '¡Ninguna acusación falsa!', errors: (n) => `${n} acusación${n > 1 ? 'es' : ''} falsa${n > 1 ? 's' : ''}.`,
            hImplicit: (i, v) => `La pista ${i} se refiere, sin decirlo, a: ${v}.`, hStart: (i) => `Empieza por la pista ${i}, es muy precisa.`, hLiar: (i) => `El testimonio ${i} es verdadero.`, hNote: (s, v) => `Puedes marcar ✓: ${s}, ${v}.`,
            crimes: ['¡Han robado la tarta de cumpleaños!', '¡El trofeo del torneo ha desaparecido!', '¡Alguien se ha llevado el cuaderno secreto!', '¡La llave del desván ha desaparecido!', '¡Han robado la última bolsa de caramelos!'],
            thief: 'La persona culpable', link: (a) => `La persona que ${a}`, or: (s, a, b) => `${s} ${a} o ${b}.`,
            before: (a, b) => `La foto de ${a} se hizo antes que la de ${b}.`,
            place: [['Cocina', 'estaba en la cocina', 'no estaba en la cocina', 'olía a cebolla y tenía harina en las mangas'], ['Jardín', 'estaba en el jardín', 'no estaba en el jardín', 'tenía tierra en las suelas y un pétalo en el pelo'], ['Biblioteca', 'estaba en la biblioteca', 'no estaba en la biblioteca', 'hablaba en voz baja, con un marcapáginas en la mano'], ['Garaje', 'estaba en el garaje', 'no estaba en el garaje', 'tenía grasa de motor en los dedos'], ['Piscina', 'estaba en la piscina', 'no estaba en la piscina', 'dejaba huellas mojadas y llevaba una toalla']],
            object: [['Paraguas', 'llevaba un paraguas', 'no tenía paraguas', 'tenía algo para no mojarse con la lluvia'], ['Linterna', 'llevaba una linterna', 'no tenía linterna', 'tenía algo para avanzar por un pasillo sin luz'], ['Cámara', 'llevaba una cámara de fotos', 'no tenía cámara de fotos', 'tenía algo para guardar un recuerdo en imagen'], ['Guitarra', 'llevaba una guitarra', 'no tenía guitarra', 'tenía algo para acompañar una canción'], ['Lupa', 'llevaba una lupa', 'no tenía lupa', 'tenía algo para leer letras minúsculas']],
            photo: (h) => `sale en la foto de las ${h}`, notPhoto: (h) => `no sale en la foto de las ${h}`, after: (d, h) => `sale en la foto hecha ${d} después de las ${h}`, earlier: (d, h) => `sale en la foto hecha ${d} antes de las ${h}`
        }
    };
    const ICONS = { place: ['🍳', '🌷', '📚', '🔧', '🏊'], object: ['☂️', '🔦', '📷', '🎸', '🔍'], time: ['🕑', '🕒', '🕓', '🕔', '🕕'] };
    const PEOPLE = [['Léa', '👩'], ['Hugo', '👦'], ['Inès', '👧'], ['Noah', '🧑'], ['Zoé', '👱‍♀️'], ['Malik', '👨'], ['Jade', '👩‍🦰'], ['Tom', '👨‍🦱']];

    // Une étape : affaires, suspects, catégories, types d'indices autorisés, part d'indices implicites.
    const S = (cases, people, cats, kinds, implicit = 0, liar = false) => ({ cases, people, cats, kinds, implicit, liar });
    const P = 'place', O = 'object', T = 'time';
    const LEVELS = [
        [S(3, 3, [P], 'is not'), S(3, 3, [O], 'is not'), S(3, 3, [P], 'not'), S(3, 3, [P, O], 'is not'), S(2, 3, [P, O], 'is not link'), S(3, 4, [P], 'not is'), S(2, 3, [T, P], 'is not link'), S(2, 4, [P, O], 'is not link'), S(2, 4, [O, T], 'is not link'), S(2, 4, [P, O], 'not link')],
        [S(3, 3, [P], 'is not', 1), S(3, 4, [O], 'is not', 1), S(2, 3, [P, O], 'is not link', .6), S(2, 4, [T], 'before not'), S(2, 4, [P, O], 'is not link', .6), S(2, 4, [P, T], 'not link before', .5), S(2, 4, [P, O], 'or not link', .6), S(2, 4, [O, T], 'link before not', .6), S(2, 5, [P, O], 'is not link', .6), S(2, 5, [P, T], 'link not before or', .6)],
        [S(2, 4, [P, T], 'link before not', .7), S(2, 4, [P, O, T], 'is link not', .6), S(2, 5, [O, T], 'link before not or', .7), S(2, 4, [P, O, T], 'link before not', .6), S(1, 5, [P, O], 'link not or', .7), S(2, 4, [P, O, T], 'link before or not', .7), S(2, 5, [P, T], 'link before or not', .7), S(1, 4, [P, O, T], 'link before or', .8), S(1, 5, [O, T], 'link before or', .8), S(1, 4, [P, O, T], 'link before not', 1)],
        [S(2, 3, [P], 'is not', 0, true), S(2, 4, [P], 'is not or', .3, true), S(2, 4, [T], 'is before not', 0, true), S(2, 3, [P, O], 'is not link', .4, true), S(1, 4, [P, O], 'is not link or', .4, true), S(1, 5, [T], 'before is or not', 0, true), S(1, 4, [P, T], 'is link before not', .5, true), S(1, 5, [P, O], 'is link not or', .5, true), S(1, 4, [P, O, T], 'is link before', .5, true), S(1, 5, [P, T], 'link before or is not', .6, true)]
    ];

    const permutations = (n) => (n === 0 ? [[]] : permutations(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
    const PERMS = { 3: permutations(3), 4: permutations(4), 5: permutations(5) };

    let t, level, stage, spec, index, lives, errors, file, crossed, notes, accused, busy = false;
    const $ = (id) => document.getElementById(id);

    // values[c] : valeurs utilisées dans la catégorie c. world[c][personne] = rang de sa valeur.
    function value(c, v) {
        const cat = spec.cats[c], k = file.values[c][v];
        if (cat === 'time') {
            const h = time(14 + k, false, Kit.lang);
            return { name: h, icon: ICONS.time[k], is: t.photo(h), not: t.notPhoto(h), hint: () => {
                const minutes = Kit.pick([30, 45, 60, 90]), later = Math.random() < .5, start = (14 + k) * 60 + (later ? -minutes : minutes);
                const hour = Math.floor(start / 60), rest = start % 60;
                const from = Kit.lang === 'en' ? `${hour - 12}:${String(rest).padStart(2, '0')} pm` : Kit.lang === 'es' ? `${hour}:${String(rest).padStart(2, '0')}` : `${hour} h${rest ? ` ${rest}` : ''}`;
                const span = minutes < 60 ? `${minutes} min` : minutes === 60 ? '1 h' : Kit.lang === 'fr' ? '1 h 30' : '1 h 30 min';
                return (later ? t.after : t.earlier)(span, from);
            } };
        }
        const [name, is, not, implicit] = t[cat][k];
        return { name, icon: ICONS[cat][k], is, not, hint: () => implicit };
    }

    // « était dans la cuisine ou dans le jardin » : le verbe commun n'est écrit qu'une fois.
    const either = (name, a, b) => t.or(name, a, a.split(' ')[0] === b.split(' ')[0] ? b.slice(b.indexOf(' ') + 1) : b);

    function candidates(truth, truthful) {
        const n = spec.people, list = [], name = (p) => file.people[p][0], kinds = spec.kinds.split(' ');
        const implied = (v) => (Math.random() < spec.implicit ? { text: v.hint(), about: v.name } : { text: v.is });
        const push = (kind, cats, test, text, more = {}) => { if (test(truth) === truthful) list.push({ kind, cats, test, text, ...more }); };
        for (let c = 0; c < spec.cats.length; c++) {
            const vals = Array.from({ length: n }, (_, v) => value(c, v));
            for (let p = 0; p < n; p++) for (let v = 0; v < n; v++) {
                if (kinds.includes('is')) { const s = implied(vals[v]); push('is', [c], (w) => w[c][p] === v, `${name(p)} ${s.text}.`, { who: p, about: s.about }); }
                if (kinds.includes('not')) push('not', [c], (w) => w[c][p] !== v, `${name(p)} ${vals[v].not}.`, { who: p, value: v });
                if (kinds.includes('or')) for (let u = v + 1; u < n; u++) push('or', [c], (w) => w[c][p] === v || w[c][p] === u, either(name(p), vals[v].is, vals[u].is), { who: p });
                for (let d = c + 1; kinds.includes('link') && d < spec.cats.length; d++) {
                    const s = implied(value(d, p));
                    push('link', [c, d], (w) => w[c].indexOf(v) === w[d].indexOf(p), `${t.link(vals[v].is)} ${s.text}.`, { about: s.about });
                }
            }
            if (spec.cats[c] === 'time' && kinds.includes('before')) for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
                if (a !== b) push('before', [c], (w) => file.values[c][w[c][a]] < file.values[c][w[c][b]], t.before(name(a), name(b)), { who: a });
            }
        }
        return Kit.shuffle(list);
    }

    function makeCase() {
        const n = spec.people, perms = PERMS[n];
        let worlds = [[]];
        for (const _ of spec.cats) worlds = worlds.flatMap((w) => perms.map((p) => [...w, p]));
        for (let tries = 0; ; tries++) {
            file = {
                people: Kit.shuffle(PEOPLE).slice(0, n),
                values: spec.cats.map(() => Kit.shuffle([0, 1, 2, 3, 4]).slice(0, n)),
                crime: Kit.pick(t.crimes)
            };
            const truth = Kit.pick(worlds), key = Kit.rand(0, spec.cats.length - 1), mark = Kit.rand(0, n - 1), thief = truth[key].indexOf(mark);
            const culprit = (w) => w[key].indexOf(mark);
            Object.assign(file, { truth, thief, clue: `${t.thief} ${value(key, mark).is}.` });
            // Faux témoignage : exactement un des indices doit être faux.
            const fits = (clues) => (spec.liar ? (w) => clues.reduce((bad, c) => bad + !c.test(w), 0) === 1 : (w) => clues.every((c) => c.test(w)));
            const solved = (clues) => { const ok = fits(clues); return worlds.every((w) => !ok(w) || culprit(w) === thief); };
            const pool = candidates(truth, true);
            // Au plus deux indices identiques en nature sur la même personne, pour varier la lecture.
            let clues = pool.slice(0, spec.liar ? 7 : 16);
            if (spec.liar) {
                const lie = candidates(truth, false)[0];
                if (!lie) continue;
                clues = Kit.shuffle([...clues, { ...lie, lie: true }]);
            }
            if (!solved(clues)) continue;
            // On retire tout indice inutile, en commençant par les plus directs.
            const rank = (c) => (c.kind === 'is' && !c.about ? 0 : c.kind === 'not' ? 1 : 2);
            for (const c of [...clues].sort((a, b) => rank(a) - rank(b))) {
                if (c.lie) continue;
                const rest = clues.filter((other) => other !== c);
                if (solved(rest)) clues = rest;
            }
            // Un indice en plus, toujours vrai, quand l'affaire est trop courte ou oublie une catégorie du carnet.
            const least = spec.liar ? 3 : spec.cats.length === 1 ? 2 : [2, 3, 4][level];
            const tells = (k) => k.kind === 'is' && k.who === thief && k.cats[0] === key;
            const missing = () => spec.cats.findIndex((_, c) => !clues.some((k) => k.cats.includes(c)));
            for (const extra of pool) {
                const c = missing();
                if (c < 0 && clues.length >= least) break;
                if (clues.includes(extra) || tells(extra) || (c >= 0 && !extra.cats.includes(c))) continue;
                if (solved([...clues, extra])) clues.splice(Kit.rand(0, clues.length), 0, extra);
            }
            // Après l'Explorateur : pas de coupable donné en toutes lettres ni d'innocents simplement énumérés,
            // et au moins un indice à interpréter quand l'étape en prévoit.
            const easy = level > 0 && (clues.some((k) => tells(k) && !k.about)
                || clues.filter((k) => k.kind === 'not' && k.cats[0] === key && k.value === mark).length > 1
                || (spec.implicit > 0 && !clues.some((k) => k.about)));
            const poor = clues.length < least || missing() >= 0 || easy;
            if (clues.length > 8 || (poor && tries < 40)) continue;
            file.clues = clues;
            return;
        }
    }

    function play(l, s) {
        level = l; stage = s; spec = LEVELS[l][s]; t = TEXT[Kit.lang];
        index = 0; lives = 3; errors = 0;
        Kit.hearts(lives);
        next();
    }

    function next() {
        busy = false;
        makeCase();
        crossed = new Set();
        notes = {};
        accused = new Set();
        const { people, clues } = file, n = spec.people;
        const vals = spec.cats.map((_, c) => Array.from({ length: n }, (__, v) => ({ v, ...value(c, v) })).sort((a, b) => (spec.cats[c] === 'time' ? file.values[c][a.v] - file.values[c][b.v] : 0)));
        file.columns = vals;
        $('board').innerHTML = `<div class="case">
            <section class="sheet"><h2>${t.count(index + 1, spec.cases)}</h2><p class="crime">${file.crime} ${file.clue}</p>
                <h2>${spec.liar ? `${t.statements} · ${t.liar}` : t.clues}</h2>
                <ol class="clues">${clues.map((c, i) => `<li id="clue${i}"><button data-clue="${i}" aria-pressed="false"><i>${i + 1}</i><span>${c.text}</span></button></li>`).join('')}</ol></section>
            <section class="sheet notes"><h2>${t.notes}</h2>${vals.map((list, c) => `<table><tr><td></td>${list.map((v) => `<th scope="col"><i aria-hidden="true">${v.icon}</i>${v.name}</th>`).join('')}</tr>
                ${people.map(([name], p) => `<tr><th scope="row">${name}</th>${list.map((v) => `<td><button data-note="${c}-${p}-${v.v}" aria-label="${name}, ${v.name}"></button></td>`).join('')}</tr>`).join('')}</table>`).join('')}
                <p class="tip">${t.tip}</p></section></div>`;
        $('tools').innerHTML = `<p class="ask">${t.ask}</p>${people.map(([name, face], p) => `<button class="suspect" data-suspect="${p}"><i aria-hidden="true">${face}</i>${name}</button>`).join('')}`;
        $('board').scrollTop = 0;
    }

    function note(id, state) {
        notes[id] = state;
        const cell = document.querySelector(`[data-note="${id}"]`);
        cell.textContent = ['', '✗', '✓'][state];
        cell.className = ['', 'no', 'yes'][state];
    }

    const solution = () => `<br><b>${t.solution}</b><br>${file.people.map(([name], p) => `${name} : ${file.columns.map((list, c) => list.find((v) => v.v === file.truth[c][p]).name).join(', ')}`).join('<br>')}`;

    async function accuse(p) {
        const name = file.people[p][0];
        if (p === file.thief) {
            busy = true;
            Kit.sound('good');
            Kit.say(t.right(name), 'good');
            // Le carnet se remplit avec la solution, pour comprendre ce qui a été manqué.
            file.columns.forEach((list, c) => file.people.forEach((_, q) => list.forEach((v) => note(`${c}-${q}-${v.v}`, file.truth[c][q] === v.v ? 2 : 1))));
            const lie = file.clues.findIndex((c) => c.lie);
            if (lie >= 0) $(`clue${lie}`).classList.add('look');
            const current = file;
            await Kit.wait(2600);
            if (current !== file || !busy || $('play').hidden) return;
            index++;
            if (index === spec.cases) return Kit.finish({ stars: errors === 0 ? 3 : errors === 1 ? 2 : 1, detail: errors ? t.errors(errors) : t.perfect });
            Kit.say(t.begin);
            return next();
        }
        errors++;
        lives--;
        accused.add(p);
        Kit.hearts(lives);
        Kit.sound('bad');
        document.querySelector(`[data-suspect="${p}"]`).disabled = true;
        if (lives <= 0) return Kit.lose(t.lost(file.people[file.thief][0]) + solution());
        const about = file.clues.findIndex((c) => c.who === p && !c.lie);
        Kit.say(`${t.wrong(name)} ${about >= 0 && !spec.liar ? t.reread(about + 1) : t.rereadAll}`, 'bad');
    }

    // Premier indice : un sous-entendu expliqué ; ensuite, une case sûre à cocher.
    let explained;
    function hint() {
        if (busy) return '';
        if (explained?.file !== file) explained = { file, used: new Set() };
        const i = file.clues.findIndex((c, k) => !explained.used.has(k) && (spec.liar ? !c.lie : c.about));
        if (i >= 0) {
            explained.used.add(i);
            document.querySelectorAll('.look').forEach((el) => el.classList.remove('look'));
            $(`clue${i}`).classList.add('look');
            return spec.liar ? t.hLiar(i + 1) : t.hImplicit(i + 1, file.clues[i].about);
        }
        for (let c = 0; c < spec.cats.length; c++) for (let p = 0; p < spec.people; p++) {
            const id = `${c}-${p}-${file.truth[c][p]}`;
            if (p !== file.thief && notes[id] !== 2) { note(id, 2); return t.hNote(file.people[p][0], file.columns[c].find((v) => v.v === file.truth[c][p]).name); }
        }
        return t.rereadAll;
    }

    document.addEventListener('click', (e) => {
        if (busy) return;
        const button = e.target.closest('button');
        if (!button) return;
        const { clue, note: cell, suspect } = button.dataset;
        if (clue !== undefined) {
            crossed.has(clue) ? crossed.delete(clue) : crossed.add(clue);
            button.setAttribute('aria-pressed', crossed.has(clue));
        } else if (cell) {
            const state = ((notes[cell] || 0) + 1) % 3, [c, p, v] = cell.split('-').map(Number);
            Kit.sound('tap');
            note(cell, state);
            // Un ✓ élimine le reste de la ligne et de la colonne.
            if (state === 2) for (let i = 0; i < spec.people; i++) {
                if (i !== v) note(`${c}-${p}-${i}`, 1);
                if (i !== p) note(`${c}-${i}-${v}`, 1);
            }
        } else if (suspect !== undefined) accuse(Number(suspect));
    });

    const art = '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#14213d" stroke-width="5"><path d="M62 62l30 30" stroke-width="14" stroke-linecap="round"/><circle cx="42" cy="42" r="32" fill="#ffb627"/><circle cx="42" cy="42" r="23" fill="#d8f1ff"/><path d="M31 47c0-14 22-14 22 0M36 50c0-8 12-8 12 0" fill="none" stroke-width="4"/></g></svg>';
    Kit.start({ id: 'detective', art, text: TEXT, lessons: LESSONS, play, stop: () => { busy = false; }, hint });
})();

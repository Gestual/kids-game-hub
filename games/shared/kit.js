// Socle commun des jeux d'aventure : langue, sons, progression, choix du niveau, fin de partie.
// Un jeu à étapes appelle Kit.start({...}) puis Kit.finish({ stars, detail }) ou Kit.lose(detail).
// Un jeu classique (difficulté choisie dans le hub, partie libre) appelle Kit.classic({...}) puis Kit.end({...}).
const Kit = (() => {
    const TEXT = {
        fr: {
            levels: ['Explorateur', 'Aventurier', 'Stratège', 'Maître'],
            back: 'Retour', quit: 'Quitter le jeu', sound: 'Son', help: 'Règles', hint: 'Indice', ok: "C'est parti !",
            won: 'Étape réussie !', lost: 'Presque !', next: 'Étape suivante', again: 'Rejouer', list: 'Étapes',
            nextLevel: 'Niveau suivant', stage: 'Étape', stars: 'étoiles', learn: 'Comprendre ce niveau', learnLevel: (n) => `Niveau ${n}`, example: 'Exemple', more: 'Suite', turn: 'À toi !', skip: 'Passer', play: 'Jouer', close: 'Fermer', newGame: 'Nouvelle partie', choose: 'Choisir une autre grille', noHints: "Tu as utilisé tous tes indices."
        },
        en: {
            levels: ['Explorer', 'Adventurer', 'Strategist', 'Master'],
            back: 'Back', quit: 'Leave the game', sound: 'Sound', help: 'Rules', hint: 'Hint', ok: "Let's go!",
            won: 'Stage cleared!', lost: 'So close!', next: 'Next stage', again: 'Play again', list: 'Stages',
            nextLevel: 'Next level', stage: 'Stage', stars: 'stars', learn: 'Understand this level', learnLevel: (n) => `${n} level`, example: 'Example', more: 'Continue', turn: 'Your turn!', skip: 'Skip', play: 'Play', close: 'Close', newGame: 'New game', choose: 'Pick another one', noHints: 'You have used all your hints.'
        },
        es: {
            levels: ['Explorador', 'Aventurero', 'Estratega', 'Maestro'],
            back: 'Volver', quit: 'Salir del juego', sound: 'Sonido', help: 'Reglas', hint: 'Pista', ok: '¡Vamos!',
            won: '¡Etapa superada!', lost: '¡Casi!', next: 'Etapa siguiente', again: 'Repetir', list: 'Etapas',
            nextLevel: 'Nivel siguiente', stage: 'Etapa', stars: 'estrellas', learn: 'Entender este nivel', learnLevel: (n) => `Nivel ${n}`, example: 'Ejemplo', more: 'Seguir', turn: '¡Te toca!', skip: 'Saltar', play: 'Jugar', close: 'Cerrar', newGame: 'Nueva partida', choose: 'Elegir otra', noHints: 'Ya has usado todas tus pistas.'
        }
    };
    const LEVEL_ICONS = ['🧭', '🗺️', '♟️', '👑'];
    const XP = [40, 70, 100, 140];
    const COINS = [5, 8, 12, 15];
    const STAGES = 10;

    const params = new URLSearchParams(location.search);
    const wanted = params.get('lang');
    const lang = TEXT[wanted] ? wanted : 'fr';
    const t = TEXT[lang];
    document.documentElement.lang = lang;
    // Difficulté choisie dans le hub, pour les jeux classiques
    const difficulty = ['easy', 'medium', 'hard'].includes(params.get('diff')) ? params.get('diff') : 'easy';

    let game, save, level, stage, hints, dialog;
    const $ = (id) => document.getElementById(id);

    // --- Sauvegarde ---
    const key = () => `adventure_${game.id}`;
    function load() {
        try { save = JSON.parse(localStorage.getItem(key())) || {}; } catch { save = {}; }
        save.stars ||= [{}, {}, {}, {}];
        save.level ??= 0;
        save.lessons ||= [];
    }
    const persist = () => localStorage.setItem(key(), JSON.stringify(save));

    // --- Sons ---
    let audio;
    const muted = () => localStorage.getItem('adventure_muted') === '1';
    const TUNES = {
        tap: [[420, 0, .05]], hit: [[300, 0, .07], [600, .05, .1]], good: [[523, 0, .1], [659, .09, .1], [784, .18, .18]],
        bad: [[190, 0, .14], [140, .11, .2]], win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .35]]
    };
    function sound(name) {
        if (muted()) return;
        try {
            audio ||= new (window.AudioContext || window.webkitAudioContext)();
            for (const [freq, at, length] of TUNES[name]) {
                const osc = audio.createOscillator(), gain = audio.createGain(), start = audio.currentTime + at;
                osc.type = 'triangle';
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(.16, start);
                gain.gain.exponentialRampToValueAtTime(.001, start + length);
                osc.connect(gain).connect(audio.destination);
                osc.start(start);
                osc.stop(start + length);
            }
        } catch { /* pas de son disponible */ }
    }

    // --- Outils ---
    const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const pick = (list) => list[rand(0, list.length - 1)];
    function shuffle(list) {
        const out = [...list];
        for (let i = out.length - 1; i > 0; i--) {
            const j = rand(0, i);
            [out[i], out[j]] = [out[j], out[i]];
        }
        return out;
    }
    const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
    const number = (n, digits) => n.toLocaleString(lang, digits === undefined ? {} : { minimumFractionDigits: digits, maximumFractionDigits: digits });
    const fraction = (n, d) => (d === 1 ? `<b>${n}</b>` : `<span class="fr" role="img" aria-label="${n}/${d}"><span>${n}</span><span>${d}</span></span>`);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const post = (message) => { if (parent !== window) parent.postMessage(message, '*'); };

    // --- Fenêtre unique, réutilisée ---
    function open(html, buttons, onClose) {
        dialog.innerHTML = `${html}<form method="dialog" class="row">${buttons.map(([value, label, kind = ''], i) =>
            `<button class="btn ${kind}" value="${value}"${i === 0 ? ' autofocus' : ''}>${label}</button>`).join('')}</form>`;
        dialog.returnValue = '';
        dialog.onclose = () => onClose && onClose(dialog.returnValue);
        dialog.showModal();
    }

    function rules(onClose) {
        // Pendant une partie, la fenêtre des règles mène aussi à la leçon du niveau.
        const buttons = [['ok', onClose ? t.ok : t.close, 'primary']];
        if (!onClose && game.lessons) buttons.push(['learn', `📖 ${t.learn}`]);
        open(`<h1 id="dialog-title">${game.text.title}</h1><ol>${game.text.rules.map((r) => `<li>${r}</li>`).join('')}</ol>`,
            buttons, (choice) => { if (onClose) onClose(); else if (choice === 'learn') lesson(); });
    }

    // --- Leçon du niveau : l'exemple avance pas à pas, puis l'enfant fait la dernière étape seul ---
    const rich = (text) => text.replace(/\{(\d+)\/(\d+)\}/g, (_, n, d) => fraction(Number(n), Number(d)));
    function lesson(onClose) {
        const { goal, problem, steps, ask, options } = game.lessons.levels[level];
        const choices = shuffle(options.map(([label, reply], i) => ({ label, reply, right: i === 0 })));
        let shown = 1;
        open(`<h1 id="dialog-title">${LEVEL_ICONS[level]} ${t.learnLevel(t.levels[level])}</h1>
            <p class="goal">${rich(goal)}</p>
            <div class="lesson"><p class="problem"><small>${t.example}</small>${rich(problem)}</p>
                <ol>${steps.map((s, i) => `<li${i ? ' hidden' : ''}>${rich(s)}</li>`).join('')}</ol>
                <div class="turn" hidden><p><small>${t.turn}</small>${rich(ask)}</p>
                    <div class="choices">${choices.map((c, i) => `<button type="button" class="btn" data-choice="${i}">${rich(c.label)}</button>`).join('')}</div>
                    <p class="reply" role="status"></p></div>
            </div>`, [['skip', onClose ? t.skip : t.close]], onClose);
        const turn = dialog.querySelector('.turn'), reply = dialog.querySelector('.reply');
        const leave = dialog.querySelector('[value=skip]'), more = document.createElement('button');
        const reveal = (el) => { el.hidden = false; el.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); };
        more.type = 'button';
        more.className = 'btn primary';
        more.textContent = t.more;
        leave.before(more);
        leave.autofocus = false;
        more.focus();
        more.onclick = () => {
            sound('tap');
            const next = dialog.querySelectorAll('.lesson li')[shown++];
            if (next) return reveal(next);
            more.remove();
            reveal(turn);
            turn.querySelector('button').focus({ preventScroll: true });
        };
        turn.onclick = (e) => {
            const button = e.target.closest('[data-choice]');
            if (!button) return;
            const { right, reply: text } = choices[button.dataset.choice];
            sound(right ? 'good' : 'bad');
            button.classList.add(right ? 'right' : 'wrong');
            reply.className = `reply ${right ? 'good' : 'bad'}`;
            reply.innerHTML = rich(text);
            reveal(reply);
            if (!right) { button.disabled = true; return; }
            turn.querySelectorAll('[data-choice]').forEach((b) => { b.disabled = true; });
            leave.textContent = onClose ? t.play : t.close;
            leave.classList.add('primary');
            leave.focus({ preventScroll: true });
        };
    }

    function say(html, kind = '') {
        $('say').className = `say ${kind}`;
        $('say').innerHTML = `<div>${html}</div>`;
    }

    // --- Pavé numérique, partagé par les jeux où l'on écrit un nombre ---
    const pad = {
        text: '',
        html: (extra = []) => `<div class="pad">${['7', '8', '9', '4', '5', '6', '1', '2', '3', ...extra, '0', '⌫'].map((k) =>
            `<button data-key="${k}"${k === '⌫' ? ' aria-label="⌫"' : ''}>${k === ',' ? number(1.5).charAt(1) : k}</button>`).join('')}</div>`,
        press(k) {
            if (k === '⌫') pad.text = pad.text.slice(0, -1);
            else if (k === '±') pad.text = pad.text.startsWith('-') ? pad.text.slice(1) : `-${pad.text}`;
            else if (k === ',') { if (!pad.text.includes('.')) pad.text += /\d$/.test(pad.text) ? '.' : '0.'; } else if (pad.text.replace(/\D/g, '').length < 5) pad.text += k;
            pad.show();
        },
        show() {
            const out = $('pad-out');
            if (out) out.textContent = pad.text ? pad.text.replace('-', '−').replace('.', number(1.5).charAt(1)) : '?';
        },
        get value() { return /\d/.test(pad.text) ? Number(pad.text) : null; },
        clear() { pad.text = ''; pad.show(); }
    };
    document.addEventListener('click', (e) => {
        const key = e.target.closest('[data-key]');
        if (key) { sound('tap'); pad.press(key.dataset.key); }
    });
    document.addEventListener('keydown', (e) => {
        if (dialog?.open || !document.querySelector('.pad')) return;
        const key = { Backspace: '⌫', '.': ',', '-': '±' }[e.key] || e.key;
        const button = [...document.querySelectorAll('[data-key]')].find((b) => b.dataset.key === key);
        if (button) { e.preventDefault(); button.click(); }
    });

    function hearts(left, max = 3) {
        $('hearts').innerHTML = Array.from({ length: max }, (_, i) => `<span class="${i < left ? '' : 'lost'}">❤️</span>`).join('');
        $('hearts').setAttribute('aria-label', `${left}/${max} ❤️`);
    }

    // --- Écrans ---
    const starsOf = (l, s) => save.stars[l][s] || 0;
    const totalOf = (l) => Object.values(save.stars[l]).reduce((a, b) => a + b, 0);

    function showHome() {
        if (game.stop) game.stop();
        stage = null;
        $('home').hidden = false;
        $('play').hidden = true;
        $('hearts').innerHTML = '';
        $('hint').hidden = true;
        $('game').classList.remove('playing');
        $('title').textContent = game.text.title;
        $('back').setAttribute('aria-label', t.quit);
        level = save.level;
        $('home').innerHTML = `<div class="home-inner">
            <div class="intro"><div class="art" aria-hidden="true">${game.art}</div><p class="pitch">${game.text.pitch}</p></div>
            <div class="levels">${t.levels.map((name, i) => `
                <button class="level" data-level="${i}" aria-pressed="${i === level}">
                    <strong>${LEVEL_ICONS[i]} ${name}</strong><span>${totalOf(i)}/${STAGES * 3} ⭐</span>
                </button>`).join('')}</div>
            <div class="about"><p>${game.text.about[level]}</p><button class="btn" data-learn>📖 ${t.learn}</button></div>
            <div class="stages">${Array.from({ length: STAGES }, (_, i) => {
                const got = starsOf(level, i), open = i === 0 || starsOf(level, i - 1) > 0 || got > 0;
                return `<button class="stage ${(i + 1) % 5 === 0 ? 'boss' : ''}" data-stage="${i}" ${open ? '' : 'disabled'}
                    aria-label="${t.stage} ${i + 1}, ${got}/3 ${t.stars}">${open ? i + 1 : '🔒'}<small>${[0, 1, 2].map((s) => s < got ? '⭐' : '<i>⭐</i>').join('')}</small></button>`;
            }).join('')}</div></div>`;
    }

    function play(s) {
        stage = s;
        hints = 3;
        $('home').hidden = true;
        $('play').hidden = false;
        $('hint').hidden = false;
        $('game').classList.add('playing');
        $('hint-left').textContent = hints;
        $('back').setAttribute('aria-label', t.back);
        $('title').textContent = `${t.levels[level]} ${stage + 1}`;
        say(game.text.begin);
        const begin = () => {
            game.play(level, stage);
            const news = game.lessons.news[`${level}.${stage}`];
            if (news) say(`✨ ${rich(news)}`, 'hint');
        };
        // La leçon s'ouvre toute seule la première fois qu'un niveau est joué.
        const learn = () => {
            if (save.lessons[level]) return begin();
            save.lessons[level] = true;
            persist();
            lesson(begin);
        };
        if (save.seen) learn();
        else { save.seen = true; persist(); rules(learn); }
    }

    function finish({ stars, detail = '' }) {
        if (stage === null) return;
        if (game.stop) game.stop();
        sound('win');
        const gained = Math.max(0, stars - starsOf(level, stage));
        save.stars[level][stage] = Math.max(stars, starsOf(level, stage));
        persist();
        // Les étoiles ne comptent qu'une fois par étape ; rejouer rapporte encore XP et pièces.
        post({ type: 'game_complete', xp: Math.round(XP[level] * (stars + 1) / 4), coins: COINS[level], stars: gained });
        const last = stage === STAGES - 1;
        const buttons = [['again', t.again], ['list', t.list]];
        if (!last) buttons.unshift(['next', t.next, 'primary']);
        else if (level < 3) buttons.unshift(['level', t.nextLevel, 'primary']);
        open(`<h1 id="dialog-title">${t.won}</h1>
            <div class="stars" role="img" aria-label="${stars}/3 ${t.stars}">${[0, 1, 2].map((i) => `<i class="${i < stars ? 'on' : ''}">⭐</i>`).join('')}</div>
            <p>${detail}</p>`, buttons, (choice) => {
            if (choice === 'next') play(stage + 1);
            else if (choice === 'again') play(stage);
            else {
                if (choice === 'level') { save.level = level + 1; persist(); }
                showHome();
            }
        });
    }

    function lose(detail) {
        if (stage === null) return;
        if (game.stop) game.stop();
        sound('bad');
        open(`<h1 id="dialog-title">${t.lost}</h1><p>${detail}</p>`, [['again', t.again, 'primary'], ['list', t.list]],
            (choice) => (choice === 'again' ? play(stage) : showHome()));
    }

    // Cadre commun à tous les jeux : barre du haut, accueil, plateau, message, commandes et fenêtre.
    function frame() {
        document.title = game.text.title;
        $('game').innerHTML = `
            <header class="bar">
                <button class="icon-btn" id="back" aria-label="${t.quit}">←</button>
                <h1 id="title">${game.text.title}</h1>
                <span class="hearts" id="hearts" role="img"></span>
                <button class="icon-btn hint-btn" id="hint" aria-label="${t.hint}">💡<b id="hint-left"></b></button>
                <button class="icon-btn" id="help" aria-label="${t.help}">?</button>
                <button class="icon-btn" id="mute" aria-label="${t.sound}"></button>
            </header>
            <main class="home" id="home"></main>
            <main class="play" id="play" hidden>
                <div id="board"></div>
                <div class="say" id="say" role="status"></div>
                <div id="tools"></div>
            </main>
            <dialog id="dialog" aria-labelledby="dialog-title"></dialog>`;
        dialog = $('dialog');
        const showMute = () => {
            $('mute').textContent = muted() ? '🔇' : '🔊';
            $('mute').setAttribute('aria-pressed', !muted());
        };
        showMute();
        $('mute').onclick = () => { localStorage.setItem('adventure_muted', muted() ? '0' : '1'); showMute(); };
        $('help').onclick = () => rules();
    }

    function start(options) {
        game = { ...options, text: options.text[lang], lessons: options.lessons[lang] };
        load();
        frame();
        $('back').onclick = () => (stage === null ? post({ type: 'closeGame' }) : showHome());
        $('hint').onclick = () => {
            if (hints <= 0) return say(t.noHints, 'hint');
            const text = game.hint();
            if (!text) return;
            $('hint-left').textContent = --hints;
            say(text, 'hint');
        };
        $('home').onclick = (e) => {
            const l = e.target.closest('[data-level]'), s = e.target.closest('[data-stage]');
            if (l) { save.level = Number(l.dataset.level); persist(); showHome(); }
            if (e.target.closest('[data-learn]')) lesson();
            if (s) { sound('tap'); play(Number(s.dataset.stage)); }
        };
        showHome();
    }

    // --- Jeux classiques ---
    // play(item) lance une partie. menu() renvoie le HTML d'un choix de grilles : un bouton data-item="..." lance play("...").
    // hint(), facultatif, renvoie le texte de l'indice.
    let item;

    function showMenu() {
        if (game.stop) game.stop();
        item = null;
        $('play').hidden = true;
        $('home').hidden = false;
        $('hint').hidden = true;
        $('hearts').innerHTML = '';
        $('back').setAttribute('aria-label', t.quit);
        $('title').textContent = game.text.title;
        $('home').innerHTML = `<div class="home-inner">${game.menu()}</div>`;
    }

    function playClassic(chosen) {
        if (game.stop) game.stop();
        item = chosen;
        $('home').hidden = true;
        $('play').hidden = false;
        $('hint').hidden = !game.hint;
        if (game.menu) $('back').setAttribute('aria-label', t.back);
        say(game.text.begin);
        game.play(chosen);
    }

    // Fin de partie. win : false si la partie est perdue. reward : { xp, coins }, envoyé au hub.
    // next : { label, action } remplace « Nouvelle partie » (ou « Choisir une autre grille »).
    function end({ win = true, title, detail = '', art = '', reward, next }) {
        if (game.stop) game.stop();
        sound(win ? 'win' : 'bad');
        if (reward) post({ type: 'game_complete', ...reward });
        const go = next?.action || (game.menu ? showMenu : () => playClassic(item));
        open(`${art}<h1 id="dialog-title">${title || (win ? t.won : t.lost)}</h1><p>${detail}</p>`,
            [['go', next?.label || (game.menu ? t.choose : t.newGame), 'primary'], ['quit', t.quit]],
            (choice) => (choice === 'quit' ? post({ type: 'closeGame' }) : go()));
    }

    function classic(options) {
        game = { ...options, text: options.text[lang] };
        frame();
        $('game').classList.add('classic');
        $('hint-left').hidden = true;
        $('hint').hidden = true;
        $('back').onclick = () => (game.menu && item ? showMenu() : post({ type: 'closeGame' }));
        $('hint').onclick = () => {
            const text = game.hint();
            if (text) say(text, 'hint');
        };
        $('home').onclick = (e) => {
            const chosen = e.target.closest('[data-item]');
            if (chosen) { sound('tap'); playClassic(chosen.dataset.item); }
        };
        const begin = () => (game.menu ? showMenu() : playClassic());
        // Les règles s'ouvrent toutes seules la première fois.
        const seen = `classic_${game.id}_seen`;
        if (localStorage.getItem(seen)) return begin();
        localStorage.setItem(seen, '1');
        begin();
        rules(() => {});
    }

    return {
        start, finish, lose, say, hearts, pad, sound, rand, pick, shuffle, gcd, number, fraction, wait, calm, lang,
        classic, end, open, difficulty,
        // Message libre au hub, par exemple une étape de trophée
        post,
        get muted() { return muted(); },
        // « Score : 12 » en français, « Score: 12 » ailleurs
        label: (name, value) => `${name}${lang === 'fr' ? '\u00a0:' : ':'} ${value}`,
        // XP gagnée pendant la partie, avant la fin
        xp: (amount) => post({ type: 'addXP', amount }),
        // Vrai quand une fenêtre est ouverte ou l'onglet caché.
        get paused() { return dialog.open || document.hidden; }
    };
})();

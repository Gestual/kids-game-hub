// Socle commun des jeux d'aventure : langue, sons, progression, choix du niveau, fin de partie.
// Un jeu appelle Kit.start({...}) puis Kit.finish({ stars, detail }) ou Kit.lose(detail).
const Kit = (() => {
    const TEXT = {
        fr: {
            levels: ['Explorateur', 'Aventurier', 'Stratège', 'Maître'],
            back: 'Retour', quit: 'Quitter le jeu', sound: 'Son', help: 'Règles', hint: 'Indice', ok: "C'est parti !",
            won: 'Étape réussie !', lost: 'Presque !', next: 'Étape suivante', again: 'Rejouer', list: 'Étapes',
            nextLevel: 'Niveau suivant', stage: 'Étape', stars: 'étoiles', noHints: "Tu as utilisé tous tes indices."
        },
        en: {
            levels: ['Explorer', 'Adventurer', 'Strategist', 'Master'],
            back: 'Back', quit: 'Leave the game', sound: 'Sound', help: 'Rules', hint: 'Hint', ok: "Let's go!",
            won: 'Stage cleared!', lost: 'So close!', next: 'Next stage', again: 'Play again', list: 'Stages',
            nextLevel: 'Next level', stage: 'Stage', stars: 'stars', noHints: 'You have used all your hints.'
        },
        es: {
            levels: ['Explorador', 'Aventurero', 'Estratega', 'Maestro'],
            back: 'Volver', quit: 'Salir del juego', sound: 'Sonido', help: 'Reglas', hint: 'Pista', ok: '¡Vamos!',
            won: '¡Etapa superada!', lost: '¡Casi!', next: 'Etapa siguiente', again: 'Repetir', list: 'Etapas',
            nextLevel: 'Nivel siguiente', stage: 'Etapa', stars: 'estrellas', noHints: 'Ya has usado todas tus pistas.'
        }
    };
    const LEVEL_ICONS = ['🧭', '🗺️', '♟️', '👑'];
    const XP = [40, 70, 100, 140];
    const COINS = [5, 8, 12, 15];
    const STAGES = 10;

    const wanted = new URLSearchParams(location.search).get('lang');
    const lang = TEXT[wanted] ? wanted : 'fr';
    const t = TEXT[lang];
    document.documentElement.lang = lang;

    let game, save, level, stage, hints, dialog;
    const $ = (id) => document.getElementById(id);

    // --- Sauvegarde ---
    const key = () => `adventure_${game.id}`;
    function load() {
        try { save = JSON.parse(localStorage.getItem(key())) || {}; } catch { save = {}; }
        save.stars ||= [{}, {}, {}, {}];
        save.level ??= 0;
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
        open(`<h1 id="dialog-title">${game.text.title}</h1><ol>${game.text.rules.map((r) => `<li>${r}</li>`).join('')}</ol>`,
            [['ok', t.ok, 'primary']], onClose);
    }

    function say(html, kind = '') {
        $('say').className = `say ${kind}`;
        $('say').innerHTML = `<div>${html}</div>`;
    }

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
            <p class="about">${game.text.about[level]}</p>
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
        const begin = () => game.play(level, stage);
        if (save.seen) begin();
        else { save.seen = true; persist(); rules(begin); }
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

    function start(options) {
        game = { ...options, text: options.text[lang] };
        document.title = game.text.title;
        load();
        $('game').innerHTML = `
            <header class="bar">
                <button class="icon-btn" id="back">←</button>
                <h1 id="title"></h1>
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
            if (s) { sound('tap'); play(Number(s.dataset.stage)); }
        };
        showHome();
    }

    return {
        start, finish, lose, say, hearts, sound, rand, pick, shuffle, gcd, number, fraction, wait, calm, lang,
        // Vrai pendant une fenêtre, un onglet caché ou une pause du minuteur parental.
        get paused() {
            const hub = parent !== window && parent.Hub ? parent.Hub.state : {};
            return dialog.open || document.hidden || Boolean(hub.isPlayTimerPaused || hub.isResting);
        }
    };
})();

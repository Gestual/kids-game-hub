// Écran « Qui joue ? » : choisir son compte, en créer un, code secret en images.
// Le code évite qu'une sœur ou un frère joue à ta place ; ce n'est pas une protection contre un adulte.

const CODE_IMAGES = ['🐱', '🦊', '🐸', '🌈', '⚡', '🍓', '🚀', '🌙', '🎈'];
const CODE_LENGTH = 3;
const STARTER_AVATARS = ['unicorn', 'alien', 'robot', 'princess', 'dragon', 'warrior'];
const PLAYER_COLORS = ['#ff92ad', '#4dc9ff', '#ffd93d', '#6bcb77', '#b48cff', '#ff9f5a'];

const LOGIN_TEXT = {
    fr: {
        who: 'Qui joue ?', welcome: 'Bienvenue !', first: 'Crée ton compte pour garder ta progression sur cet appareil.',
        add: 'Nouveau joueur', level: (n) => `Niveau ${n}`, hasCode: 'protégé par un code', parents: 'Espace parents',
        create: 'Nouveau joueur', name: 'Ton prénom ou ton surnom', nameTaken: 'Ce nom est déjà pris sur cet appareil.', nameMissing: 'Écris ton prénom ou ton surnom.',
        avatar: 'Ton avatar', game: 'Une partie existe déjà sur cet appareil', gameMissing: 'Choisis une des deux réponses.',
        resume: (level, stars) => `C'est la mienne, je la reprends (niveau ${level}, ${stars} ⭐)`, fresh: 'Je commence une nouvelle partie',
        wantCode: 'Protéger mon compte avec un code secret', go: "C'est parti !", back: 'Retour',
        enter: (name) => `Le code de ${name}`, enterHelp: 'Touche tes 3 images dans le bon ordre.',
        wrong: "Ce n'est pas le bon code. Essaie encore. Si tu l'as oublié, un parent peut l'enlever dans l'espace parents.",
        choose: 'Choisis ton code secret', chooseHelp: 'Touche 3 images et retiens bien leur ordre.',
        again: 'Encore une fois', againHelp: 'Refais le même code pour vérifier.', different: 'Les deux codes sont différents. On recommence !',
        progress: (n) => `${n} images sur ${CODE_LENGTH}`,
        switchPlayer: 'Changer de joueur', addCode: 'Créer un code secret', changeCode: 'Changer mon code secret', removeCode: 'Enlever mon code', close: 'Fermer', account: (name) => `Compte de ${name}`
    },
    en: {
        who: "Who's playing?", welcome: 'Welcome!', first: 'Create your account to keep your progress on this device.',
        add: 'New player', level: (n) => `Level ${n}`, hasCode: 'protected by a code', parents: 'Parent Panel',
        create: 'New player', name: 'Your first name or nickname', nameTaken: 'This name is already used on this device.', nameMissing: 'Write your first name or nickname.',
        avatar: 'Your avatar', game: 'There is already a saved game on this device', gameMissing: 'Pick one of the two answers.',
        resume: (level, stars) => `It's mine, I'll continue it (level ${level}, ${stars} ⭐)`, fresh: "I'm starting a new game",
        wantCode: 'Protect my account with a secret code', go: "Let's go!", back: 'Back',
        enter: (name) => `${name}'s code`, enterHelp: 'Tap your 3 pictures in the right order.',
        wrong: 'That is not the right code. Try again. If you forgot it, a parent can remove it in the Parent Panel.',
        choose: 'Pick your secret code', chooseHelp: 'Tap 3 pictures and remember their order.',
        again: 'One more time', againHelp: 'Enter the same code again to check it.', different: "The two codes are different. Let's start again!",
        progress: (n) => `${n} pictures out of ${CODE_LENGTH}`,
        switchPlayer: 'Switch player', addCode: 'Create a secret code', changeCode: 'Change my secret code', removeCode: 'Remove my code', close: 'Close', account: (name) => `${name}'s account`
    },
    es: {
        who: '¿Quién juega?', welcome: '¡Hola!', first: 'Crea tu cuenta para guardar tu progreso en este dispositivo.',
        add: 'Nuevo jugador', level: (n) => `Nivel ${n}`, hasCode: 'protegido con un código', parents: 'Panel de padres',
        create: 'Nuevo jugador', name: 'Tu nombre o apodo', nameTaken: 'Este nombre ya está en uso en este dispositivo.', nameMissing: 'Escribe tu nombre o apodo.',
        avatar: 'Tu avatar', game: 'Ya hay una partida en este dispositivo', gameMissing: 'Elige una de las dos respuestas.',
        resume: (level, stars) => `Es la mía, la continúo (nivel ${level}, ${stars} ⭐)`, fresh: 'Empiezo una partida nueva',
        wantCode: 'Proteger mi cuenta con un código secreto', go: '¡Vamos!', back: 'Volver',
        enter: (name) => `El código de ${name}`, enterHelp: 'Toca tus 3 imágenes en el orden correcto.',
        wrong: 'Ese no es el código. Inténtalo otra vez. Si lo has olvidado, tus padres pueden quitarlo en el panel de padres.',
        choose: 'Elige tu código secreto', chooseHelp: 'Toca 3 imágenes y recuerda bien el orden.',
        again: 'Una vez más', againHelp: 'Repite el mismo código para comprobarlo.', different: 'Los dos códigos son diferentes. ¡Empezamos de nuevo!',
        progress: (n) => `${n} imágenes de ${CODE_LENGTH}`,
        switchPlayer: 'Cambiar de jugador', addCode: 'Crear un código secreto', changeCode: 'Cambiar mi código secreto', removeCode: 'Quitar mi código', close: 'Cerrar', account: (name) => `Cuenta de ${name}`
    }
};

const Login = (() => {
    const screen = document.getElementById('login');
    const app = document.getElementById('app');
    const dialog = document.getElementById('player-dialog');
    const text = () => Hub.text(LOGIN_TEXT);

    // Les prénoms sont écrits par les enfants : toujours textContent, jamais innerHTML.
    function element(tag, props = {}, ...children) {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children);
        return node;
    }
    const button = (label, onclick, className = 'hub-btn') => element('button', { type: 'button', className, onclick }, label);

    function show(title, ...content) {
        const heading = element('h1', { tabIndex: -1 }, title);
        screen.replaceChildren(element('div', { className: 'login-panel' }, heading, ...content));
        screen.hidden = false;
        app.inert = true;
        app.classList.add('waiting');
        screen.scrollTop = 0;
        heading.focus();
    }

    function hide() {
        screen.hidden = true;
        screen.replaceChildren();
        app.inert = false;
        app.classList.remove('waiting');
    }

    function enter(id) {
        Players.enter(id);
        hide();
        Hub.start();
    }

    // --- Choix du joueur ---
    function pick() {
        const t = text();
        const players = Players.all();
        const cards = players.map((player, i) => {
            const state = { ...Hub.state, ...Players.state(player.id) };
            const face = element('span', { className: 'player-face' });
            Hub.renderAvatarWithAccessories(face, state.currentAvatar, state.currentAccessories);
            const card = element('button', {
                type: 'button', className: 'player-card',
                onclick: () => (player.code ? askCode(player) : enter(player.id))
            }, face, element('b', {}, player.name), element('small', {}, `${t.level(state.level)} · ${state.stars}\u00a0⭐`), ...(player.code ? [element('span', { className: 'player-lock' }, '🔒')] : []));
            card.style.setProperty('--player', PLAYER_COLORS[i % PLAYER_COLORS.length]);
            card.setAttribute('aria-label', `${player.name}, ${t.level(state.level)}${player.code ? `, ${t.hasCode}` : ''}`);
            return card;
        });
        const add = element('button', { type: 'button', className: 'player-card player-add', onclick: create },
            element('span', { className: 'player-face', ariaHidden: 'true' }, '+'), element('b', {}, t.add));
        show(players.length ? t.who : t.welcome,
            ...(players.length ? [] : [element('p', {}, t.first)]),
            element('div', { className: 'player-cards' }, ...cards, add),
            element('a', { className: 'login-parents', href: 'admin/index.html' }, t.parents));
    }

    // --- Création ---
    function choice(type, name, value, label, checked = false) {
        const input = element('input', { type, name, value, checked });
        return element('label', { className: 'login-choice' }, input, element('span', {}, label));
    }

    function create() {
        const t = text();
        const legacy = Players.legacy();
        const nameInput = element('input', { type: 'text', id: 'player-name', name: 'name', maxLength: 16, autocomplete: 'off', enterKeyHint: 'done' });
        const nameError = element('p', { className: 'login-error', id: 'player-name-error', role: 'alert' });
        nameInput.setAttribute('aria-describedby', nameError.id);
        nameInput.oninput = () => { nameError.textContent = ''; nameInput.removeAttribute('aria-invalid'); };

        const avatars = element('fieldset', { className: 'login-avatars' }, element('legend', {}, t.avatar),
            ...STARTER_AVATARS.map((id, i) => {
                const face = element('span', { className: 'player-face' });
                Hub.renderAvatarWithAccessories(face, id, {});
                const input = element('input', { type: 'radio', name: 'avatar', value: id, checked: i === 0 });
                input.setAttribute('aria-label', Hub.itemName(Hub.cards.find((card) => card.id === id)));
                return element('label', {}, input, face);
            }));

        const form = element('form', { className: 'login-form', noValidate: true },
            element('label', { htmlFor: 'player-name' }, t.name), nameInput, nameError);
        const gameError = element('p', { className: 'login-error', role: 'alert' });
        if (legacy) {
            const game = element('fieldset', {}, element('legend', {}, t.game),
                choice('radio', 'game', 'resume', t.resume(legacy.level || 1, legacy.stars || 0)),
                choice('radio', 'game', 'fresh', t.fresh), gameError);
            // Qui reprend la partie garde aussi son avatar
            game.onchange = () => { gameError.textContent = ''; avatars.hidden = form.elements.game.value === 'resume'; };
            form.append(game);
        }
        form.append(avatars, choice('checkbox', 'code', 'yes', t.wantCode),
            element('div', { className: 'alert-actions' }, button(t.back, pick), element('button', { type: 'submit', className: 'hub-btn primary' }, t.go)));

        form.onsubmit = (event) => {
            event.preventDefault();
            const name = nameInput.value.trim().replace(/\s+/g, ' ');
            const taken = Players.all().some((player) => player.name.toLowerCase() === name.toLowerCase());
            if (!name || taken) {
                nameError.textContent = name ? t.nameTaken : t.nameMissing;
                nameInput.setAttribute('aria-invalid', 'true');
                nameInput.focus();
                return;
            }
            if (legacy && !form.elements.game.value) {
                gameError.textContent = t.gameMissing;
                form.elements.game[0].focus();
                return;
            }
            const finish = (code) => {
                const id = Players.create({ name, avatar: form.elements.avatar.value, lang: Hub.state.lang, legacy: Boolean(legacy) && form.elements.game.value === 'resume' });
                Players.update(id, { code });
                enter(id);
            };
            if (form.elements.code.checked) newCode(finish, create);
            else finish(null);
        };
        show(t.create, form);
        nameInput.focus();
    }

    // --- Code secret ---
    // onCode(code) renvoie un message pour refuser le code
    function pad(title, help, onCode, onBack, message = '') {
        const t = text();
        let code = [];
        const slots = element('div', { className: 'code-slots', role: 'status' });
        const error = element('p', { className: 'login-error', role: 'alert' }, message);
        const draw = () => {
            slots.setAttribute('aria-label', t.progress(code.length));
            slots.replaceChildren(...Array.from({ length: CODE_LENGTH }, (_, i) => element('span', { className: code.length > i ? 'on' : '' })));
        };
        const keys = CODE_IMAGES.map((image, i) => button(image, () => {
            code.push(i);
            error.textContent = '';
            draw();
            if (code.length < CODE_LENGTH) return;
            const refused = onCode(code.join(''));
            if (!refused) return;
            code = [];
            error.textContent = refused;
            draw();
        }, 'code-key'));
        draw();
        show(title, element('p', {}, help), slots, error, element('div', { className: 'code-pad' }, ...keys), button(t.back, onBack));
    }

    function askCode(player) {
        const t = text();
        pad(t.enter(player.name), t.enterHelp, (code) => {
            if (code !== player.code) return t.wrong;
            enter(player.id);
        }, pick);
    }

    function newCode(onDone, onBack, message) {
        const t = text();
        pad(t.choose, t.chooseHelp, (first) => {
            pad(t.again, t.againHelp, (second) => {
                if (second === first) onDone(first);
                else newCode(onDone, onBack, t.different);
            }, () => newCode(onDone, onBack));
        }, onBack, message);
    }

    // --- Menu du compte, ouvert depuis le hub ---
    function menu() {
        const t = text();
        const { id, name, code } = Players.get(Players.current);
        const act = (action) => () => { dialog.close(); action(); };
        const title = element('h2', { id: 'player-dialog-title' }, t.account(name));
        dialog.replaceChildren(title, element('div', { className: 'player-menu' },
            button(`👥 ${t.switchPlayer}`, leave, 'hub-btn primary'),
            button(`🔒 ${code ? t.changeCode : t.addCode}`, act(() => newCode((next) => { Players.update(id, { code: next }); hide(); }, hide))),
            ...(code ? [button(`🔓 ${t.removeCode}`, act(() => Players.update(id, { code: null })))] : []),
            button(t.close, () => dialog.close())));
        dialog.showModal();
    }

    function leave() {
        Players.leave();
        location.reload();
    }

    return { pick, menu, leave };
})();

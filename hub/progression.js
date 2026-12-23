// Déblocage des jeux : les étoiles gagnées ouvrent les îles de l'archipel et les autres jeux.
// Les étoiles ne se dépensent jamais ; les pièces, elles, servent à la boutique.

// Étoiles nécessaires pour ouvrir chaque jeu (0 = ouvert dès le départ)
const STARS_TO_OPEN = {
    multiple_hunters: 0,
    fraction_forge: 0,
    sudokids: 0,
    wordsearch: 0,
    memory: 0,
    music_maker: 0,
    2048: 4,
    dragon_scale: 8,
    coding_adventure: 11,
    little_merchant: 14,
    detective: 17,
    crack_the_code: 20,
    where_is_nil: 24,
    food_truck: 28,
    target_sum: 32,
    monster_chef: 36,
    abyss_sub: 40,
    nonogram: 45,
    hero_calculus: 50,
    pixel_art: 55
};

// Position de chaque île sur la carte, en %, dans l'ordre du chemin
const ISLANDS = [
    { id: 'multiple_hunters', x: 21, y: 28 },
    { id: 'fraction_forge', x: 51, y: 27 },
    { id: 'dragon_scale', x: 82, y: 27 },
    { id: 'detective', x: 82, y: 74 },
    { id: 'food_truck', x: 51, y: 72 },
    { id: 'abyss_sub', x: 20, y: 76 }
];

// Étoiles qu'on peut gagner dans un jeu : une seule fois par étape dans les îles,
// et au plus 15 dans les autres jeux, pour donner envie de varier.
const ISLAND_STARS = 120;
const CLASSIC_STARS = 15;

const PROGRESSION_TEXT = {
    fr: {
        archipelago: "L'archipel", others: 'Autres jeux', isNew: 'Nouveau',
        next: (n, name) => `Encore ${n} ⭐ pour ouvrir « ${name} »`,
        all: 'Tous les jeux sont ouverts !',
        locked: (name) => `🔒 ${name}`,
        lockedMsg: (n) => `Gagne encore ${n} ⭐ dans les jeux ouverts pour y jouer.`,
        opened: 'Nouveau jeu ouvert !',
        stars: (got, max) => `${got} étoiles sur ${max}`,
        needs: (n) => `verrouillé, ${n} étoiles nécessaires`
    },
    en: {
        archipelago: 'The archipelago', others: 'Other games', isNew: 'New',
        next: (n, name) => `${n} more ⭐ to open "${name}"`,
        all: 'Every game is open!',
        locked: (name) => `🔒 ${name}`,
        lockedMsg: (n) => `Earn ${n} more ⭐ in the open games to play it.`,
        opened: 'New game open!',
        stars: (got, max) => `${got} stars out of ${max}`,
        needs: (n) => `locked, needs ${n} stars`
    },
    es: {
        archipelago: 'El archipiélago', others: 'Otros juegos', isNew: 'Nuevo',
        next: (n, name) => `${n} ⭐ más para abrir «${name}»`,
        all: '¡Todos los juegos están abiertos!',
        locked: (name) => `🔒 ${name}`,
        lockedMsg: (n) => `Consigue ${n} ⭐ más en los juegos abiertos para jugar.`,
        opened: '¡Nuevo juego abierto!',
        stars: (got, max) => `${got} estrellas de ${max}`,
        needs: (n) => `bloqueado, necesita ${n} estrellas`
    }
};

Object.assign(Hub, {
    // Choisit la langue du hub dans un tableau { fr, en, es }
    text(table) {
        return table[this.state.lang] || table.en;
    },

    gameName(gameId) {
        return this.text(this.translations).games[gameId];
    },

    // Première ouverture avec le déblocage : un joueur qui a déjà joué garde les jeux qu'il avait.
    initProgression() {
        const { state } = this;
        if (!state.unlockedGames) {
            const hasPlayed = state.level > 1 || state.xp > 0 || state.pet || Object.keys(state.gamesPlayedCounts).length > 0;
            state.unlockedGames = this.games
                .filter((game) => (game.ownLevels ? this.islandStars(game.id) > 0 : hasPlayed))
                .map((game) => game.id);
        }
        this.openNewGames();
        state.newGames = state.newGames.filter((id) => STARS_TO_OPEN[id] > 0);
        this.saveState();
    },

    isGameUnlocked(gameId) {
        return localStorage.getItem('admin_open_all_games') === 'true' || this.state.unlockedGames.includes(gameId);
    },

    // Ouvre les jeux dont le nombre d'étoiles est atteint et renvoie ceux qui viennent de s'ouvrir
    openNewGames() {
        const opened = Object.keys(STARS_TO_OPEN)
            .filter((id) => this.state.stars >= STARS_TO_OPEN[id] && !this.state.unlockedGames.includes(id));
        this.state.unlockedGames.push(...opened);
        this.state.newGames.push(...opened);
        return opened;
    },

    // Étoiles gagnées dans une île, lues dans la sauvegarde du jeu
    islandStars(gameId) {
        const save = JSON.parse(localStorage.getItem(`adventure_${gameId}`) || '{}');
        return (save.stars || []).flatMap((level) => Object.values(level)).reduce((sum, stars) => sum + stars, 0);
    },

    // Étoiles réellement ajoutées à la fin d'une partie
    earnStars(gameId, stars) {
        const { starsByGame } = this.state;
        const isIsland = this.games.find((game) => game.id === gameId)?.ownLevels;
        const got = starsByGame[gameId] || 0;
        const earned = isIsland ? stars : Math.min(stars, CLASSIC_STARS - got);
        starsByGame[gameId] = got + earned;
        this.state.stars += earned;

        for (const id of this.openNewGames()) {
            const { icon } = this.games.find((game) => game.id === id);
            this.showAlert(this.text(PROGRESSION_TEXT).opened, `<span class="alert-icon">${icon}</span>${this.gameName(id)}`, { party: true });
        }
    },

    starsLabel(game) {
        return game.ownLevels
            ? { got: this.islandStars(game.id), max: ISLAND_STARS }
            : { got: this.state.starsByGame[game.id] || 0, max: CLASSIC_STARS };
    },

    showLocked(gameId) {
        const t = this.text(PROGRESSION_TEXT);
        this.showAlert(t.locked(this.gameName(gameId)), t.lockedMsg(STARS_TO_OPEN[gameId] - this.state.stars));
    },

    renderHub() {
        this.renderNextGoal();
        this.renderArchipelago();
        this.renderGameGrid();
    },

    renderNextGoal() {
        const t = this.text(PROGRESSION_TEXT);
        const [nextId] = Object.keys(STARS_TO_OPEN)
            .filter((id) => !this.isGameUnlocked(id))
            .sort((a, b) => STARS_TO_OPEN[a] - STARS_TO_OPEN[b]);
        const goal = document.getElementById('next-goal');
        const percent = nextId ? (this.state.stars / STARS_TO_OPEN[nextId]) * 100 : 100;
        goal.innerHTML = `
            <span>${nextId ? t.next(STARS_TO_OPEN[nextId] - this.state.stars, this.gameName(nextId)) : t.all}</span>
            <div class="goal-bar"><div style="width: ${percent}%"></div></div>`;
    },

    // Contenu commun à une île et à une carte : nom, étoiles ou cadenas, accessible au clavier
    fillGameButton(button, game, inner) {
        const t = this.text(PROGRESSION_TEXT);
        const open = this.isGameUnlocked(game.id);
        const { got, max } = this.starsLabel(game);
        button.type = 'button';
        button.dataset.gameId = game.id;
        button.classList.toggle('locked', !open);
        button.setAttribute('aria-label', `${this.gameName(game.id)}, ${open ? t.stars(got, max) : t.needs(STARS_TO_OPEN[game.id])}`);
        button.innerHTML = inner(open ? `${got}/${max} ⭐` : `🔒 ${STARS_TO_OPEN[game.id]} ⭐`)
            + (open && this.state.newGames.includes(game.id) ? `<span class="new-badge">${t.isNew}</span>` : '');
        button.onclick = () => this.launchGame(game.id);
    },

    renderArchipelago() {
        document.getElementById('archipelago-title').textContent = this.text(PROGRESSION_TEXT).archipelago;
        const map = document.getElementById('archipelago');
        const paths = ISLANDS.slice(1).map((island, i) => {
            const from = ISLANDS[i];
            return `<line x1="${from.x}" y1="${from.y}" x2="${island.x}" y2="${island.y}" class="${this.isGameUnlocked(island.id) ? 'open' : ''}"/>`;
        }).join('');
        map.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>`;

        ISLANDS.forEach((island) => {
            const button = document.createElement('button');
            button.className = 'island';
            button.style.left = `${island.x}%`;
            button.style.top = `${island.y}%`;
            this.fillGameButton(button, this.games.find((game) => game.id === island.id),
                (status) => `<span class="island-label"><b>${this.gameName(island.id)}</b><small>${status}</small></span>`);
            map.appendChild(button);
        });
    },

    renderGameGrid() {
        document.getElementById('others-title').textContent = this.text(PROGRESSION_TEXT).others;
        const grid = document.getElementById('game-grid');
        grid.innerHTML = '';
        this.games
            .filter((game) => !game.ownLevels)
            .sort((a, b) => STARS_TO_OPEN[a.id] - STARS_TO_OPEN[b.id])
            .forEach((game) => {
                const card = document.createElement('button');
                card.className = 'game-card';
                card.style.borderTop = `4px solid ${game.color}`;
                this.fillGameButton(card, game, (status) => `
                    <span class="game-icon">${game.icon}</span>
                    <span class="game-title">${this.gameName(game.id)}</span>
                    <span class="game-status">${status}</span>`);
                grid.appendChild(card);
            });
    }
});

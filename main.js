const Hub = {
    state: {
        xp: 0,
        level: 1,
        coins: 100,
        stars: 0,
        energy: 5,
        lang: 'en',
        currentBackground: 'forest',
        unlockedBackgrounds: ['forest'],
        unlockedCards: ['warrior'],
        currentAvatar: 'warrior',
        currentAccessories: { hat: 'none', glasses: 'none' },
        unlockedAccessories: {
            hats: ['none'],
            glasses: ['none']
        },
        pendingGameId: null,
        pet: null,
        unlockedBadges: [],
        gamesPlayedCounts: {},
        playSeconds: {},
        starsByGame: {},
        newGames: [],
        trophySteps: {},
        petFood: 3,
        petAccessories: ['none']
    },

    // Game currently open in the iframe
    currentGameId: null,
    currentDifficulty: 'easy',
    focusBonusShown: false,
    alerts: [],

    // Rewards for finishing a game, by difficulty
    starRewards: { easy: 1, medium: 2, hard: 3 },
    coinRewards: { easy: 5, medium: 10, hard: 15 },
    levelUpCoins: 50,

    backgrounds: [
        { id: 'forest', name: 'Magic Forest', src: 'assets/images/bg-forest.png', price: 0 },
        { id: 'space', name: 'Deep Space', src: 'assets/images/bg-space.png', price: 30 },
        { id: 'ocean', name: 'Blue Ocean', src: 'assets/images/bg-ocean.png', price: 60 },
        { id: 'castle', name: 'Royal Castle', src: 'assets/images/bg-castle.png', price: 105 },
        { id: 'candy_land', name: 'Candy Land', src: 'assets/images/backgrounds/candy_land.png', price: 135 },
        { id: 'dino_jungle', name: 'Dino Jungle', src: 'assets/images/backgrounds/dino_jungle.png', price: 165 },
        { id: 'undersea_city', name: 'Undersea City', src: 'assets/images/backgrounds/undersea_city.png', price: 210 },
        { id: 'winter_wonderland', name: 'Winter Wonderland', src: 'assets/images/backgrounds/winter_wonderland.png', price: 255 },
        { id: 'eiffel', name: 'Paris Tower', src: 'assets/images/backgrounds/eiffel.png', price: 285 },
        { id: 'pyramids', name: 'Pyramids', src: 'assets/images/backgrounds/pyramids.png', price: 315 },
        { id: 'taj', name: 'Taj Mahal', src: 'assets/images/backgrounds/taj_mahal.png', price: 360 },
        { id: 'statue', name: 'Liberty', src: 'assets/images/backgrounds/statue_of_liberty.png', price: 405 },
        { id: 'wall', name: 'Great Wall', src: 'assets/images/backgrounds/great_wall.png', price: 435 }
    ],

    cards: [
        { id: 'warrior', name: 'Stone Warrior', icon: '🗿', rarity: 'common', price: 0 },
        { id: 'alien', name: 'Friendly Alien', src: 'assets/images/avatars/alien.png', rarity: 'common', price: 15 },
        { id: 'robot', name: 'Tiny Bot', src: 'assets/images/avatars/robot.png', rarity: 'rare', price: 45 },
        { id: 'princess', name: 'Fairy Princess', src: 'assets/images/avatars/princess.png', rarity: 'epic', price: 75 },
        { id: 'ninja_cat', name: 'Ninja Cat', src: 'assets/images/avatars/ninja_cat.png', rarity: 'legendary', price: 135 },
        { id: 'dragon', name: 'Fire Dragon', icon: '🐉', rarity: 'rare', price: 30 },
        { id: 'unicorn', name: 'Magic Unicorn', icon: '🦄', rarity: 'epic', price: 60 },
        { id: 'phoenix', name: 'Golden Phoenix', icon: '🔥', rarity: 'legendary', price: 105 }
    ],

    accessories: {
        hats: [
            { id: 'none', name: 'No Hat', icon: '❌', price: 0 },
            { id: 'wizard', name: 'Wizard Hat', icon: '🧙', price: 30 },
            { id: 'cowboy', name: 'Cowboy Hat', icon: '🤠', price: 60 },
            { id: 'cap', name: 'Cool Cap', icon: '🧢', price: 90 },
            { id: 'crown', name: 'Royal Crown', icon: '👑', price: 135 },
            { id: 'tophat', name: 'Top Hat', icon: '🎩', price: 210 }
        ],
        glasses: [
            { id: 'none', name: 'No Glasses', icon: '❌', price: 0 },
            { id: 'shades', name: 'Cool Shades', icon: '🕶️', price: 45 },
            { id: 'nerd', name: 'Nerd Specs', icon: '🤓', price: 75 },
            { id: 'monocle', name: 'Monocle', icon: '🧐', price: 165 },
            { id: 'mask', name: 'Hero Mask', icon: '🎭', price: 285 }
        ]
    },

    activeTab: 'backgrounds',

    translations: {
        en: {
            title: "Kids Game Hub",
            play: "Play",
            lvl: "LVL",
            energy: "Energy",
            games_title: "Games",
            collections_title: "My Collections",
            tab_bg: "Backgrounds",
            tab_cards: "Avatars",
            tab_acc: "Accessories",
            select_difficulty: "Select Difficulty",
            games: {
                sudokids: "SudoKids",
                wordsearch: "Word Search",
                hero_calculus: "Hero Calculus",
                nonogram: "Nonogram",
                2048: "2048 Challenge",
                memory: "Memory Match",
                crack_the_code: "Crack the Code",
                pixel_art: "Pixel Art Color",
                little_merchant: "Little Merchant",
                where_is_nil: "Where is Nil?",
                monster_chef: "Magic Cauldron",
                target_sum: "Target Sum",
                coding_adventure: "Coding Adventure",
                music_maker: "Beat Sandbox",
                multiple_hunters: "Multiple Hunters",
                fraction_forge: "Fraction Forge",
                dragon_scale: "Dragon Scales",
                abyss_sub: "Abyss Submarine",
                food_truck: "Food Truck Tycoon",
                detective: "Express Detective"
            },
            admin: "Parent Panel",
            personalize_title: "Shop",
            tab_pet: "My pet",
            preview: "My look",
            trophies_title: "Trophies 🏆",
            no_energy: "No energy left! 1 ⚡ comes back every minute.",
            level_up: (n) => `Level ${n}!`,
            level_up_msg: (coins) => `+${coins} 💰 for the shop`,
            cancel: "Cancel",
            focus_title: "Focus bonus!",
            focus_msg: "XP and coins are doubled in this game.",
            easy: "Easy 😊",
            medium: "Medium 😎",
            hard: "Hard 🦁",
            bedtime_title: "Time for bed!",
            bedtime_msg: (time) => `The games open again at ${time}. Good night! 🌙`,
            tips: [
                "🌟 A little practice every day makes you stronger!",
                "🧠 Wrong answer? It is a clue for the next try.",
                "🍎 A break and a snack recharge your brain too!",
                "⭐ Win stars to open new games!"
            ]
        },
        fr: {
            title: "Gamer Hub",
            play: "Jouer",
            lvl: "NIV",
            energy: "Énergie",
            games_title: "Jeux",
            collections_title: "Collection",
            tab_bg: "Décors",
            tab_cards: "Avatars",
            tab_acc: "Accessoires",
            games: {
                sudokids: "SudoKids",
                wordsearch: "Mots mêlés",
                hero_calculus: "Calcul Héros",
                nonogram: "Nonogramme",
                2048: "Défi 2048",
                memory: "Mémory Pro",
                crack_the_code: "Perce le code",
                pixel_art: "Pixel Art",
                little_merchant: "La Marchande",
                where_is_nil: "Où est Nil ?",
                monster_chef: "Chaudron Magique",
                target_sum: "Le compte est bon",
                coding_adventure: "Aventure Code",
                music_maker: "Bac à sable Beat",
                multiple_hunters: "Chasseurs de multiples",
                fraction_forge: "La Forge des fractions",
                dragon_scale: "La Balance du dragon",
                abyss_sub: "Sous-marin Abysse",
                food_truck: "Food Truck Tycoon",
                detective: "Détective Express"
            },
            admin: "Espace Parents",
            select_difficulty: "Choisir la difficulté",
            personalize_title: "Boutique",
            tab_pet: "Mon animal",
            preview: "Mon look",
            trophies_title: "Trophées 🏆",
            no_energy: "Plus d'énergie ! 1 ⚡ revient chaque minute.",
            level_up: (n) => `Niveau ${n} !`,
            level_up_msg: (coins) => `+${coins} 💰 pour la boutique`,
            cancel: "Annuler",
            focus_title: "Bonus Focus !",
            focus_msg: "L'XP et les pièces sont doublées dans ce jeu.",
            easy: "Facile 😊",
            medium: "Moyen 😎",
            hard: "Difficile 🦁",
            bedtime_title: "C'est l'heure de dormir !",
            bedtime_msg: (time) => `Les jeux rouvrent à ${time}. Bonne nuit ! 🌙`,
            tips: [
                "🌟 Un peu d'entraînement chaque jour rend plus fort !",
                "🧠 Une erreur ? C'est un indice pour le prochain essai.",
                "🍎 Une pause et un goûter rechargent aussi ton cerveau !",
                "⭐ Gagne des étoiles pour ouvrir de nouveaux jeux !"
            ]
        },
        es: {
            title: "Gamer Hub",
            play: "Jugar",
            lvl: "NIV",
            energy: "Energía",
            games_title: "Juegos",
            collections_title: "Colección",
            tab_bg: "Fondos",
            tab_cards: "Avatars",
            tab_acc: "Accesorios",
            games: {
                sudokids: "SudoKids",
                wordsearch: "Sopa de letras",
                hero_calculus: "Cálculo Héroe",
                nonogram: "Nonograma",
                2048: "Reto 2048",
                memory: "Emparejar Pro",
                crack_the_code: "Descifrar el código",
                pixel_art: "Pixel Art",
                little_merchant: "La Tiendita",
                where_is_nil: "¿Dónde está Nil?",
                monster_chef: "Caldero Mágico",
                target_sum: "Suma objetivo",
                coding_adventure: "Aventura Código",
                music_maker: "Caja de ritmos",
                multiple_hunters: "Cazadores de múltiplos",
                fraction_forge: "La Forja de fracciones",
                dragon_scale: "La Balanza del dragón",
                abyss_sub: "Submarino Abismo",
                food_truck: "Food Truck Tycoon",
                detective: "Detective Exprés"
            },
            admin: "Panel de Padres",
            select_difficulty: "Elegir Dificultad",
            personalize_title: "Tienda",
            tab_pet: "Mi mascota",
            preview: "Mi look",
            trophies_title: "Trofeos 🏆",
            no_energy: "¡Sin energía! Vuelve 1 ⚡ cada minuto.",
            level_up: (n) => `¡Nivel ${n}!`,
            level_up_msg: (coins) => `+${coins} 💰 para la tienda`,
            cancel: "Cancelar",
            focus_title: "¡Bonus Focus!",
            focus_msg: "La XP y las monedas se duplican en este juego.",
            easy: "Fácil 😊",
            medium: "Medio 😎",
            hard: "Difícil 🦁",
            bedtime_title: "¡Hora de dormir!",
            bedtime_msg: (time) => `Los juegos vuelven a abrir a las ${time}. ¡Buenas noches! 🌙`,
            tips: [
                "🌟 ¡Un poco de práctica cada día te hace más fuerte!",
                "🧠 ¿Un error? Es una pista para el próximo intento.",
                "🍎 ¡Una pausa y una merienda también recargan tu cerebro!",
                "⭐ ¡Gana estrellas para abrir juegos nuevos!"
            ]
        }
    },

    // ownLevels : le jeu a son propre choix de niveau et envoie ses étoiles
    games: [
        { id: 'multiple_hunters', icon: '👾', color: '#e4572e', ownLevels: true },
        { id: 'fraction_forge', icon: '⚒️', color: '#ffb627', ownLevels: true },
        { id: 'dragon_scale', icon: '🥚', color: '#7a3fa0', ownLevels: true },
        { id: 'abyss_sub', icon: '🤿', color: '#0b7a8a', ownLevels: true },
        { id: 'food_truck', icon: '🚚', color: '#c2410c', ownLevels: true },
        { id: 'detective', icon: '🕵️', color: '#9a3412', ownLevels: true },
        { id: 'sudokids', icon: '🔢', color: '#4D96FF' },
        { id: 'wordsearch', icon: '🔍', color: '#FF92AD' },
        { id: 'hero_calculus', icon: '⚔️', color: '#6BCB77' },
        { id: 'nonogram', icon: '🧩', color: '#FFD93D' },
        { id: '2048', icon: '🔟', color: '#FF6B6B' },
        { id: 'memory', icon: '🧠', color: '#4D96FF' },
        { id: 'crack_the_code', icon: '🔐', color: '#6BCB77' },
        { id: 'pixel_art', icon: '🎨', color: '#FFD93D' },
        { id: 'little_merchant', icon: '🛒', color: '#FF9800' },
        { id: 'where_is_nil', icon: '🌍', color: '#00F2FF' },
        { id: 'monster_chef', icon: '👨‍🍳', color: '#e84393' },
        { id: 'target_sum', icon: '🎯', color: '#6c5ce7' },
        { id: 'coding_adventure', icon: '🤖', color: '#00ff88' },
        { id: 'music_maker', icon: '🎵', color: '#ff0055' }
    ],

    init() {
        this.state.lang = Players.language(this.translations);
        this.registerServiceWorker();
        if (Players.current) this.start();
        else {
            this.applyBackground();
            Login.pick();
        }
    },

    // Le joueur est choisi : charge sa partie. Pour changer de joueur, la page est rechargée.
    start() {
        this.loadState();
        this.checkBedtimeLock();
        this.initProgression();
        this.renderHub();
        this.applyBackground();
        this.startTimers();
        this.setupEventListeners();
        this.setupMessageListener();
        this.updateUI();
        this.rotateTips();
        document.dispatchEvent(new Event('hub-start'));
        this.nextAlert();
    },

    registerServiceWorker() {
        if (!('serviceWorker' in navigator)) return;
        navigator.serviceWorker.register('./sw.js').catch(err => console.log('Service Worker registration failed:', err));
    },

    setupMessageListener() {
        window.addEventListener('message', (event) => {
            if (event.data && event.data.type) {
                switch (event.data.type) {
                    case 'addXP':
                        this.addXP(event.data.amount || 0);
                        break;
                    case 'game_complete':
                        this.completeGame(event.data);
                        break;
                    case 'trophy_step':
                        this.state.trophySteps[event.data.id] = (this.state.trophySteps[event.data.id] || 0) + 1;
                        this.checkAchievements();
                        break;
                    case 'closeGame':
                        this.closeGame();
                        break;
                    case 'gameReady':
                        // Cross-origin fix: Game tells us it's ready
                        break;
                }
            }
        });
    },

    getGameCategory(gameId) {
        return window.GAME_CATEGORIES[gameId] || 'none';
    },

    // Finished games in a category
    countPlayed(category) {
        return Object.entries(this.state.gamesPlayedCounts)
            .reduce((sum, [gameId, count]) => sum + (this.getGameCategory(gameId) === category ? count : 0), 0);
    },

    // Focus Mode doubles everything earned in the category chosen by the parents
    getFocusMultiplier() {
        const focus = Players.setting('admin_focus_mode') || 'none';
        return focus !== 'none' && focus === this.getGameCategory(this.currentGameId) ? 2 : 1;
    },

    // Every game reports its end here. A game may set its own coins and stars; otherwise they depend on the difficulty.
    completeGame({ xp = 0, coins, stars }) {
        const gameId = this.currentGameId;
        const multiplier = this.getFocusMultiplier();

        if (gameId) {
            this.state.gamesPlayedCounts[gameId] = (this.state.gamesPlayedCounts[gameId] || 0) + 1;
        }

        this.state.coins += (coins ?? this.coinRewards[this.currentDifficulty]) * multiplier;
        this.state.petFood++;
        this.earnStars(gameId, stars ?? this.starRewards[this.currentDifficulty]);
        this.addXP(xp);

        if (multiplier > 1 && !this.focusBonusShown) {
            this.focusBonusShown = true;
            const t = this.text(this.translations);
            this.showAlert(`🎯 ${t.focus_title}`, t.focus_msg);
        }

        this.checkAchievements();
    },

    tipColors: ['#ffb3c7', '#9cc6ff', '#a5e3ac', '#ffe27a'],
    tipIndex: 0,

    showTip() {
        const banner = document.getElementById('tip-banner');
        banner.textContent = this.text(this.translations).tips[this.tipIndex];
        banner.style.backgroundColor = this.tipColors[this.tipIndex];
    },

    rotateTips() {
        setInterval(() => {
            this.tipIndex = (this.tipIndex + 1) % this.tipColors.length;
            this.showTip();
        }, 10000);
    },

    loadState() {
        const saved = Players.read('kids_hub_state');
        if (saved) {
            this.state = { ...this.state, ...JSON.parse(saved) };

            // Migration for old 'default' background ID
            if (this.state.currentBackground === 'default') {
                this.state.currentBackground = 'forest';
            }
            if (this.state.unlockedBackgrounds.includes('default')) {
                this.state.unlockedBackgrounds = this.state.unlockedBackgrounds.filter(id => id !== 'default');
                if (!this.state.unlockedBackgrounds.includes('forest')) {
                    this.state.unlockedBackgrounds.push('forest');
                }
            }
            if (!this.state.unlockedBadges) this.state.unlockedBadges = [];
            if (!this.state.gamesPlayedCounts) this.state.gamesPlayedCounts = {};
        }
    },

    saveState() {
        Players.write('kids_hub_state', JSON.stringify(this.state));
    },

    setupEventListeners() {
        document.getElementById('lang-select').addEventListener('change', (e) => {
            this.state.lang = e.target.value;
            this.renderHub();
            this.saveState();
            this.updateUI('all');
        });

        document.getElementById('close-game').addEventListener('click', () => {
            this.closeGame();
        });

        // Keep changes saved from the parent panel in another tab
        window.addEventListener('storage', (e) => {
            // Compte supprimé depuis l'espace parents dans un autre onglet
            if (e.key === 'players' && !Players.current) location.reload();
            if (e.key !== Players.key('kids_hub_state')) return;
            this.loadState();
            this.renderHub();
            this.updateUI();
        });

        document.querySelectorAll('.tab-btn, .personalize-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabs = btn.parentElement.querySelectorAll('.tab-btn, .personalize-tab-btn');
                tabs.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.activeTab = btn.dataset.tab;
                this.renderPersonalize();
            });
        });
    },

    launchGame(gameId) {
        if (!this.isGameUnlocked(gameId)) {
            this.showLocked(gameId);
            return;
        }

        const t = this.translations[this.state.lang] || this.translations.en;
        if (this.state.energy <= 0) {
            this.showAlert(t.energy, t.no_energy);
            return;
        }

        this.state.pendingGameId = gameId;
        if (this.games.find(game => game.id === gameId)?.ownLevels) {
            this.openGame(gameId, 'medium', this.state.lang);
            return;
        }

        // Sync modal language with hub language
        const modalSelect = document.getElementById('modal-lang-select');
        if (modalSelect) modalSelect.value = this.state.lang;

        document.getElementById('difficulty-modal').classList.remove('hidden');
    },

    startGameWithDifficulty(diff) {
        const modalSelect = document.getElementById('modal-lang-select');
        this.openGame(this.state.pendingGameId, diff, modalSelect ? modalSelect.value : this.state.lang);
    },

    openGame(gameId, diff, runLang) {
        const container = document.getElementById('game-container');
        const iframe = document.getElementById('game-iframe');
        const gamePath = `games/${gameId.replace(/_/g, '-')}/index.html?diff=${diff}&lang=${runLang}`;
        // Tous les jeux ont un bouton retour dans leur barre
        document.getElementById('close-game').hidden = true;

        // Also update hub's global language if they changed it in the modal
        if (runLang !== this.state.lang) {
            this.state.lang = runLang;
            this.renderHub();
            this.updateUI('all');
        }
        iframe.src = gamePath;
        container.classList.remove('hidden');

        this.currentGameId = gameId;
        this.currentDifficulty = diff;
        this.state.newGames = this.state.newGames.filter((id) => id !== gameId);
        this.focusBonusShown = false;
        this.closeDifficultyModal();

        this.state.energy--;
        this.updateUI('energy');
        this.saveState();
    },

    closeDifficultyModal() {
        document.getElementById('difficulty-modal').classList.add('hidden');
        this.state.pendingGameId = null;
    },

    openAdmin() {
        // Accès libre pour l'instant. Une question simple pour adultes pourra être posée ici.
        window.location.href = 'admin/index.html';
    },

    // Messages wait for their turn, and never cover a game in progress
    showAlert(title, msg, { party = false, yes, onYes } = {}) {
        this.alerts.push({ title, msg, party, yes, onYes });
        this.nextAlert();
    },

    nextAlert() {
        const modal = document.getElementById('alert-modal');
        if (!Players.current || this.currentGameId || !this.alerts.length || !modal.classList.contains('hidden')) return;

        const { title, msg, party, yes, onYes } = this.alerts.shift();
        const ok = document.getElementById('alert-ok');
        const cancel = document.getElementById('alert-cancel');
        document.getElementById('alert-title').innerHTML = title;
        document.getElementById('alert-msg').innerHTML = msg;
        ok.textContent = yes || 'OK';
        cancel.textContent = this.text(this.translations).cancel;
        cancel.hidden = !onYes;
        const close = () => {
            modal.classList.add('hidden');
            this.nextAlert();
        };
        cancel.onclick = close;
        ok.onclick = () => {
            if (onYes) onYes();
            close();
        };
        modal.classList.remove('hidden');
        ok.focus();
        if (party) this.burstConfetti();
    },

    closeGame() {
        const container = document.getElementById('game-container');
        const iframe = document.getElementById('game-iframe');
        container.classList.add('hidden');
        iframe.src = '';
        this.currentGameId = null;
        this.saveState();
        this.updateUI('stats'); // Ensure UI reflects any XP gains
        this.renderHub();
        this.nextAlert();
    },

    openPersonalize() {
        document.getElementById('personalize-modal').classList.remove('hidden');
        this.renderPersonalize();
        this.updatePersonalizePreview();
    },

    closePersonalize() {
        document.getElementById('personalize-modal').classList.add('hidden');
    },

    switchPersonalizeTab(tab) {
        this.activeTab = tab;
        const btns = document.querySelectorAll('.personalize-tab-btn');
        btns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
        this.renderPersonalize();
    },

    updatePersonalizePreview() {
        const preview = document.getElementById('personalize-preview');
        this.renderAvatarWithAccessories(preview, this.state.currentAvatar, this.state.currentAccessories);
    },

    renderAvatarWithAccessories(container, avatarId, accessoryState) {
        if (!container) return;
        container.innerHTML = '';
        const avatar = this.cards.find(c => c.id === avatarId) || this.cards[0];

        const avatarLayout = document.createElement('div');
        avatarLayout.className = 'avatar-layout';

        if (avatar.icon) {
            const base = document.createElement('div');
            base.className = 'avatar-base emoji';
            base.textContent = avatar.icon;
            avatarLayout.appendChild(base);
        } else {
            const base = document.createElement('img');
            base.className = 'avatar-base';
            base.src = avatar.src;
            avatarLayout.appendChild(base);
        }

        if (accessoryState.hat && accessoryState.hat !== 'none') {
            const hat = this.accessories.hats.find(h => h.id === accessoryState.hat);
            if (hat) {
                const hatEl = document.createElement('div');
                hatEl.className = 'accessory hat';
                hatEl.textContent = hat.icon;
                avatarLayout.appendChild(hatEl);
            }
        }

        if (accessoryState.glasses && accessoryState.glasses !== 'none') {
            const glasses = this.accessories.glasses.find(g => g.id === accessoryState.glasses);
            if (glasses) {
                const glassesEl = document.createElement('div');
                glassesEl.className = 'accessory glasses';
                glassesEl.textContent = glasses.icon;
                avatarLayout.appendChild(glassesEl);
            }
        }

        container.appendChild(avatarLayout);
    },

    selectBackground(bgId) {
        this.state.currentBackground = bgId;
        this.applyBackground();
        this.saveState();
        this.renderPersonalize();
    },

    selectAvatar(cardId) {
        this.state.currentAvatar = cardId;
        this.saveState();
        this.updateUI('header');
        this.renderPersonalize();
        this.updatePersonalizePreview();
    },

    selectAccessory(type, accId) {
        if (type === 'hats') this.state.currentAccessories.hat = accId;
        else this.state.currentAccessories.glasses = accId;

        this.saveState();
        this.updateUI('header');
        this.renderPersonalize();
        this.updatePersonalizePreview();
    },

    applyBackground() {
        const bgLayer = document.getElementById('bg-layer');
        if (!bgLayer) return;
        const bg = this.backgrounds.find(b => b.id === this.state.currentBackground) || this.backgrounds[0];
        bgLayer.style.backgroundImage = `url('${bg.src}')`;
    },

    addXP(amount) {
        const startLevel = this.state.level;
        this.state.xp += amount * this.getFocusMultiplier();
        while (this.state.xp >= this.state.level * 500) {
            this.state.xp -= this.state.level * 500;
            this.state.level++;
        }
        if (this.state.level > startLevel) {
            const coins = (this.state.level - startLevel) * this.levelUpCoins;
            const t = this.text(this.translations);
            this.state.coins += coins;
            this.showAlert(`🌟 ${t.level_up(this.state.level)}`, t.level_up_msg(coins), { party: true });
        }
        this.saveState();
        this.updateUI('stats');
    },

    updateUI(component = 'all') {
        const t = this.translations[this.state.lang] || this.translations.en;
        if (component === 'all' || component === 'header') {
            const avatarDisplay = document.getElementById('user-avatar-display');
            this.renderAvatarWithAccessories(avatarDisplay, this.state.currentAvatar, this.state.currentAccessories);
            document.getElementById('player-name-label').textContent = Players.get(Players.current).name;
            const langSelect = document.getElementById('lang-select');
            if (langSelect) langSelect.value = this.state.lang;
        }
        if (component === 'all' || component === 'stats') {
            const lvlEl = document.getElementById('player-level');
            const coinsEl = document.getElementById('coin-count');
            const xpFill = document.getElementById('xp-fill');
            if (lvlEl) lvlEl.textContent = `${t.lvl} ${this.state.level}`;
            if (coinsEl) coinsEl.textContent = `${this.state.coins} 💰`;
            const starsEl = document.getElementById('star-count');
            if (starsEl) starsEl.textContent = `${this.state.stars} ⭐`;
            if (xpFill) {
                const xpToNext = this.state.level * 500;
                xpFill.style.width = `${(this.state.xp / xpToNext) * 100}%`;
            }
        }
        if (component === 'all' || component === 'energy') {
            const energyBtn = document.getElementById('energy-count');
            if (energyBtn) energyBtn.textContent = this.state.energy;
        }
        if (component === 'all' || component === 'modals') {
            const adminLink = document.getElementById('admin-link');
            if (adminLink) adminLink.textContent = t.admin;
            document.getElementById('shop-btn').setAttribute('aria-label', t.personalize_title);
            document.getElementById('trophies-btn').setAttribute('aria-label', t.trophies_title);
            document.querySelectorAll('[data-i18n]').forEach((el) => {
                el.textContent = t[el.dataset.i18n];
            });
            document.documentElement.lang = this.state.lang;
            this.showTip();
        }
    },

    startTimers() {
        // Energy recharge timer & Bedtime check
        setInterval(() => {
            this.checkBedtimeLock();
            if (this.state.energy < 5) {
                this.state.energy++;
                this.updateUI('energy');
                this.saveState();
            }
        }, 60000);

        // Play time per game, shown in the parent panel
        setInterval(() => {
            if (!this.currentGameId || document.hidden) return;
            const seconds = this.state.playSeconds;
            seconds[this.currentGameId] = (seconds[this.currentGameId] || 0) + 1;
            if (seconds[this.currentGameId] % 5 === 0) this.saveState();
        }, 1000);
    },

    burstConfetti() {
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = '50vw';
            confetti.style.top = '50vh';
            confetti.style.width = Math.random() * 12 + 6 + 'px';
            confetti.style.height = Math.random() * 12 + 6 + 'px';
            
            const colors = ['#00f2ff', '#00ff88', '#7000ff', '#ff0055', '#ffd93d', '#ff92ad'];
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 15 + 5;
            let vx = Math.cos(angle) * velocity;
            let vy = Math.sin(angle) * velocity - 5;
            
            document.body.appendChild(confetti);
            
            let posX = window.innerWidth / 2;
            let posY = window.innerHeight / 2;
            let rotation = Math.random() * 360;
            let rotationSpeed = Math.random() * 10 - 5;
            
            const updateConfetti = () => {
                vy += 0.4;
                vx *= 0.98;
                posX += vx;
                posY += vy;
                rotation += rotationSpeed;
                
                confetti.style.left = posX + 'px';
                confetti.style.top = posY + 'px';
                confetti.style.transform = `rotate(${rotation}deg)`;
                
                if (posY < window.innerHeight && posX > 0 && posX < window.innerWidth) {
                    requestAnimationFrame(updateConfetti);
                } else {
                    confetti.remove();
                }
            };
            requestAnimationFrame(updateConfetti);
        }
    },

    checkBedtimeLock() {
        const bedtimeStart = Players.setting('admin_bedtime_start');
        const bedtimeEnd = Players.setting('admin_bedtime_end');
        
        if (!bedtimeStart || !bedtimeEnd) return;
        
        const now = new Date();
        const currentMin = now.getHours() * 60 + now.getMinutes();
        
        const [startH, startM] = bedtimeStart.split(':').map(Number);
        const [endH, endM] = bedtimeEnd.split(':').map(Number);
        
        const startMin = startH * 60 + startM;
        const endMin = endH * 60 + endM;
        
        let isBedtime = false;
        if (startMin < endMin) {
            isBedtime = currentMin >= startMin && currentMin < endMin;
        } else {
            isBedtime = currentMin >= startMin || currentMin < endMin;
        }
        
        const lockOverlay = document.getElementById('bedtime-lock-overlay');
        if (isBedtime) {
            if (!lockOverlay) {
                const t = this.text(this.translations);
                const overlay = document.createElement('div');
                overlay.id = 'bedtime-lock-overlay';
                overlay.style.position = 'fixed';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100vw';
                overlay.style.height = '100vh';
                overlay.style.background = '#0b0e14';
                overlay.style.zIndex = '10000';
                overlay.style.display = 'flex';
                overlay.style.flexDirection = 'column';
                overlay.style.justifyContent = 'center';
                overlay.style.alignItems = 'center';
                overlay.style.fontFamily = "'Luckiest Guy', cursive";
                overlay.style.color = '#fff';
                overlay.style.textAlign = 'center';
                
                overlay.innerHTML = `
                    <div style="font-size: 6rem; margin-bottom: 20px; animation: bounce 3s infinite;">💤</div>
                    <h1 style="font-size: 3rem; color: #ff0055; text-shadow: 0 0 15px rgba(255,0,85,0.4); margin: 0 0 10px;">${t.bedtime_title}</h1>
                    <p style="font-family: 'Fredoka', sans-serif; font-size: 1.2rem; color: #aaa; max-width: 400px; padding: 0 20px; margin: 0 0 24px;">${t.bedtime_msg(bedtimeEnd)}</p>
                    <button type="button" class="hub-btn" onclick="Login.leave()">👥 ${this.text(LOGIN_TEXT).switchPlayer}</button>
                `;
                document.body.appendChild(overlay);
            }
        } else {
            if (lockOverlay) {
                lockOverlay.remove();
            }
        }
    }
};

window.Hub = Hub;
window.onload = () => Hub.init();

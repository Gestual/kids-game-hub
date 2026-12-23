// L'animal : il mange la nourriture gagnée en jouant, grandit, et porte ses propres accessoires.

const PET_PRICE = 100;
const PLAY_ENERGY = 3;
const GIFT_COINS = 30;
const PET_STAGES = {
    egg: { icon: '🥚', level: 1, next: 'baby' },
    baby: { icon: '🐥', level: 2, next: 'teen' },
    teen: { icon: '🦖', level: 3, next: 'adult' },
    adult: { icon: '🐉', level: 4 }
};
const PET_ACCESSORIES = [
    { id: 'none', name: 'None', icon: '❌', price: 0 },
    { id: 'bow', name: 'Bow', icon: '🎀', price: 30 },
    { id: 'scarf', name: 'Scarf', icon: '🧣', price: 50 },
    { id: 'shades', name: 'Sunglasses', icon: '🕶️', price: 70 },
    { id: 'tophat', name: 'Top Hat', icon: '🎩', price: 90 },
    { id: 'medal', name: 'Medal', icon: '🏅', price: 120 },
    { id: 'crown', name: 'Crown', icon: '👑', price: 200 }
];

const PET_TEXT = {
    fr: {
        adoptTitle: 'Adopte un animal magique !', adoptMsg: 'Achète un œuf mystère, puis nourris-le pour le faire éclore.', adopt: 'Adopter',
        names: { egg: 'Œuf magique', baby: 'Bébé poussin', teen: 'Jeune dino', adult: 'Dragon légendaire' }, level: 'Niveau',
        food: (n) => `${n} 🍖 en réserve`, foodTip: 'Chaque partie terminée rapporte 1 🍖.', feed: 'Nourrir (1 🍖)', play: `Jouer (${PLAY_ENERGY} ⚡)`,
        next: 'Nourris ton animal pour le faire grandir.', gift: `Quand la barre est pleine, ton dragon t'offre ${GIFT_COINS} 💰.`,
        noFood: 'Plus de nourriture', noEnergy: "Pas assez d'énergie", noEnergyMsg: "L'énergie revient toute seule, 1 ⚡ par minute.",
        grown: 'Il a grandi !', giftTitle: 'Un cadeau !', outfits: 'Ses accessoires'
    },
    en: {
        adoptTitle: 'Adopt a magical pet!', adoptMsg: 'Buy a mystery egg, then feed it until it hatches.', adopt: 'Adopt',
        names: { egg: 'Magical Egg', baby: 'Baby Chick', teen: 'Teen Dino', adult: 'Legendary Dragon' }, level: 'Level',
        food: (n) => `${n} 🍖 in stock`, foodTip: 'Every finished game earns 1 🍖.', feed: 'Feed (1 🍖)', play: `Play (${PLAY_ENERGY} ⚡)`,
        next: 'Feed your pet to help it grow.', gift: `When the bar is full, your dragon gives you ${GIFT_COINS} 💰.`,
        noFood: 'No food left', noEnergy: 'Not enough energy', noEnergyMsg: 'Energy comes back by itself, 1 ⚡ per minute.',
        grown: 'It has grown!', giftTitle: 'A gift!', outfits: 'Its accessories'
    },
    es: {
        adoptTitle: '¡Adopta una mascota mágica!', adoptMsg: 'Compra un huevo misterioso y aliméntalo hasta que se abra.', adopt: 'Adoptar',
        names: { egg: 'Huevo mágico', baby: 'Pollito', teen: 'Joven dino', adult: 'Dragón legendario' }, level: 'Nivel',
        food: (n) => `${n} 🍖 en reserva`, foodTip: 'Cada partida terminada da 1 🍖.', feed: 'Alimentar (1 🍖)', play: `Jugar (${PLAY_ENERGY} ⚡)`,
        next: 'Alimenta a tu mascota para que crezca.', gift: `Cuando la barra está llena, tu dragón te regala ${GIFT_COINS} 💰.`,
        noFood: 'No queda comida', noEnergy: 'No hay suficiente energía', noEnergyMsg: 'La energía vuelve sola, 1 ⚡ por minuto.',
        grown: '¡Ha crecido!', giftTitle: '¡Un regalo!', outfits: 'Sus accesorios'
    }
};

Object.assign(Hub, {
    renderPet(display) {
        const t = this.text(PET_TEXT);
        const { pet } = this.state;
        const panel = document.createElement('div');
        panel.className = 'pet-panel';
        display.appendChild(panel);

        if (!pet) {
            panel.innerHTML = `
                <div class="pet"><span>🥚</span></div>
                <h3>${t.adoptTitle}</h3>
                <p>${t.adoptMsg}</p>
                <button type="button" class="hub-btn primary" onclick="Hub.adoptPet()">${t.adopt} (${PET_PRICE} 💰)</button>`;
            return;
        }

        const outfit = PET_ACCESSORIES.find((item) => item.id === pet.accessory && item.id !== 'none');
        panel.innerHTML = `
            <div class="pet"><span>${PET_STAGES[pet.stage].icon}</span>${outfit ? `<i class="outfit-${outfit.id}">${outfit.icon}</i>` : ''}</div>
            <h3>${t.names[pet.stage]}</h3>
            <p>${t.level} ${PET_STAGES[pet.stage].level} · ${t.food(this.state.petFood)}</p>
            <div class="goal-bar"><div style="width: ${pet.progress}%"></div></div>
            <p>${pet.stage === 'adult' ? t.gift : t.next} ${t.foodTip}</p>
            <div class="pet-actions">
                <button type="button" class="hub-btn primary" onclick="Hub.feedPet()">${t.feed}</button>
                <button type="button" class="hub-btn" onclick="Hub.playWithPet()">${t.play}</button>
            </div>`;

        display.insertAdjacentHTML('beforeend', `<div class="collectibles-header">${t.outfits}</div>`);
        this.renderShelf(display, PET_ACCESSORIES, this.state.petAccessories, pet.accessory || 'none', (id) => {
            pet.accessory = id;
            this.saveState();
            this.renderPersonalize();
        });
    },

    adoptPet() {
        if (this.state.coins < PET_PRICE) {
            const t = this.text(SHOP_TEXT);
            this.showAlert(t.poor, t.poorMsg(PET_PRICE - this.state.coins));
            return;
        }
        this.state.coins -= PET_PRICE;
        this.state.pet = { stage: 'egg', progress: 0, level: 1 };
        this.saveState();
        this.updateUI('stats');
        this.renderPersonalize();
        this.burstConfetti();
    },

    feedPet() {
        if (this.state.petFood < 1) {
            const t = this.text(PET_TEXT);
            this.showAlert(t.noFood, t.foodTip);
            return;
        }
        this.state.petFood--;
        this.growPet(20);
    },

    playWithPet() {
        if (this.state.energy < PLAY_ENERGY) {
            const t = this.text(PET_TEXT);
            this.showAlert(t.noEnergy, t.noEnergyMsg);
            return;
        }
        this.state.energy -= PLAY_ENERGY;
        this.updateUI('energy');
        this.growPet(25);
    },

    growPet(amount) {
        const t = this.text(PET_TEXT);
        const { pet } = this.state;
        pet.progress += amount;
        if (pet.progress >= 100) {
            pet.progress = 0;
            const { next } = PET_STAGES[pet.stage];
            if (next) {
                pet.stage = next;
                pet.level = PET_STAGES[next].level;
                this.showAlert(t.grown, `<span class="alert-icon">${PET_STAGES[next].icon}</span>${t.names[next]}`, { party: true });
                this.checkAchievements();
            } else {
                this.state.coins += GIFT_COINS;
                this.showAlert(t.giftTitle, `+${GIFT_COINS} 💰`, { party: true });
            }
        }
        this.saveState();
        this.updateUI('stats');
        this.renderPersonalize();
    }
});

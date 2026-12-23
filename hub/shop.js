// Boutique : les pièces gagnées dans les jeux achètent décors, avatars et accessoires.

const SHOP_TEXT = {
    fr: {
        hats: 'Chapeaux', glasses: 'Lunettes', buy: 'Acheter',
        confirm: (name, price) => `${name} coûte ${price} 💰.`,
        bought: 'Acheté !', poor: 'Pas assez de pièces',
        poorMsg: (n) => `Il te manque ${n} 💰. Joue encore pour en gagner !`
    },
    en: {
        hats: 'Hats', glasses: 'Glasses', buy: 'Buy',
        confirm: (name, price) => `${name} costs ${price} 💰.`,
        bought: 'Bought!', poor: 'Not enough coins',
        poorMsg: (n) => `You need ${n} more 💰. Keep playing to earn some!`
    },
    es: {
        hats: 'Sombreros', glasses: 'Gafas', buy: 'Comprar',
        confirm: (name, price) => `${name} cuesta ${price} 💰.`,
        bought: '¡Comprado!', poor: 'No tienes suficientes monedas',
        poorMsg: (n) => `Te faltan ${n} 💰. ¡Sigue jugando para ganar más!`
    }
};

// Noms traduits ; l'anglais est dans le catalogue
const ITEM_NAMES = {
    fr: {
        forest: 'Forêt magique', space: 'Espace', ocean: 'Océan', castle: 'Château royal', candy_land: 'Pays des bonbons',
        dino_jungle: 'Jungle des dinos', undersea_city: 'Cité sous-marine', winter_wonderland: 'Pays des neiges', eiffel: 'Tour Eiffel',
        pyramids: 'Pyramides', taj: 'Taj Mahal', statue: 'Statue de la Liberté', wall: 'Grande Muraille',
        warrior: 'Guerrier de pierre', alien: 'Gentil alien', robot: 'Mini robot', princess: 'Princesse fée', ninja_cat: 'Chat ninja',
        dragon: 'Dragon de feu', unicorn: 'Licorne', phoenix: 'Phénix doré',
        none: 'Aucun', wizard: 'Magicien', cowboy: 'Cow-boy', cap: 'Casquette', crown: 'Couronne', tophat: 'Haut-de-forme',
        shades: 'Lunettes de soleil', nerd: 'Lunettes rondes', monocle: 'Monocle', mask: 'Masque de héros',
        bow: 'Nœud', scarf: 'Écharpe', medal: 'Médaille'
    },
    es: {
        forest: 'Bosque mágico', space: 'Espacio', ocean: 'Océano', castle: 'Castillo real', candy_land: 'País de los dulces',
        dino_jungle: 'Selva de dinos', undersea_city: 'Ciudad submarina', winter_wonderland: 'País de la nieve', eiffel: 'Torre Eiffel',
        pyramids: 'Pirámides', taj: 'Taj Mahal', statue: 'Estatua de la Libertad', wall: 'Gran Muralla',
        warrior: 'Guerrero de piedra', alien: 'Alien amistoso', robot: 'Mini robot', princess: 'Princesa hada', ninja_cat: 'Gato ninja',
        dragon: 'Dragón de fuego', unicorn: 'Unicornio', phoenix: 'Fénix dorado',
        none: 'Ninguno', wizard: 'Mago', cowboy: 'Vaquero', cap: 'Gorra', crown: 'Corona', tophat: 'Chistera',
        shades: 'Gafas de sol', nerd: 'Gafas redondas', monocle: 'Monóculo', mask: 'Máscara de héroe',
        bow: 'Lazo', scarf: 'Bufanda', medal: 'Medalla'
    }
};

Object.assign(Hub, {
    itemName(item) {
        return ITEM_NAMES[this.state.lang]?.[item.id] || item.name;
    },

    // Demande confirmation, puis ajoute l'objet à la liste des objets possédés
    buy(item, owned) {
        const t = this.text(SHOP_TEXT);
        const name = this.itemName(item);
        if (this.state.coins < item.price) {
            this.showAlert(t.poor, t.poorMsg(item.price - this.state.coins));
            return;
        }
        this.showAlert(name, t.confirm(name, item.price), {
            yes: t.buy,
            onYes: () => {
                this.state.coins -= item.price;
                owned.push(item.id);
                this.saveState();
                this.updateUI('stats');
                this.renderPersonalize();
                this.showAlert(t.bought, name, { party: true });
            }
        });
    },

    renderPersonalize() {
        const display = document.getElementById('personalize-display');
        display.innerHTML = '';
        const t = this.text(SHOP_TEXT);
        const { state } = this;

        if (this.activeTab === 'backgrounds') {
            this.renderShelf(display, this.backgrounds, state.unlockedBackgrounds, state.currentBackground, (id) => this.selectBackground(id));
        } else if (this.activeTab === 'cards') {
            this.renderShelf(display, this.cards, state.unlockedCards, state.currentAvatar, (id) => this.selectAvatar(id));
        } else if (this.activeTab === 'accessories') {
            [['hats', 'hat'], ['glasses', 'glasses']].forEach(([type, worn]) => {
                display.insertAdjacentHTML('beforeend', `<div class="collectibles-header">${t[type]}</div>`);
                this.renderShelf(display, this.accessories[type], state.unlockedAccessories[type], state.currentAccessories[worn],
                    (id) => this.selectAccessory(type, id));
            });
        } else if (this.activeTab === 'pet') {
            this.renderPet(display);
        }
    },

    renderShelf(display, items, owned, current, select) {
        items.forEach((item) => {
            const isOwned = owned.includes(item.id);
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `collectible-item ${isOwned ? '' : 'for-sale'} ${current === item.id ? 'active' : ''} ${item.rarity ? `rarity-${item.rarity}` : ''}`;
            button.setAttribute('aria-pressed', current === item.id);
            button.innerHTML = `
                ${item.src ? `<img src="${item.src}" alt="">` : `<span class="collectible-icon">${item.icon}</span>`}
                ${isOwned ? '' : `<span class="price">${item.price} 💰</span>`}
                <span class="collectible-name">${this.itemName(item)}</span>`;
            button.onclick = () => (isOwned ? select(item.id) : this.buy(item, owned));
            display.appendChild(button);
        });
    }
});

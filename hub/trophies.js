// Trophées : une liste unique décrit l'objectif, le compteur et la récompense de chacun.

const played = (gameId) => Hub.state.gamesPlayedCounts[gameId] || 0;

const TROPHIES = [
    {
        id: 'math_genius', icon: '🔢', target: 3, count: () => Hub.countPlayed('math'), reward: { list: 'cards', item: 'phoenix' },
        fr: ['Génie des maths', 'Termine 3 parties de jeux de maths.'], en: ['Math Genius', 'Finish 3 math games.'], es: ['Genio de las mates', 'Termina 3 partidas de mates.']
    },
    {
        id: 'logic_master', icon: '🤖', target: 1, count: () => played('coding_adventure'), reward: { list: 'backgrounds', item: 'undersea_city' },
        fr: ['Maître du code', "Réussis une mission d'Aventure Code."], en: ['Logic Master', 'Complete a Coding Adventure mission.'], es: ['Maestro del código', 'Supera una misión de Aventura Código.']
    },
    {
        id: 'beat_creator', icon: '🎵', target: 1, count: () => played('music_maker'), reward: { list: 'glasses', item: 'monocle' },
        fr: ['Compositeur', 'Enregistre un morceau dans Bac à Sable Beat.'], en: ['Beat Creator', 'Save a beat in the Beat Sandbox.'], es: ['Compositor', 'Guarda un ritmo en Caja de Ritmos.']
    },
    {
        id: 'potion_master', icon: '🧪', target: 5, count: () => Hub.state.trophySteps.potion_master || 0, reward: { list: 'hats', item: 'wizard' },
        fr: ['Maître des potions', 'Prépare 5 potions sans erreur au Chaudron Magique.'], en: ['Potion Master', 'Brew 5 potions without a mistake in Magic Cauldron.'], es: ['Maestro de pociones', 'Prepara 5 pociones sin errores en Caldero Mágico.']
    },
    {
        id: 'bookworm', icon: '📚', target: 5, count: () => Hub.countPlayed('language'), reward: { list: 'glasses', item: 'shades' },
        fr: ['Rat de bibliothèque', 'Termine 5 parties de jeux de lecture.'], en: ['Bookworm', 'Finish 5 language games.'], es: ['Ratón de biblioteca', 'Termina 5 partidas de lengua.']
    },
    {
        id: 'explorer', icon: '🧭', target: 8, count: () => Object.keys(Hub.state.gamesPlayedCounts).length, reward: { coins: 100 },
        fr: ['Explorateur', 'Termine une partie dans 8 jeux différents.'], en: ['Explorer', 'Finish a game in 8 different games.'], es: ['Explorador', 'Termina una partida en 8 juegos distintos.']
    },
    {
        id: 'star_collector', icon: '⭐', target: 50, count: () => Hub.state.stars, reward: { coins: 150 },
        fr: ["Chasseur d'étoiles", 'Gagne 50 étoiles.'], en: ['Star Collector', 'Earn 50 stars.'], es: ['Cazaestrellas', 'Consigue 50 estrellas.']
    },
    {
        id: 'navigator', icon: '🗺️', target: 6, count: () => ISLANDS.filter((island) => Hub.state.unlockedGames.includes(island.id)).length, reward: { list: 'hats', item: 'crown' },
        fr: ["Roi de l'archipel", 'Ouvre les 6 îles.'], en: ['King of the Archipelago', 'Open all 6 islands.'], es: ['Rey del archipiélago', 'Abre las 6 islas.']
    },
    {
        id: 'pet_parent', icon: '🐣', target: 1, count: () => (Hub.state.pet?.level >= 2 ? 1 : 0), reward: { coins: 100 },
        fr: ['Éleveur', 'Fais éclore ton œuf magique.'], en: ['Pet Parent', 'Hatch your magical egg.'], es: ['Criador', 'Haz que se abra tu huevo mágico.']
    },
    {
        id: 'dragon_friend', icon: '🐉', target: 1, count: () => (Hub.state.pet?.stage === 'adult' ? 1 : 0), reward: { coins: 200 },
        fr: ['Ami des dragons', "Fais grandir ton animal jusqu'au dragon."], en: ['Dragon Friend', 'Raise your pet into a dragon.'], es: ['Amigo de los dragones', 'Cría a tu mascota hasta que sea un dragón.']
    }
];

const TROPHY_TEXT = {
    fr: { won: 'Trophée gagné !', reward: 'Récompense' },
    en: { won: 'Trophy won!', reward: 'Reward' },
    es: { won: '¡Trofeo conseguido!', reward: 'Recompensa' }
};

Object.assign(Hub, {
    // Catalogue et objets possédés d'une liste de la boutique
    shopList(list) {
        const { state } = this;
        if (list === 'cards') return { items: this.cards, owned: state.unlockedCards };
        if (list === 'backgrounds') return { items: this.backgrounds, owned: state.unlockedBackgrounds };
        return { items: this.accessories[list], owned: state.unlockedAccessories[list] };
    },

    rewardLabel({ coins, list, item }) {
        return coins ? `${coins} 💰` : this.itemName(this.shopList(list).items.find((entry) => entry.id === item));
    },

    // Un objet déjà acheté est remboursé
    giveReward({ coins, list, item }) {
        if (coins) {
            this.state.coins += coins;
            return;
        }
        const { items, owned } = this.shopList(list);
        if (owned.includes(item)) this.state.coins += items.find((entry) => entry.id === item).price;
        else owned.push(item);
    },

    checkAchievements() {
        const t = this.text(TROPHY_TEXT);
        TROPHIES.filter((trophy) => !this.state.unlockedBadges.includes(trophy.id) && trophy.count() >= trophy.target).forEach((trophy) => {
            this.state.unlockedBadges.push(trophy.id);
            this.giveReward(trophy.reward);
            this.showAlert(t.won, `<span class="alert-icon">${trophy.icon}</span>${this.text(trophy)[0]}<br>${t.reward} : ${this.rewardLabel(trophy.reward)}`, { party: true });
        });
        this.saveState();
        this.updateUI('stats');
    },

    openAchievements() {
        document.getElementById('achievements-modal').classList.remove('hidden');
        this.renderAchievements();
    },

    closeAchievements() {
        document.getElementById('achievements-modal').classList.add('hidden');
    },

    renderAchievements() {
        const t = this.text(TROPHY_TEXT);
        document.getElementById('achievements-list').innerHTML = TROPHIES.map((trophy) => {
            const won = this.state.unlockedBadges.includes(trophy.id);
            const count = won ? trophy.target : Math.min(trophy.count(), trophy.target);
            const [name, goal] = this.text(trophy);
            return `
                <div class="trophy ${won ? 'won' : ''}">
                    <span class="trophy-icon">${trophy.icon}</span>
                    <div>
                        <h3>${name} ${won ? '✅' : ''}</h3>
                        <p>${goal}</p>
                        <p><b>${t.reward} : ${this.rewardLabel(trophy.reward)}</b></p>
                        <div class="goal-bar"><div style="width: ${(count / trophy.target) * 100}%"></div></div>
                        <small>${count}/${trophy.target}</small>
                    </div>
                </div>`;
        }).join('');
    }
});

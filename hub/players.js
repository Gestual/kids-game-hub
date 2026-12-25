// Les joueurs de cet appareil. Chacun a sa propre sauvegarde ; rien ne quitte l'appareil.
// Chargé par le hub, l'espace parents et chaque jeu : tout ce qui appartient à un joueur passe par
// Players.read / Players.write, jamais directement par localStorage.
const Players = (() => {
    const LIST = 'players';
    const LAST = 'players_last';
    // Gardé par l'onglet seulement : à chaque nouvelle ouverture, le hub demande qui joue.
    const SESSION = 'player';
    const STATE = 'kids_hub_state';
    // Sauvegardes d'avant les comptes, communes à tout l'appareil. Elles sont copiées, jamais effacées.
    const LEGACY = /^(kids_hub_state|adventure_(?!muted$).+|classic_.+_seen|coding_adventure_mission_.+|2048_hero_best|music_maker_beat|pixel_art_completed|nonogram_completed)$/;

    const parse = (text) => { try { return JSON.parse(text); } catch { return null; } };
    const all = () => parse(localStorage.getItem(LIST)) || [];
    const save = (list) => localStorage.setItem(LIST, JSON.stringify(list));
    const get = (id) => all().find((player) => player.id === id);
    const prefix = (id) => `player_${id}_`;
    const current = () => get(sessionStorage.getItem(SESSION))?.id;
    const key = (name, id = current()) => (id ? prefix(id) + name : name);

    const read = (name, id) => localStorage.getItem(key(name, id));
    const write = (name, value, id) => localStorage.setItem(key(name, id), value);
    const state = (id) => parse(read(STATE, id)) || {};

    function clear(id, keep = () => false) {
        Object.keys(localStorage)
            .filter((name) => name.startsWith(prefix(id)) && !keep(name.slice(prefix(id).length)))
            .forEach((name) => localStorage.removeItem(name));
    }

    return {
        all, get, key, read, write, state,
        get current() { return current(); },
        get last() { return get(localStorage.getItem(LAST))?.id || all()[0]?.id; },

        enter(id) {
            sessionStorage.setItem(SESSION, id);
            localStorage.setItem(LAST, id);
        },
        leave() {
            sessionStorage.removeItem(SESSION);
        },

        // Réglage des parents pour un enfant ; à défaut, celui qui valait pour tout l'appareil avant les comptes
        setting(name, id) {
            return read(name, id) ?? localStorage.getItem(name);
        },

        // Partie d'avant les comptes, proposée tant qu'aucun joueur existant ne l'a reprise
        legacy() {
            const old = parse(localStorage.getItem(STATE));
            return old && !all().some((player) => player.legacy) ? old : null;
        },

        create({ name, avatar, lang, legacy }) {
            const id = Date.now().toString(36);
            if (legacy) {
                Object.keys(localStorage).filter((entry) => LEGACY.test(entry))
                    .forEach((entry) => write(entry, localStorage.getItem(entry), id));
            } else {
                write(STATE, JSON.stringify({ lang, currentAvatar: avatar, unlockedCards: [...new Set(['warrior', avatar])] }), id);
            }
            save([...all(), { id, name, code: null, ...(legacy && { legacy: true }) }]);
            // Demande au navigateur de ne pas effacer les sauvegardes quand la place manque
            navigator.storage?.persist?.();
            return id;
        },
        update(id, changes) {
            save(all().map((player) => (player.id === id ? { ...player, ...changes } : player)));
        },
        remove(id) {
            save(all().filter((player) => player.id !== id));
            clear(id);
        },
        // Repart de zéro, en gardant le compte, la langue et les réglages des parents
        reset(id) {
            const { lang } = state(id);
            clear(id, (name) => name.startsWith('admin_'));
            write(STATE, JSON.stringify({ lang }), id);
        },

        // Langue quand personne n'a encore choisi son compte : celle du dernier joueur, sinon celle de l'appareil
        language(table) {
            const old = parse(localStorage.getItem(STATE));
            return [state(current() || this.last).lang, old?.lang, navigator.language.split('-')[0]].find((lang) => table[lang]) || 'en';
        }
    };
})();

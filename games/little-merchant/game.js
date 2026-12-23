// La Marchande : servir le client, encaisser, puis rendre la monnaie. Tous les prix sont en centimes.
(() => {
    const TEXT = {
        fr: {
            title: 'La Marchande', begin: 'Mets dans le panier ce que le client demande.',
            rules: ['Lis la commande, puis touche les articles pour les mettre dans le panier. Touche un article du panier pour l\'enlever.', 'Touche « Encaisser » : le client te donne un billet.', 'Prépare la monnaie avec les pièces et les billets. À rendre = payé − total.', 'Parfois la caisse est en panne : à toi de calculer le total et la monnaie ! Tu gagnes alors plus de points.'],
            order: (list) => `Bonjour ! Je voudrais ${list}, s'il vous plaît.`, paid: (v) => `Voici ${v}.`, and: ' et ', basket: 'Panier', basketEmpty: 'Le panier est vide.', tray: 'Monnaie à rendre', trayEmpty: 'Touche les pièces et les billets.',
            register: 'Caisse', total: 'Total', given: 'Payé', change: 'À rendre', broken: '⚠️ Caisse en panne\u00a0! Calcule toi-même.', charge: 'Encaisser', give: 'Rendre la monnaie', clear: 'Tout enlever',
            missing: 'Il manque encore un article de la commande.', extra: "Il y a un article en trop dans le panier.", choose: 'Prépare la monnaie du client.', chooseBroken: 'La caisse est en panne : calcule le total, puis la monnaie.', less: "Ce n'est pas assez. Recompte la monnaie !", more: "C'est trop ! Recompte la monnaie.",
            win: 'Client content !', detail: (total, paid, change) => `${paid} − ${total} = ${change}`, next: 'Client suivant', hintItem: (n) => `Le client a demandé ${n}.`, hintReady: 'Tout y est : tu peux encaisser.', hintUp: (total, next) => `Pars de ${total} et ajoute des pièces pour monter jusqu'à ${next}.`, hintTotal: (sum) => `Additionne les prix : ${sum}.`,
            items: { apple: 'une pomme', bread: 'du pain', milk: 'du lait', cheese: 'du fromage', cupcake: 'un cupcake', teddy_bear: 'un ours en peluche', toy_car: 'une petite voiture' }
        },
        en: {
            title: 'Little Merchant', begin: 'Put what the customer asks for in the basket.',
            rules: ['Read the order, then tap the items to put them in the basket. Tap an item in the basket to remove it.', 'Tap "Ring up": the customer hands you some money.', 'Get the change ready with coins and notes. Change = paid − total.', 'Sometimes the till is broken: you work out the total and the change yourself! You earn more points for that.'],
            order: (list) => `Hello! I'd like ${list}, please.`, paid: (v) => `Here is ${v}.`, and: ' and ', basket: 'Basket', basketEmpty: 'The basket is empty.', tray: 'Change to give', trayEmpty: 'Tap the coins and notes.',
            register: 'Till', total: 'Total', given: 'Paid', change: 'Change', broken: '⚠️ The till is broken! Work it out yourself.', charge: 'Ring up', give: 'Give the change', clear: 'Remove all',
            missing: 'An item from the order is still missing.', extra: 'There is one item too many in the basket.', choose: "Get the customer's change ready.", chooseBroken: 'The till is broken: work out the total, then the change.', less: 'That is not enough. Count the change again!', more: 'That is too much! Count the change again.',
            win: 'Happy customer!', detail: (total, paid, change) => `${paid} − ${total} = ${change}`, next: 'Next customer', hintItem: (n) => `The customer asked for ${n}.`, hintReady: 'Everything is there: you can ring it up.', hintUp: (total, next) => `Start at ${total} and add coins to get up to ${next}.`, hintTotal: (sum) => `Add up the prices: ${sum}.`,
            items: { apple: 'an apple', bread: 'some bread', milk: 'some milk', cheese: 'some cheese', cupcake: 'a cupcake', teddy_bear: 'a teddy bear', toy_car: 'a toy car' }
        },
        es: {
            title: 'La Tiendita', begin: 'Pon en la cesta lo que pide el cliente.',
            rules: ['Lee el pedido y toca los artículos para ponerlos en la cesta. Toca un artículo de la cesta para quitarlo.', 'Toca «Cobrar»: el cliente te da un billete.', 'Prepara el cambio con monedas y billetes. Cambio = pagado − total.', 'A veces la caja está averiada: ¡calcula tú el total y el cambio! Así ganas más puntos.'],
            order: (list) => `¡Hola! Quería ${list}, por favor.`, paid: (v) => `Aquí tiene ${v}.`, and: ' y ', basket: 'Cesta', basketEmpty: 'La cesta está vacía.', tray: 'Cambio', trayEmpty: 'Toca las monedas y los billetes.',
            register: 'Caja', total: 'Total', given: 'Pagado', change: 'Cambio', broken: '⚠️ ¡Caja averiada! Calcula tú.', charge: 'Cobrar', give: 'Dar el cambio', clear: 'Quitar todo',
            missing: 'Todavía falta un artículo del pedido.', extra: 'Sobra un artículo en la cesta.', choose: 'Prepara el cambio del cliente.', chooseBroken: 'La caja está averiada: calcula el total y luego el cambio.', less: 'No es suficiente. ¡Cuenta otra vez!', more: '¡Es demasiado! Cuenta otra vez.',
            win: '¡Cliente contento!', detail: (total, paid, change) => `${paid} − ${total} = ${change}`, next: 'Siguiente cliente', hintItem: (n) => `El cliente ha pedido ${n}.`, hintReady: 'Está todo: ya puedes cobrar.', hintUp: (total, next) => `Empieza en ${total} y añade monedas hasta llegar a ${next}.`, hintTotal: (sum) => `Suma los precios: ${sum}.`,
            items: { apple: 'una manzana', bread: 'pan', milk: 'leche', cheese: 'queso', cupcake: 'una magdalena', teddy_bear: 'un oso de peluche', toy_car: 'un coche de juguete' }
        }
    };
    const t = TEXT[Kit.lang];
    const PRICES = { apple: 250, bread: 180, milk: 320, cheese: 450, cupcake: 220, teddy_bear: 1200, toy_car: 1500 };
    const MONEY = [2000, 1000, 500, 200, 100, 50, 20, 10];
    const NOTES = [500, 1000, 2000, 5000, 10000];
    // Nombre d'articles demandés et fréquence des pannes de caisse
    const { min: MIN, max: MAX, broken: BROKEN } = { easy: { min: 1, max: 3, broken: .3 }, medium: { min: 2, max: 4, broken: .6 }, hard: { min: 3, max: 5, broken: 1 } }[Kit.difficulty];
    const $ = (id) => document.getElementById(id);

    let face, order, basket, tray, broken, paid; // paid : 0 tant que le client n'a pas payé

    // Le symbole € se place devant le prix en anglais
    const money = (amount) => (Kit.lang === 'en' ? `€${amount}` : `${amount}\u00a0€`);
    const euros = (cents) => money(Kit.number(cents / 100, 2));
    const sum = (list) => list.reduce((a, b) => a + b, 0);
    const total = () => sum(basket.map((id) => PRICES[id]));
    const image = (id) => `<img src="assets/items/${id}.webp" alt="${t.items[id]}">`;
    const listed = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')}${t.and}${names.at(-1)}` : names[0]);
    const coin = (value, attribute) => `<button class="money ${value >= 500 ? 'bill' : `coin${value < 100 ? ' cents' : ''}`}" ${attribute}>${value >= 100 ? money(value / 100) : `${value} c`}</button>`;

    function render() {
        const speech = paid ? t.paid(euros(paid)) : t.order(listed(order.map((id) => t.items[id])));
        const things = basket.length ? `<div class="things">${basket.map((id, i) => (paid ? image(id) : `<button data-remove="${i}">${image(id)}</button>`)).join('')}</div>` : `<p class="empty">${t.basketEmpty}</p>`;
        const register = broken ? `<p>${t.broken}</p>` : `<dl><dt>${t.total}</dt><dd>${euros(total())}</dd>${paid ? `<dt>${t.given}</dt><dd>${euros(paid)}</dd><dt>${t.change}</dt><dd>${euros(paid - total())}</dd>` : ''}</dl>`;
        const change = tray.length ? `<div class="things">${tray.map((v, i) => coin(v, `data-take="${i}"`)).join('')}</div>` : `<p class="empty">${t.trayEmpty}</p>`;
        $('board').innerHTML = `<div class="shop">
            <div class="customer"><img src="assets/customer-${face}.webp" alt=""><p class="bubble panel">${speech}</p></div>
            <div class="desk">
                <section class="box panel"><h2>${paid ? t.tray : t.basket}</h2>${paid ? change : things}</section>
                <section class="box panel register"><h2>${t.register}</h2>${register}</section>
            </div></div>`;
    }

    function renderTools() {
        // Quand la caisse est en panne, les prix restent visibles pendant le calcul de la monnaie.
        const prices = paid && broken ? `<div class="row">${basket.map((id) => `<span class="badge">${euros(PRICES[id])}</span>`).join('')}</div>` : '';
        $('tools').innerHTML = paid
            ? `${prices}<div class="row">${MONEY.map((v) => coin(v, `data-money="${v}"`)).join('')}</div>
               <div class="row"><button class="btn" data-do="clear">${t.clear}</button><button class="btn go" data-do="give">🤝 ${t.give}</button></div>`
            : `<div class="row">${Object.keys(PRICES).map((id) => `<button class="item" data-item-id="${id}">${image(id)}${euros(PRICES[id])}</button>`).join('')}</div>
               <div class="row"><button class="btn go" data-do="charge">🛒 ${t.charge}</button></div>`;
    }

    const wrong = (message) => { Kit.sound('bad'); Kit.say(message, 'bad'); };

    const ACTIONS = {
        charge() {
            if (order.some((id) => !basket.includes(id))) return wrong(t.missing);
            if (basket.length > order.length) return wrong(t.extra);
            paid = NOTES.find((note) => note >= total());
            Kit.sound('hit');
            Kit.say(broken ? t.chooseBroken : t.choose);
            renderTools();
        },
        clear() { tray = []; },
        give() {
            const change = paid - total(), given = sum(tray);
            if (given !== change) return wrong(given < change ? t.less : t.more);
            Kit.end({
                title: t.win, detail: t.detail(euros(total()), euros(paid), euros(change)),
                reward: { xp: broken ? 20 : 10, coins: Math.floor(total() / 100) }, next: { label: t.next, action: () => play() }
            });
        }
    };

    function hint() {
        if (!paid) {
            const missing = order.find((id) => !basket.includes(id));
            return missing ? t.hintItem(t.items[missing]) : basket.length > order.length ? t.extra : t.hintReady;
        }
        if (broken && !tray.length) return t.hintTotal(basket.map((id) => euros(PRICES[id])).join(' + '));
        const reached = total() + sum(tray);
        if (reached >= paid) return reached > paid ? t.more : t.give;
        // Compléter jusqu'à l'euro suivant, puis jusqu'au billet
        return t.hintUp(euros(reached), euros(reached % 100 ? Math.ceil(reached / 100) * 100 : paid));
    }

    function play() {
        face = Kit.pick([1, 2, 3, 4, 5, 6, 7, 8].filter((n) => n !== face));
        order = Kit.shuffle(Object.keys(PRICES)).slice(0, Kit.rand(MIN, MAX));
        basket = [];
        tray = [];
        paid = 0;
        broken = Math.random() < BROKEN;
        Kit.say(t.begin);
        render();
        renderTools();
    }

    document.addEventListener('click', (e) => {
        const get = (name) => e.target.closest(`[data-${name}]`)?.getAttribute(`data-${name}`);
        const [item, remove, money, take, action] = ['item-id', 'remove', 'money', 'take', 'do'].map(get);
        if (item) basket.push(item);
        else if (remove) basket.splice(Number(remove), 1);
        else if (money) tray.push(Number(money));
        else if (take) tray.splice(Number(take), 1);
        else if (action) {
            ACTIONS[action]();
            return render();
        } else return;
        Kit.sound('tap');
        render();
    });

    Kit.classic({ id: 'little_merchant', text: TEXT, play, hint });
})();

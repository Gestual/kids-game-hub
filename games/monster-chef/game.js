// Chaudron Magique : lire la recette et mettre les bons ingrédients, en bonne quantité.
(() => {
    const TEXT = {
        fr: {
            title: 'Chaudron Magique', begin: 'Touche les ingrédients de la recette pour les mettre dans le chaudron.',
            rules: ['Lis la recette de la sorcière. Touche la bulle pour l\'écouter.', 'Touche un ingrédient pour le jeter dans le chaudron. Respecte bien la quantité !', 'Certaines recettes demandent aussi un ustensile : cuillère, fouet ou baguette.', 'Réussis 10 potions pour devenir maître des potions.'],
            potion: (n) => `Potion ${n} sur 10`, good: ['Plouf !', 'Bien vu !', 'Ça bouillonne !'], tooMany: (n) => `Il y a déjà assez de ${n}.`, wrong: (n) => `Pas de ${n} dans cette recette. Relis-la !`, done: 'Miam ! La potion est prête.',
            win: 'Maître des potions !', detail: (n) => `Tu as réussi 10 potions, dont ${n} sans aucune erreur.`, hint: (n) => `Il manque encore : ${n}.`,
            add: 'Ajoute', and: ' et ', then: (verb, tool) => `, puis ${verb} avec ${tool}`,
            one: { m: 'un', f: 'une' }, numbers: ['', '', 'deux', 'trois', 'quatre'],
            items: { apple: ['pomme', 'pommes', 'f'], banana: ['banane', 'bananes', 'f'], grapes: ['raisin', 'raisins', 'm'], carrot: ['carotte', 'carottes', 'f'], broccoli: ['brocoli', 'brocolis', 'm'], strawberry: ['fraise', 'fraises', 'f'], egg: ['œuf', 'œufs', 'm'], mushroom: ['champignon', 'champignons', 'm'], crystal: ['cristal', 'cristaux', 'm'], potion: ['potion', 'potions', 'f'], spoon: ['cuillère', 'cuillères', 'f', 'mélange'], whisk: ['fouet', 'fouets', 'm', 'fouette'], wand: ['baguette', 'baguettes', 'f', 'écrase'] }
        },
        en: {
            title: 'Magic Cauldron', begin: 'Tap the ingredients in the recipe to put them in the cauldron.',
            rules: ["Read the witch's recipe. Tap the bubble to hear it.", 'Tap an ingredient to drop it in the cauldron. Watch the quantity!', 'Some recipes need a tool too: spoon, whisk or wand.', 'Make 10 potions to become a potion master.'],
            potion: (n) => `Potion ${n} of 10`, good: ['Splash!', 'Good eye!', "It's bubbling!"], tooMany: (n) => `There is already enough ${n}.`, wrong: (n) => `No ${n} in this recipe. Read it again!`, done: 'Yummy! The potion is ready.',
            win: 'Potion master!', detail: (n) => `You made 10 potions, ${n} of them without a single mistake.`, hint: (n) => `Still missing: ${n}.`,
            add: 'Add', and: ' and ', then: (verb, tool) => `, then ${verb} with ${tool}`,
            one: { m: 'one', f: 'one', tool: 'a' }, numbers: ['', '', 'two', 'three', 'four'],
            items: { apple: ['apple', 'apples', 'm'], banana: ['banana', 'bananas', 'm'], grapes: ['grape', 'grapes', 'm'], carrot: ['carrot', 'carrots', 'm'], broccoli: ['broccoli', 'broccoli', 'm'], strawberry: ['strawberry', 'strawberries', 'm'], egg: ['egg', 'eggs', 'm'], mushroom: ['mushroom', 'mushrooms', 'm'], crystal: ['crystal', 'crystals', 'm'], potion: ['potion', 'potions', 'm'], spoon: ['spoon', 'spoons', 'm', 'mix'], whisk: ['whisk', 'whisks', 'm', 'whip'], wand: ['wand', 'wands', 'm', 'crush'] }
        },
        es: {
            title: 'Caldero Mágico', begin: 'Toca los ingredientes de la receta para echarlos al caldero.',
            rules: ['Lee la receta de la bruja. Toca el globo para escucharla.', 'Toca un ingrediente para echarlo al caldero. ¡Respeta la cantidad!', 'Algunas recetas piden también un utensilio: cuchara, batidor o varita.', 'Prepara 10 pociones para ser maestro de las pociones.'],
            potion: (n) => `Poción ${n} de 10`, good: ['¡Plof!', '¡Buen ojo!', '¡Está burbujeando!'], tooMany: (n) => `Ya hay suficiente ${n}.`, wrong: (n) => `No hay ${n} en esta receta. ¡Léela otra vez!`, done: '¡Qué rico! La poción está lista.',
            win: '¡Maestro de las pociones!', detail: (n) => `Has preparado 10 pociones, ${n} sin ningún error.`, hint: (n) => `Todavía falta: ${n}.`,
            add: 'Añade', and: ' y ', then: (verb, tool) => `, luego ${verb} con ${tool}`,
            one: { m: 'un', f: 'una' }, numbers: ['', '', 'dos', 'tres', 'cuatro'],
            items: { apple: ['manzana', 'manzanas', 'f'], banana: ['plátano', 'plátanos', 'm'], grapes: ['uva', 'uvas', 'f'], carrot: ['zanahoria', 'zanahorias', 'f'], broccoli: ['brócoli', 'brócolis', 'm'], strawberry: ['fresa', 'fresas', 'f'], egg: ['huevo', 'huevos', 'm'], mushroom: ['champiñón', 'champiñones', 'm'], crystal: ['cristal', 'cristales', 'm'], potion: ['poción', 'pociones', 'f'], spoon: ['cuchara', 'cucharas', 'f', 'mezcla'], whisk: ['batidor', 'batidores', 'm', 'bate'], wand: ['varita', 'varitas', 'f', 'aplasta'] }
        }
    };
    const t = TEXT[Kit.lang];
    const TOOLS = ['spoon', 'whisk', 'wand'];
    const FOODS = Object.keys(t.items).filter((id) => !TOOLS.includes(id));
    const POTIONS = 10;
    const SKIP = { easy: 0, medium: 2, hard: 5 }[Kit.difficulty]; // recettes plus longues dès le début
    const $ = (id) => document.getElementById(id);

    let potion, perfect, mistakes, recipe, sentence, busy, round = 0; // recipe : [{ id, need, got }]

    const quantity = (id, n) => {
        const [one, many, gender] = t.items[id];
        return n === 1 ? `${(TOOLS.includes(id) && t.one.tool) || t.one[gender]} ${one}` : `${t.numbers[n]} ${many}`;
    };

    // --- Lecture à voix haute ---
    let voice;
    function speak(text) {
        voice?.pause();
        window.speechSynthesis?.cancel();
        if (Kit.muted) return;
        const local = () => {
            if (!window.speechSynthesis) return;
            const message = new SpeechSynthesisUtterance(text);
            message.lang = { fr: 'fr-FR', en: 'en-US', es: 'es-ES' }[Kit.lang];
            message.rate = .9;
            speechSynthesis.speak(message);
        };
        const audio = voice = new Audio(`https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=${Kit.lang}&q=${encodeURIComponent(text)}`);
        // Voix en ligne indisponible : celle de l'appareil, sauf si une autre phrase a commencé entre-temps
        audio.play().catch(() => { if (audio === voice) local(); });
    }

    function makeRecipe() {
        const step = potion + SKIP;
        const kinds = step >= 6 ? 3 : step >= 3 ? 2 : 1;
        const most = step >= 6 ? 4 : step >= 4 || step === 2 ? 3 : step === 3 ? 2 : 1;
        recipe = Kit.shuffle(FOODS).slice(0, kinds).map((id) => ({ id, need: Kit.rand(1, most), got: 0 }));
        const foods = recipe.map(({ id, need }) => quantity(id, need));
        sentence = `${t.add} ${foods.length > 1 ? `${foods.slice(0, -1).join(', ')}${t.and}${foods.at(-1)}` : foods[0]}`;
        if (step >= 4) {
            const tool = Kit.pick(TOOLS);
            recipe.push({ id: tool, need: 1, got: 0 });
            sentence += t.then(t.items[tool][3], quantity(tool, 1));
        }
        sentence += '.';
    }

    function render() {
        $('board').innerHTML = `<div class="recipe"><button class="speech panel" data-speak>🔊 ${sentence}</button>
            <div class="needs"><span class="badge">🧪 ${t.potion(potion)}</span>${recipe.map(({ id, need, got }) =>
                `<span class="need${got === need ? ' done' : ''}"><img src="assets/items/${id}.webp" alt="${t.items[id][0]}">${got}/${need}</span>`).join('')}</div></div>`;
    }

    function renderPantry() {
        const wanted = recipe.map((r) => r.id);
        const others = Kit.shuffle(Object.keys(t.items).filter((id) => !wanted.includes(id))).slice(0, 9 - wanted.length);
        $('tools').innerHTML = `<div class="pantry">${Kit.shuffle([...wanted, ...others]).map((id) =>
            `<button class="thing" data-thing="${id}" aria-label="${t.items[id][0]}"><img src="assets/items/${id}.webp" alt=""></button>`).join('')}</div>`;
    }

    // L'ingrédient saute vers le chaudron, dans la partie gauche du décor.
    function fly(button) {
        if (Kit.calm) return;
        const from = button.getBoundingClientRect(), to = $('board').getBoundingClientRect();
        const image = button.querySelector('img').cloneNode();
        image.className = 'flying';
        Object.assign(image.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
        document.body.append(image);
        const x = to.left + to.width * .25 - from.left - from.width / 2, y = to.top + to.height * .62 - from.top - from.height / 2;
        image.animate([{ transform: 'none' }, { transform: `translate(${x * .6}px, ${y - 60}px) rotate(180deg)`, offset: .6 }, { transform: `translate(${x}px, ${y}px) rotate(320deg) scale(.4)`, opacity: .2 }], { duration: 550, easing: 'ease-in' })
            .finished.finally(() => image.remove());
    }

    async function add(button) {
        if (busy) return;
        const id = button.dataset.thing, line = recipe.find((r) => r.id === id);
        if (!line || line.got === line.need) {
            mistakes++;
            Kit.sound('bad');
            Kit.say(line ? t.tooMany(t.items[id][1]) : t.wrong(t.items[id][0]), 'bad');
            button.classList.add('wrong', 'shake');
            setTimeout(() => button.classList.remove('wrong', 'shake'), 450);
            return;
        }
        line.got++;
        fly(button);
        render();
        Kit.sound('hit');
        if (recipe.some((r) => r.got < r.need)) {
            speak(t.items[id][0]);
            return Kit.say(Kit.pick(t.good), 'good');
        }
        busy = true;
        const current = round;
        if (!mistakes) {
            perfect++;
            Kit.post({ type: 'trophy_step', id: 'potion_master' });
        }
        Kit.xp(15);
        Kit.sound('good');
        Kit.say(t.done, 'good');
        await Kit.wait(1500);
        if (current !== round) return;
        if (potion === POTIONS) return Kit.end({ title: t.win, detail: t.detail(perfect), reward: { xp: 50 } });
        potion++;
        next();
    }

    function next() {
        busy = false;
        mistakes = 0;
        makeRecipe();
        render();
        renderPantry();
        Kit.say(t.begin);
        speak(sentence);
    }

    function play() {
        round++;
        potion = 1;
        perfect = 0;
        next();
    }

    document.addEventListener('click', (e) => {
        const thing = e.target.closest('[data-thing]');
        if (thing) add(thing);
        else if (e.target.closest('[data-speak]')) speak(sentence);
    });

    Kit.classic({
        id: 'monster_chef', text: TEXT, play,
        hint: () => { const line = recipe.find((r) => r.got < r.need); return line ? t.hint(quantity(line.id, line.need - line.got)) : ''; }
    });
})();

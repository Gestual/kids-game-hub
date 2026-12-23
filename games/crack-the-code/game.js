// Crack the Code : trouver un code de 4 symboles différents grâce aux indices.
(() => {
    const TEXT = {
        fr: {
            title: 'Crack the Code', begin: 'Choisis 4 symboles, puis valide.',
            rules: ['Le coffre cache un code de 4 symboles, tous différents.', 'Propose un code. Un rond vert veut dire : bon symbole, bonne place.', 'Un rond blanc veut dire : bon symbole, mais mauvaise place.', 'Les ronds ne sont pas dans l\'ordre des symboles : à toi de déduire lesquels sont bons !'],
            exact: 'Bonne place', near: 'Mauvaise place', empty: (n) => `Tu as ${n} essais. Le premier se fait au hasard, les suivants à la logique !`, clear: 'Effacer', check: 'Valider',
            feedback: (e, n, left) => `${e} à la bonne place, ${n} mal placé${n > 1 ? 's' : ''}. Encore ${left} essai${left > 1 ? 's' : ''}.`, fill: 'Il faut 4 symboles pour valider.', win: 'Coffre ouvert !', result: (n) => `Code trouvé en ${n} essai${n > 1 ? 's' : ''}.`, lost: 'Coffre verrouillé !', was: 'Le code était :',
            hint: (n) => `Il reste ${n} code${n > 1 ? 's' : ''} possible${n > 1 ? 's' : ''} d'après tes essais.`, symbols: ['diamant', 'flamme', 'goutte', 'feuille', 'éclair', 'étoile', 'champignon', 'lune'], slot: (n) => `Place ${n}`
        },
        en: {
            title: 'Crack the Code', begin: 'Choose 4 symbols, then check.',
            rules: ['The safe hides a code of 4 symbols, all different.', 'Try a code. A green dot means: right symbol, right place.', 'A white dot means: right symbol, wrong place.', 'The dots are not in the same order as the symbols: work out which ones are right!'],
            exact: 'Right place', near: 'Wrong place', empty: (n) => `You have ${n} tries. The first is a guess, the rest is logic!`, clear: 'Clear', check: 'Check',
            feedback: (e, n, left) => `${e} in the right place, ${n} in the wrong place. ${left} ${left > 1 ? 'tries' : 'try'} left.`, fill: 'You need 4 symbols to check.', win: 'Safe open!', result: (n) => `You found the code in ${n} ${n > 1 ? 'tries' : 'try'}.`, lost: 'Safe locked!', was: 'The code was:',
            hint: (n) => `${n} code${n > 1 ? 's are' : ' is'} still possible after your tries.`, symbols: ['diamond', 'flame', 'drop', 'leaf', 'lightning', 'star', 'mushroom', 'moon'], slot: (n) => `Place ${n}`
        },
        es: {
            title: 'Descifrar el código', begin: 'Elige 4 símbolos y comprueba.',
            rules: ['La caja fuerte esconde un código de 4 símbolos, todos diferentes.', 'Prueba un código. Un punto verde significa: símbolo correcto, lugar correcto.', 'Un punto blanco significa: símbolo correcto, lugar equivocado.', 'Los puntos no siguen el orden de los símbolos: ¡deduce cuáles son correctos!'],
            exact: 'Lugar correcto', near: 'Lugar equivocado', empty: (n) => `Tienes ${n} intentos. El primero es al azar, ¡los demás con lógica!`, clear: 'Borrar', check: 'Comprobar',
            feedback: (e, n, left) => `${e} en su lugar, ${n} mal colocado${n === 1 ? '' : 's'}. ${left > 1 ? `Quedan ${left} intentos` : 'Queda 1 intento'}.`, fill: 'Hacen falta 4 símbolos.', win: '¡Caja abierta!', result: (n) => `Código encontrado en ${n} intento${n > 1 ? 's' : ''}.`, lost: '¡Caja bloqueada!', was: 'El código era:',
            hint: (n) => `Según tus intentos, ${n > 1 ? `quedan ${n} códigos posibles` : 'queda 1 código posible'}.`, symbols: ['diamante', 'llama', 'gota', 'hoja', 'rayo', 'estrella', 'seta', 'luna'], slot: (n) => `Lugar ${n}`
        }
    };
    const t = TEXT[Kit.lang];
    const FILES = ['gem', 'flame', 'drop', 'leaf', 'bolt', 'star', 'mushroom', 'moon'];
    const { symbols: SYMBOLS, tries: TRIES } = { easy: { symbols: 6, tries: 10 }, medium: { symbols: 7, tries: 10 }, hard: { symbols: 8, tries: 12 } }[Kit.difficulty];
    const LENGTH = 4;
    const $ = (id) => document.getElementById(id);

    let secret, guess, tries;

    const image = (s) => `<img src="assets/${FILES[s]}.webp" alt="${t.symbols[s]}">`;
    // Les symboles d'un code sont tous différents : pas besoin de compter les doublons.
    function compare(code, other) {
        const exact = code.filter((s, i) => s === other[i]).length;
        return { exact, near: code.filter((s) => other.includes(s)).length - exact };
    }
    const legend = () => `<div class="legend"><span><i class="peg exact"></i>${t.exact}</span><span><i class="peg near"></i>${t.near}</span></div>`;

    function renderLog() {
        $('board').innerHTML = `<div class="log panel">${legend()}${tries.length ? tries.map(({ code, exact, near }, i) => `
            <div class="try"><b>${i + 1}</b><div class="code">${code.map(image).join('')}</div>
            <div class="pegs">${Array.from({ length: LENGTH }, (_, n) => `<i class="peg ${n < exact ? 'exact' : n < exact + near ? 'near' : ''}"></i>`).join('')}</div></div>`).join('')
            : `<p class="log-empty">${t.empty(TRIES)}</p>`}</div>`;
        $('board').scrollTop = $('board').scrollHeight;
    }

    function renderTools() {
        $('tools').innerHTML = `
            <div class="slots">${Array.from({ length: LENGTH }, (_, i) => `<button class="slot${guess[i] === undefined ? '' : ' full'}" data-slot="${i}" aria-label="${t.slot(i + 1)}">${guess[i] === undefined ? '' : image(guess[i])}</button>`).join('')}</div>
            <div class="symbols">${Array.from({ length: SYMBOLS }, (_, s) => `<button class="symbol" data-symbol="${s}"${guess.includes(s) ? ' disabled' : ''}>${image(s)}</button>`).join('')}</div>
            <div class="actions"><button class="btn" data-clear>${t.clear}</button><button class="btn go" data-check${guess.length < LENGTH ? ' disabled' : ''}>🔓 ${t.check}</button></div>`;
    }

    function check() {
        if (guess.length < LENGTH) return Kit.say(t.fill);
        const result = compare(guess, secret);
        tries.push({ code: guess, ...result });
        guess = [];
        renderLog();
        renderTools();
        if (result.exact === LENGTH) Kit.end({ title: t.win, detail: t.result(tries.length), reward: { xp: SYMBOLS * 50 } });
        else if (tries.length === TRIES) Kit.end({ win: false, title: t.lost, detail: `${t.was}<br><span class="answer">${secret.map(image).join('')}</span>` });
        else {
            Kit.sound(result.exact ? 'hit' : 'tap');
            Kit.say(t.feedback(result.exact, result.near, TRIES - tries.length), result.exact + result.near === LENGTH ? 'good' : '');
        }
    }

    // Compte les codes encore compatibles avec tous les essais.
    function hint() {
        const codes = [];
        (function extend(code) {
            if (code.length === LENGTH) return void codes.push(code);
            for (let s = 0; s < SYMBOLS; s++) if (!code.includes(s)) extend([...code, s]);
        })([]);
        return t.hint(codes.filter((code) => tries.every((past) => {
            const { exact, near } = compare(past.code, code);
            return exact === past.exact && near === past.near;
        })).length);
    }

    function play() {
        secret = Kit.shuffle(Array.from({ length: SYMBOLS }, (_, i) => i)).slice(0, LENGTH);
        guess = [];
        tries = [];
        renderLog();
        renderTools();
    }

    document.addEventListener('click', (e) => {
        const symbol = e.target.closest('[data-symbol]'), slot = e.target.closest('[data-slot]');
        if (symbol && !symbol.disabled && guess.length < LENGTH) guess.push(Number(symbol.dataset.symbol));
        else if (slot) guess.splice(Number(slot.dataset.slot), 1);
        else if (e.target.closest('[data-clear]')) guess = [];
        else if (e.target.closest('[data-check]')) return check();
        else return;
        Kit.sound('tap');
        renderTools();
    });

    Kit.classic({ id: 'crack_the_code', text: TEXT, play, hint });
})();

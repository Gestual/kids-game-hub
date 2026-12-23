// Bac à sable Beat : composer un morceau de 4 pages de 16 temps, avec 8 instruments.
(() => {
    const TEXT = {
        fr: {
            title: 'Bac à sable Beat', begin: 'Allume des cases, puis lance la musique !',
            rules: ['Chaque ligne est un instrument. Allume une case pour jouer un son à ce moment-là.', 'La musique avance de gauche à droite, sur 4 pages de 16 temps, puis recommence.', 'Change les instruments à gauche, et l\'accord de chaque page en haut.', 'L\'arpège joue les notes de l\'accord très vite, l\'une après l\'autre.', 'Enregistre ton morceau : il sera là la prochaine fois.'],
            play: 'Écouter', pause: 'Pause', clear: 'Tout effacer', save: 'Enregistrer', tempo: 'Vitesse', slow: 'Calme', medium: 'Moyen', fast: 'Rapide', page: 'Page', chord: 'Accord de la page', arp: 'Arpège', row: 'Instrument de la ligne', pad: (r, c) => `Ligne ${r}, temps ${c}`,
            arps: { off: 'Sans', up: 'Monte', down: 'Descend', bounce: 'Rebondit' }, chords: { C: 'Do', G: 'Sol', Am: 'La m', F: 'Fa', Dm: 'Ré m', Em: 'Mi m', Bb: 'Si♭' },
            sounds: { chime: '🌟 Carillon', sine: '🎹 Synthé doux', square: '🕹️ Synthé rétro', saw: '⚡ Synthé électrique', triangle: '🎸 Basse', kick: '🥁 Grosse caisse', snare: '🪘 Caisse claire', hihat: '✨ Charleston', cymbal: '💥 Cymbale', cowbell: '🔔 Cloche', laser: '🔫 Laser rétro', warp: '👽 Extraterrestre' },
            empty: 'Ajoute au moins un son avant d\'enregistrer.', saved: 'Morceau enregistré !', detail: 'Tu le retrouveras en revenant dans le jeu.', go: 'Continuer à composer', cleared: 'Tout est effacé. Ton dernier morceau enregistré est gardé.'
        },
        en: {
            title: 'Beat Sandbox', begin: 'Light up some squares, then play your music!',
            rules: ['Each row is an instrument. Light up a square to play a sound at that moment.', 'The music moves from left to right, over 4 pages of 16 beats, then starts again.', 'Change the instruments on the left, and the chord of each page at the top.', 'The arpeggio plays the notes of the chord very fast, one after the other.', 'Save your track: it will be here next time.'],
            play: 'Play', pause: 'Pause', clear: 'Clear all', save: 'Save', tempo: 'Speed', slow: 'Chill', medium: 'Medium', fast: 'Fast', page: 'Page', chord: 'Chord for page', arp: 'Arpeggio', row: 'Instrument for row', pad: (r, c) => `Row ${r}, beat ${c}`,
            arps: { off: 'Off', up: 'Up', down: 'Down', bounce: 'Bounce' }, chords: { C: 'C', G: 'G', Am: 'A min', F: 'F', Dm: 'D min', Em: 'E min', Bb: 'B♭' },
            sounds: { chime: '🌟 Chime', sine: '🎹 Soft synth', square: '🕹️ Retro synth', saw: '⚡ Buzz synth', triangle: '🎸 Bass', kick: '🥁 Kick drum', snare: '🪘 Snare drum', hihat: '✨ Hi-hat', cymbal: '💥 Cymbal', cowbell: '🔔 Cowbell', laser: '🔫 Retro laser', warp: '👽 Alien warp' },
            empty: 'Add at least one sound before saving.', saved: 'Track saved!', detail: 'You will find it when you come back to the game.', go: 'Keep composing', cleared: 'All clear. Your last saved track is kept.'
        },
        es: {
            title: 'Caja de ritmos', begin: '¡Enciende casillas y pon la música!',
            rules: ['Cada fila es un instrumento. Enciende una casilla para que suene en ese momento.', 'La música va de izquierda a derecha, en 4 páginas de 16 tiempos, y vuelve a empezar.', 'Cambia los instrumentos a la izquierda y el acorde de cada página arriba.', 'El arpegio toca las notas del acorde muy rápido, una tras otra.', 'Guarda tu tema: estará aquí la próxima vez.'],
            play: 'Escuchar', pause: 'Pausa', clear: 'Borrar todo', save: 'Guardar', tempo: 'Velocidad', slow: 'Tranquila', medium: 'Media', fast: 'Rápida', page: 'Página', chord: 'Acorde de la página', arp: 'Arpegio', row: 'Instrumento de la fila', pad: (r, c) => `Fila ${r}, tiempo ${c}`,
            arps: { off: 'Sin', up: 'Sube', down: 'Baja', bounce: 'Rebota' }, chords: { C: 'Do', G: 'Sol', Am: 'La m', F: 'Fa', Dm: 'Re m', Em: 'Mi m', Bb: 'Si♭' },
            sounds: { chime: '🌟 Carillón', sine: '🎹 Sinte suave', square: '🕹️ Sinte retro', saw: '⚡ Sinte eléctrico', triangle: '🎸 Bajo', kick: '🥁 Bombo', snare: '🪘 Caja', hihat: '✨ Charles', cymbal: '💥 Platillo', cowbell: '🔔 Cencerro', laser: '🔫 Láser retro', warp: '👽 Alienígena' },
            empty: 'Añade al menos un sonido antes de guardar.', saved: '¡Tema guardado!', detail: 'Lo encontrarás cuando vuelvas al juego.', go: 'Seguir componiendo', cleared: 'Todo borrado. Tu último tema guardado se conserva.'
        }
    };
    const t = TEXT[Kit.lang];
    const ROWS = 8, PAGE = 16, PAGES = 4, STEPS = PAGE * PAGES;
    const COLORS = ['#ff5a7a', '#ff92ad', '#3cc8e8', '#35c98a', '#ffcf3d', '#e86bb0', '#a36bff', '#ff9d3c'];
    const SAVED = 'music_maker_beat';
    const $ = (id) => document.getElementById(id);

    // Notes de chaque accord, de la plus grave à la plus aiguë
    const chordNotes = {
        'C':  [130.81, 261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50], // C3, C4, E4, G4, C5, E5, G5, C6
        'G':  [98.00,  196.00, 246.94, 293.66, 392.00, 493.88, 587.33, 783.99],  // G2, G3, B3, D4, G4, B4, D5, G5
        'Am': [110.00, 220.00, 261.63, 329.63, 440.00, 523.25, 659.25, 880.00],  // A2, A3, C4, E4, A4, C5, E5, A5
        'F':  [87.31,  174.61, 220.00, 261.63, 349.23, 440.00, 523.25, 698.46],  // F2, F3, A3, C4, F4, A4, C5, F5
        'Dm': [73.42,  146.83, 174.61, 220.00, 293.66, 349.23, 440.00, 587.33],  // D2, D3, F3, A3, D4, F4, A4, D5
        'Em': [82.41,  164.81, 196.00, 246.94, 329.63, 392.00, 493.88, 659.25],  // E2, E3, G3, B3, E4, G4, B4, E5
        'Bb': [116.54, 233.08, 293.66, 349.23, 466.16, 587.33, 698.46, 932.33]   // Bb2, Bb3, D4, F4, Bb4, D5, F5, Bb5
    };

    const emptyGrid = () => Array.from({ length: ROWS }, () => Array(STEPS).fill(false));
    let beat = { grid: emptyGrid(), rowInstruments: ['chime', 'sine', 'sine', 'sine', 'triangle', 'cymbal', 'snare', 'kick'], chords: ['C', 'Am', 'F', 'G'], arpPattern: 'off', bpm: 120 };
    let page = 0, playing = false, step = 0, nextTime = 0, timer, queue = [], drawn = -1, rewarded = false;
    let audioCtx = null, noiseBuffer = null;

    // --- Son ---
    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            noiseBuffer = audioCtx.createBuffer(1, audioCtx.sampleRate * .25, audioCtx.sampleRate);
            const data = noiseBuffer.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
    }

    // Joue le son d'une ligne, avec la note qui va avec l'accord de la page
    function playRow(row, at, time) {
        const type = beat.rowInstruments[row], chord = beat.chords[Math.floor(at / PAGE)];
        const note = chordNotes[chord][[7, 6, 5, 4, 1][row]] || 440;
        const melodic = ['chime', 'sine', 'square', 'saw', 'triangle', 'laser', 'warp'].includes(type);
        if (!melodic || beat.arpPattern === 'off') return triggerSound(type, note, time);
        const [a, b, c, d] = [0, chord.endsWith('m') ? 3 : 4, 7, 12];
        const order = { up: [a, b, c, d], down: [d, c, b, a], bounce: [a, c, d, b] }[beat.arpPattern];
        order.forEach((semitones, i) => triggerSound(type, note * 2 ** (semitones / 12), time + i * .05));
    }

    function triggerSound(type, freq, time) {
        if (!audioCtx) return;

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        switch (type) {
            case 'chime':
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, time);
                gainNode.gain.setValueAtTime(0.2, time);
                gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.35);
                break;

            case 'sine':
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, time);
                gainNode.gain.setValueAtTime(0.15, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.2);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.22);
                break;

            case 'square':
                osc.type = 'square';
                osc.frequency.setValueAtTime(freq, time);
                gainNode.gain.setValueAtTime(0.06, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.18);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.2);
                break;

            case 'saw':
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, time);
                gainNode.gain.setValueAtTime(0.05, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.22);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.25);
                break;

            case 'triangle':
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, time);
                gainNode.gain.setValueAtTime(0.25, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.3);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.32);
                break;

            case 'kick':
                osc.type = 'sine';
                osc.frequency.setValueAtTime(150, time);
                osc.frequency.exponentialRampToValueAtTime(40, time + 0.15);
                gainNode.gain.setValueAtTime(0.5, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.18);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.18);
                break;

            case 'snare':
                if (noiseBuffer) {
                    const noiseNode = audioCtx.createBufferSource();
                    noiseNode.buffer = noiseBuffer;
                    const noiseFilter = audioCtx.createBiquadFilter();
                    noiseFilter.type = 'bandpass';
                    noiseFilter.frequency.setValueAtTime(1000, time);
                    const noiseGain = audioCtx.createGain();
                    noiseGain.gain.setValueAtTime(0.25, time);
                    noiseGain.gain.linearRampToValueAtTime(0.001, time + 0.15);

                    noiseNode.connect(noiseFilter);
                    noiseFilter.connect(noiseGain);
                    noiseGain.connect(audioCtx.destination);
                    noiseNode.start(time);
                    noiseNode.stop(time + 0.15);
                }
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(180, time);
                gainNode.gain.setValueAtTime(0.15, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.12);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.12);
                break;

            case 'hihat':
                if (noiseBuffer) {
                    const noiseNode = audioCtx.createBufferSource();
                    noiseNode.buffer = noiseBuffer;
                    const noiseFilter = audioCtx.createBiquadFilter();
                    noiseFilter.type = 'highpass';
                    noiseFilter.frequency.setValueAtTime(7000, time);
                    const noiseGain = audioCtx.createGain();
                    noiseGain.gain.setValueAtTime(0.15, time);
                    noiseGain.gain.linearRampToValueAtTime(0.001, time + 0.04);

                    noiseNode.connect(noiseFilter);
                    noiseFilter.connect(noiseGain);
                    noiseGain.connect(audioCtx.destination);
                    noiseNode.start(time);
                    noiseNode.stop(time + 0.04);
                }
                break;

            case 'cymbal':
                if (noiseBuffer) {
                    const noiseNode = audioCtx.createBufferSource();
                    noiseNode.buffer = noiseBuffer;
                    const noiseFilter = audioCtx.createBiquadFilter();
                    noiseFilter.type = 'bandpass';
                    noiseFilter.frequency.setValueAtTime(5000, time);
                    const noiseGain = audioCtx.createGain();
                    noiseGain.gain.setValueAtTime(0.2, time);
                    noiseGain.gain.linearRampToValueAtTime(0.001, time + 0.4);

                    noiseNode.connect(noiseFilter);
                    noiseFilter.connect(noiseGain);
                    noiseGain.connect(audioCtx.destination);
                    noiseNode.start(time);
                    noiseNode.stop(time + 0.4);
                }
                break;

            case 'cowbell':
                const osc2 = audioCtx.createOscillator();
                osc.type = 'square';
                osc.frequency.setValueAtTime(540, time);
                osc2.type = 'square';
                osc2.frequency.setValueAtTime(800, time);

                const filter = audioCtx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(800, time);

                gainNode.gain.setValueAtTime(0.1, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.15);

                osc.connect(filter);
                osc2.connect(filter);
                filter.connect(gainNode);
                gainNode.connect(audioCtx.destination);

                osc.start(time);
                osc2.start(time);
                osc.stop(time + 0.15);
                osc2.stop(time + 0.15);
                break;

            case 'laser':
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, time);
                osc.frequency.linearRampToValueAtTime(80, time + 0.2);
                gainNode.gain.setValueAtTime(0.06, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.2);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.2);
                break;

            case 'warp':
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq / 2, time);
                osc.frequency.exponentialRampToValueAtTime(freq * 2, time + 0.25);
                gainNode.gain.setValueAtTime(0.15, time);
                gainNode.gain.linearRampToValueAtTime(0.001, time + 0.25);
                osc.connect(gainNode);
                gainNode.connect(audioCtx.destination);
                osc.start(time);
                osc.stop(time + 0.25);
                break;
        }
    }

    // --- Lecture : les sons sont programmés un peu à l'avance pour garder un rythme régulier ---
    function schedule() {
        while (nextTime < audioCtx.currentTime + .1) {
            queue.push({ step, time: nextTime });
            beat.grid.forEach((line, row) => { if (line[step]) playRow(row, step, nextTime); });
            nextTime += 60 / beat.bpm / 4;
            step = (step + 1) % STEPS;
        }
        timer = setTimeout(schedule, 25);
    }

    function follow() {
        if (!playing) return;
        let now = drawn;
        while (queue.length && queue[0].time <= audioCtx.currentTime) now = queue.shift().step;
        if (now !== drawn) {
            drawn = now;
            const current = Math.floor(now / PAGE);
            if (current !== page) setPage(current);
            document.querySelectorAll('.pad-cell').forEach((pad) => pad.classList.toggle('now', Number(pad.dataset.col) === now % PAGE));
            // Sur un petit écran, la grille défile avec la musique.
            const box = $('grid'), pad = document.querySelector('.pad-cell.now'), label = document.querySelector('.instrument').offsetWidth;
            if (pad && box.scrollWidth > box.clientWidth) {
                const left = pad.offsetLeft - label;
                if (left < box.scrollLeft || pad.offsetLeft + pad.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollLeft = left - 6;
            }
        }
        requestAnimationFrame(follow);
    }

    function stop() {
        if (!playing) return;
        playing = false;
        clearTimeout(timer);
        queue = [];
        drawn = -1;
        document.querySelectorAll('.pad-cell.now').forEach((pad) => pad.classList.remove('now'));
        renderTools();
    }

    function toggle() {
        if (playing) return stop();
        initAudio();
        playing = true;
        step = 0;
        nextTime = audioCtx.currentTime + .05;
        renderTools();
        schedule();
        requestAnimationFrame(follow);
    }

    // --- Affichage ---
    const options = (list, chosen) => Object.entries(list).map(([value, label]) => `<option value="${value}"${String(chosen) === value ? ' selected' : ''}>${label}</option>`).join('');

    function render() {
        $('board').innerHTML = `<div class="studio panel">
            <div class="pages">${beat.chords.map((chord, i) => `<div class="page"><button class="btn" data-page="${i}">${t.page} ${i + 1}</button>
                <select data-chord="${i}" aria-label="${t.chord} ${i + 1}">${options(t.chords, chord)}</select></div>`).join('')}</div>
            <div class="grid" id="grid"></div></div>`;
        renderGrid();
    }

    function renderGrid() {
        $('grid').innerHTML = beat.grid.map((line, row) => `
            <select class="instrument" data-row="${row}" style="--color:${COLORS[row]}" aria-label="${t.row} ${row + 1}">${options(t.sounds, beat.rowInstruments[row])}</select>
            ${Array.from({ length: PAGE }, (_, col) => `<button class="pad-cell${col % 4 === 0 ? ' beat' : ''}" data-pad="${row}" data-col="${col}" style="--color:${COLORS[row]}" aria-pressed="${line[page * PAGE + col]}" aria-label="${t.pad(row + 1, col + 1)}"></button>`).join('')}`).join('');
        document.querySelectorAll('[data-page]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.page) === page));
    }

    function setPage(i) {
        page = i;
        const left = $('grid').scrollLeft;
        renderGrid();
        $('grid').scrollLeft = playing ? 0 : left;
    }

    function renderTools() {
        $('tools').innerHTML = `<button class="btn ${playing ? '' : 'go'}" data-do="toggle">${playing ? `⏸️ ${t.pause}` : `▶️ ${t.play}`}</button>
            <label>${t.tempo} <select data-tempo>${options({ 100: t.slow, 120: t.medium, 140: t.fast }, beat.bpm)}</select></label>
            <label>${t.arp} <select data-arp>${options(t.arps, beat.arpPattern)}</select></label>
            <button class="btn" data-do="clear">🗑️ ${t.clear}</button><button class="btn primary" data-do="save">💾 ${t.save}</button>`;
    }

    const ACTIONS = {
        toggle,
        clear() {
            beat.grid = emptyGrid();
            renderGrid();
            Kit.say(t.cleared);
        },
        save() {
            if (!beat.grid.flat().some(Boolean)) return Kit.say(t.empty, 'hint');
            localStorage.setItem(SAVED, JSON.stringify(beat));
            // Une seule récompense par visite, même si l'enfant enregistre souvent.
            Kit.end({ title: t.saved, detail: t.detail, reward: rewarded ? null : { xp: 15, coins: 10 }, next: { label: t.go, action: () => {} } });
            rewarded = true;
        }
    };

    function play() {
        try { beat = { ...beat, ...JSON.parse(localStorage.getItem(SAVED)) }; } catch { /* morceau illisible : on garde une grille vide */ }
        render();
        renderTools();
    }

    document.addEventListener('click', (e) => {
        const pad = e.target.closest('[data-pad]'), tab = e.target.closest('[data-page]'), action = e.target.closest('[data-do]');
        if (tab) { stop(); setPage(Number(tab.dataset.page)); }
        if (action) ACTIONS[action.dataset.do]();
        if (!pad) return;
        const row = Number(pad.dataset.pad), at = page * PAGE + Number(pad.dataset.col);
        const on = beat.grid[row][at] = !beat.grid[row][at];
        pad.setAttribute('aria-pressed', on);
        initAudio();
        if (on && !playing) playRow(row, at, audioCtx.currentTime);
    });
    document.addEventListener('change', ({ target }) => {
        const { row, chord, tempo, arp } = target.dataset;
        if (row !== undefined) {
            beat.rowInstruments[row] = target.value;
            initAudio();
            playRow(Number(row), page * PAGE, audioCtx.currentTime);
        } else if (chord !== undefined) beat.chords[chord] = target.value;
        else if (tempo !== undefined) beat.bpm = Number(target.value);
        else if (arp !== undefined) beat.arpPattern = target.value;
    });

    Kit.classic({ id: 'music_maker', text: TEXT, play, stop });
})();

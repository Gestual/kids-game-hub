// Installation sur l'appareil et téléchargement de tous les jeux, pour jouer sans internet.
(() => {
    const TEXT = {
        fr: {
            install: 'Installer', retry: 'Reprendre', title: 'Jouer sans internet', close: 'Fermer',
            intro: (mb) => `Installe l'application : les 20 jeux tiennent dans ${mb} Mo. Utilise le Wi-Fi si tu peux.`,
            ios: ['Ouvre cette page dans Safari et touche le bouton Partager (un carré avec une flèche vers le haut).', 'Choisis «\u00a0Sur l\'écran d\'accueil\u00a0», puis «\u00a0Ajouter\u00a0».'],
            android: ['Ouvre le menu ⋮ du navigateur.', 'Choisis «\u00a0Installer l\'application\u00a0» ou «\u00a0Ajouter à l\'écran d\'accueil\u00a0».'],
            desktop: ['Ouvre cette page dans Chrome ou Edge.', 'Clique sur l\'icône d\'installation, à droite dans la barre d\'adresse.'],
            last: 'Ouvre l\'application une première fois avec internet et attends le message «\u00a0C\'est prêt\u00a0!\u00a0».',
            ready: 'C\'est prêt\u00a0!', readyMsg: 'Tous les jeux sont sur ton appareil. Tu peux jouer sans internet.'
        },
        en: {
            install: 'Install', retry: 'Resume', title: 'Play without internet', close: 'Close',
            intro: (mb) => `Install the app: all 20 games fit in ${mb} MB. Use Wi-Fi if you can.`,
            ios: ['Open this page in Safari and tap the Share button (a square with an arrow pointing up).', 'Choose "Add to Home Screen", then "Add".'],
            android: ['Open the browser menu ⋮.', 'Choose "Install app" or "Add to Home screen".'],
            desktop: ['Open this page in Chrome or Edge.', 'Click the install icon on the right of the address bar.'],
            last: 'Open the app once with internet and wait for the message "All set!".',
            ready: 'All set!', readyMsg: 'All the games are on your device. You can play without internet.'
        },
        es: {
            install: 'Instalar', retry: 'Reanudar', title: 'Jugar sin internet', close: 'Cerrar',
            intro: (mb) => `Instala la aplicación: los 20 juegos ocupan ${mb} MB. Usa el wifi si puedes.`,
            ios: ['Abre esta página en Safari y toca el botón Compartir (un cuadrado con una flecha hacia arriba).', 'Elige «Añadir a pantalla de inicio» y luego «Añadir».'],
            android: ['Abre el menú ⋮ del navegador.', 'Elige «Instalar aplicación» o «Añadir a pantalla de inicio».'],
            desktop: ['Abre esta página en Chrome o Edge.', 'Haz clic en el icono de instalación, a la derecha de la barra de direcciones.'],
            last: 'Abre la aplicación una primera vez con internet y espera el mensaje «¡Todo listo!».',
            ready: '¡Todo listo!', readyMsg: 'Todos los juegos están en tu dispositivo. Puedes jugar sin internet.'
        }
    };
    const button = document.getElementById('install-btn');
    const dialog = document.getElementById('install-dialog');
    const text = () => TEXT[Hub.state.lang] || TEXT.en;
    const installed = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
    // Un iPad récent se présente comme un Mac, mais avec un écran tactile
    const system = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ? 'ios'
        : /Android/.test(navigator.userAgent) ? 'android' : 'desktop';

    let state = 'idle'; // idle, loading, failed, ready
    let percent = 0;
    let installPrompt = null; // fenêtre d'installation du navigateur (Chrome, Edge, Samsung Internet)

    function render() {
        button.hidden = state === 'ready' && installed();
        button.disabled = state === 'loading';
        button.textContent = state === 'loading' ? `📥 ${percent} %` : state === 'failed' ? `🔄 ${text().retry}` : `📲 ${text().install}`;
    }

    async function ask(question) {
        const { active } = await navigator.serviceWorker.ready;
        return new Promise((resolve) => {
            const { port1, port2 } = new MessageChannel();
            port1.onmessage = ({ data }) => resolve(data.ready);
            active.postMessage(question, [port2]);
        });
    }

    // Chaque fichier demandé ici passe par sw.js, qui le garde ; un téléchargement interrompu reprend donc où il en était.
    async function download() {
        if (state === 'loading' || state === 'ready') return;
        state = 'loading';
        percent = 0;
        render();
        try {
            await navigator.serviceWorker.ready;
            // Demande au navigateur de ne pas effacer les jeux quand la place manque
            navigator.storage?.persist?.();
            const queue = Object.keys(OFFLINE.files);
            const total = queue.length;
            let done = 0;
            await Promise.all(Array.from({ length: 6 }, async () => {
                while (queue.length) {
                    const response = await fetch(queue.shift());
                    if (!response.ok) throw new Error(response.url);
                    await response.arrayBuffer();
                    percent = Math.floor(++done / total * 99);
                    render();
                }
            }));
            state = await ask('complete') ? 'ready' : 'failed';
        } catch {
            state = 'failed';
        }
        render();
        if (state === 'ready') Hub.showAlert(text().ready, text().readyMsg);
    }

    function openDialog() {
        const t = text();
        const steps = installPrompt ? `<p>${t.last}</p>` : `<ol>${[...t[system], t.last].map((step) => `<li>${step}</li>`).join('')}</ol>`;
        dialog.innerHTML = `<h2>${t.title}</h2><p>${t.intro(OFFLINE.megabytes)}</p>${steps}
            <form method="dialog" class="alert-actions">
                <button class="hub-btn">${t.close}</button>
                ${installPrompt ? `<button class="hub-btn primary" value="install">${t.install}</button>` : ''}
            </form>`;
        dialog.returnValue = '';
        dialog.showModal();
    }

    dialog.addEventListener('close', () => {
        if (dialog.returnValue !== 'install' || !installPrompt) return;
        installPrompt.prompt();
        installPrompt = null; // ne sert qu'une fois
    });

    button.addEventListener('click', () => (state === 'failed' ? download() : openDialog()));
    window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        installPrompt = event;
    });
    window.addEventListener('appinstalled', download);
    document.getElementById('lang-select').addEventListener('change', render);
    document.addEventListener('hub-start', render);

    if (!('serviceWorker' in navigator)) return;
    render();
    ask('status').then((ready) => {
        if (state !== 'idle') return;
        if (ready) state = 'ready';
        else if (installed()) download();
        render();
    });
})();

// La liste des fichiers et sa version viennent de data/build_offline.js.
// Quand un fichier change, relancer ce script suffit : ce fichier-ci n'a pas à changer.
importScripts('/offline-files.js');

const { version, files } = self.OFFLINE;
const PREFIX = 'kids-game-hub-';
const CACHE_NAME = PREFIX + version;
// Présente dans le cache quand tous les jeux sont sur l'appareil ; contient les empreintes de ses fichiers
const COMPLETE = '/__complet';
const ALL = Object.keys(files);
// Le hub seul, gardé dès la première visite. Les jeux s'ajoutent quand on y joue ou quand on installe l'application.
const SHELL = ALL.filter((file) => /^\/([^/]+$|hub\/|assets\/(fonts\/|[^/]+$)|assets\/images\/archipelago\/)|^\/data\/game-categories\.js$/.test(file));

async function download(cache, file) {
    const response = await fetch(file, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${file} : ${response.status}`);
    await cache.put(file, response);
}

// Par petits groupes, pour ne pas saturer une connexion de téléphone
async function downloadAll(cache, list) {
    const queue = [...list];
    await Promise.all(Array.from({ length: 6 }, async () => {
        while (queue.length) await download(cache, queue.shift());
    }));
}

async function missing(cache) {
    const kept = new Set((await cache.keys()).map((request) => new URL(request.url).pathname));
    return ALL.filter((file) => !kept.has(file));
}

const markComplete = (cache) => cache.put(COMPLETE, Response.json(files));

// Un appareil qui avait tous les jeux les garde : seuls les fichiers modifiés sont téléchargés.
// Si un téléchargement échoue, l'installation est annulée et l'ancienne version reste entière.
async function install() {
    const cache = await caches.open(CACHE_NAME);
    for (const name of await caches.keys()) {
        if (name === CACHE_NAME || !name.startsWith(PREFIX)) continue;
        const old = await caches.open(name);
        const mark = await old.match(COMPLETE);
        if (!mark) continue;
        const before = await mark.json();
        for (const file of ALL.filter((f) => before[f] === files[f])) {
            const response = await old.match(file);
            if (response) await cache.put(file, response);
        }
        await downloadAll(cache, await missing(cache));
        await markComplete(cache);
        return;
    }
    await downloadAll(cache, SHELL);
}

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(install());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
    // La page reçoit la même liste que ce service worker, même sans internet
    if (url.pathname === '/offline-files.js') {
        event.respondWith(new Response(`self.OFFLINE = ${JSON.stringify(self.OFFLINE)};`, { headers: { 'Content-Type': 'text/javascript' } }));
        return;
    }
    const file = url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname;
    if (!files[file]) return;

    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);
        // Les paramètres (?diff=, ?lang=, ?v=) ne changent pas le fichier
        const kept = await cache.match(file);
        if (kept) return kept;
        const response = await fetch(event.request);
        if (response.ok) event.waitUntil(cache.put(file, response.clone()));
        return response;
    })());
});

// hub/offline.js demande si tous les jeux sont là (status), ou de vérifier et compléter après son téléchargement (complete)
self.addEventListener('message', (event) => {
    const answer = (ready) => event.ports[0].postMessage({ ready });
    event.waitUntil((async () => {
        try {
            const cache = await caches.open(CACHE_NAME);
            if (event.data === 'complete') {
                await downloadAll(cache, await missing(cache));
                await markComplete(cache);
            }
            answer(Boolean(await cache.match(COMPLETE)));
        } catch {
            answer(false);
        }
    })());
});

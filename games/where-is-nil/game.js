// Où est Nil ? : suivre Nil de pays en pays grâce aux indices, sur une carte du monde.
(() => {
    const TEXT = {
        fr: {
            title: 'Où est Nil ?', begin: 'Interroge les témoins, puis choisis le pays où Nil est partie.',
            rules: ['Nil voyage de pays en pays. Elle a toujours une étape d\'avance sur toi !', 'À chaque arrêt, interroge les témoins à l\'aéroport, au musée et au café.', 'Trouve de quel pays ils parlent, puis ouvre la carte et choisis ta destination.', 'Suis sa trace jusqu\'au cinquième pays pour la rattraper.'],
            arrived: 'Tu es ici', stop: (n) => `Pays ${n} sur 5`, airport: 'Aéroport', museum: 'Musée', cafe: 'Café', map: 'Carte et vols', back: 'Retour à l\'enquête', search: 'Chercher un pays…', none: 'Aucun pays trouvé.', fly: 'Décoller', capital: 'Capitale',
            pickPlace: 'Touche un repère sur la carte ou cherche un pays par son nom.', flying: (n) => `En route vers : ${n}…`, already: 'Tu es déjà dans ce pays. Nil est partie ailleurs !',
            clueAirport: (c, f) => `Une pilote : « Elle partait vers ce continent : ${c}. On m'a dit une chose sur ce pays : ${f} »`, clueMuseum: (m) => `Le guide : « Elle voulait absolument voir ceci : ${m}. »`, clueCafe: (c) => `Le serveur : « Elle parlait sans arrêt de cette ville : ${c}. »`,
            right: 'Bonne piste ! Nil vient de repartir en avion. Continue !', wrongTitle: 'Fausse piste', wrong: (n) => `Nil n'est jamais passée ici (${n}). Tu reviens au dernier pays où on l'a vue.`, retry: 'Reprendre l\'enquête',
            win: 'Tu as rattrapé Nil !', detail: (n) => `Elle se cachait ici : ${n}. Beau travail de détective !`, hint: (c, l) => `Cherche sur ce continent : ${c}. Le nom du pays commence par « ${l} ».`,
            continents: { Africa: 'Afrique', Asia: 'Asie', Europe: 'Europe', 'North America': 'Amérique du Nord', 'South America': 'Amérique du Sud', Oceania: 'Océanie' }
        },
        en: {
            title: 'Where is Nil?', begin: 'Question the witnesses, then pick the country Nil went to.',
            rules: ['Nil travels from country to country. She is always one step ahead of you!', 'At each stop, question the witnesses at the airport, the museum and the café.', 'Work out which country they mean, then open the map and pick your destination.', 'Follow her trail to the fifth country to catch her.'],
            arrived: 'You are here', stop: (n) => `Country ${n} of 5`, airport: 'Airport', museum: 'Museum', cafe: 'Café', map: 'Map and flights', back: 'Back to the case', search: 'Search for a country…', none: 'No country found.', fly: 'Take off', capital: 'Capital',
            pickPlace: 'Tap a pin on the map or search for a country by name.', flying: (n) => `On the way to ${n}…`, already: 'You are already in this country. Nil has gone somewhere else!',
            clueAirport: (c, f) => `A pilot: "She was heading for this continent: ${c}. I was told something about that country: ${f}"`, clueMuseum: (m) => `The guide: "She really wanted to see this: ${m}."`, clueCafe: (c) => `The waiter: "She kept talking about this city: ${c}."`,
            right: 'Right track! Nil has just flown off again. Keep going!', wrongTitle: 'Wrong track', wrong: (n) => `Nil was never here (${n}). You go back to the last country where she was seen.`, retry: 'Back to the case',
            win: 'You caught Nil!', detail: (n) => `She was hiding here: ${n}. Great detective work!`, hint: (c, l) => `Look on this continent: ${c}. The country's name starts with "${l}".`,
            continents: { Africa: 'Africa', Asia: 'Asia', Europe: 'Europe', 'North America': 'North America', 'South America': 'South America', Oceania: 'Oceania' }
        },
        es: {
            title: '¿Dónde está Nil?', begin: 'Pregunta a los testigos y elige el país al que fue Nil.',
            rules: ['Nil viaja de país en país. ¡Siempre va un paso por delante!', 'En cada parada, pregunta a los testigos del aeropuerto, del museo y de la cafetería.', 'Descubre de qué país hablan, abre el mapa y elige tu destino.', 'Sigue su rastro hasta el quinto país para atraparla.'],
            arrived: 'Estás aquí', stop: (n) => `País ${n} de 5`, airport: 'Aeropuerto', museum: 'Museo', cafe: 'Cafetería', map: 'Mapa y vuelos', back: 'Volver al caso', search: 'Buscar un país…', none: 'Ningún país encontrado.', fly: 'Despegar', capital: 'Capital',
            pickPlace: 'Toca un punto del mapa o busca un país por su nombre.', flying: (n) => `Rumbo a: ${n}…`, already: 'Ya estás en este país. ¡Nil se fue a otro lugar!',
            clueAirport: (c, f) => `Una piloto: «Iba hacia este continente: ${c}. Me contaron algo de ese país: ${f}»`, clueMuseum: (m) => `El guía: «Quería ver esto a toda costa: ${m}.»`, clueCafe: (c) => `El camarero: «No paraba de hablar de esta ciudad: ${c}.»`,
            right: '¡Buena pista! Nil acaba de irse en avión. ¡Sigue!', wrongTitle: 'Pista falsa', wrong: (n) => `Nil nunca estuvo aquí (${n}). Vuelves al último país donde la vieron.`, retry: 'Seguir investigando',
            win: '¡Has atrapado a Nil!', detail: (n) => `Se escondía aquí: ${n}. ¡Gran trabajo de detective!`, hint: (c, l) => `Busca en este continente: ${c}. El nombre del país empieza por «${l}».`,
            continents: { Africa: 'África', Asia: 'Asia', Europe: 'Europa', 'North America': 'América del Norte', 'South America': 'América del Sur', Oceania: 'Oceanía' }
        }
    };
    const t = TEXT[Kit.lang];
    const STOPS = 5;
    // Une couleur de repère par continent
    const COLORS = { Africa: '#ffb627', Asia: '#ff6b8b', Europe: '#7a6bff', 'North America': '#ff8a3c', 'South America': '#1f9d6b', Oceania: '#26b7c9' };
    const PLACES = { Africa: 'africa', Asia: 'asia', Europe: 'europe', 'North America': 'north-america', 'South America': 'south-america', Oceania: 'oceania' };
    const POSES = ['map', 'run', 'hush', 'run'];
    const LAND = ['#a8dc84', '#c5e58c', '#8fd19a', '#e8dd92', '#b7d97a'];
    const COUNTRIES = [...window.NIL_COUNTRIES].sort((a, b) => a.name[Kit.lang].localeCompare(b.name[Kit.lang], Kit.lang));
    const $ = (id) => document.getElementById(id);
    const nameOf = (country) => country.name[Kit.lang];
    const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

    let route, step, asked, photo, map, flying, round = 0; // asked : témoins déjà interrogés

    const CLUES = {
        airport: { icon: '🛫', text: (c) => t.clueAirport(t.continents[c.continent], c.fact[Kit.lang]) },
        museum: { icon: '🏛️', text: (c) => t.clueMuseum(c.monument[Kit.lang]) },
        cafe: { icon: '☕', text: (c) => t.clueCafe(c.capital[Kit.lang]) }
    };

    // --- Enquête dans le pays ---
    function showPlace() {
        closeMap();
        const here = route[step];
        $('board').innerHTML = `<div class="place">
            <section class="report panel">
                <div class="arrival"><img src="https://flagcdn.com/w160/${here.id.toLowerCase()}.png" alt=""><h2><small>📍 ${t.arrived} · ${t.stop(step + 1)}</small>${nameOf(here)}</h2></div>
                <p>${here.fact[Kit.lang]}</p>
                <ul class="clues">${asked.map((id) => `<li><img src="assets/witness-${id}.webp" alt="">${CLUES[id].text(route[step + 1])}</li>`).join('')}</ul>
            </section>
            <div class="side"><figure class="postcard" id="postcard" hidden></figure><img class="nil" src="assets/nil-${POSES[step] || 'caught'}.webp" alt=""></div></div>`;
        // Sans réseau, le drapeau est remplacé par celui du système.
        $('board').querySelector('.arrival img').onerror = ({ target }) => {
            const flag = document.createElement('span');
            flag.className = 'emoji';
            flag.textContent = String.fromCodePoint(...[...here.id.toUpperCase()].map((c) => 127397 + c.charCodeAt()));
            target.replaceWith(flag);
        };
        $('board').style.backgroundImage = `url("assets/place-${PLACES[here.continent]}.webp")`;
        showPhoto();
        $('tools').innerHTML = `${Object.entries(CLUES).map(([id, { icon }]) => `<button class="btn" data-ask="${id}"${asked.includes(id) ? ' disabled' : ''}>${icon} ${t[id]}</button>`).join('')}
            <button class="btn go" data-map>🗺️ ${t.map}</button>`;
    }

    const loads = (url) => new Promise((done) => {
        const image = new Image();
        image.onload = () => done(true);
        image.onerror = () => done(false);
        image.src = url;
    });

    function showPhoto() {
        if (!photo || !$('postcard')) return;
        $('postcard').innerHTML = `<img src="${photo.url}" alt=""><figcaption>${photo.name}</figcaption>`;
        $('postcard').hidden = false;
    }

    // Photo du monument (ou de la capitale) sur Wikipédia, montrée comme une carte postale ; sans réseau, pas de carte.
    async function loadPhoto() {
        photo = null;
        const here = route[step], current = round;
        for (const { [Kit.lang]: name, en: page } of [here.monument, here.capital]) {
            try {
                const answer = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page.replace(/ /g, '_'))}`);
                if (!answer.ok) continue;
                const { thumbnail, originalimage } = await answer.json();
                // La version de 960 pixels suffit et se charge bien plus vite que l'original.
                const urls = [thumbnail?.source.replace(/\/\d+px-/, '/960px-'), originalimage?.source].filter(Boolean);
                for (const url of urls) {
                    if (!await loads(url)) continue;
                    if (current !== round || here !== route[step]) return;
                    photo = { url, name };
                    return showPhoto();
                }
            } catch { /* pas de réseau : pas de carte postale */ }
        }
    }

    // --- Carte ---
    const icon = (className, size, html = '') => L.divIcon({ className, html, iconSize: [size, size], iconAnchor: [size / 2, size] });

    function openMap() {
        const here = route[step];
        $('board').style.backgroundImage = 'none';
        $('board').innerHTML = '<div id="map"></div>';
        map = L.map('map', { minZoom: 1, maxZoom: 7, maxBounds: [[-75, -200], [86, 200]], maxBoundsViscosity: .8, zoomSnap: .25, zoomAnimation: !Kit.calm });
        map.fitBounds([[-50, -125], [68, 160]]);
        map.attributionControl.setPrefix('Leaflet').addAttribution('Natural Earth');
        L.geoJSON(window.WORLD_SHAPES, { interactive: false, style: ({ geometry }) => ({ color: '#14213d', weight: 1.2, fillOpacity: 1, fillColor: LAND[JSON.stringify(geometry).length % LAND.length] }) }).addTo(map);
        for (const country of COUNTRIES) {
            const marker = L.marker(country.latlng, { icon: icon(`pin${country === here ? ' here' : ''}`, country === here ? 24 : 18), title: nameOf(country), alt: nameOf(country) }).addTo(map);
            marker.getElement().style.setProperty('--color', COLORS[country.continent]);
            marker.bindPopup(`<b>${nameOf(country)}</b><br>${t.capital} : ${country.capital[Kit.lang]}<br><button class="btn go" data-fly="${country.id}">✈️ ${t.fly}</button>`);
        }
        $('tools').innerHTML = `<input class="search" type="search" id="search" placeholder="${t.search}" aria-label="${t.search}" autocomplete="off">
            <button class="btn" data-back>🔎 ${t.back}</button><div class="results" id="results"></div>`;
        $('search').oninput = showResults;
        showResults();
        Kit.say(t.pickPlace);
    }

    function closeMap() {
        map?.remove();
        map = null;
    }

    function showResults() {
        const wanted = plain($('search').value.trim());
        const found = COUNTRIES.filter((c) => plain(nameOf(c)).includes(wanted));
        $('results').innerHTML = found.map((c) => `<button class="btn" data-fly="${c.id}">✈️ ${nameOf(c)}</button>`).join('') || `<span class="badge">${t.none}</span>`;
    }

    async function fly(target) {
        const here = route[step], current = round;
        if (flying) return;
        if (target === here) return Kit.say(t.already, 'hint');
        flying = true;
        $('tools').innerHTML = '';
        Kit.sound('hit');
        Kit.say(t.flying(nameOf(target)));
        map.closePopup();
        map.invalidateSize();
        const path = L.polyline([here.latlng, target.latlng], { color: '#d6403a', weight: 5, dashArray: '4 12' }).addTo(map);
        map.fitBounds(path.getBounds(), { padding: [70, 70], maxZoom: 4, animate: !Kit.calm });
        const plane = L.marker(here.latlng, { icon: L.divIcon({ className: '', html: `<img class="plane${target.latlng[1] < here.latlng[1] ? ' back' : ''}" src="assets/plane.webp" alt="">`, iconSize: [64, 28], iconAnchor: [32, 14] }), zIndexOffset: 1000 }).addTo(map);
        const start = performance.now(), length = Kit.calm ? 800 : 2600;
        for (let part = 0; part < 1;) {
            await new Promise(requestAnimationFrame);
            if (current !== round) return;
            part = Math.min(1, (performance.now() - start) / length);
            plane.setLatLng(here.latlng.map((v, i) => v + (target.latlng[i] - v) * part));
        }
        flying = false;
        arrive(target);
    }

    function arrive(target) {
        if (target !== route[step + 1]) {
            Kit.sound('bad');
            showPlace();
            Kit.say(t.begin);
            return Kit.open(`<h1 id="dialog-title">${t.wrongTitle}</h1><p>${t.wrong(nameOf(target))}</p>`, [['ok', t.retry, 'primary']]);
        }
        step++;
        asked = [];
        loadPhoto();
        showPlace();
        if (step < STOPS - 1) {
            Kit.sound('good');
            return Kit.say(t.right, 'good');
        }
        $('tools').innerHTML = '';
        Kit.end({ title: t.win, detail: t.detail(nameOf(target)), art: '<img class="art-win" src="assets/nil-caught.webp" alt="">', reward: { xp: 250 } });
    }

    function play() {
        round++;
        flying = false;
        route = Kit.shuffle(COUNTRIES).slice(0, STOPS);
        step = 0;
        asked = [];
        loadPhoto();
        showPlace();
    }

    document.addEventListener('click', (e) => {
        const ask = e.target.closest('[data-ask]'), flight = e.target.closest('[data-fly]');
        if (ask) {
            Kit.sound('tap');
            asked.push(ask.dataset.ask);
            showPlace();
            $('board').querySelector('.clues li:last-child').scrollIntoView({ block: 'nearest' });
        } else if (e.target.closest('[data-map]')) openMap();
        else if (e.target.closest('[data-back]')) { showPlace(); Kit.say(t.begin); }
        else if (flight) fly(COUNTRIES.find((c) => c.id === flight.dataset.fly));
    });

    Kit.classic({
        id: 'where_is_nil', text: TEXT, play,
        hint: () => { const next = route[step + 1]; return next && !flying ? t.hint(t.continents[next.continent], nameOf(next)[0]) : ''; }
    });
})();

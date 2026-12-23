// Écrit offline-files.js : la liste des fichiers à garder sur l'appareil, avec l'empreinte de chacun.
// À relancer avant chaque mise en ligne : node data/build_offline.js
// Sans cela, les appareils qui ont déjà le site gardent les anciens fichiers.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const KEEP = /\.(html|css|js|json|txt|png|webp|woff2)$/;
// Outils, données sources et jeu absent du hub
const SKIP = [/^\./, /^(sw|offline-files)\.js$/, /^vercel\.json$/, /^data\/(build|fetch|generate)_/, /^data\/(nonograms|pixel_art)\.json$/, /^data\/words\/de\.txt$/, /^games\/patterns\//];

const hash = (content) => crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);

const files = {};
let bytes = 0;
for (const entry of fs.readdirSync(ROOT, { recursive: true, withFileTypes: true })) {
    const full = path.join(entry.parentPath, entry.name);
    const name = path.relative(ROOT, full).split(path.sep).join('/');
    if (!entry.isFile() || !KEEP.test(name) || SKIP.some((rule) => rule.test(name))) continue;
    const content = fs.readFileSync(full);
    files[`/${name}`] = hash(content);
    bytes += content.length;
}

const sorted = Object.fromEntries(Object.entries(files).sort(([a], [b]) => (a < b ? -1 : 1)));
const offline = { version: hash(JSON.stringify(sorted)), megabytes: Math.ceil(bytes / 1e6), files: sorted };
fs.writeFileSync(path.join(ROOT, 'offline-files.js'), `// Écrit par data/build_offline.js, ne pas modifier à la main.\nself.OFFLINE = ${JSON.stringify(offline, null, 1)};\n`);
console.log(`${Object.keys(sorted).length} fichiers, ${offline.megabytes} Mo, version ${offline.version}`);

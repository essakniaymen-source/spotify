const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'Spotify.html');
const outPath = path.join(__dirname, '..', 'src', 'spotifyHtml.js');

const html = fs.readFileSync(htmlPath, 'utf8');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(
  outPath,
  `// Auto-generated from Spotify.html — run "npm run sync-html" after editing Spotify.html.\nexport const SPOTIFY_HTML = ${JSON.stringify(html)};\n`,
  'utf8'
);

// ELYRA — service worker : rend l'appli disponible hors ligne (iPhone / navigateur).
// Changer VERSION à chaque mise à jour.
const VERSION = 'elyra-2.27.0';
const CORE = [
  './', 'index.html', 'styles.css', 'content.js', 'seances.js', 'art.js', 'mascotte.js', 'visage-elyra.jpg','personnage-elyra.jpg','personnage-main.jpg', 'photos/index.js', 'tag.js','outils.js','tcc.js','instant.js','relacher.js','sante.js','nutrition.js','analyses.js','bilans.js','recherche.js','tousprog.js','inquietude.js','bilansante.js','rechute.js','appliquee.js','metacog.js','pleine.js','mtc-art.js','mtc-data.js','mtc.js','vague.js','guide.js','espaces.js','grandir.js','grandir-data.js','grandir-data2.js','grandir-data3.js','grandir-data4.js','liberte-data.js','liberte.js','corps-fig.js','corps-poses.js','corps-pantin.js','pantin/pieces.json','pantin/fiche-assise-face_chaise.webp','pantin/fa_jambes.webp','pantin/fa_avbras_d.webp','pantin/fa_avbras_g.webp','pantin/fa_bras_d.webp','pantin/fa_bras_g.webp','pantin/fa_buste.webp','pantin/fa_tete.webp','pantin/a_avbras.webp','pantin/a_bassin.webp','pantin/a_bras.webp','pantin/a_buste.webp','pantin/a_cuisse.webp','pantin/a_jambe.webp','pantin/a_pied.webp','pantin/a_tete.webp','pantin/f_avbras_d.webp','pantin/f_avbras_g.webp','pantin/f_bras_d.webp','pantin/f_bras_g.webp','pantin/f_epaule_g.webp','pantin/f_epaule_d.webp','pantin/fa_epaule_g.webp','pantin/fa_epaule_d.webp','pantin/f_buste.webp','pantin/f_cuisse_d.webp','pantin/f_cuisse_g.webp','pantin/f_jambe_d.webp','pantin/f_jambe_g.webp','pantin/f_tete.webp','pantin/fiche-postures_chaise.webp','pantin/fiche-postures_tapis.webp','pantin/o_bras.webp','pantin/o_buste.webp','pantin/o_cuisse.webp','pantin/o_jambe.webp','pantin/o_pied.webp','pantin/o_tete.webp','pantin/q_bas.webp','pantin/q_bras.webp','pantin/q_cuisse.webp','pantin/q_haut.webp','pantin/q_jambe.webp','pantin/q_tete.webp','pantin/s_avbras.webp','pantin/s_bras.webp','pantin/s_buste.webp','pantin/s_cuisse.webp','pantin/s_jambe.webp','pantin/s_pied.webp','pantin/s_tete.webp','corps-data.js','corps.js','recettes.js','programmes.js','config.js','live.js','piper-worker.js', 'sons.js', 'app.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'fonts/dm-serif-display-latin-400-normal.woff2', 'fonts/dm-serif-display-latin-400-italic.woff2',
  'fonts/dm-sans-latin-400-normal.woff2', 'fonts/dm-sans-latin-500-normal.woff2', 'fonts/dm-sans-latin-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // On garde les audios déjà téléchargés d'une version à l'autre.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'elyra-voix' && k !== 'elyra-piper' && k !== 'elyra-photos').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Voix naturelle : gérée par piper-worker.js (fichiers lourds gardés à part).
  if (url.pathname.includes('/vendor/') || url.pathname.includes('/voix/modele/')) return;

  // Vidéos : lues directement (lecture par morceaux), sans passer par le cache.
  if (url.pathname.includes('/videos/') && url.pathname.endsWith('.mp4')) return;
  if (url.pathname.includes('/musique/') && url.pathname.endsWith('.mp3')) return;
  if (url.pathname.includes('/meditations/') && url.pathname.endsWith('.mp3')) return;

  // Audios de la voix : copie gardée d'abord (ils ne changent jamais : le nom dépend du texte).
  if (url.pathname.includes('/voix/') && url.pathname.endsWith('.mp3')) {
    e.respondWith(caches.open('elyra-voix').then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) c.put(req, r.clone());
      return r;
    }))));
    return;
  }

  // Photos des séances : copie gardée d'abord (elles ne changent pas).
  if (url.pathname.includes('/photos/') && url.pathname.endsWith('.webp')) {
    e.respondWith(caches.open('elyra-photos').then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) c.put(req, r.clone());
      return r;
    }))));
    return;
  }

  // Polices et icônes : copie gardée d'abord.
  if (url.pathname.includes('/fonts/') || url.pathname.includes('/icons/')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
    return;
  }

  // Le reste (page, code, liste des voix) : réseau d'abord pour recevoir les mises à jour, sinon copie hors ligne.
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? 'index.html' : req, copy)); }
    return r;
  }).catch(() => caches.match(req.mode === 'navigate' ? 'index.html' : req).then(hit => hit || caches.match('index.html'))));
});

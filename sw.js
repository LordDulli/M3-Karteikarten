// Speichert alle Dateien der App, damit sie offline läuft.
// Nach Änderungen an den Karten die Versionsnummer erhöhen.
const CACHE = 'm3-karten-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', "alterssicherung.jpg","becker.jpg","beveridge.jpg","bourdieu.jpg","buergergeld.jpg","coleman.jpg","driving.jpg","praeferenzen.jpg","produktionsfunktionen.jpg","rechtsschief.jpg","saeulen.jpg","zwiebel.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});

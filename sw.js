// Speichert alle Dateien der App, damit sie offline läuft.
// Nach Änderungen an den Karten die Versionsnummer erhöhen.
const CACHE = 'm3-karten-v4';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', "alterssicherung.jpg","becker.jpg","beveridge.jpg","bourdieu.jpg","buergergeld.jpg","coleman.jpg","driving.jpg","praeferenzen.jpg","produktionsfunktionen.jpg","rechtsschief.jpg","saeulen.jpg","z_armutsbekaempfung.jpg","z_askriptiv.jpg","z_gefangenendilemma.jpg","z_grenzkosten.jpg","z_hausmodell.jpg","z_hoechstpreis.jpg","z_korrelate.jpg","z_kreislauf.jpg","z_marx.jpg","z_mikrofundierung.jpg","z_renten.jpg","z_sektoren.jpg","z_sinus.jpg","z_spritpreisdeckel.jpg","z_tankrabatt.jpg","z_tankrabatt_profit.jpg","z_weber.jpg","z_wettbewerbsmarkt.jpg","zwiebel.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Seite selbst: zuerst online versuchen (für Updates), sonst aus dem Speicher
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./', c)); return r; }).catch(() => caches.match('./', {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});

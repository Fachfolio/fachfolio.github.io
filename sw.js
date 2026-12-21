// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-f72f8691ffa2
const VERSION = "atlas-f72f8691ffa2";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-1DVnWtw9.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-CCI74pho.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-BFKZctVP.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-D6YfXAfL.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-BYCt9qVu.js","assets/folio-karte-OX8uMWlG.js","assets/folio-seite-XY3hzKxz.js","assets/gipfel-BUP2ozxm.css","assets/gipfel-q-6xh4Zy.js","assets/heute-BhL7peo1.css","assets/heute-CR7FbFwJ.js","assets/heute-extras-DUV_lZoT.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-DKqAWoJD.js","assets/index-5N01JJO9.js","assets/index-C1N5WKRz.css","assets/karteikarten-CH63zx0V.js","assets/kopfmenue-CgvJxCTA.js","assets/leer-Bgwvbnhm.css","assets/leer-DYPRQXfq.js","assets/lernen-CfY1z1On.js","assets/lernen-GhKk3vBy.css","assets/lerntag-CZ8a348l.js","assets/lernzettel-W8m6OCG6.js","assets/mehr-ty57yFpj.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-D0CHBYXU.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-B7EJKwru.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-DV7DSW8M.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CVtvbUlL.js","assets/mitschrift-mappe-_n-y0AtD.js","assets/mitschrift-spur-712NyI1s.js","assets/mitschriften-LWfmZFHh.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-C2r6Ej6y.js","assets/planen-Cq30A9ij.css","assets/rechner-BHvVl0wJ.js","assets/rechner-BQAdEkpB.css","assets/schreibtisch-CfJJC-sz.js","assets/statistik-B22bC6qr.css","assets/statistik-BasegVMA.js","assets/suche-BQ6d0BDv.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-C9k_-ihs.js","assets/taeglich-D2NgC_T9.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-fZyV9JDB.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-DtlLgrOi.js","assets/vision-AlqppYi8.css","assets/vision-BRace894.js","assets/wischen-Buo_E3yl.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('atlas-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
// Stilles Update: Atlas sagt Bescheid, wenn der neue Stand übernommen werden darf (nur auf dem Anmeldebildschirm).
self.addEventListener('message', (e) => { if (e.data === 'aktivieren') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const anfrage = e.request;
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== self.location.origin) return;
  if (anfrage.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then((c) => c.match('./', { ignoreVary: true })).then((r) => r || fetch(anfrage)));
    return;
  }
  e.respondWith(caches.match(anfrage, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(anfrage)));
});
// Benachrichtigungen (seit 06.12.2026, je Gerät einschaltbar): Der Hinweis nennt nur, von wem etwas kommt, nie den Inhalt.
// Seit 16.12.2026 auch Erinnerungen an Aufgaben (Ziel „heute“), vom Gerät selbst verschlüsselt.
const ZIELE = ['chat', 'freunde', 'arena', 'rangliste', 'schach', 'heute'];
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = {}; }
  const text = typeof d.text === 'string' && d.text ? d.text.slice(0, 160) : 'Neuigkeiten in Fachfolio';
  const ziel = ZIELE.includes(d.ziel) ? d.ziel : '';
  e.waitUntil(self.registration.showNotification('Fachfolio', { body: text, tag: text, icon: './icon-192.png', badge: './icon-192.png', lang: 'de', data: { ziel } })
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then((fenster) => { for (const f of fenster) f.postMessage({ atlas: 'push', ziel }); }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ziel = (e.notification.data && e.notification.data.ziel) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((fenster) => {
    const f = fenster.find((x) => x.focused) || fenster[0];
    if (f) { f.postMessage({ atlas: 'oeffne', ziel }); return f.focus(); }
    return self.clients.openWindow(ziel === 'heute' ? './#heute' : ZIELE.includes(ziel) ? './#gemeinsam' : './');
  }));
});

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-4c9f8150b9c0
const VERSION = "atlas-4c9f8150b9c0";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-D81Afqgk.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-DWjDNyQL.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-C38gCuZG.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-DTm1qxhb.js","assets/faecher-BOrrZph5.js","assets/folio-3d-DqOECDy9.js","assets/folio-karte-BUA8hqDd.js","assets/folio-seite-DJISgdUM.js","assets/gipfel-BWjCt5nr.css","assets/gipfel-CNhed7PV.js","assets/heute-BIEp4xAq.js","assets/heute-BhL7peo1.css","assets/heute-extras-BA9P0KTH.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-C9eUZDqH.css","assets/index-CM7Rkil9.js","assets/kalender-CLz2vJU9.js","assets/karteikarten-dnGsnhrg.js","assets/kopfmenue-Cl_Owdlh.js","assets/leer-Bgwvbnhm.css","assets/leer-NBbNtyxO.js","assets/lernen-BHisxlBh.js","assets/lernen-GhKk3vBy.css","assets/lerntag-BV9UuvvY.js","assets/lernzettel-D0Yq1Z4d.js","assets/mehr-NCyMGcTc.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-D9Rj8UXy.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-Dhm-TAj2.js","assets/mitschrift-buchdialog-ChJ6IO2L.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-XoSSOg4B.js","assets/mitschrift-mappe-DLoaNM6e.js","assets/mitschrift-spur-DiKR2N8f.js","assets/mitschriften-BAybEK9q.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-8x5DW0kH.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-DLi63M7B.js","assets/statistik-B22bC6qr.css","assets/statistik-B2Qxs9m8.js","assets/suche-DzHgmy8o.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-B4MT-sTy.js","assets/taeglich-N9-Ev-GY.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-DYr7YQBA.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-Cl-7xd0e.js","assets/vision-AlqppYi8.css","assets/vision-B4FYDmNg.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

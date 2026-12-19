// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-65f641e57709
const VERSION = "atlas-65f641e57709";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-BLsEIlUD.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-ZUOYjlCx.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-7FJ7Xqnl.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-C6K_1tTk.js","assets/faecher-BOrrZph5.js","assets/folio-3d-Ce5YzetN.js","assets/folio-karte-YEOZ0X55.js","assets/folio-seite-ZvGEZwWc.js","assets/gipfel-BOF5f3YN.css","assets/gipfel-BZ7YMfXF.js","assets/heute-BhL7peo1.css","assets/heute-Bj6SVPp-.js","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-DwqMyz1P.js","assets/hinweis-CCDNliSB.js","assets/index-C9eUZDqH.css","assets/index-CvyJDoK5.js","assets/kalender-MjJJBKUb.js","assets/karteikarten-BBSMZ-ir.js","assets/leer-1xHAXQSW.js","assets/leer-C6l7xYaX.css","assets/lernen-BJyKUMtU.js","assets/lernen-GhKk3vBy.css","assets/lerntag-Dr_65NyX.js","assets/lernzettel-DklYldHk.js","assets/mehr-c9B23s8e.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-GKCSHbbD.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BPIcZeWC.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-D6dea3Yk.js","assets/mitschrift-editor-Bx44Z8NS.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BLG4Eytr.js","assets/mitschrift-spur-OYHOhLmh.js","assets/mitschriften-FiZO-yCJ.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-DxwnqZ45.js","assets/rechner-BQAdEkpB.css","assets/rechner-N0OYiVD6.js","assets/reiter-B_l96pL9.js","assets/statistik-B22bC6qr.css","assets/statistik-D2HNwWy3.js","assets/suche-0-c91Z0-.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BLuEeqp2.js","assets/taeglich-DaF5MAqh.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-C1iuE4K2.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-BQ_256xL.js","assets/vision-AlqppYi8.css","assets/vision-BvZjyvUH.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

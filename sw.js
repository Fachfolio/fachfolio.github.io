// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-db534d298c92
const VERSION = "atlas-db534d298c92";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-DIC79ZwC.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-BgSpLz9E.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-2vrizroW.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-CIpfdMTP.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-18HYBzDu.js","assets/folio-karte-C6dMlJxH.js","assets/folio-seite-DvcZGOPS.js","assets/gipfel-DUFK0ZvY.js","assets/gipfel-Td5-2Oga.css","assets/heute-BhL7peo1.css","assets/heute-C8lVt6yP.js","assets/heute-extras-C0Hkpo-s.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-BHB399hC.css","assets/index-CCTzgHJC.js","assets/karteikarten-Bxcx2faa.js","assets/kopfmenue-BEvrp1nq.js","assets/leer-BLh68ntq.js","assets/leer-Bgwvbnhm.css","assets/lernen-GhKk3vBy.css","assets/lernen-XFX6DFhc.js","assets/lerntag-BtlOQ1Zw.js","assets/lernzettel-BYbwfT3X.js","assets/mehr-CRVTA_Qv.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BMCTkZgO.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DVCJVuWV.js","assets/mitschrift-buchdialog-DsKwNbHB.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-i-OfJX93.js","assets/mitschrift-mappe-DtdYROG4.js","assets/mitschrift-spur-De4vS3pP.js","assets/mitschriften-CB5XlXT-.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-3XzZLhQv.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-BkqHPfQ7.js","assets/statistik-B22bC6qr.css","assets/statistik-CbA5nZU4.js","assets/suche-Bw2zprok.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BSUYoFkl.js","assets/taeglich-BsUn3xMj.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CPHHjg7X.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-DU-jXP7e.js","assets/vision-AlqppYi8.css","assets/vision-UtU8EmFj.js","assets/wischen-BV9THcwi.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

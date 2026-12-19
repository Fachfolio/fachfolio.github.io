// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-bb77c2018765
const VERSION = "atlas-bb77c2018765";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-CQv8KB25.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-C8mQKGIL.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-PzU8NlAV.js","assets/einfuehrung-CIvMMhv4.js","assets/faecher-BOrrZph5.js","assets/folio-3d-FPMAGhsG.js","assets/folio-karte-C1oNkC67.js","assets/folio-seite-CFkdFyTj.js","assets/gipfel-BMHjIvi2.js","assets/gipfel-C-9zS5sy.css","assets/heute-BBCTgYsl.js","assets/heute-BhL7peo1.css","assets/heute-extras-BW4Qkdpt.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-C9eUZDqH.css","assets/index-jYJsdlF7.js","assets/kalender-BFdVKBUS.js","assets/karteikarten-D57sUFh_.js","assets/leer-C6l7xYaX.css","assets/leer-DhsWjty7.js","assets/lernen-B19muG_T.js","assets/lernen-GhKk3vBy.css","assets/lerntag--amWZWuM.js","assets/lernzettel-BtPhrmHk.js","assets/mehr-B8V_A5hX.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-Covji3v7.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-Rq2VysXa.js","assets/mitschrift-buchdialog-Cp9ltYPV.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CO8bUle8.js","assets/mitschrift-mappe-DmArgu2W.js","assets/mitschrift-spur-C_S_0-Eu.js","assets/mitschriften-Q7uV0f6a.css","assets/mitschriften-Zzfvo8p4.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-BpHEk8ZI.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-CnwVvltD.js","assets/reiter-0AFv_VxI.js","assets/statistik-B22bC6qr.css","assets/statistik-DUGLdQxv.js","assets/suche-CVSOuz11.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Ca5mrWpC.js","assets/taeglich-PG2meuqD.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BxkR6Eyj.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-C7umiH4r.js","assets/vision-AlqppYi8.css","assets/vision-BTB-x1KM.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

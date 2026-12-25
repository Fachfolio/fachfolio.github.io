// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-f8421b8e0c86
const VERSION = "atlas-f8421b8e0c86";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-By_rUzNr.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-BhEMmzhd.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-C6cRy1Ey.js","assets/faecher-BOrrZph5.js","assets/faecher-BjNH4hUv.js","assets/gipfel-21VaHFpV.js","assets/gipfel-DGc1_u2Z.css","assets/ich-C3IMQbrQ.js","assets/ics-ablegen-Bez8IHbh.js","assets/index-Bb2IfFCb.js","assets/index-wwaxG5Up.css","assets/karteikarten-DPXpXTPm.js","assets/kopfmenue-C2LhpINS.js","assets/leer-Bgwvbnhm.css","assets/leer-F2d8CVdD.js","assets/lernen-COTJPRnQ.css","assets/lernen-WAFAn1Ho.js","assets/lernen-fxFZ1XQh.js","assets/lernzettel-lL_9oQe4.js","assets/mehr-CjZOg0ZN.js","assets/mindmap-editor-CS-aaOJj.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-DLdP07bc.js","assets/mitschrift-buchdialog-GTwR3Ba_.js","assets/mitschrift-editor-BJekoIVM.js","assets/mitschrift-editor-BkkeIijp.css","assets/mitschrift-mappe-BuBzjJ51.js","assets/mitschrift-spur-D1bnvz2N.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-D3ypp25f.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-Dh2y_G5C.js","assets/pdf-D4GgfvvP.js","assets/planen-0ivtUP59.js","assets/planen-Dovo4BsU.css","assets/rechner-DC5lWoTp.css","assets/rechner-Df8D5LqF.js","assets/reiter-B0dtou7g.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-jzNzLcsb.js","assets/seite-BwP_XpBn.css","assets/seite-UVb9B7NV.js","assets/statistik-DafyeTvy.css","assets/statistik-tuFZ9H23.js","assets/stelle-DDtEq545.js","assets/suche-Ck1SpadD.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-D6Rno2Kt.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-BeuxfWTR.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-DCkZwVge.js","assets/vision-DVFEF5Bg.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

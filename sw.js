// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-f00c73a5ca58
const VERSION = "atlas-f00c73a5ca58";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-B9vqKsCl.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-DHxYWnZe.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-B3RtzaSl.js","assets/faecher-BOrrZph5.js","assets/faecher-KXQWAbu6.js","assets/gipfel-B-JHXH9C.css","assets/gipfel-CPegK88E.js","assets/ich-LZH5cjIn.js","assets/ics-ablegen-JsZ_t0kQ.js","assets/index-WTvmQP2l.js","assets/index-q2ctVIZ2.css","assets/karteikarten-5uoP0Ar5.js","assets/kopfmenue-Cd9jEntJ.js","assets/leer-Bgwvbnhm.css","assets/leer-CRboYpTS.js","assets/leer-DHGKYo8z.css","assets/leer-Dxcx0cI3.js","assets/lernen-AjL_ARob.js","assets/lernen-COTJPRnQ.css","assets/lernen-DqCbBm0a.js","assets/lernzettel-BQvLVrBr.js","assets/mehr-C3gluNYF.js","assets/mindmap-editor-D95MOyOt.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-Dqk1Zqn3.js","assets/mitschrift-buchdialog-CHE589f4.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-editor-HU4aUaj_.js","assets/mitschrift-mappe-D8xHoYtE.js","assets/mitschrift-spur-DHeoUnnO.js","assets/mitschriften-BQCRbmgZ.js","assets/mitschriften-CO_mRAIP.css","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-Q8BKYjAc.js","assets/pdf-D4GgfvvP.js","assets/planen-C5PfscjQ.js","assets/planen-Dovo4BsU.css","assets/rechner-D539VKdZ.js","assets/rechner-DC5lWoTp.css","assets/reiter-C1lWaxQo.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-r1X2Mi2m.js","assets/schreibtisch-Bxy_X8U_.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-B0s538KU.js","assets/seite-dHnXzoiG.css","assets/startfilm-C-Dj7E64.js","assets/statistik-DafyeTvy.css","assets/statistik-O87w2x1s.js","assets/stelle-BhpKsuoW.js","assets/suche-BgZYcE8y.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-DLEcxMes.js","assets/tagebuch-BXxoCH3v.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-DQuzIPLQ.js","assets/textseite-BwCXKmVy.js","assets/vision-29Y3qQpH.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

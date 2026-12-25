// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-1af99c64b0cf
const VERSION = "atlas-1af99c64b0cf";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-DAldjgWV.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-UgBocuFD.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-ChPCpqZf.js","assets/faecher-BOrrZph5.js","assets/faecher-CH0ePOWk.js","assets/gipfel-Bey0kII2.js","assets/gipfel-eWnBgx28.css","assets/ich-BumbjJYR.js","assets/ics-ablegen-BTNhqVlu.js","assets/index-Bn4WzHlX.css","assets/index-LBvVjJ3x.js","assets/karteikarten-yDbHyvkO.js","assets/leer-Bgwvbnhm.css","assets/leer-CDYGYpFE.js","assets/leer-DHGKYo8z.css","assets/leer-Doac0etA.js","assets/lernen-COTJPRnQ.css","assets/lernen-Dcystx8Z.js","assets/lernen-FwFzn6GE.js","assets/lernzettel-DN1qldg5.js","assets/mehr-tgTYRzwd.js","assets/mindmap-editor-t-yAH8YN.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-DnzlOaw6.js","assets/mitschrift-buchdialog-DEjsCw6K.js","assets/mitschrift-editor-C1B1E5Qi.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-mappe-C9rLWZ-V.js","assets/mitschrift-spur-0r6Xm4tW.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-COb6lP0G.js","assets/monat-CkKG6olC.css","assets/monat-DQhTpS9V.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-CpafU6pj.js","assets/pdf-D4GgfvvP.js","assets/planen-DYmIkelA.js","assets/planen-Dovo4BsU.css","assets/rechner-CU0nUT07.js","assets/rechner-DC5lWoTp.css","assets/reiter-6bVVGpFK.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-BXgau3vD.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-DkcR-0oH.js","assets/seite-Bdw0P1GT.js","assets/seite-dHnXzoiG.css","assets/startfilm-Ba0IATl7.js","assets/statistik-DafyeTvy.css","assets/statistik-LyC9xdxD.js","assets/stelle-DXJuyXRe.js","assets/suche-Dp5o-Auq.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-Dhvdvgz5.js","assets/textseite-Bm_jqqkK.js","assets/vision-DaVj8_fE.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

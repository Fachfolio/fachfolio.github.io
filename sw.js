// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-8147e0532ff3
const VERSION = "atlas-8147e0532ff3";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-Bn5AiJcs.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-CcxAm6Dc.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-BWpVIOeK.js","assets/faecher-BOrrZph5.js","assets/faecher-D3KeFKeN.js","assets/gipfel-B-JHXH9C.css","assets/gipfel-CPegK88E.js","assets/ich-Bd52l2u2.js","assets/ics-ablegen-BcrkANiD.js","assets/index-CDCcfxmm.css","assets/index-CahzEOFP.js","assets/karteikarten-Bswkt0Uh.js","assets/kopfmenue-BcsWra7v.js","assets/leer-Bgwvbnhm.css","assets/leer-BsrYfCOQ.js","assets/leer-C4D89m2I.js","assets/leer-DHGKYo8z.css","assets/lernen-BNp142_n.js","assets/lernen-COTJPRnQ.css","assets/lernen-D-YPe46Q.js","assets/lernzettel-RXMZ7mQW.js","assets/mehr-DMlEdgZ8.js","assets/mindmap-editor-D1mhbDOf.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-CWY_-rb0.js","assets/mitschrift-buchdialog-BI1-6sw7.js","assets/mitschrift-editor-BBU4GS7H.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-mappe-BMqPTVCP.js","assets/mitschrift-spur-7Z1vZ1R7.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-ESQtCm52.js","assets/monat-CkKG6olC.css","assets/monat-CswVsdrk.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-DHkwQhWL.js","assets/pdf-D4GgfvvP.js","assets/planen-BngE_qlM.js","assets/planen-Dovo4BsU.css","assets/rechner-DC5lWoTp.css","assets/rechner-bBVAfK_L.js","assets/reiter-tgyfoXP0.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-DkUJQ0Fe.js","assets/schreibtisch-D0lDYiSz.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-CpsHxqHB.js","assets/seite-dHnXzoiG.css","assets/startfilm-CSZuT0vY.js","assets/statistik-DR5iNIJ9.js","assets/statistik-DafyeTvy.css","assets/stelle-BQpDC2Dw.js","assets/suche-XRGS6iCG.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-BgXcpR_X.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-CiNzSKaV.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-u5qRA3jJ.js","assets/vision-CcQVnZa-.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

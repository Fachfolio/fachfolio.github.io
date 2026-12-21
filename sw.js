// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-631b40581478
const VERSION = "atlas-631b40581478";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-COps_CHV.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-B-Qfwbip.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-D3dBlHT0.js","assets/einfuehrung-BVR6rO0b.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-BFuCxga5.js","assets/folio-karte-R5w-E-Gj.js","assets/folio-seite-DBicprcv.js","assets/gipfel-A2xQGZh9.css","assets/gipfel-DeMiXP9S.js","assets/heute-BhL7peo1.css","assets/heute-extras-CKjBT6CZ.js","assets/heute-extras-DUzhEuEd.css","assets/heute-m4HkzUT6.js","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-CxqoasL_.js","assets/index-8aYUSESB.js","assets/index-C1N5WKRz.css","assets/karteikarten-Dj2sSTzV.js","assets/kopfmenue-P1KxQ4hB.js","assets/leer-Bgwvbnhm.css","assets/leer-_dSRMOHR.js","assets/lernen-DuFYJnZ4.js","assets/lernen-GhKk3vBy.css","assets/lerntag-i4YdHR73.js","assets/lernzettel-BPHPVOWx.js","assets/mehr-DRxJaUwE.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DWOhijN7.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-D7PC3PB5.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-BYLfAovA.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DEpQWOfL.js","assets/mitschrift-mappe-DsogBtII.js","assets/mitschrift-spur-v_FxYHWN.js","assets/mitschriften-Cc7yzkw-.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-DQ6Wzua_.js","assets/rechner-BHxiU-kN.js","assets/rechner-BQAdEkpB.css","assets/schreibtisch-DHNMXtGr.js","assets/statistik-B22bC6qr.css","assets/statistik-Dw6tFPlc.js","assets/suche-D9HJYECN.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-ByxVAKOs.js","assets/taeglich-qK_U6-rU.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Cl77j6Z6.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-DeB5B9Nt.js","assets/vision-AlqppYi8.css","assets/vision-TVzIuCCS.js","assets/wischen-C-CDc3Wp.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

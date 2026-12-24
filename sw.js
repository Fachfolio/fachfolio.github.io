// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-db5bcdfe7fbe
const VERSION = "atlas-db5bcdfe7fbe";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-Cbd8b6Dq.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-DFr3arFQ.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-C_JrHlfk.js","assets/faecher-BOrrZph5.js","assets/faecher-DKOJPiB8.js","assets/gipfel-21VaHFpV.js","assets/gipfel-DGc1_u2Z.css","assets/ich-Q4C445Na.js","assets/ics-ablegen-CmAqVtGv.js","assets/index-B9eQu8o0.js","assets/index-DR1qlGld.css","assets/karteikarten-BnvtsClN.js","assets/kopfmenue-CXHdH9nY.js","assets/leer-BafxhKzF.js","assets/leer-Bgwvbnhm.css","assets/lernen-Bf1dxf_r.js","assets/lernen-BwDGdh2Y.js","assets/lernen-COTJPRnQ.css","assets/lernzettel-DBSuB9Lr.js","assets/mehr-scdk_mCO.js","assets/mindmap-editor-DLP9gXZn.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BMWYXzCl.js","assets/mindmaps-BslNdETe.css","assets/mitschrift-buchdialog-BZMEAglV.js","assets/mitschrift-editor-BkkeIijp.css","assets/mitschrift-editor-C8IVXktx.js","assets/mitschrift-mappe-2xudyQix.js","assets/mitschrift-spur-D4F0_eEl.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-CRCvtM4T.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-CFHAtrZV.js","assets/pdf-D4GgfvvP.js","assets/planen-CM9StdAL.js","assets/planen-CnI8SL_v.css","assets/rechner-B0PmAxq8.js","assets/rechner-DC5lWoTp.css","assets/reiter-BnyWvyqI.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibtisch-Cxryzm5H.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-BwP_XpBn.css","assets/seite-Cf0dSgWc.js","assets/statistik-CB-AXmCY.js","assets/statistik-DafyeTvy.css","assets/stelle-D0xmCOJf.js","assets/suche-COwTE3e4.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-B84HnRt4.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-BxCAvwM4.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-Cbnz9Cm4.js","assets/vision-Bep8wQSZ.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-8359610d3b75
const VERSION = "atlas-8359610d3b75";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DOrp0wQu.js","assets/ausschnitt-0oWUSotA.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-AsCun8dJ.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-BtMKo_Ij.js","assets/berg-karte-DI98BSn6.js","assets/bewegung-seite-DniYE-2T.js","assets/bilddatei-CFWLbAsx.js","assets/chat-BmN6CenO.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-DI_eiyiG.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-vQRjYCsX.js","assets/einfuehrung-xj0HTGo6.js","assets/erinnerungen-DDwzzzJt.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-DeCRgGC0.js","assets/gemeinsam-BAEUEfQY.js","assets/gipfel-C1DAqEsv.css","assets/gipfel-CjgnRiNp.js","assets/heute-15tGRcz4.css","assets/heute-CYQiORvx.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-PtEabsNN.js","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-ntvReOA4.js","assets/kalender-DPYNN3dr.js","assets/karteikarten-D7c71axd.js","assets/leer-BMB9uf2h.js","assets/leer-C6l7xYaX.css","assets/lernen-BjwHE1tV.js","assets/lernen-GhKk3vBy.css","assets/lerntag-CI1kvTB0.js","assets/lernzettel-CFUnjGPc.js","assets/mehr-CDGUOZbQ.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DF6AI25D.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BM-Gbbr8.js","assets/mindmaps-DDvmISrV.js","assets/minime-Dee9Xq9R.js","assets/mitschrift-buchdialog-ygX6Ckpx.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CbYQ7rSn.js","assets/mitschrift-mappe-BwYlCVsg.js","assets/mitschrift-spur-xRqqXlxQ.js","assets/mitschriften-8bh4zzRk.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-7dCSOJYR.js","assets/planen-Cq30A9ij.css","assets/push-CaLYZ_r2.js","assets/rangliste-CgS5v2My.js","assets/rechner-C1paXGMx.js","assets/rechner-D_k54f0w.css","assets/reiter-CsuYAL1E.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DCmx39pr.js","assets/statistik-CvlmdUlM.js","assets/suche-b0GxJ5iw.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BK7NYU9D.js","assets/taeglich-BtzrdtyA.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BYS2PMdb.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-D2tdO3rO.js","assets/vision-AlqppYi8.css","assets/vision-BxKD46fM.js","assets/wandergruppe-OTKZomkz.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

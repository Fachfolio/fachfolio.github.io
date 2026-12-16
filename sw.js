// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-cdef81ad1f67
const VERSION = "atlas-cdef81ad1f67";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-4xdJyEni.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-C993CenP.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-B9wDodfo.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-BmFNX8BD.js","assets/bewegung-seite-0ZLQL7rT.js","assets/bilddatei-CFWLbAsx.js","assets/chat-3_fDGvMG.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-CgeAbOoo.js","assets/dauer-B2njCoAh.js","assets/effekte-BijhWw6T.js","assets/effekte-BmjpBcxF.css","assets/einfuehrung-B4YOM6d3.js","assets/erinnerungen--PSlA72f.js","assets/faecher-BOrrZph5.js","assets/freunde-BJqTnwkK.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-DjfY5K7z.js","assets/gipfel-CrCwOw3t.css","assets/gipfel-smLEJYIr.js","assets/heute-BA997Fw4.js","assets/heute-extras-Bw9SlYcd.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-DP9YVptc.css","assets/index-DWDEM1Uv.js","assets/karteikarten-u2ngxztT.js","assets/leer-C6l7xYaX.css","assets/leer-DcqjDL22.js","assets/lernen-BsbGhViZ.js","assets/lernen-DjwNVlwU.css","assets/lerntag-D0PQJju8.js","assets/lernzettel-CVAnRqXK.js","assets/mehr-g-ti3jvj.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-wjIRzz7p.js","assets/mindmaps-B-mVgbX4.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/minime-DUqcCxMB.js","assets/mitschrift-buchdialog-DvUjzgw6.js","assets/mitschrift-editor-Bk9uq4Ho.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-DLN14NZ5.js","assets/mitschrift-spur-Dh-ucx85.js","assets/mitschriften-CyO5dnyS.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-D82f49Ud.js","assets/push-D1yLLfq2.js","assets/rangliste-CmDPNvzM.js","assets/reiter-CVt9ZFNo.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BVw7aXZB.js","assets/statistik-CVVlEb70.js","assets/suche-CNHPBYym.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CB9GLIx7.js","assets/taeglich-DKBmDphZ.js","assets/tagebuch-AWGSG5Bm.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-CX1kY0WR.js","assets/uebersichten-D-DgyTQr.css","assets/vision-4GKBGcok.js","assets/vision-AlqppYi8.css","assets/wandergruppe-BUgHXwtf.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

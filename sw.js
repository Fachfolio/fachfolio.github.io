// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-8d9893e8afa0
const VERSION = "atlas-8d9893e8afa0";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-C-lrUB-p.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-CE3f254l.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-B6CwP_fl.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-DnKgJdR6.js","assets/bewegung-seite-CQPNP81E.js","assets/bilddatei-CFWLbAsx.js","assets/chat-Bk_vpZJP.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-BiDOfcg0.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-D5eEd1jG.js","assets/einfuehrung-CJspENAE.js","assets/erinnerungen-B2oDi-Xy.js","assets/faecher-BOrrZph5.js","assets/freunde-DG8vVBzi.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-lDDf7q38.js","assets/gipfel-C9_WbZ8P.js","assets/gipfel-CIwjZAZe.css","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DfLLK_tp.js","assets/heute-karten-BU-2tCMf.js","assets/heute-op7TvUVr.js","assets/hinweis-CCDNliSB.js","assets/index-Ci3085eK.js","assets/index-DP9YVptc.css","assets/karteikarten-N6tnKdIw.js","assets/leer-C6l7xYaX.css","assets/leer-CiYhs_dC.js","assets/lernen-DjwNVlwU.css","assets/lernen-lKtvJCio.js","assets/lerntag-DEUnhxRB.js","assets/lernzettel-Dr09V5EZ.js","assets/mehr-DhEXtQ6c.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-mm1h5ywk.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BwZnjVEJ.js","assets/mindmaps-DDvmISrV.js","assets/minime-B28ZyLt8.js","assets/mitschrift-buchdialog-BH5_hopZ.js","assets/mitschrift-editor-BC2fCQN4.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BGW33DZo.js","assets/mitschrift-spur-swJ-D_T_.js","assets/mitschriften-PhcjUGU4.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-BM9aHqBX.js","assets/planen-Cq30A9ij.css","assets/push-BDOSM43c.js","assets/rangliste-DW6V-gl-.js","assets/reiter-Csv9b8qL.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DCDIuWJC.js","assets/statistik-BCkQR2Mr.js","assets/suche-B9kh8bB1.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BDhWHiBf.js","assets/taeglich-KSDgTEBv.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CXA3NtvG.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-DT2DjSGZ.js","assets/umzug-DzIa4F3G.css","assets/umzug-S8V8cAN2.js","assets/vision-AlqppYi8.css","assets/vision-BhAw0D5o.js","assets/wandergruppe-lZ04Fbu8.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

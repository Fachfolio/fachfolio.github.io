// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-99ad4564946b
const VERSION = "atlas-99ad4564946b";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DiXXJyRb.js","assets/ausschnitt-DFRoH4n4.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-SDH1eibL.js","assets/berg-gross-DS-cavAR.js","assets/berg-karte-ZyO5GR-d.js","assets/bewegung-seite-ByPRDnss.js","assets/bilddatei-CFWLbAsx.js","assets/chat-Bfjjkwry.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-BTZPP8jD.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-gBaHZN6R.js","assets/einfuehrung-sn8zf3kQ.js","assets/erinnerungen-DmNKbXJF.js","assets/faecher-BOrrZph5.js","assets/freunde-BvYtm_in.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-DqoAQY3K.js","assets/gipfel-C1DAqEsv.css","assets/gipfel-CjgnRiNp.js","assets/heute-15tGRcz4.css","assets/heute-DFRBf4Gp.js","assets/heute-extras-C5YVwPi3.js","assets/heute-extras-DEl2Y9py.css","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-DDz8Hzxm.js","assets/kalender-Byu9pNDX.js","assets/karteikarten-DnZHeVtZ.js","assets/leer-C6l7xYaX.css","assets/leer-CKpJbhhI.js","assets/lernen-Cs2Dd8R5.js","assets/lernen-GhKk3vBy.css","assets/lerntag-D7b3y_A3.js","assets/lernzettel-DVMv3n-W.js","assets/mehr-RfVutiW8.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BLyg0qmB.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-tAAvqXVT.js","assets/minime-CXTNcL1H.js","assets/mitschrift-buchdialog-j1WNiRDo.js","assets/mitschrift-editor-Bj7Fr1Ar.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BQANM5-c.js","assets/mitschrift-spur-De4Eedwa.js","assets/mitschriften-C5tJ8QUL.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-Di2XFHwA.js","assets/push-BNTAqtg9.js","assets/rangliste-BAI8D3kI.js","assets/rechner-4wrJe4tx.js","assets/rechner-BQAdEkpB.css","assets/reiter-B3hLJGVp.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-l1frzjy0.js","assets/statistik-DfwIyNCp.js","assets/suche-hjSKLaP6.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BCNHah-w.js","assets/taeglich-DforfyXB.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CpT5c3DU.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-BvE9_lNu.js","assets/vision-AlqppYi8.css","assets/vision-Bz_0hmBj.js","assets/wandergruppe-C4Z3qAbw.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

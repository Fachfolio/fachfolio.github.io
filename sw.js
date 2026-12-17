// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-21760ef0e863
const VERSION = "atlas-21760ef0e863";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-C2Cad9M7.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-3ekCekLm.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BKG_HW-q.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-DhHIiyXO.js","assets/berg-karte-Bw-F6Wcz.js","assets/bewegung-seite-BGOWLex8.js","assets/bilddatei-CFWLbAsx.js","assets/chat-B7q_n3RO.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Bus03Mv6.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-C9bRz6pv.js","assets/einfuehrung-pnhvXgKh.js","assets/erinnerungen-CkfFKZOC.js","assets/faecher-BOrrZph5.js","assets/freunde-CIrdtyh-.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-B4EEgCkR.js","assets/gipfel-1aeOPmL1.css","assets/gipfel-Cp_v6MK7.js","assets/heute-15tGRcz4.css","assets/heute-Bm64G_gU.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DTjvNijz.js","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-Dl2xI6aC.js","assets/kalender-CDbSXT-Q.js","assets/karteikarten-Blyo79Gs.js","assets/leer-C6l7xYaX.css","assets/leer-DcLipbCx.js","assets/lernen-GhKk3vBy.css","assets/lernen-wa-NDqO7.js","assets/lerntag-BUPmwOHb.js","assets/lernzettel-d-T0_2CO.js","assets/mehr-BHreORTb.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-B8JjoM-8.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BDrVNglY.js","assets/mindmaps-DDvmISrV.js","assets/minime-a6s3AO4a.js","assets/mitschrift-buchdialog-ISBhzaof.js","assets/mitschrift-editor-BiuGyVfp.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-qZcnbH-M.js","assets/mitschrift-spur-B_tkoS6J.js","assets/mitschriften-JtOIJ-BC.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-CO5dMEJR.js","assets/planen-Cq30A9ij.css","assets/push-BA7lQmrR.js","assets/rangliste-D4ZZ4K9L.js","assets/reiter-u2ITH9Zc.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DzslDrhX.js","assets/statistik-BKhX0QGH.js","assets/suche-8NZkMAtO.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BO-Nt9Ka.js","assets/taeglich-DgzEqWp6.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-Dx-3PNUR.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-Drgz9e94.js","assets/vision-AlqppYi8.css","assets/vision-Dj-J9qYd.js","assets/wandergruppe-BYJ6WXqU.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-92004a0532d3
const VERSION = "atlas-92004a0532d3";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DqcqFUa9.js","assets/ausschnitt-CVkYQHYp.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-D62dLl63.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-BNX-4roQ.js","assets/berg-karte-JXPO9YQU.js","assets/bewegung-seite-65tiDOJd.js","assets/bilddatei-CFWLbAsx.js","assets/chat-Db_SGrZ0.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-CldWV0LX.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-aBi9Pbv_.js","assets/einfuehrung-DsexzYzE.js","assets/erinnerungen-NTkckCi5.js","assets/faecher-BOrrZph5.js","assets/freunde-CgW_ncWE.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-JE-JKrfP.js","assets/gipfel-B3LvsxNV.js","assets/gipfel-imag8mLo.css","assets/heute-15tGRcz4.css","assets/heute-DBKLypDr.js","assets/heute-extras-CIl1AapV.js","assets/heute-extras-DEl2Y9py.css","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-COT3i8x8.js","assets/kalender-B6y6Ud0G.js","assets/karteikarten-CXr5Cuo7.js","assets/leer-B3F_wTcp.js","assets/leer-C6l7xYaX.css","assets/lernen-ChB0XFCo.js","assets/lernen-DjwNVlwU.css","assets/lerntag-CVNf513c.js","assets/lernzettel-BFKXMltt.js","assets/mehr-dyL3pjES.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-Cz9oEMvx.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BzQm0ANq.js","assets/mindmaps-DDvmISrV.js","assets/minime-dzkqVdOx.js","assets/mitschrift-buchdialog-Bp165Xg4.js","assets/mitschrift-editor-BQIo2eys.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-CUgoVI_j.js","assets/mitschrift-spur-BrDZnf65.js","assets/mitschriften--lkEdJkJ.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-CX-jECm-.js","assets/planen-Cq30A9ij.css","assets/push-Dl1BfYY8.js","assets/rangliste-CaNnPzb3.js","assets/reiter-BvdPgr1Y.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-fyZGMtPE.js","assets/statistik-C-un4I1K.js","assets/suche-TrSVhLtw.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-EGPTHqgI.js","assets/taeglich-KhY3_sJO.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Cajan8gA.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-DPuqcAlH.js","assets/vision-AlqppYi8.css","assets/vision-CwhswlUE.js","assets/wandergruppe-CNSju6uc.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

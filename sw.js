// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-4f95808f9a6e
const VERSION = "atlas-4f95808f9a6e";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-Dg31sWD4.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-SJTGjIAw.js","assets/aussehen-5_wXsUww.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-GSdHZlY5.js","assets/berg-karte-CLZHJez0.js","assets/bewegung-seite-C3vDeRCv.js","assets/bilddatei-CFWLbAsx.js","assets/chat-18FTmZtl.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-BaEOJPOX.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-DURztXjM.js","assets/einfuehrung-Cw280X8G.js","assets/erinnerungen-nKQKa2rQ.js","assets/faecher-BOrrZph5.js","assets/freunde-CfFbJjjG.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-C1qUyKwA.js","assets/gipfel-C1DAqEsv.css","assets/gipfel-CjgnRiNp.js","assets/heute-15tGRcz4.css","assets/heute-CzkOkd8X.js","assets/heute-extras-5tOLUPUm.js","assets/heute-extras-DEl2Y9py.css","assets/hinweis-CCDNliSB.js","assets/index-C18t9zWI.js","assets/index-CEVQweCS.css","assets/kalender-DBG5n31H.js","assets/karteikarten-l7hquxBa.js","assets/leer-C6l7xYaX.css","assets/leer-CyPRpPMT.js","assets/lernen-CCxONaIx.js","assets/lernen-GhKk3vBy.css","assets/lerntag-1EMKcahT.js","assets/lernzettel-CwkjQtc-.js","assets/mehr-D-aUuxzi.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DM0aZ-B9.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-D6jwQ1zV.js","assets/mindmaps-DDvmISrV.js","assets/minime-BpR0_KAB.js","assets/mitschrift-buchdialog-2mAqYqLU.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-hGziJIuZ.js","assets/mitschrift-mappe-CqwAwfrx.js","assets/mitschrift-spur-BCLtXaem.js","assets/mitschriften-C7K5Ph6N.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-BJ2n26P3.js","assets/planen-Cq30A9ij.css","assets/push-cv1iT033.js","assets/rangliste-Br0FS4_V.js","assets/reiter-CwkN7nTd.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CjKT3J6D.js","assets/statistik-BPkaDOQL.js","assets/suche-BqbMyTap.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CZfsPMej.js","assets/taeglich-DeaGgRw-.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DHsCBBmx.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-H9OTw6oo.js","assets/vision-AlqppYi8.css","assets/vision-C__8tacW.js","assets/wandergruppe-LF7eW5gY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

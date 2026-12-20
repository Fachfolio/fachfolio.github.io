// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-0d2958dc471d
const VERSION = "atlas-0d2958dc471d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-ComgDHB4.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-CtnTfhs_.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-U8glW_1i.js","assets/einfuehrung-YP4xZbg4.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-Ha7AKqFv.js","assets/folio-karte-DxnTJgEb.js","assets/folio-seite-ByQO_ZlS.js","assets/gipfel-HHDuAzyM.js","assets/gipfel-qcQxwjGc.css","assets/heute-BhL7peo1.css","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-YPwp7mzO.js","assets/heute-g-Bb7_D0.js","assets/hinweis-CCDNliSB.js","assets/index-BHB399hC.css","assets/index-BXbVKmTW.js","assets/karteikarten-DPZarlUK.js","assets/kopfmenue-DuiRDCiv.js","assets/leer-BL282poF.js","assets/leer-Bgwvbnhm.css","assets/lernen-BCNuqwEy.js","assets/lernen-GhKk3vBy.css","assets/lerntag-BJ7CST7W.js","assets/lernzettel-DLySIhSb.js","assets/mehr-M3Skj7YX.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DbwD2RGW.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-mO7SCL6A.js","assets/mitschrift-buchdialog-kqg5Hj6W.js","assets/mitschrift-editor-BWoMF5I2.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-Bo25wXVE.js","assets/mitschrift-spur-BgyJT3ZT.js","assets/mitschriften-Q7uV0f6a.css","assets/mitschriften-vlNKum0q.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-DcV_ujjH.js","assets/rechner-BKAcHcId.js","assets/rechner-BQAdEkpB.css","assets/statistik-B22bC6qr.css","assets/statistik-CJlbrLhr.js","assets/suche-BEGuF7ux.js","assets/taeglich-7PJpxCm-.js","assets/taeglich-9hrflgtq.js","assets/taeglich-B3rXEl9V.css","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BiGutu2W.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-BuVagQJm.js","assets/vision-AlqppYi8.css","assets/vision-Ba_1dmLo.js","assets/wischen-DGBVnssd.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

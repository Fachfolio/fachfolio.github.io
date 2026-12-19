// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-f8c94fe6b40c
const VERSION = "atlas-f8c94fe6b40c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-BHkYTso1.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-wQDSLo1p.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-QuSwfWxg.js","assets/einfuehrung-GENQ7-I8.js","assets/faecher-BOrrZph5.js","assets/folio-3d-CEue0Tih.js","assets/folio-karte-C-iqU6Gq.js","assets/folio-seite-YxlSxaKc.js","assets/gipfel-BMHjIvi2.js","assets/gipfel-C-9zS5sy.css","assets/heute-BhL7peo1.css","assets/heute-BrTj_sdB.js","assets/heute-extras-BCoBSPdN.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-B10L0Bgl.js","assets/index-C9eUZDqH.css","assets/kalender-CrNwj5Kh.js","assets/karteikarten-CKRdVyq1.js","assets/leer-C6l7xYaX.css","assets/leer-De7rOrHP.js","assets/lernen-DTs0rK40.js","assets/lernen-GhKk3vBy.css","assets/lerntag-ofo8kEcW.js","assets/lernzettel-IRxUVyQn.js","assets/mehr-BZWfzIll.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-CpMPzlff.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BZw2XiA_.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-CYRzR-gr.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CYSJrpq6.js","assets/mitschrift-mappe-CvrpaIp9.js","assets/mitschrift-spur-CV5AN33b.js","assets/mitschriften-CP9_I6Qt.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Bzv9T7qr.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-aRZ3Vrtp.js","assets/reiter-BxBZR8Lg.js","assets/statistik-B22bC6qr.css","assets/statistik-dLsH4DuO.js","assets/suche-BdMfke-G.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BQoK2K02.js","assets/taeglich-taO2Ap9p.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DJ24E2u_.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-CK_QT2O-.js","assets/vision-AlqppYi8.css","assets/vision-_w40ABoK.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-563d3e9c6e66
const VERSION = "atlas-563d3e9c6e66";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-BQp2Ne9i.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-CiwRaZf-.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-DtZ3rtPe.js","assets/einfuehrung-CT9DNuIg.js","assets/faecher-BOrrZph5.js","assets/folio-3d-C5-AHhKN.js","assets/folio-karte-qCpFA0YO.js","assets/folio-seite-DuP1qbHL.js","assets/gipfel-BBMdpnCh.js","assets/gipfel-HxCn1isf.css","assets/heute-BH1iA0At.js","assets/heute-BhL7peo1.css","assets/heute-extras-CgTzqA77.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-C9eUZDqH.css","assets/index-CSXKScvM.js","assets/kalender-B6tD23Oj.js","assets/karteikarten-hqO1nnkl.js","assets/kopfmenue-CrEF3zG4.js","assets/leer-BYtHHY42.js","assets/leer-Bgwvbnhm.css","assets/lernen-Dwxm6jvG.js","assets/lernen-GhKk3vBy.css","assets/lerntag-B46yh3AI.js","assets/lernzettel-BXV0SqaX.js","assets/mehr-CJD0uMkM.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DIBztW0A.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CpBjHWLy.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-CHMTpI8t.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CvDltNSs.js","assets/mitschrift-mappe-CQ39z9pL.js","assets/mitschrift-spur-BP-6v790.js","assets/mitschriften-Q7uV0f6a.css","assets/mitschriften-lOF1-lnt.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-cIz1vAJr.js","assets/rechner-BQAdEkpB.css","assets/rechner-CG8zij6x.js","assets/statistik-B22bC6qr.css","assets/statistik-CqmI2jdK.js","assets/suche-C5XrKr8Z.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BAhKc_Lo.js","assets/taeglich-d1FmWM1Z.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-D5d7bzVd.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-D-TSsq4W.js","assets/vision-AlqppYi8.css","assets/vision-BaeYB1yt.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

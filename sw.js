// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-dd19f8ecf644
const VERSION = "atlas-dd19f8ecf644";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-C6HSZ0my.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-4o1My6yd.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-D9KsnKwA.js","assets/einfuehrung-3XJ46fA_.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-DuOvt8ea.js","assets/folio-karte-CuaxZ8Rm.js","assets/folio-seite-ChWaO_1o.js","assets/gipfel-BWXnhZeC.js","assets/gipfel-DbYoZvkR.css","assets/heute-B2elIU8o.js","assets/heute-BhL7peo1.css","assets/heute-extras-CYI7JkV-.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-CdvkiraU.js","assets/index-BbECGKAT.js","assets/index-C1N5WKRz.css","assets/karteikarten-Be_tZWBe.js","assets/kopfmenue-DY_YCBKU.js","assets/leer-Bgwvbnhm.css","assets/leer-CLSoMzgi.js","assets/lernen-Bmf7hXQC.js","assets/lernen-GhKk3vBy.css","assets/lerntag-D7H2Ox0p.js","assets/lernzettel-hyk_6TFj.js","assets/mehr-BEV2-2SJ.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BQy95IZU.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CPr175U3.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-DoAPcztv.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-Cnp1fC9F.js","assets/mitschrift-mappe-D0b3W2Xg.js","assets/mitschrift-spur-DC0fctff.js","assets/mitschriften-DeHYUBGS.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-thVsdwqa.js","assets/rechner-BQAdEkpB.css","assets/rechner-BeKiBzJe.js","assets/schreibtisch-CDhlYbs7.js","assets/statistik-B22bC6qr.css","assets/statistik-BDngMXVZ.js","assets/suche-D7N6Rb4L.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BZxxHgTS.js","assets/taeglich-CvWmmG3w.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BeNhMrob.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-DTGDuDVu.js","assets/vision-AlqppYi8.css","assets/vision-CTj8S9_A.js","assets/wischen-T-ynZzMt.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

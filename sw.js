// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-a09cc17a691a
const VERSION = "atlas-a09cc17a691a";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-BhOE5Te9.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-gy_Yptpz.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-CK795w6q.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-o_knlFof.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-BTaPdl_V.js","assets/folio-karte-DOBQV6Rr.js","assets/folio-seite-CAwu_zTP.js","assets/gipfel-HHDuAzyM.js","assets/gipfel-qcQxwjGc.css","assets/heute-BhL7peo1.css","assets/heute-CTo90JPV.js","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-DWGEsg5w.js","assets/hinweis-CCDNliSB.js","assets/index-BHB399hC.css","assets/index-fScqQ_R7.js","assets/karteikarten-BwcTKHYf.js","assets/kopfmenue-B1qIrX0s.js","assets/leer-4S7xGV0I.js","assets/leer-Bgwvbnhm.css","assets/lernen-C8upWbdR.js","assets/lernen-GhKk3vBy.css","assets/lerntag-CZV-FwY7.js","assets/lernzettel-9MdG8GdV.js","assets/mehr-Cv6XlxmC.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-CtSSwVAK.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CgyFwGAs.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-DOSm01Rv.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DFZa5qYY.js","assets/mitschrift-mappe-T6pmiBLL.js","assets/mitschrift-spur-D8Ei0bfN.js","assets/mitschriften-BR0HR4Ja.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-CcJQ_p3S.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-DyRVhz6b.js","assets/statistik-B22bC6qr.css","assets/statistik-Cr8Qp1VE.js","assets/suche-Dfv1Wiyf.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-O17qsllc.js","assets/taeglich-XhEqx0OE.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CvSZmFqI.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-FohuwJOu.js","assets/vision-AlqppYi8.css","assets/vision-C9w7WY7N.js","assets/wischen-CsXNMDBZ.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

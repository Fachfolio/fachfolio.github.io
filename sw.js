// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-fa4aaf9d866f
const VERSION = "atlas-fa4aaf9d866f";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-HgouLjJ5.js","assets/bewegung-seite-4BFdiPo_.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-DQO8Y5b0.js","assets/einfuehrung-CRV18xlJ.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-F-ocPvHm.js","assets/folio-karte-BZl3sB-e.js","assets/folio-seite-Dk5GTnsr.js","assets/gipfel-A2xQGZh9.css","assets/gipfel-DeMiXP9S.js","assets/heute-BhL7peo1.css","assets/heute-cnEZDQFZ.js","assets/heute-extras-DRwHk6m7.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-B_I2_2L_.js","assets/index-BHB399hC.css","assets/index-Cp6-x6RX.js","assets/karteikarten-o6mezrj1.js","assets/kopfmenue-D9bviVdZ.js","assets/leer-Bgwvbnhm.css","assets/leer-IoOoWS6s.js","assets/lernen-CEmPx-zk.js","assets/lernen-GhKk3vBy.css","assets/lerntag-C_YlFCqS.js","assets/lernzettel-DWS3oXsg.js","assets/mehr-NJZvJlux.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-eZLcgxIe.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-C0grevmJ.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-TK9AC-bF.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DFZwtipE.js","assets/mitschrift-mappe-DDqQBF_h.js","assets/mitschrift-spur-Q8DYKYMr.js","assets/mitschriften-C6jfaBxW.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-C1U63IAj.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-CAC89H9r.js","assets/schreibtisch-BJJhHpx8.js","assets/statistik-B22bC6qr.css","assets/statistik-DuSv5kQm.js","assets/suche-Dkho9Nmv.js","assets/taeglich--JO5k6N9.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CDMsOHUe.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-sBSUwvwj.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-BrTeXMa-.js","assets/vision-AlqppYi8.css","assets/vision-DK8RzR0n.js","assets/wischen-mI-fxOTU.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-4d51be3ffb02
const VERSION = "atlas-4d51be3ffb02";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-CFiAHdwO.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-ChJS3z4E.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-Dfp6HYEn.js","assets/einfuehrung-Cd4Fz7OC.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-D7gVoml3.js","assets/folio-karte-C_bq2aI3.js","assets/folio-seite-D6x7nNyM.js","assets/gipfel-HHDuAzyM.js","assets/gipfel-qcQxwjGc.css","assets/heute-BhL7peo1.css","assets/heute-CK8W_omc.js","assets/heute-extras-CnwI7Xoq.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-BHB399hC.css","assets/index-DqdaZzDp.js","assets/karteikarten-CN9Gchyg.js","assets/kopfmenue-IxZk9oLz.js","assets/leer-Bgwvbnhm.css","assets/leer-Dy9F26cW.js","assets/lernen-CtDAbEVk.js","assets/lernen-GhKk3vBy.css","assets/lerntag-DEjMnlCY.js","assets/lernzettel-CCP2QqlQ.js","assets/mehr-b90iSouT.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-FDatj6jd.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DHgpkZEc.js","assets/mitschrift-buchdialog-CSo7XJXr.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CeZrKY0y.js","assets/mitschrift-mappe-C93l4h1T.js","assets/mitschrift-spur-DMnlchve.js","assets/mitschriften-Q7uV0f6a.css","assets/mitschriften-bOj97ZQM.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-B4WLC8GI.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-DZgCLUe7.js","assets/statistik-B22bC6qr.css","assets/statistik-D4WpgQbk.js","assets/suche-NvtA1bpF.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CYyL9k4N.js","assets/taeglich-LGiollyg.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CQA3S7-N.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-6ECL0JVY.js","assets/uebersichten-B6JN1cM8.css","assets/vision-AlqppYi8.css","assets/vision-BlTfpIbj.js","assets/wischen-CKSido1B.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

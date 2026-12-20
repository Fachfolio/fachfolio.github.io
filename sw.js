// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-a0c1a1236604
const VERSION = "atlas-a0c1a1236604";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-CH6ok-ih.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-DzxsTsIf.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-m4yczBZA.js","assets/einfuehrung-49F-HW7S.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-DUotM4t7.js","assets/folio-karte-DlzG8QCF.js","assets/folio-seite-Ur_sOJYt.js","assets/gipfel-HHDuAzyM.js","assets/gipfel-qcQxwjGc.css","assets/heute-BIV52g-d.js","assets/heute-BhL7peo1.css","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-sqIpObVL.js","assets/hinweis-CCDNliSB.js","assets/index-B9EIqngS.js","assets/index-BHB399hC.css","assets/karteikarten-B30AVEfG.js","assets/kopfmenue-B0LjJCmd.js","assets/leer-BPZ6vheE.js","assets/leer-Bgwvbnhm.css","assets/lernen-CfSQawyk.js","assets/lernen-GhKk3vBy.css","assets/lerntag-7wSTYyzf.js","assets/lernzettel-DzC9dDvE.js","assets/mehr-D0tuieM2.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DazFsyK3.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DRh-OaNg.js","assets/mitschrift-buchdialog-DbN3MHtV.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-PiJhfqlW.js","assets/mitschrift-mappe-wE968_y_.js","assets/mitschrift-spur-DXbN_L8u.js","assets/mitschriften-FU1fxD9G.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-DmbNYfHN.js","assets/rechner-BQAdEkpB.css","assets/rechner-CgS4TW8Q.js","assets/statistik-B22bC6qr.css","assets/statistik-DcuP7qwA.js","assets/suche-D_SQ0Drf.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Bq-ZfRU5.js","assets/taeglich-DmYl7NEr.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CGxxT_F1.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-ncYiQG7F.js","assets/vision-AlqppYi8.css","assets/vision-BT-_0BRO.js","assets/wischen-BzCtCh7z.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

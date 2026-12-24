// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-85b3348f229d
const VERSION = "atlas-85b3348f229d";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-Dep_0UGt.js","assets/bewegung-seite-DCu4Yb8O.js","assets/bilddatei-CFWLbAsx.js","assets/faecher-18vRh4ic.js","assets/faecher-BOrrZph5.js","assets/gipfel-BklT6v8w.css","assets/gipfel-DCYvcGTu.js","assets/ich-CupDsazK.js","assets/ics-ablegen-C7MaWFQh.js","assets/index-C06aYrwx.js","assets/index-CRlsBoc0.css","assets/karteikarten-K-L4RBDL.js","assets/kopfmenue-Dr4PjE1C.js","assets/leer-Bgwvbnhm.css","assets/leer-Bzvgjo9L.js","assets/lernen-BZhxNNLL.js","assets/lernen-BqwznogH.js","assets/lernen-COTJPRnQ.css","assets/lernzettel-DCBWlMsQ.js","assets/mehr-D_xFuQ_v.js","assets/mindmap-editor-mABfTpuD.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BVfG0clc.js","assets/mindmaps-CYmJ54uZ.css","assets/mitschrift-buchdialog-gCaou9fY.js","assets/mitschrift-editor-BkkeIijp.css","assets/mitschrift-editor-C1SlsATC.js","assets/mitschrift-mappe-Dj4iIJ0t.js","assets/mitschrift-spur-BP7WfV9M.js","assets/mitschriften-CPkgHcBL.js","assets/mitschriften-Dv8TcT9_.css","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-CVb7QHbe.js","assets/pdf-D4GgfvvP.js","assets/planen-BNyO6aL2.js","assets/planen-CnI8SL_v.css","assets/rechner-6uZHfHyz.js","assets/rechner-DC5lWoTp.css","assets/reiter-6nETZqhu.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-Dg6e33eo.js","assets/statistik-B_UYRxIU.js","assets/statistik-DafyeTvy.css","assets/stelle-1cqG_exf.js","assets/suche-Do4FZYgv.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-B6tNNWcx.js","assets/tagebuch-BGmYa26x.css","assets/tagebuch-BhvVbh2w.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-CmTn7iSB.js","assets/vision-cH7IXAbj.css","assets/vision-mMR5RPcn.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

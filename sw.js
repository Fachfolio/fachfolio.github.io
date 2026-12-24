// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-a8c8751861ee
const VERSION = "atlas-a8c8751861ee";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-1MZtaDKB.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-DrXjEKSN.js","assets/bilddatei-CFWLbAsx.js","assets/faecher-BOrrZph5.js","assets/faecher-CVfeo-93.js","assets/gipfel-BklT6v8w.css","assets/gipfel-DCYvcGTu.js","assets/ich-DA39ft4A.js","assets/ics-ablegen-2XgSfC84.js","assets/index-DCGUOurX.js","assets/index-DcONg6JT.css","assets/karteikarten-BSdHsBU6.js","assets/kopfmenue-9TE4jjse.js","assets/leer-Bgwvbnhm.css","assets/leer-DriQ0hnb.js","assets/lernen-Bu18gYHI.js","assets/lernen-COTJPRnQ.css","assets/lernen-IfEBI8ig.js","assets/lernzettel-BHUHBjCk.js","assets/mehr-BVMmUQLh.js","assets/mindmap-editor-BBAWTY9w.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-Br_ZvMp6.js","assets/mindmaps-CYmJ54uZ.css","assets/mitschrift-buchdialog-CPMgz8ow.js","assets/mitschrift-editor-BkkeIijp.css","assets/mitschrift-editor-DoTeTHCc.js","assets/mitschrift-mappe-BMjWx1o7.js","assets/mitschrift-spur-Dd_AMuVa.js","assets/mitschriften-ChJOoP7O.js","assets/mitschriften-Dv8TcT9_.css","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-Do0YabYz.js","assets/pdf-D4GgfvvP.js","assets/planen-9NgyQNeV.js","assets/planen-CnI8SL_v.css","assets/rechner-DC5lWoTp.css","assets/rechner-kQoPjlf7.js","assets/reiter-DmVCC49B.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibtisch-D53-upPI.js","assets/schreibtisch-DGQBRNG-.css","assets/statistik-C2tQ_VRw.js","assets/statistik-DafyeTvy.css","assets/stelle-XETs5caX.js","assets/suche-Bmm4kFIn.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-BBomThQ5.js","assets/tagebuch-BGmYa26x.css","assets/tagebuch-BVAT_DmN.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-BO2cXEpO.js","assets/vision-C-43Ry1F.js","assets/vision-cH7IXAbj.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

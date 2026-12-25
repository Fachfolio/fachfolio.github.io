// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-062f0beb28a4
const VERSION = "atlas-062f0beb28a4";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-ChBxJXme.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-Du7imUkd.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-ClTdKTBK.js","assets/faecher-BOrrZph5.js","assets/faecher-CfH79OkR.js","assets/gipfel-21VaHFpV.js","assets/gipfel-DGc1_u2Z.css","assets/ich-xUSmHp2j.js","assets/ics-ablegen-CQShfkNK.js","assets/index-Dj0h6SZ3.css","assets/index-sST2YU0t.js","assets/karteikarten-CbpDcARN.js","assets/kopfmenue-Cd-nO8Ci.js","assets/leer-BT-FBuWd.js","assets/leer-Bgwvbnhm.css","assets/lernen-BXx40Wz9.js","assets/lernen-CKk1ewyA.js","assets/lernen-COTJPRnQ.css","assets/lernzettel-j6sB9hCt.js","assets/mehr-BN31dMoD.js","assets/mindmap-editor-CgdV9zxz.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-C4F5naLb.js","assets/mitschrift-buchdialog-dWWZQDFe.js","assets/mitschrift-editor-BkkeIijp.css","assets/mitschrift-editor-Bn5jHqrq.js","assets/mitschrift-mappe-DuTJ-P-s.js","assets/mitschrift-spur-7DqkIZ5f.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-DKPzcSKq.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-N8s2DyBz.js","assets/pdf-D4GgfvvP.js","assets/planen-5f-bK9Jw.css","assets/planen-DJk48rGZ.js","assets/rechner-DC5lWoTp.css","assets/rechner-DO9TkS6e.js","assets/reiter-BhTTJchh.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibtisch-CJaqlxOt.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-BwP_XpBn.css","assets/seite-DgR1L1Gs.js","assets/statistik-B89BKMKb.js","assets/statistik-DafyeTvy.css","assets/stelle-7gJMVr8g.js","assets/suche-C5CC_VOc.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-BcNYjpBR.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-D0BvROP1.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-CdipwAJz.js","assets/vision-CJ4Mr5nY.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-96466efa8021
const VERSION = "atlas-96466efa8021";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-cjm6Tb9K.js","assets/bewegung-seite-BNL1q5ky.js","assets/bilddatei-CFWLbAsx.js","assets/faecher-BOrrZph5.js","assets/faecher-hx6T0xvu.js","assets/gipfel-CMaMH1If.css","assets/gipfel-Cmv1Lwcy.js","assets/ich-OUMpCu__.js","assets/ics-ablegen-ClEHLK7G.js","assets/index-CRlsBoc0.css","assets/index-DmYqjpqL.js","assets/karteikarten-CQtyW5ob.js","assets/kopfmenue-C1Zq-3RO.js","assets/leer-Bgwvbnhm.css","assets/leer-DiqH5DNy.js","assets/lernen-C4SD8eCR.js","assets/lernen-COTJPRnQ.css","assets/lernen-CrH2eQmh.js","assets/lernzettel-CxcHWP7_.js","assets/mehr-ootxwzGJ.js","assets/mindmap-editor-DO-z-Ys7.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-CYmJ54uZ.css","assets/mindmaps-Dr2zaN1o.js","assets/mitschrift-buchdialog-DDaLP3bg.js","assets/mitschrift-editor-BkkeIijp.css","assets/mitschrift-editor-C4gDpZTv.js","assets/mitschrift-mappe-CksXyPwf.js","assets/mitschrift-spur-DJWcGcZ3.js","assets/mitschriften-BvKs_i0Z.js","assets/mitschriften-Dv8TcT9_.css","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-BG_d6z93.js","assets/pdf-D4GgfvvP.js","assets/planen-CnI8SL_v.css","assets/planen-D-apT2C6.js","assets/rechner-CoYQQMCy.js","assets/rechner-DC5lWoTp.css","assets/reiter-D1xcJUPo.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-DUB6Qq0O.js","assets/statistik-Bug9nFtQ.js","assets/statistik-DafyeTvy.css","assets/stelle-fjot1NGP.js","assets/suche-DcbMuT7A.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-caKMBlWP.js","assets/tagebuch-BGmYa26x.css","assets/tagebuch-CfA9HRRX.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-Rb6Ez7bB.js","assets/vision-B37G9PPg.js","assets/vision-cH7IXAbj.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

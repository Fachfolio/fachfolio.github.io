// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-196376a1b405
const VERSION = "atlas-196376a1b405";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-DdsDhDpu.js","assets/bewegung-seite-DchNT_qC.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-DpjanL0o.js","assets/faecher-BOrrZph5.js","assets/faecher-D0th2k9C.js","assets/gipfel-B-JHXH9C.css","assets/gipfel-CPegK88E.js","assets/ich-CQIlIrYA.js","assets/ics-ablegen-BPd84i8H.js","assets/index-BI4Wl7W5.js","assets/index-CDCcfxmm.css","assets/karteikarten-3p-FW-j2.js","assets/kopfmenue-CjXnxRAe.js","assets/leer-Bgwvbnhm.css","assets/leer-BmHxazZh.js","assets/leer-DHGKYo8z.css","assets/leer-X_U4u1ZZ.js","assets/lernen-BxPL6MQM.js","assets/lernen-COTJPRnQ.css","assets/lernen-D1eQ9-iK.js","assets/lernzettel-keA8DMsA.js","assets/mehr-BPT7KILE.js","assets/mindmap-editor-BB7fRdVu.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-CECwzvZN.js","assets/mitschrift-buchdialog-BIB-HfZ-.js","assets/mitschrift-editor-BHCJ2M3A.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-mappe-DrV2rzJ6.js","assets/mitschrift-spur-DoYeQfEt.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-CzWmweZz.js","assets/monat-CkKG6olC.css","assets/monat-DsIgZiwt.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-BIHKjMa-.js","assets/pdf-D4GgfvvP.js","assets/planen-BIi3pleo.js","assets/planen-Dovo4BsU.css","assets/rechner-C7hOmEx5.js","assets/rechner-DC5lWoTp.css","assets/reiter-BrcUX3mr.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-CdL-Q6MV.js","assets/schreibtisch-B5nHKFoU.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-BgOSNJFh.js","assets/seite-dHnXzoiG.css","assets/startfilm-FGTH7BE5.js","assets/statistik-D2Q19i57.js","assets/statistik-DafyeTvy.css","assets/stelle-DF2DT1VC.js","assets/suche-BaPhgaKr.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-CLysO4l6.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-CthbYb7V.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-DOisXPkj.js","assets/vision-BF3w1-6j.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

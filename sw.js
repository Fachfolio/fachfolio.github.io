// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-88944135af59
const VERSION = "atlas-88944135af59";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-Bgf_yNca.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-B88P_H0I.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-Cgr0sL0X.js","assets/faecher-BOrrZph5.js","assets/faecher-DkNzEKvT.js","assets/gipfel-B-JHXH9C.css","assets/gipfel-CPegK88E.js","assets/ich-CN-qErbz.js","assets/ics-ablegen-D5n4yb-x.js","assets/index-Cl870B97.js","assets/index-DvMQwkqn.css","assets/karteikarten-CV5NZjIh.js","assets/kopfmenue-ChkowZtH.js","assets/leer-Bgwvbnhm.css","assets/leer-Chh9iPmV.js","assets/leer-DHGKYo8z.css","assets/leer-f7TFe757.js","assets/lernen-BgP1C8NC.js","assets/lernen-COTJPRnQ.css","assets/lernen-CsRN0xLJ.js","assets/lernzettel-DdlWNzTp.js","assets/mehr-koC-bem6.js","assets/mindmap-editor-U_lwE0mt.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-CKpXyPZp.js","assets/mitschrift-buchdialog-BclcFcQ2.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-editor-WVhlE6aK.js","assets/mitschrift-mappe-BAZ-KgsN.js","assets/mitschrift-spur-wE0yJD-p.js","assets/mitschriften-C1EQLijc.js","assets/mitschriften-CO_mRAIP.css","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-P8rflRud.js","assets/pdf-D4GgfvvP.js","assets/planen-D2NN1wYs.js","assets/planen-Dovo4BsU.css","assets/rechner-BBlkAoMS.js","assets/rechner-DC5lWoTp.css","assets/reiter-BAyeWyDv.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-DpRM4JiX.js","assets/schreibtisch-D92DLqzj.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-dHnXzoiG.css","assets/seite-mJbdgG1Y.js","assets/startfilm-BSPvIG4l.js","assets/statistik-BFBhMbiL.js","assets/statistik-DafyeTvy.css","assets/stelle-HbqvlEVn.js","assets/suche-DDfkhW-u.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-BpxGrxqc.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-lf1AV5w-.js","assets/textseite-hWVRjM8R.js","assets/vision-Cdhu9v4l.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-a733048d1ffa
const VERSION = "atlas-a733048d1ffa";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-CDIplDic.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-CcsuGzQU.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-BXezZhVI.js","assets/faecher-BOrrZph5.js","assets/faecher-BUZacAnB.js","assets/gipfel-21VaHFpV.js","assets/gipfel-DGc1_u2Z.css","assets/ich-B6git5th.js","assets/ics-ablegen-CD16jv5T.js","assets/index-aqzHq5TP.js","assets/index-kH8WVq18.css","assets/karteikarten-Bb_j2Oe6.js","assets/kopfmenue-CuGFZPsz.js","assets/leer-Bgwvbnhm.css","assets/leer-CCpEBkAD.js","assets/leer-DHGKYo8z.css","assets/leer-Rs-Gtmxs.js","assets/lernen-B92eit_v.js","assets/lernen-COTJPRnQ.css","assets/lernen-DEUrXyoJ.js","assets/lernzettel-BMVYCTKm.js","assets/mehr-ctWL0Ro1.js","assets/mindmap-editor-CdPfNfCV.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-Q9HHOS_-.js","assets/mitschrift-buchdialog-CCnI3whk.js","assets/mitschrift-editor-D7w0DSx5.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-mappe-BxqjgZ-w.js","assets/mitschrift-spur-DJ2yvhIC.js","assets/mitschriften-CK7aLmG3.js","assets/mitschriften-CO_mRAIP.css","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-Da22nw8o.js","assets/pdf-D4GgfvvP.js","assets/planen-Dovo4BsU.css","assets/planen-NLK7ioWR.js","assets/rechner-BDDAAKAV.js","assets/rechner-DC5lWoTp.css","assets/reiter-DluzsCun.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-B1U7oCWJ.js","assets/schreibtisch-692MfPaM.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-BwP_XpBn.css","assets/seite-RXa22qMx.js","assets/statistik-CVwAxIzA.js","assets/statistik-DafyeTvy.css","assets/stelle-D45UzIc8.js","assets/suche-CbVcqNll.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-CYpSNkcm.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-CgaYw7ab.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-DlPJbBH-.js","assets/vision-lNohanLn.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

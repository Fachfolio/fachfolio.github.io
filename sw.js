// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ba7da0c6724e
const VERSION = "atlas-ba7da0c6724e";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B2YjvSUl.js","assets/abitur-B3oVkCcE.css","assets/ausschnitt-BVA252y9.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-D5wpkSTX.js","assets/code-Dt7LPRWN.js","assets/en-C56f_cYN.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-CEoA08c1.js","assets/gipfel-gEp8Lq7j.js","assets/held-BmWQSQIN.js","assets/ich-BDVoi790.js","assets/ich-Bw5DyUxb.css","assets/ics-ablegen-CU0kF1P0.js","assets/index-DiDtyc5z.css","assets/index-cP6bvPVK.js","assets/karteikarten-6dOSTd0z.js","assets/konto-oELbfW93.js","assets/leer-BNPVdOy8.js","assets/leer-CdnVSjL6.css","assets/leer-gZguyC2S.js","assets/leer-vgvg8Mh5.css","assets/lernen-CeMYBOO4.css","assets/lernen-Dhr47G5H.js","assets/lernen-P9G_siTN.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-C8k9EL8h.js","assets/mehr-CFypXWz0.js","assets/mehr-Co37X--v.css","assets/mindmap-editor-DDNkT9AD.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-f19ZPYWB.js","assets/mindmaps-sHK8V3RL.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-buchdialog-DbGRPyqh.js","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-CcheVjoQ.js","assets/mitschrift-mappe-NTKhuxJZ.js","assets/mitschrift-spur-C9Q_QxVb.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-XrMOIB59.js","assets/monat-D6yjRhoW.js","assets/monat-Vbyge1-k.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-BdvfHzJk.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-BAkAVY4D.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/pdf-DmdQBNyv.js","assets/plan-Cx2X9p10.js","assets/planen-BPwQqpqt.js","assets/planen-DpaDpmSk.css","assets/rechner--Vvr1JVJ.css","assets/rechner-6OJ0krq3.js","assets/rechner-CIADjeVo.js","assets/reiter-BNiCL3Nw.css","assets/reiter-Cn4fdPH5.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-BZwoNXqk.js","assets/schreibfeld-BZnEdM7H.js","assets/schreibtisch-B1rfZsuA.js","assets/schreibtisch-CBwn1lwW.css","assets/seite-kXBKVx3m.js","assets/seiten-DRzNrf4P.css","assets/startfilm-BHyM1Cba.js","assets/stelle-CEASzqPH.js","assets/stundenplan-CQTwy-4v.js","assets/stundenplan-DLNSMlmG.css","assets/suche-Cc4YE7ZN.css","assets/suche-DZ4A6XHi.js","assets/taeglich-BjI7RTx6.js","assets/taeglich-C0kXdDIL.css","assets/textseite-f-ItAvFj.js","assets/tippen-ia-dijFn.js","assets/uebergang-DTMzOwa4.js","assets/vision-C5i_QAEW.css","assets/vision-DHKGdvxC.js","assets/wischen-C08tzi2g.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

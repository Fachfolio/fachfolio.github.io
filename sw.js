// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-201c17e0da45
const VERSION = "atlas-201c17e0da45";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-lPcuATy-.js","assets/bewegung-seite-D1PGEcIr.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-CSypNGwD.js","assets/faecher-AsgBpb0o.js","assets/faecher-BOrrZph5.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/ich-BiKOLTCj.js","assets/ics-ablegen-B-VpXPxa.js","assets/index-DsQ_G52e.js","assets/index-TXQrtc57.css","assets/karteikarten-ChQ2Z5cs.js","assets/leer-BTkNcV-9.js","assets/leer-Bgwvbnhm.css","assets/leer-Cu6Huhvj.js","assets/leer-D7_clslB.css","assets/lernen-BbDxSwbq.js","assets/lernen-COTJPRnQ.css","assets/lernen-DR796ron.js","assets/lernzettel-3rVoxb1h.js","assets/mehr-DbZL1zYF.js","assets/mindmap-editor-_SkTa3pS.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-COWXGpJd.js","assets/mitschrift-buchdialog-D5H_187X.js","assets/mitschrift-editor-BYEEWld4.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-oiEziG7T.js","assets/mitschrift-spur-3iejfNwC.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-gkVFequB.js","assets/monat-DMeLyz8f.css","assets/monat-jxjZJNxy.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-CcMQ3Ok1.js","assets/pdf-D4GgfvvP.js","assets/planen-DiXJZzn6.js","assets/planen-Dovo4BsU.css","assets/rechner-DC5lWoTp.css","assets/rechner-mDnSdAJa.js","assets/reiter-BQN4gHAX.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-B-_yQNtO.js","assets/schreibtisch-BCET2SLl.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-CDUmYdYb.js","assets/seite-dHnXzoiG.css","assets/startfilm-wU97RYDu.js","assets/statistik-DafyeTvy.css","assets/statistik-DcxRpwfX.js","assets/stelle-BJqEfpLg.js","assets/suche-RzncBFSC.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-DUaseEiS.js","assets/textseite-CqqHt0A1.js","assets/vision-TEeNh-4n.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

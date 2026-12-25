// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-3b9ce32d6d83
const VERSION = "atlas-3b9ce32d6d83";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-BXhWpq-4.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-wUsc0Df2.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-BbdayvcJ.js","assets/faecher-BOrrZph5.js","assets/faecher-b9c6XrX5.js","assets/gipfel-B-JHXH9C.css","assets/gipfel-CPegK88E.js","assets/ich-n2W0vZ9a.js","assets/ics-ablegen-xtgu5YIX.js","assets/index-29F7OuIf.js","assets/index-q2ctVIZ2.css","assets/karteikarten-BZX4lwDp.js","assets/kopfmenue-CI9w9ivc.js","assets/leer-B5ZB781l.js","assets/leer-Bgwvbnhm.css","assets/leer-Cbw86iod.js","assets/leer-DHGKYo8z.css","assets/lernen-COTJPRnQ.css","assets/lernen-DOmRWWrQ.js","assets/lernen-Te9zmVDe.js","assets/lernzettel-CZV6JflI.js","assets/mehr-COvZJiMh.js","assets/mindmap-editor-D2vf45jR.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-GcWtmMVl.js","assets/mitschrift-buchdialog-BYhsSKvR.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-editor-GJgQ4JcS.js","assets/mitschrift-mappe-BlDCMLSO.js","assets/mitschrift-spur-BK1-UucD.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-DFgHoL3T.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-DtqZOn68.js","assets/pdf-D4GgfvvP.js","assets/planen-ByLsJobL.js","assets/planen-Dovo4BsU.css","assets/rechner-DC5lWoTp.css","assets/rechner-oNcOpUEt.js","assets/reiter-D1N_54VJ.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-CN2d2c6e.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-DxBiMujI.js","assets/seite-BcXcfx2r.js","assets/seite-dHnXzoiG.css","assets/startfilm-BOg3SdJF.js","assets/statistik-CfdB92CA.js","assets/statistik-DafyeTvy.css","assets/stelle-Dxf6-az5.js","assets/suche-COnG8VTi.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-ztzxjJia.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-CBmdKwUH.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-_1P_IGg9.js","assets/vision-CtqrWap9.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-9b48293470ea
const VERSION = "atlas-9b48293470ea";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-BNmYs5fN.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-Dr3x-qzd.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-j6Q8vSic.js","assets/code-Dt7LPRWN.js","assets/en-ClIouwSz.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-CUZHRsm2.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/ich-D6qnFfJ1.js","assets/ics-ablegen-Bnsvx3WG.js","assets/index-D5KzwJjf.js","assets/index-DrXeIIM4.css","assets/karteikarten-BOFlN23T.js","assets/konto-BjnWQxrl.js","assets/leer-BfhVGtBU.js","assets/leer-Bgwvbnhm.css","assets/leer-D7_clslB.css","assets/leer-vriw3fuz.js","assets/lernen-BThzNwz-.js","assets/lernen-COTJPRnQ.css","assets/lernen-DMl7z5j3.js","assets/lernen-DbEtf2do.js","assets/lernzettel-CxnLt7fa.js","assets/mehr-C7thQXAK.js","assets/mindmap-editor-CIpK6TxY.js","assets/mindmaps-BNRrIgG8.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-C7Ggxe4t.js","assets/mitschrift-buchdialog-CA72HVYX.js","assets/mitschrift-editor-BrrVhNvf.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-DxZ08aY0.js","assets/mitschrift-spur-BA8bt_78.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-rMsDXo5I.js","assets/mitschriften-ySU7AnVd.js","assets/monat-DMeLyz8f.css","assets/monat-Dn0H5mNb.js","assets/muster-Cq2IOlNY.js","assets/nachschlagen-87x9tcWq.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-ChspVP8q.js","assets/oberflaeche-BZQYJKYN.js","assets/pdf-DBjefh3e.js","assets/plan-Cx2X9p10.js","assets/planen-Dovo4BsU.css","assets/planen-urDPH0x9.js","assets/rechner-CfhAfSeT.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/reiter-DGJDt1Ko.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-BbaqGucO.js","assets/schreibfeld-Bqlml-Lq.js","assets/schreibtisch-BYhxH8tr.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-DZRI9V9T.js","assets/seite-dHnXzoiG.css","assets/startfilm-h3qZ_xce.js","assets/statistik-CBhl_l8k.js","assets/statistik-DafyeTvy.css","assets/stelle-Cs_D7s-1.js","assets/suche-tOI6TuzQ.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-BpEDqLZd.js","assets/textseite-BF59oHgR.js","assets/vision-NW7K6tCA.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

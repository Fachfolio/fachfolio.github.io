// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-e0b80ec73021
const VERSION = "atlas-e0b80ec73021";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-DfU5yJq_.js","assets/ausschnitt-BIp_STtF.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-C2h3685T.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-DUv4XOUQ.js","assets/code-Dt7LPRWN.js","assets/en-3fl3FB4M.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-DX260Kzi.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/ich-Bz19RMev.js","assets/ics-ablegen-CeYVrRyw.js","assets/index-BBnPHTJ7.css","assets/index-BUJ2KRxE.js","assets/karteikarten-shLPF4RB.js","assets/konto-BjnWQxrl.js","assets/leer-BNIACXkL.js","assets/leer-Bgwvbnhm.css","assets/leer-C-1jNP3n.js","assets/leer-D7_clslB.css","assets/lernen-BlMsebeF.js","assets/lernen-COTJPRnQ.css","assets/lernen-DMl7z5j3.js","assets/lernen-DhnRxXam.js","assets/lernzettel-CLZuq5jc.js","assets/mehr-BzNXVh3y.js","assets/mindmap-editor-D4Q_RKbG.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-CLx3tDW4.js","assets/mindmaps-lzfMLyyd.js","assets/mitschrift-buchdialog-YtmdSg_f.js","assets/mitschrift-editor-CxSb5dfh.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-CFvVFA-V.js","assets/mitschrift-spur-DW7EPx-g.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-CzXUYU8O.js","assets/mitschriften-rMsDXo5I.js","assets/monat-DMeLyz8f.css","assets/monat-DNFXT81u.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-RVDxQhgL.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-BUR3vchg.js","assets/oberflaeche-BNUNPRBV.js","assets/pdf-Bbs2NCM3.js","assets/plan-Cx2X9p10.js","assets/planen-DXte9oXL.js","assets/planen-Dovo4BsU.css","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/rechner-DuPkZLLp.js","assets/reiter-Dg8Evy_t.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-DIIAAQZv.js","assets/schreibfeld-DPCtuTbZ.js","assets/schreibtisch-BqrivMGd.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-DU2D-bF5.js","assets/seite-dHnXzoiG.css","assets/startfilm-CuA7kEiQ.js","assets/statistik-DafyeTvy.css","assets/statistik-DiJKjpHo.js","assets/stelle-BNpo4gHU.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-CM_WuhN_.js","assets/suche-VuThTtN3.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-DmsfLPVB.js","assets/textseite-KjUi72UD.js","assets/vision-DIO0zReR.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

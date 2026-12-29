// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-008e5106e299
const VERSION = "atlas-008e5106e299";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-BpW1orMs.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-GLnrHkku.js","assets/bewegung-seite-CTu6fc50.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-GpmnPCnt.js","assets/code-Dt7LPRWN.js","assets/en-D7BW36Jc.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-_ScH77bv.js","assets/gipfel-DqEr8vqj.css","assets/gipfel-ZtpBgXQD.js","assets/held-Br33NQy3.js","assets/held-CmSo3b3G.css","assets/ich-B__6WaPG.css","assets/ich-ouvHHH28.js","assets/ics-ablegen-DjshhYYa.js","assets/index-DF3xOB-0.css","assets/index-Il8i7Y0X.js","assets/karteikarten-Df_6WDIH.js","assets/konto-CDsfPRuv.js","assets/leer-D7_clslB.css","assets/leer-SvTbUFE9.js","assets/lernen-B6mWlSLc.js","assets/lernen-Be1B3sre.js","assets/lernen-COTJPRnQ.css","assets/lernen-CXmp3EFA.js","assets/lernzettel-B6bFkn-9.js","assets/mehr-DY5MY9nm.js","assets/mindmap-editor-Blmz_O6G.js","assets/mindmaps-Bm0W35_9.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-TMgEz0GA.js","assets/mitschrift-buchdialog-BUpit_ey.js","assets/mitschrift-editor-C3tcQ7le.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-D6G571ES.js","assets/mitschrift-spur-BSwnK-Lz.js","assets/mitschriften-C7crH6DW.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-rMsDXo5I.js","assets/monat-DMeLyz8f.css","assets/monat-DxlmM1BU.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-DeAQ0Klt.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-Cu-H6QbO.js","assets/notizen-X4pSDtBq.css","assets/oberflaeche-CyxNJbgq.js","assets/pdf-BYI4t7aj.js","assets/plan-Cx2X9p10.js","assets/planen-BghiFfim.css","assets/planen-DS_oQNWj.js","assets/rechner-Bm-_CmrQ.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/reiter-CzpQE-l3.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-CSLC1I1o.js","assets/schreibfeld-hL9eBUJw.js","assets/schreibtisch-B9LiZg6w.js","assets/schreibtisch-ZtknR7nU.css","assets/seite-B9JrZbU2.js","assets/seite-CPVSRcot.css","assets/startfilm-BsnEDxNw.js","assets/stelle-Ccux9BnQ.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-CsXIHmjQ.js","assets/suche-DOcA12zb.js","assets/taeglich-Bc_a-rqD.css","assets/taeglich-C6V0vKKq.js","assets/textseite-iJYiipzo.js","assets/uebergang-DMyfrm8a.js","assets/vision-36GgrX7M.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

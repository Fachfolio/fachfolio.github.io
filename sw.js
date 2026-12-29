// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-b75641c906ce
const VERSION = "atlas-b75641c906ce";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-CzppIPJ9.js","assets/ausschnitt-CnY6x3cJ.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-Df51SkCG.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-BbZI5hZ_.js","assets/code-Dt7LPRWN.js","assets/en-BTuW8mhW.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-E1NxitQx.js","assets/gipfel-BFXT-PSD.js","assets/gipfel-DHkenoQR.css","assets/held-CmSo3b3G.css","assets/held-DXmx3aGD.js","assets/ich-B__6WaPG.css","assets/ich-SCCnDgxj.js","assets/ics-ablegen-DfjPes-m.js","assets/index-CF-Q8Cgb.js","assets/index-DF3xOB-0.css","assets/karteikarten-DBNNQjjk.js","assets/konto-CDsfPRuv.js","assets/leer-B1ToWyxV.js","assets/leer-D7_clslB.css","assets/lernen-B6mWlSLc.js","assets/lernen-CHH_6Vz6.js","assets/lernen-COTJPRnQ.css","assets/lernen-DRZjMFtD.js","assets/lernzettel-Bq4_4LPr.js","assets/mehr-CHQvu-ZF.js","assets/mindmap-editor-tENCNqFD.js","assets/mindmaps-BZfSIGoT.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-CkNMbxo6.js","assets/mitschrift-buchdialog-BraXDWrP.js","assets/mitschrift-editor-BWftqpqG.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-nDT8K2yt.js","assets/mitschrift-spur-PR5a7rJj.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-Ccw45IAk.js","assets/mitschriften-rMsDXo5I.js","assets/monat-BrnvGXf6.js","assets/monat-DMeLyz8f.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-FMakTdgP.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-X4pSDtBq.css","assets/notizen-oAXp-LXJ.js","assets/oberflaeche-CyxNJbgq.js","assets/pdf-BG1AK97F.js","assets/plan-Cx2X9p10.js","assets/planen-BghiFfim.css","assets/planen-BnhCu_zH.js","assets/rechner-CDbqJsLU.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/reiter-Db32xOkv.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-CCqnsSjb.js","assets/schreibfeld-CHMwQB3v.js","assets/schreibtisch-CJjtoure.js","assets/schreibtisch-ZtknR7nU.css","assets/seite-Begf5mfs.js","assets/seite-CPVSRcot.css","assets/startfilm-CUK0m-lW.js","assets/stelle-ClhA7mfs.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-DUHEiah5.js","assets/suche-amwV0eiw.js","assets/taeglich-BKRhjAl-.js","assets/taeglich-Bc_a-rqD.css","assets/textseite-4HiiVyW6.js","assets/uebergang-DLrL6T_n.js","assets/vision-BEMOfY0a.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

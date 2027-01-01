// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-f37b2c3ee307
const VERSION = "atlas-f37b2c3ee307";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-CljeIluQ.js","assets/ausschnitt-6jpXYvZt.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-C8UlhQCX.js","assets/code-Dt7LPRWN.js","assets/en-BMChHEb5.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-_iqyQRvP.js","assets/gipfel-CqFr9n7-.js","assets/held-T32fMS9K.js","assets/ich-Bw5DyUxb.css","assets/ich-DLW_hwA6.js","assets/ics-ablegen-CEeCPkgn.js","assets/index-BY-rLlno.css","assets/index-DOLmqsID.js","assets/karteikarten-CHYNW48t.js","assets/konto-oELbfW93.js","assets/leer-CdnVSjL6.css","assets/leer-Dnj7qTS_.js","assets/leer-Mwfc9LNt.js","assets/leer-vgvg8Mh5.css","assets/lernen-CeMYBOO4.css","assets/lernen-DfiJnUjg.js","assets/lernen-qoa6HnuU.js","assets/lernen-wPzge_qg.js","assets/lernzettel-Ds0d-h4b.js","assets/mehr-CX1vA7-L.js","assets/mehr-Co37X--v.css","assets/mindmap-editor-75VLWRgO.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-BjKXbClj.js","assets/mindmaps-DsYPVnF5.js","assets/mitschrift-buchdialog-B69X3lrF.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-BQo9WnDM.js","assets/mitschrift-mappe-gRWW43ML.js","assets/mitschrift-spur-Bau5zVn4.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-CAeQohGv.js","assets/monat-DGE7WuUu.js","assets/monat-Vbyge1-k.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-DrvsWouB.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-8OJN_IQk.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-C9dkdyt5.js","assets/pdf-DupnppPu.js","assets/plan-Cx2X9p10.js","assets/planen-5omLjsDw.js","assets/planen-DpaDpmSk.css","assets/rechner--Vvr1JVJ.css","assets/rechner-8OJgdsSO.js","assets/rechner-CIADjeVo.js","assets/reiter-BNiCL3Nw.css","assets/reiter-Bzcu63X-.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-0QE7TzMM.js","assets/schreibfeld-ClxBmvEP.js","assets/schreibtisch-C9C8-1SQ.js","assets/schreibtisch-CBwn1lwW.css","assets/seite-BENu_Dfv.js","assets/seiten-BS6rn0cX.css","assets/startfilm-Ngg9gMIw.js","assets/stelle--waZ6tcQ.js","assets/stundenplan-BTWxGIob.js","assets/stundenplan-DLNSMlmG.css","assets/suche-B2ob0k33.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-C0kXdDIL.css","assets/taeglich-DB85KVn-.js","assets/textseite-CynUQv2_.js","assets/tippen-BBuTjRjY.js","assets/uebergang-CEsCG33w.js","assets/vision-C5i_QAEW.css","assets/vision-GSPKv7B8.js","assets/wischen-YgLhAznf.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-4296adaf0fc1
const VERSION = "atlas-4296adaf0fc1";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-B3yelocW.js","assets/ausschnitt-BDXtvvxw.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-DPz5EzXd.js","assets/code-Dt7LPRWN.js","assets/en-DbXl8qaQ.js","assets/faecher-2eNF_zHT.js","assets/faecher-BJOjvnO_.js","assets/faecher-BOrrZph5.js","assets/gipfel-CqFr9n7-.js","assets/held--oelwV5a.js","assets/ich-Bw5DyUxb.css","assets/ich-DTxgQ4r5.js","assets/ics-ablegen-BSVGXDyW.js","assets/index-DfuLsTij.css","assets/index-HV-uq5sC.js","assets/karteikarten-CTMJp6v2.js","assets/konto-oELbfW93.js","assets/leer-8pfPTCZF.js","assets/leer-BETuI9_Y.js","assets/leer-CdnVSjL6.css","assets/leer-vgvg8Mh5.css","assets/lernen-CeMYBOO4.css","assets/lernen-DDedhWZw.js","assets/lernen-DYPLg5uU.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-5gAFiGRl.js","assets/mehr-Co37X--v.css","assets/mehr-VeOa7P3G.js","assets/mindmap-editor-DSTFiBdB.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-DarQhwvL.js","assets/mindmaps-DmVQPp0T.js","assets/mitschrift-buchdialog-C8tMu7rR.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-Cwi9LSTQ.js","assets/mitschrift-mappe-CPaG2PMo.js","assets/mitschrift-spur-BOcDrSYz.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-DZ6i6tcm.js","assets/monat-DwcAfI1-.js","assets/monat-Vbyge1-k.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-Bf4bdnI_.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-ChsK3j1Y.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/pdf-B4H3MRcr.js","assets/plan-Cx2X9p10.js","assets/planen-DpaDpmSk.css","assets/planen-mrnCEDog.js","assets/rechner--Vvr1JVJ.css","assets/rechner-BBZSdMrw.js","assets/rechner-CIADjeVo.js","assets/reiter-BNiCL3Nw.css","assets/reiter-go_-qVST.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-BjuOO3RI.js","assets/schreibfeld-Bm3oqGOU.js","assets/schreibtisch-BwbEYsVQ.js","assets/schreibtisch-CBwn1lwW.css","assets/seite-Di7XE_-I.js","assets/seiten-BS6rn0cX.css","assets/startfilm-BusCtNbM.js","assets/stelle-BJ0st3D7.js","assets/stundenplan-Bp_J7Laf.js","assets/stundenplan-DLNSMlmG.css","assets/suche-CBqKw3jL.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-C0kXdDIL.css","assets/taeglich-DAy6zOZe.js","assets/textseite-DtLWZwTZ.js","assets/tippen-DXRZ-Zml.js","assets/uebergang-DSVcuKRD.js","assets/vision-C5i_QAEW.css","assets/vision-Cq-tK2j4.js","assets/wischen-BBZ7OqMt.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

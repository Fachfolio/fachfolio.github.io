// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d10571175d36
const VERSION = "atlas-d10571175d36";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-DPzkaZ48.js","assets/ausschnitt-D4nl1WQo.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-RZtzlQqp.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-Cv900zzy.js","assets/code-Dt7LPRWN.js","assets/en-BxgNPsI4.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-cL2GOVMa.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/held-BOeejBRj.js","assets/held-CmSo3b3G.css","assets/ich-Br3TxBwk.js","assets/ics-ablegen-Dciz40v_.js","assets/index-BK9XLCk1.css","assets/index-DRtlQjDS.js","assets/karteikarten-Ds1F3x_8.js","assets/konto-BjnWQxrl.js","assets/leer-D7_clslB.css","assets/leer-noUvnXEY.js","assets/lernen-CIpeh0R0.js","assets/lernen-COTJPRnQ.css","assets/lernen-DVKzPbo8.js","assets/lernen-kX8o33d6.js","assets/lernzettel-F7qn9HQD.js","assets/mehr-CPSgF8Vk.js","assets/mindmap-editor-CO-2XsQX.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-Jxp9COay.js","assets/mindmaps-dhHzPZK2.js","assets/mitschrift-buchdialog-Do4-ZUq4.js","assets/mitschrift-editor-BALywC4G.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-DTw9Pvza.js","assets/mitschrift-spur-CH7wkKjL.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-Dnemj2ks.js","assets/mitschriften-rMsDXo5I.js","assets/monat-DMeLyz8f.css","assets/monat-cEVMY5dc.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/nachschlagen-yDXpfN6f.js","assets/notizen-X4pSDtBq.css","assets/notizen-bI1NUwIs.js","assets/oberflaeche-BNUNPRBV.js","assets/pdf-BBCmnlgG.js","assets/plan-Cx2X9p10.js","assets/planen-BghiFfim.css","assets/planen-DACz9hCD.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/rechner-DngFDHAy.js","assets/reiter-DhH5mDlX.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-2-QvYuqx.js","assets/schreibfeld-BqeG22tP.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-Ec8tYREV.js","assets/seite-BTETc3EK.js","assets/seite-CPVSRcot.css","assets/startfilm-kv9aCEwg.js","assets/statistik-BAz41Sx_.js","assets/statistik-DafyeTvy.css","assets/stelle-BjkJKEXW.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-DqRm462h.js","assets/suche--bb_xiAH.js","assets/taeglich-BM3f2tcO.js","assets/taeglich-Bc_a-rqD.css","assets/textseite-D5LgFc8I.js","assets/uebergang-k23U3bfX.js","assets/vision-DMIZ-8i2.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

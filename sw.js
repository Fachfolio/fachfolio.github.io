// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-a5e27790ca56
const VERSION = "atlas-a5e27790ca56";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-CbkopFpP.js","assets/ausschnitt-CWcudFuL.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-BPpyXB_R.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-BA2x0Vpe.js","assets/code-Dt7LPRWN.js","assets/en-CAi4FSkp.js","assets/faecher-2eNF_zHT.js","assets/faecher-BHMuCCks.js","assets/faecher-BOrrZph5.js","assets/gipfel-DqEr8vqj.css","assets/gipfel-ZtpBgXQD.js","assets/held-BiWxil4c.js","assets/held-CmSo3b3G.css","assets/ich-B__6WaPG.css","assets/ich-C4d4H0wB.js","assets/ics-ablegen-Dnu6wTr4.js","assets/index-C0eWg1wx.css","assets/index-CDSMpzOw.js","assets/karteikarten-OBteEWeE.js","assets/konto-CDsfPRuv.js","assets/leer-CXZn2ZQ4.js","assets/leer-D7_clslB.css","assets/lernen-B6mWlSLc.js","assets/lernen-COTJPRnQ.css","assets/lernen-DEWX1zgd.js","assets/lernen-DuLiD3yB.js","assets/lernzettel-CjGnmO8c.js","assets/mehr-lqnYn_4B.js","assets/mindmap-editor-NYUURGpo.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-DUKGvda8.js","assets/mindmaps-DufHEMR-.js","assets/mitschrift-buchdialog-BOa9ViJF.js","assets/mitschrift-editor-CS-lVN1y.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-CqtpeTuP.js","assets/mitschrift-spur-OvW9jdkn.js","assets/mitschriften-BqIqODvN.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-rMsDXo5I.js","assets/monat-CUfSumMZ.js","assets/monat-DMeLyz8f.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-D__bwOjB.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-1-sxuwT2.js","assets/notizen-X4pSDtBq.css","assets/oberflaeche-CyxNJbgq.js","assets/pdf-DK3m0yQY.js","assets/plan-Cx2X9p10.js","assets/planen-BghiFfim.css","assets/planen-xFxGM0-2.js","assets/rechner-BkSlT0Tc.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/reiter-CHkvk2HP.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-DlmndQv5.js","assets/schreibfeld-BvwEBkNH.js","assets/schreibtisch-DrbpZbcF.js","assets/schreibtisch-ZtknR7nU.css","assets/seite-CPVSRcot.css","assets/seite-DObf__pu.js","assets/startfilm-DllZBWx5.js","assets/stelle-BwEIp_sn.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-DijjIimQ.js","assets/suche-CRJDlijK.js","assets/taeglich-Bc_a-rqD.css","assets/taeglich-DC_g42oz.js","assets/textseite-BHGK5g0O.js","assets/uebergang-21FtnAw-.js","assets/vision-m3PuXJ3n.css","assets/vision-zeISRD1G.js","assets/wischen-DuM047Qm.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

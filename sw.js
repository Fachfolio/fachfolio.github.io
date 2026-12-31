// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-2fa30d9c015c
const VERSION = "atlas-2fa30d9c015c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-DaENMOIC.js","assets/ausschnitt-CTVch5G9.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-BjuN4NSG.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-BwUPkDq8.js","assets/code-Dt7LPRWN.js","assets/en-BwNSXG1S.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-CDf6pclU.js","assets/gipfel-DqEr8vqj.css","assets/gipfel-ZtpBgXQD.js","assets/held-CmSo3b3G.css","assets/held-ZSXccLbL.js","assets/ich-BC9H5-GJ.js","assets/ich-B__6WaPG.css","assets/ics-ablegen-Dsq-1v_W.js","assets/index-CDsSLVGH.js","assets/index-fD13tBmC.css","assets/karteikarten-wzS-AyjZ.js","assets/konto-CDsfPRuv.js","assets/leer-CQpRPT2t.js","assets/leer-D7_clslB.css","assets/lernen-B6mWlSLc.js","assets/lernen-COTJPRnQ.css","assets/lernen-DzYCDXRN.js","assets/lernen-ygeiyOqw.js","assets/lernzettel-Bjnq0_lv.js","assets/mehr-CwlC32pw.js","assets/mindmap-editor-B7gr1-X0.js","assets/mindmaps-BArkJ62s.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-Ch2MyzG6.js","assets/mitschrift-buchdialog-Bh0msY00.js","assets/mitschrift-editor-CtB2WjMe.css","assets/mitschrift-editor-DIW5VA2p.js","assets/mitschrift-mappe-BQGyGiAj.js","assets/mitschrift-spur-Ba5xEBjc.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-JHv_-s_8.js","assets/mitschriften-a8eL9QtY.js","assets/monat-DMeLyz8f.css","assets/monat-DjkdofDL.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/nachschlagen-lUcGGCOB.js","assets/notizen-CFOYUh39.js","assets/notizen-X4pSDtBq.css","assets/oberflaeche-CyxNJbgq.js","assets/pdf-DTMY3Gk2.js","assets/plan-Cx2X9p10.js","assets/planen-BQ44O95Q.js","assets/planen-BghiFfim.css","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/rechner-exZyyTjE.js","assets/reiter-Bo40OCrd.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-BlkRQzmp.js","assets/schreibfeld-D1ochjao.js","assets/schreibtisch-DGV0J56x.js","assets/schreibtisch-ZtknR7nU.css","assets/seite-BlnJ1VGQ.js","assets/seite-CPVSRcot.css","assets/startfilm-DxanVXCz.js","assets/stelle-DrAQCD-n.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-Zc4Ey9Xo.js","assets/suche-aTiXuDil.js","assets/taeglich-Bc_a-rqD.css","assets/taeglich-DYNLxH-I.js","assets/textseite-BeFDj7sS.js","assets/uebergang-6wPG3pEZ.js","assets/vision-7uju0qZ9.js","assets/vision-m3PuXJ3n.css","assets/wischen-DF1-mQ9V.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

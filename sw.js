// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-967dad34716f
const VERSION = "atlas-967dad34716f";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-DIn4EnRg.js","assets/ausschnitt-CVhrDto3.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-ByCM4Uac.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-B-iPIe3z.js","assets/code-Dt7LPRWN.js","assets/en-BWGnqM8j.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-BlhDCfkM.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/held-CmSo3b3G.css","assets/held-a5T6PsB0.js","assets/ich-B__6WaPG.css","assets/ich-Bz-6ijeE.js","assets/ics-ablegen-c8MNBFzw.js","assets/index-CkRsSoAi.js","assets/index-DF3xOB-0.css","assets/karteikarten-BRABENTu.js","assets/konto-CDsfPRuv.js","assets/leer-D7_clslB.css","assets/leer-DrFJsDMx.js","assets/lernen-B115kC9W.js","assets/lernen-B6mWlSLc.js","assets/lernen-COTJPRnQ.css","assets/lernen-DAKAz-Ue.js","assets/lernzettel-CxJYgQ3L.js","assets/mehr-BUnxpx8W.js","assets/mindmap-editor-Dscj23-r.js","assets/mindmaps-BdnsrPVY.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-Cs-KcoC3.js","assets/mitschrift-buchdialog-Ck-gSvxs.js","assets/mitschrift-editor-Bbu3gJ84.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-DdM_PFgE.js","assets/mitschrift-spur-Bt9x5OPk.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-fous1o8O.js","assets/mitschriften-rMsDXo5I.js","assets/monat-DMeLyz8f.css","assets/monat-bw8hMwbH.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-CESgG0Co.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-IsaZSVkf.js","assets/notizen-X4pSDtBq.css","assets/oberflaeche-CyxNJbgq.js","assets/pdf-B2xh9JGD.js","assets/plan-Cx2X9p10.js","assets/planen-BghiFfim.css","assets/planen-XAkW1XEw.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/rechner-DZ3qMben.js","assets/reiter-XPCwbCv7.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-B1m7A6M0.js","assets/schreibfeld-TRbLIA5Z.js","assets/schreibtisch-BVoBBZyp.js","assets/schreibtisch-ZtknR7nU.css","assets/seite-CHCLQp8x.js","assets/seite-CPVSRcot.css","assets/startfilm-CaMgrorZ.js","assets/stelle-BiPKXElP.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-hxRQdmfc.js","assets/suche-DK9to6MN.js","assets/taeglich-Bc_a-rqD.css","assets/taeglich-TpnW2GQY.js","assets/textseite-D1svzu-G.js","assets/uebergang-CUClDhh0.js","assets/vision-BhHqLOdB.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

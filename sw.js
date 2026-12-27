// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-2cf5138011b9
const VERSION = "atlas-2cf5138011b9";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-Dv9YcMvq.js","assets/ausschnitt-CkzIjyDm.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-Cghad9wB.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-OVj3WHgi.js","assets/code-Dt7LPRWN.js","assets/en-BXTCLDFu.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-HC50PMPj.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/held-CmSo3b3G.css","assets/held-bqOkMTD0.js","assets/ich-DhlUxATW.js","assets/ics-ablegen-KCt7hfjG.js","assets/index-BK9XLCk1.css","assets/index-Dz__7p6i.js","assets/karteikarten-CcnNDkHJ.js","assets/konto-BjnWQxrl.js","assets/leer-D7_clslB.css","assets/leer-DiZNDSHv.js","assets/lernen-CH8BSs1U.js","assets/lernen-COTJPRnQ.css","assets/lernen-Par3Bfuq.js","assets/lernen-kX8o33d6.js","assets/lernzettel-hLgcgbGH.js","assets/mehr-CCe2lTaZ.js","assets/mindmap-editor-Ce1RUT6k.js","assets/mindmaps-BOuuQjB9.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-VQTA8qeU.js","assets/mitschrift-buchdialog-fytjlwhc.js","assets/mitschrift-editor-CsSM26Na.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-8_hK5y11.js","assets/mitschrift-spur-B5PTkUHR.js","assets/mitschriften-Bem9bTL8.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-rMsDXo5I.js","assets/monat-DMeLyz8f.css","assets/monat-tyXaH_7Q.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-BBS88hEx.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-BD-F_KPK.js","assets/notizen-X4pSDtBq.css","assets/oberflaeche-BNUNPRBV.js","assets/pdf-DHLWMt5h.js","assets/plan-Cx2X9p10.js","assets/planen-BghiFfim.css","assets/planen-mduWHZ5M.js","assets/rechner-B0eIkL56.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/reiter-PEzymjxD.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-BAQ3B8Oo.js","assets/schreibfeld-C4ZYh4rF.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-ubU611iM.js","assets/seite-B70rnx3v.js","assets/seite-CPVSRcot.css","assets/startfilm-C_zcoZjK.js","assets/statistik-Cuwcj5y1.js","assets/statistik-DafyeTvy.css","assets/stelle-B24bZApr.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-kd8cAv_6.js","assets/suche-DbkuzcDv.js","assets/taeglich-Bc_a-rqD.css","assets/taeglich-RCRGILyZ.js","assets/textseite-B-egAOwG.js","assets/uebergang-COmhmRmW.js","assets/vision-CEx1rV5X.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

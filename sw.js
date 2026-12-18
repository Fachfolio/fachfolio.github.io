// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-31e086599b92
const VERSION = "atlas-31e086599b92";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-C-vmsGRl.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DHgyAbXs.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DbSafUmM.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-CdEwajsR.js","assets/berg-karte-CaaXK4d0.js","assets/bewegung-seite-BZOgK-X6.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CKLq5VXY.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Cifw9eju.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-BwAZbzZI.js","assets/einfuehrung-DRsikePb.js","assets/erinnerungen-DX832iHT.js","assets/faecher-BOrrZph5.js","assets/freunde-BoqgdXAZ.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-KHMjSAJ5.js","assets/gipfel-CUvZJwRT.js","assets/gipfel-DeQcjELS.css","assets/heute-15tGRcz4.css","assets/heute-BdpY0BiJ.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-DWuYoSrm.js","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-DDkvSfH2.js","assets/kalender-CVfy-nDG.js","assets/karteikarten-xkkR6Im_.js","assets/leer-C6l7xYaX.css","assets/leer-Cp8_E-qz.js","assets/lernen-9eZbjx_F.js","assets/lernen-GhKk3vBy.css","assets/lerntag-Dg1HTyrp.js","assets/lernzettel-BD-_RWo7.js","assets/mehr-DvHqsdtt.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-D9TFl55N.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CdIFtJ7A.js","assets/mindmaps-DDvmISrV.js","assets/minime-DgQfMa_0.js","assets/mitschrift-buchdialog-rXKMmzxC.js","assets/mitschrift-editor-B7SLY0MU.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-C54XthvY.js","assets/mitschrift-spur-C9X8G4iq.js","assets/mitschriften-B5aYAGXF.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-CPhGs0OW.js","assets/planen-Cq30A9ij.css","assets/push-D2H3S9Sj.js","assets/rangliste-DrY7xxzj.js","assets/rechner-BQAdEkpB.css","assets/rechner-BXt-wmIv.js","assets/reiter-RFGJRqVP.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-BdKyXtM0.js","assets/statistik-B31ZMgDr.js","assets/suche-9PgIXXtv.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-C0UafnW0.js","assets/taeglich-MpFleUgi.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-Cewv-u_n.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-5z2DrfAS.js","assets/uebersichten-B6JN1cM8.css","assets/vision-AlqppYi8.css","assets/vision-BFYeATSc.js","assets/wandergruppe-B85Vm2Wz.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

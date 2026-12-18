// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-851733342cfa
const VERSION = "atlas-851733342cfa";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CyplSzFK.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-B04B5Yq-.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BuuPGz2a.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-D9B6K0JB.js","assets/berg-karte-BFFjpfBV.js","assets/bewegung-seite-DNXMrjn7.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CSPFLQKO.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-DN_H6YVI.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-jGDMIrMu.js","assets/einfuehrung-D5jvTpBf.js","assets/erinnerungen-DxEdeTQZ.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-rTqKpWdy.js","assets/gemeinsam-XGBnbug8.js","assets/gipfel-CUvZJwRT.js","assets/gipfel-DeQcjELS.css","assets/heute-15tGRcz4.css","assets/heute-Dn8C1g3T.js","assets/heute-extras-CSXdPZ6U.js","assets/heute-extras-DEl2Y9py.css","assets/hinweis-CCDNliSB.js","assets/index-BwVUhD9k.css","assets/index-CT3oR0iM.js","assets/kalender-DvXuDJyJ.js","assets/karteikarten-DMnPfLgg.js","assets/leer-C6l7xYaX.css","assets/leer-CKyVuBuO.js","assets/lernen-GhKk3vBy.css","assets/lernen-wHn6Cbn3.js","assets/lerntag-lvqoc-61.js","assets/lernzettel-kiQCflpM.js","assets/mehr-BmuRXGcl.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-D7TyFK6M.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DurgvRxM.js","assets/minime-DGU7y80S.js","assets/mitschrift-buchdialog-DhnlZPDe.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-DAWbr5Vc.js","assets/mitschrift-mappe-B6Twr-M7.js","assets/mitschrift-spur-BpaNmU09.js","assets/mitschriften-BSgJptQ-.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-EWv_-LnK.js","assets/push-D8poPn-W.js","assets/rangliste-ClQnu1Vc.js","assets/rechner-BQAdEkpB.css","assets/rechner-F7gLj0wA.js","assets/reiter-DPU__Hmb.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-xDjJi39z.js","assets/statistik-7xjiOW3t.js","assets/suche-DrCYqBVx.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BRuG-HI_.js","assets/taeglich-Dy9_gBrC.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-D91vINg0.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-BRGGReMq.js","assets/vision-AlqppYi8.css","assets/vision-W-FQIvz-.js","assets/wandergruppe-DJ1qar9V.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d1daf747b6f0
const VERSION = "atlas-d1daf747b6f0";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-ZeQvVrkC.js","assets/bewegung-seite-DzwVzHet.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-DKNBBlhx.js","assets/einfuehrung-D29qOLLx.js","assets/faecher-BOrrZph5.js","assets/folio-3d-CW25i-Em.js","assets/folio-karte-DQIwR3HW.js","assets/folio-seite-DiaBHVXG.js","assets/gipfel-DYgSginZ.css","assets/gipfel-DzB5qF47.js","assets/heute-BhL7peo1.css","assets/heute-DrFcahjL.js","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-zlSsExsC.js","assets/hinweis-CCDNliSB.js","assets/index-C_vf6BDO.js","assets/index-y6kttoAn.css","assets/kalender-_4LnFdnL.js","assets/karteikarten-BFAE-572.js","assets/leer-C6l7xYaX.css","assets/leer-D_XR2Z9n.js","assets/lernen-GhKk3vBy.css","assets/lernen-Tz22H9jY.js","assets/lerntag-XMD3283B.js","assets/lernzettel-D6AffN0w.js","assets/mehr-DxhvBRdU.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BR1wmoXh.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DKUx72x-.js","assets/mitschrift-buchdialog-CRiSo1X-.js","assets/mitschrift-editor-BbybQf20.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-Dtu9eH-U.js","assets/mitschrift-spur-B9VNYOq-.js","assets/mitschriften-DIlVkm-T.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-CqloIIMn.js","assets/rechner-BQAdEkpB.css","assets/rechner-D61MeUDa.js","assets/reiter-DkBaudvF.js","assets/statistik-B22bC6qr.css","assets/statistik-CRoe_4zo.js","assets/suche-CGB4aPUg.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Dk3USrcf.js","assets/taeglich-lq2k2if9.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-fJohuq8R.js","assets/uebersichten-08vXdXvJ.js","assets/uebersichten-B6JN1cM8.css","assets/vision-AlqppYi8.css","assets/vision-Bvk6n7l5.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

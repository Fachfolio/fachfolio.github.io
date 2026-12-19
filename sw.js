// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-7334a284936f
const VERSION = "atlas-7334a284936f";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-BENsublQ.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-gefwTVc8.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-C0mNPqor.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-DD2a1ezW.js","assets/faecher-BOrrZph5.js","assets/folio-3d-DIiuYspR.js","assets/folio-karte-XbcTZXeQ.js","assets/folio-seite-BOnDfZ9i.js","assets/gipfel-DYgSginZ.css","assets/gipfel-DzB5qF47.js","assets/heute-BhL7peo1.css","assets/heute-C51N2d0f.js","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-ic_6NMwo.js","assets/hinweis-CCDNliSB.js","assets/index-I9I9l_xk.css","assets/index-qaiICdRi.js","assets/kalender-oIH-NOMD.js","assets/karteikarten-BTwFX0Yv.js","assets/leer-BwDyaVw3.js","assets/leer-C6l7xYaX.css","assets/lernen-CLVivKYH.js","assets/lernen-GhKk3vBy.css","assets/lerntag-Bz6SDiQh.js","assets/lernzettel-BfnzM5mt.js","assets/mehr-ChwOVWYs.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DwDaRxFO.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-ChCbZU_L.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-hWan8tjV.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-JRuqhc7J.js","assets/mitschrift-mappe-BV6Uv6NE.js","assets/mitschrift-spur-HehqCNI-.js","assets/mitschriften-Q7uV0f6a.css","assets/mitschriften-QlGktbTk.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-D03Fhak2.js","assets/rechner-BQAdEkpB.css","assets/rechner-C4OZyzPg.js","assets/reiter-OrKC2J-f.js","assets/statistik-B22bC6qr.css","assets/statistik-C_-D6eIe.js","assets/suche-CilFxSmi.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DAbN5crp.js","assets/taeglich-DYP7x1EW.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BC75fQ1-.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-B6k9jcTi.js","assets/vision-AlqppYi8.css","assets/vision-DmDO7B3g.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

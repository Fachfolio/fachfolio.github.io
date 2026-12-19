// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-da779d1b8c5d
const VERSION = "atlas-da779d1b8c5d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-Cwar61ZR.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-Bz9udg0X.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-JeMQR6-n.js","assets/einfuehrung-B_csJPBH.js","assets/faecher-BOrrZph5.js","assets/folio-3d-DJPmCefK.js","assets/folio-karte-CS6_TrKn.js","assets/folio-seite-CFD611JZ.js","assets/gipfel-BawElNl3.css","assets/gipfel-PqtwtwbB.js","assets/heute-BhL7peo1.css","assets/heute-DQIH-ONc.js","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-hz1gs470.js","assets/hinweis-CCDNliSB.js","assets/index-C9eUZDqH.css","assets/index-DSTxIZtC.js","assets/kalender-Buj8zCck.js","assets/karteikarten-BDHgPRNh.js","assets/leer-C6l7xYaX.css","assets/leer-D4JJ6XYn.js","assets/lernen-B5N22cn-.js","assets/lernen-GhKk3vBy.css","assets/lerntag-BP_a5ZbC.js","assets/lernzettel-CpuHBkh1.js","assets/mehr-BsZ547zH.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-DDSwl2UD.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DpcapBI0.js","assets/mitschrift-buchdialog-DzGgyRQb.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-Dx7NwBOr.js","assets/mitschrift-mappe-DWgH8NLw.js","assets/mitschrift-spur-C2DA3frs.js","assets/mitschriften-Q7uV0f6a.css","assets/mitschriften-oDYESkk7.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Bq0E8Pmg.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-ChxdH0ML.js","assets/reiter-DCWrrRbu.js","assets/statistik-B22bC6qr.css","assets/statistik-CocWQJLh.js","assets/suche-EehQwQiq.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CbAwXboK.js","assets/taeglich-iMmyRZ7g.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-I9b-GlW9.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-Bv3LEd9F.js","assets/vision-AlqppYi8.css","assets/vision-CrcBpbGc.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

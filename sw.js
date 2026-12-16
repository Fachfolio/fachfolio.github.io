// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-6ffb3cecf539
const VERSION = "atlas-6ffb3cecf539";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CCK-xh3w.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DUM6eBUi.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BfciABtT.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-C1QYpMW3.js","assets/berg-karte-BQP883N1.js","assets/bewegung-seite-BCLD7fZ9.js","assets/bilddatei-CFWLbAsx.js","assets/chat-D4JD0XMD.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-DK_7P0EC.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-yUec8AIQ.js","assets/einfuehrung-6fnftxbP.js","assets/erinnerungen-BZqL9Jk4.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-Db75dbMV.js","assets/gemeinsam-t9VzUcP0.js","assets/gipfel-Dm7Slmdr.js","assets/gipfel-PY6eYU0G.css","assets/heute-15tGRcz4.css","assets/heute-DS25OoXj.js","assets/heute-extras-Bhi2ulDh.js","assets/heute-extras-DEl2Y9py.css","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-CWyGDuyB.js","assets/kalender-CEX7BCIK.js","assets/karteikarten-SGFI4ZaZ.js","assets/leer-C6l7xYaX.css","assets/leer-QX0NoKOf.js","assets/lernen-CBcZo5GH.js","assets/lernen-DjwNVlwU.css","assets/lerntag-BfBl2T4P.js","assets/lernzettel-OETeP_8V.js","assets/mehr-n7bEnw7a.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-Dnf7UEN9.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-Bw0hAB8G.js","assets/mindmaps-DDvmISrV.js","assets/minime-DOT2MnYG.js","assets/mitschrift-buchdialog-Bk-zKlwd.js","assets/mitschrift-editor-B-sr1W4t.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-CheywIov.js","assets/mitschrift-spur-DzhAIsw-.js","assets/mitschriften-CmhBY8QN.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-D9NsU7E9.js","assets/push-DKsyHLHl.js","assets/rangliste-BVI1nsfj.js","assets/reiter-KBLJkB8f.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-ODSrQooo.js","assets/statistik-CoOyXGXe.js","assets/suche-BM_aeYTk.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DFZzYR2y.js","assets/taeglich-nugB2sG0.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-D2JmhpP6.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-0I6Qveuy.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-YrFivEI8.js","assets/wandergruppe-DUfjHH8O.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-7a7f79811e84
const VERSION = "atlas-7a7f79811e84";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-BX7f4lAS.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-C13SNa5_.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-bDKl0Pcp.js","assets/berg-gross-BKsshVJs.js","assets/bewegung-seite-C9kbeuB-.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CWgbHw1y.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-C6OuKa49.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-CqrsXHxO.js","assets/einfuehrung-CLkBWQLn.js","assets/erinnerungen-BO-uDKYX.js","assets/faecher-BOrrZph5.js","assets/freunde-D9gaRQc9.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-MN3FZ7yx.js","assets/gipfel-C9_WbZ8P.js","assets/gipfel-CIwjZAZe.css","assets/heute-BmUdRCqy.js","assets/heute-extras-Be9zGZQ4.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-CCZD-q0d.js","assets/index-DP9YVptc.css","assets/karteikarten-DrFT44NU.js","assets/leer-BrxVh5qz.js","assets/leer-C6l7xYaX.css","assets/lernen-C_tRoM-X.js","assets/lernen-DjwNVlwU.css","assets/lerntag-D891qQk6.js","assets/lernzettel-DQaK84BP.js","assets/mehr-BfdEWc7Z.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-C2X01dSd.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-C9t6QddC.js","assets/mindmaps-DDvmISrV.js","assets/minime-zRdWQAoi.js","assets/mitschrift-buchdialog-BDE5n-cr.js","assets/mitschrift-editor-BSA4e5sV.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-DG_Uis4O.js","assets/mitschrift-spur-CrEkrFE6.js","assets/mitschriften-BusmIMs_.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-B3dbhBSK.js","assets/planen-Cq30A9ij.css","assets/push-CV7jpNeB.js","assets/rangliste-FXF_JsPS.js","assets/reiter-DK88qxt6.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-DmPrKOTl.js","assets/statistik-BpG0KnlY.js","assets/suche-CyqkTF96.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DsOCrlgI.js","assets/taeglich-GEUb6AKq.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CkI-PuU2.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-CglZm6PR.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-BXQvtZ85.js","assets/wandergruppe-CxfhWOFc.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

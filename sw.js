// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d13b15207b27
const VERSION = "atlas-d13b15207b27";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CMLMR2-k.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-N5lEqHNT.js","assets/aussehen-CVrFpkvM.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-BMRfQEp5.js","assets/bewegung-seite-Ca_MD6TJ.js","assets/bilddatei-CFWLbAsx.js","assets/chat-DmEA4wPX.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-D8Wt4BF8.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-DNtpoBcg.js","assets/einfuehrung-DO42W_X6.js","assets/erinnerungen-e9P1mIoo.js","assets/faecher-BOrrZph5.js","assets/freunde-4mLnTRxH.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-B2jJdMJq.js","assets/gipfel-CrCwOw3t.css","assets/gipfel-smLEJYIr.js","assets/heute-CwecKPCF.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-tMPNW9E_.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-C9Af9Ie4.css","assets/index-Ca5pTuwS.js","assets/karteikarten-DirdKcwd.js","assets/leer-C6l7xYaX.css","assets/leer-DJvGW82a.js","assets/lernen-DjwNVlwU.css","assets/lernen-wu_aytV4.js","assets/lerntag-BUJhzHD1.js","assets/lernzettel-x79L24Cu.js","assets/mehr-BikVWaND.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-xtaSf2HU.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-C5S618Ya.js","assets/mindmaps-DDvmISrV.js","assets/minime-D_vniA0M.js","assets/mitschrift-buchdialog-C8vs1BoJ.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CLVXbK4r.js","assets/mitschrift-mappe-BLyw980r.js","assets/mitschrift-spur-DF54x4p8.js","assets/mitschriften-D1FtKNG4.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-D2clvHH8.js","assets/push-qSFmJT5F.js","assets/rangliste-7Ak_0GfY.js","assets/reiter-KjQ-Wkqb.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CUsJ6-1O.js","assets/statistik-CTKGuiqb.js","assets/suche-FIT1mh3F.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BemLW7YN.js","assets/taeglich-BtwsDjYu.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BBjaRNkp.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-Cihh56Hu.js","assets/uebersichten-D-DgyTQr.css","assets/vision-03jzOFsf.js","assets/vision-AlqppYi8.css","assets/wandergruppe-BQzIVYu_.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-d096ef19f4bd
const VERSION = "atlas-d096ef19f4bd";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-Brm4EZSS.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-D57JmXro.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-BUq_zL3i.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-C_QFAdDJ.js","assets/bewegung-seite-Bqg5Ou9X.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CdRjXnC-.js","assets/chat-USDxry5A.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-DKIW8d3F.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-CYnu57ae.js","assets/einfuehrung-BPasJOcJ.js","assets/erinnerungen-CcnGD4dl.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-qKtqc391.js","assets/gemeinsam-BiQeFcCU.js","assets/gipfel-BMAWyFwP.js","assets/gipfel-Cym6_1Te.css","assets/heute-Cn8DQlMU.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-eGUK1QHl.js","assets/heute-karten-BU-2tCMf.js","assets/hinweis-CCDNliSB.js","assets/index-5X5R4ejT.js","assets/index-CYsjiRhj.css","assets/karteikarten-z0_LZAoY.js","assets/leer-C6l7xYaX.css","assets/leer-Z-zLwX2d.js","assets/lernen-DfBJWgn8.js","assets/lernen-DjwNVlwU.css","assets/lerntag-DtqdRbzF.js","assets/lernzettel-CVHtlnDs.js","assets/mehr-CgACh3E0.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-YeU6xO0m.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-zAz6CLDy.js","assets/minime-D37gGinV.js","assets/mitschrift-buchdialog-DkmBE7CZ.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CqcU1_M1.js","assets/mitschrift-mappe-C4RzRAby.js","assets/mitschrift-spur-CO9etwXp.js","assets/mitschriften-CVI8dj4n.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-B4ha2awg.js","assets/planen-Cq30A9ij.css","assets/push-CQ_W_wih.js","assets/rangliste-dPKGiOc2.js","assets/reiter-BcKsKTxD.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CcUFEYTW.js","assets/statistik-BhZG2CLC.js","assets/suche-S5B35BCl.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BE-FJanY.js","assets/taeglich-DRp2rRfF.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-DqNHqKZM.js","assets/uebersichten-B8Hk2_cN.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-B7vDB_2C.js","assets/wandergruppe-BHq-dhdu.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

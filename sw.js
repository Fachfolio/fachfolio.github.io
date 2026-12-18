// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-6a69af000529
const VERSION = "atlas-6a69af000529";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-rfxahsyi.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-Die7AWhP.js","assets/aussehen-Du3T_BH0.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-D9ki9U_M.js","assets/berg-karte-BK9l8ACC.js","assets/bewegung-seite-CrQJzVN3.js","assets/bilddatei-CFWLbAsx.js","assets/chat-CekteobM.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-Duu9IL_c.js","assets/dauer-B2njCoAh.js","assets/effekte-9GyRFSpW.js","assets/effekte-BmjpBcxF.css","assets/einfuehrung-BxMGpPn1.js","assets/erinnerungen-B-Y2OVi1.js","assets/faecher-BOrrZph5.js","assets/freunde-9R7C63r5.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-RZVZtCRA.js","assets/gipfel-DB3MV1Fs.css","assets/gipfel-xctjmwyo.js","assets/heute-15tGRcz4.css","assets/heute-32Pb84Wi.js","assets/heute-extras-C06oFD4q.js","assets/heute-extras-DEl2Y9py.css","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-CMgpgtSS.js","assets/kalender-Km5Cpn1w.js","assets/karteikarten-Db6Wj_mf.js","assets/leer-C6l7xYaX.css","assets/leer-pXeBOr-O.js","assets/lernen-DvQYrvjG.js","assets/lernen-GhKk3vBy.css","assets/lerntag-tzJETDlM.js","assets/lernzettel-ZDRn5nVe.js","assets/mehr-BofnYsX1.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-IAUTkaiI.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-UEEZbgc_.js","assets/minime-Dw8GBKtW.js","assets/mitschrift-buchdialog-fXQ0K6yS.js","assets/mitschrift-editor-B2wN1Ptk.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BzjAL0TV.js","assets/mitschrift-spur-CrVOnCNl.js","assets/mitschriften-BdRs4Vft.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-BttFukfW.js","assets/planen-Cq30A9ij.css","assets/push-BYh0_7S1.js","assets/rangliste-CfNNkMK8.js","assets/rechner-BQAdEkpB.css","assets/rechner-BWv8k2a7.js","assets/reiter-BLnMCor8.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-PGi3SCyB.js","assets/statistik-DptYYY33.js","assets/suche-DNltG0vR.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DTfvIrwO.js","assets/taeglich-nXBrcbDA.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DLVacsUr.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-vpI0BY-t.js","assets/vision-AlqppYi8.css","assets/vision-CJy7yi_o.js","assets/wandergruppe-hYyWCgi5.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

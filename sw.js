// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-bb28f0b8e55d
const VERSION = "atlas-bb28f0b8e55d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-bjatK5i_.js","assets/ampel-Bc7q-PXi.js","assets/ausgleichen-Llpmfw4r.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-FOhQpa3r.js","assets/bewegung-seite-NdvaVaSN.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-C4XIKicV.js","assets/effekte-DSbov-xX.css","assets/einfuehrung-CHuzYxFn.js","assets/fachfolio-text-jQ3D8RpA.woff2","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-DKvfvP4a.js","assets/folio-BoaZUi3q.js","assets/folio-karte-C5qqx9Cg.js","assets/folio-seite-D1-ePzQV.js","assets/gipfel-B1dDL1Oi.js","assets/gipfel-WYtLSKt0.css","assets/heute-BueUdlcm.js","assets/heute-DiKHcu8V.css","assets/heute-extras-D-H91IZS.css","assets/heute-extras-DeyDJAin.js","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-DWdFAXD-.js","assets/index-C3m1SZQO.css","assets/index-C5vNvbPo.js","assets/karteikarten-BHbB2pE9.js","assets/kopfmenue-DV9HjGfl.js","assets/leer-B8A8YzUj.js","assets/leer-Bgwvbnhm.css","assets/lernen-72gu1Hm2.js","assets/lernen-DFwKcSPg.css","assets/lernzettel-pnhgU0aG.js","assets/mehr-0IKpSycD.js","assets/mehr-DkAgQv4e.css","assets/mindmap-editor-BCN1iYxn.js","assets/mindmaps-Bt_TlXBp.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DsLWrDti.js","assets/mitschrift-buchdialog-CZhL7Fo8.js","assets/mitschrift-editor-9uzV4uzM.css","assets/mitschrift-editor-CreCFajZ.js","assets/mitschrift-mappe-IIULUMOc.js","assets/mitschrift-spur-DKDNtdZK.js","assets/mitschriften-Cks-LIpQ.js","assets/mitschriften-h7dY5how.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-BBZUuG0o.css","assets/planen-BRyO5Caz.js","assets/rechner-C45JRht3.css","assets/rechner-RmYFJp4K.js","assets/schreibtisch-DP_B0jeY.js","assets/schrift-A4-JKFA8.css","assets/schrift-DX8ZZAFn.js","assets/statistik-DxtYtU3C.css","assets/statistik-nAnyOCAJ.js","assets/suche-Czyy3Q_i.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-COixPNmN.js","assets/taeglich-CkWSt_Fg.js","assets/tagebuch-CfZVkKnt.css","assets/tagebuch-DO2-v1j0.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-CQdi1wQj.js","assets/uebersichten-o0gTUxAK.css","assets/vision-BAbpPWCk.js","assets/vision-cH7IXAbj.css","assets/wischen-Z5lmPgiT.js","assets/zeit-streifen-BJaBTtDe.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest","schrift-lizenz.txt"];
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

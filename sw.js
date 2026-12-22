// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-997210a6d52b
const VERSION = "atlas-997210a6d52b";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-bjatK5i_.js","assets/ampel-Daoppz2Z.js","assets/ausgleichen-DisZL5PN.js","assets/ausschnitt-C29U5sfR.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-BHXboHlM.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Bj_esU__.js","assets/effekte-DSbov-xX.css","assets/einfuehrung-BhHmpd-e.js","assets/fachfolio-text-jQ3D8RpA.woff2","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-Ca422fa6.js","assets/folio-BoaZUi3q.js","assets/folio-karte-CymQGgFH.js","assets/folio-seite-HNgYPGj4.js","assets/gipfel-DwkMCl0U.css","assets/gipfel-IYsKlSTG.js","assets/heute-BC1cRKHZ.css","assets/heute-COyY3-Th.js","assets/heute-extras-D-H91IZS.css","assets/heute-extras-Dw91u1DY.js","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-DwNlYxK1.js","assets/index-Bk5L87ZN.js","assets/index-CUQUdGlh.css","assets/karteikarten-BJGn_3bn.js","assets/kopfmenue-BTvIg3cp.js","assets/leer-Bgwvbnhm.css","assets/leer-DF7mxE31.js","assets/lernen-Bf7QRvKs.css","assets/lernen-DS81PruT.js","assets/lernzettel-YjipTjAy.js","assets/mehr-ByCArRh3.js","assets/mehr-DkAgQv4e.css","assets/mindmap-editor-BtSr8Nbt.js","assets/mindmaps-BAnxtVAy.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DmAjMvoh.js","assets/mitschrift-buchdialog-d9_9BENK.js","assets/mitschrift-editor-B0ZoJaT_.js","assets/mitschrift-editor-BkhciNEl.css","assets/mitschrift-mappe-BgwHXUAq.js","assets/mitschrift-spur-CsV3emFN.js","assets/mitschriften-CPb521Lv.css","assets/mitschriften-DOhQbjab.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-CgWDxqqr.js","assets/planen-tyY8XGIx.css","assets/rechner-BL97vchp.js","assets/rechner-C45JRht3.css","assets/schreibtisch-DXy3BfIB.js","assets/schrift-A4-JKFA8.css","assets/schrift-DX8ZZAFn.js","assets/statistik-BwhoPPgU.js","assets/statistik-DxtYtU3C.css","assets/suche-CcHuFLEg.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-C8Rqf-wZ.js","assets/taeglich-CQRWjTFC.js","assets/tagebuch-Ck3HxrYg.css","assets/tagebuch-DQbXC6bD.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-CocodYZZ.js","assets/uebersichten-Da7ErpDI.css","assets/vision-cH7IXAbj.css","assets/vision-s6QVZXBd.js","assets/wischen-Dv8JUnnL.js","assets/zeit-streifen-DRrpHDbh.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest","schrift-lizenz.txt"];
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

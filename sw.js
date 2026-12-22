// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-78c86d89e412
const VERSION = "atlas-78c86d89e412";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-bjatK5i_.js","assets/ampel-BbSrIBeQ.js","assets/ausgleichen-DZAwh4cG.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-Dq0ja1eT.js","assets/bewegung-seite-gGRp9eVU.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-CL9XjrIx.js","assets/effekte-DSbov-xX.css","assets/einfuehrung-QjIjuftw.js","assets/fachfolio-text-jQ3D8RpA.woff2","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-2hEMelG5.js","assets/folio-BoaZUi3q.js","assets/folio-karte-Bye127Gq.js","assets/folio-seite-B798gk6p.js","assets/gipfel-CqrECGTS.css","assets/gipfel-Sgk5tkHI.js","assets/heute-BC1cRKHZ.css","assets/heute-extras-D-H91IZS.css","assets/heute-extras-FNpeNEwK.js","assets/heute-gumiPNHq.js","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-Bs6X36lc.js","assets/index-B_bwHo0C.js","assets/index-CUQUdGlh.css","assets/karteikarten-CvShki02.js","assets/kopfmenue-CeXKs1HH.js","assets/leer-Bgwvbnhm.css","assets/leer-WYPpxqiV.js","assets/lernen-BKNvT3pn.js","assets/lernen-Bf7QRvKs.css","assets/lernzettel-BdSlMV8i.js","assets/mehr-CT4IpOly.js","assets/mehr-DkAgQv4e.css","assets/mindmap-editor-Dn9hHkrU.js","assets/mindmaps-BAnxtVAy.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-TgnztPHq.js","assets/mitschrift-buchdialog-BcEBaau9.js","assets/mitschrift-editor-BkhciNEl.css","assets/mitschrift-editor-TNmXh4tn.js","assets/mitschrift-mappe-Cw3upz5e.js","assets/mitschrift-spur-BubAxtPS.js","assets/mitschriften-CD4vwxzz.js","assets/mitschriften-CPb521Lv.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-D0NGD1H1.js","assets/planen-tyY8XGIx.css","assets/rechner-C45JRht3.css","assets/rechner-C9ODmNfV.js","assets/schreibtisch-BulXYE8B.js","assets/schrift-A4-JKFA8.css","assets/schrift-DX8ZZAFn.js","assets/statistik-DxtYtU3C.css","assets/statistik-YcrwHqpS.js","assets/suche-Dedh6fY8.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-CtLcXSpe.js","assets/taeglich-DjJcdDgy.js","assets/tagebuch-Ck3HxrYg.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-WGHTW1rA.js","assets/uebersichten-DXSY0xM_.js","assets/uebersichten-Da7ErpDI.css","assets/vision-BsIUeuSC.js","assets/vision-cH7IXAbj.css","assets/wischen-BL_CdQfx.js","assets/zeit-streifen-C3InlP1_.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest","schrift-lizenz.txt"];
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

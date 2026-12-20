// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-21f18ef33f8b
const VERSION = "atlas-21f18ef33f8b";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-Ca7Jq4Iq.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-pJbtFlLL.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-DRLRtiQf.js","assets/einfuehrung-B3YS6cDt.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-DTdqM7hE.js","assets/folio-karte-D-8Hq2is.js","assets/folio-seite-BE6GZWjn.js","assets/gipfel-C8Hp8TFi.css","assets/gipfel-DxxuORMO.js","assets/heute-BhL7peo1.css","assets/heute-extras-CaaFOOvy.js","assets/heute-extras-DUzhEuEd.css","assets/heute-m5-GYi3Y.js","assets/hinweis-CCDNliSB.js","assets/index-5mRteLVj.js","assets/index-BHB399hC.css","assets/karteikarten-B2rK_Dcs.js","assets/kopfmenue-BYmr_2GW.js","assets/leer-Bgwvbnhm.css","assets/leer-Do7WnSxN.js","assets/lernen-Bq0UUZTt.js","assets/lernen-GhKk3vBy.css","assets/lerntag-EI0xzatG.js","assets/lernzettel-CsunbMBO.js","assets/mehr-DVdvufmt.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BKL71_pM.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-W3GFEiqz.js","assets/mitschrift-buchdialog-DKJk1qND.js","assets/mitschrift-editor-Bdwc1lN3.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-DcswooTf.js","assets/mitschrift-spur-BCtrGiaT.js","assets/mitschriften-DFGpouU9.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-9T2z5ckf.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-DM5hA4vJ.js","assets/statistik-B22bC6qr.css","assets/statistik-BhNOHbP4.js","assets/suche-C4zcSZ9b.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DE2xQVQ2.js","assets/taeglich-DsXMnSt9.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-JwixMEMY.js","assets/uebersichten-B3urCJZU.js","assets/uebersichten-B6JN1cM8.css","assets/vision-AlqppYi8.css","assets/vision-C2VcP87Q.js","assets/wischen-DxrkGgkG.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

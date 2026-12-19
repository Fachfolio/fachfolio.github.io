// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ee4cda50d61c
const VERSION = "atlas-ee4cda50d61c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-BbI0BofS.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-BoYSieyH.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-f1LM44D0.js","assets/einfuehrung-nhhxl9Fj.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-7xPULH30.js","assets/folio-karte-DCQJioT_.js","assets/folio-seite-CDDJnosV.js","assets/gipfel-CAAGHuIX.js","assets/gipfel-D7Gqz4iV.css","assets/heute-BhL7peo1.css","assets/heute-UEbzrWMt.js","assets/heute-extras-DENMyJTF.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-8z4fyWgL.js","assets/index-BHB399hC.css","assets/karteikarten-C4jRVLFT.js","assets/kopfmenue-CLRaJ_33.js","assets/leer-Bgwvbnhm.css","assets/leer-C63sFE_p.js","assets/lernen-CS_9hC54.js","assets/lernen-GhKk3vBy.css","assets/lerntag-Zx4WRm2c.js","assets/lernzettel-T3MCljUQ.js","assets/mehr-D1vWMRh2.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-s1YbqWUB.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-YMICLe67.js","assets/mitschrift-buchdialog-DfeF64di.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-i0_bJ0Ls.js","assets/mitschrift-mappe-DM99PYH1.js","assets/mitschrift-spur-ENmOV08Q.js","assets/mitschriften-Cb9sOT-b.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-0l8Qd5be.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-CShsNtmf.js","assets/statistik-B22bC6qr.css","assets/statistik-DLcXhVsm.js","assets/suche-B0LgVN9D.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-SFEk5yUV.js","assets/taeglich-nLD_G8_w.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-CJNRJzSj.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-WxfngChH.js","assets/vision-AlqppYi8.css","assets/vision-DF_mGmsp.js","assets/wischen-CocSrwcW.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

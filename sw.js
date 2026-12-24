// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-545ba387ef79
const VERSION = "atlas-545ba387ef79";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-DsX9QOT8.js","assets/bewegung-seite-CxpJHv5T.js","assets/bilddatei-CFWLbAsx.js","assets/faecher-BOrrZph5.js","assets/faecher-D4Jvq_vs.js","assets/gipfel-BklT6v8w.css","assets/gipfel-DCYvcGTu.js","assets/ich-BvHLd_Ar.js","assets/ics-ablegen-Dpe6831_.js","assets/index-CJL9SObY.js","assets/index-Dj0h6SZ3.css","assets/karteikarten-DdtTkNSQ.js","assets/kopfmenue-DUwNjMNj.js","assets/leer-Bgwvbnhm.css","assets/leer-D5cFYzpC.js","assets/lernen-COTJPRnQ.css","assets/lernen-Cc0p-EQh.js","assets/lernen-DwyKXZDe.js","assets/lernzettel-DIJsT9h2.js","assets/mehr-KOZUlEw8.js","assets/mindmap-editor-DRMLa_2t.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-Bgv-7Iy4.js","assets/mindmaps-CYmJ54uZ.css","assets/mitschrift-buchdialog-B76drXyM.js","assets/mitschrift-editor-BkkeIijp.css","assets/mitschrift-editor-Bq-oeSbW.js","assets/mitschrift-mappe-4Ao0hTXo.js","assets/mitschrift-spur-CfGJtgCt.js","assets/mitschriften-Dozuzzux.js","assets/mitschriften-Dv8TcT9_.css","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-DSV3Appn.js","assets/pdf-D4GgfvvP.js","assets/planen-5f-bK9Jw.css","assets/planen-DvRVlRVL.js","assets/rechner-CIQGBz31.js","assets/rechner-DC5lWoTp.css","assets/reiter-CmhfsP6S.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibtisch-CNUSgNYF.js","assets/schreibtisch-DGQBRNG-.css","assets/statistik-DafyeTvy.css","assets/statistik-Dha3H36P.js","assets/stelle-0xHzHr2V.js","assets/suche-Bn0t2SxD.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-CduwXSHD.js","assets/tagebuch-BGmYa26x.css","assets/tagebuch-BMbYCy4c.js","assets/tagebuch-DQuzIPLQ.js","assets/textseite-D2OK_Oog.js","assets/vision-DOql1RN0.js","assets/vision-cH7IXAbj.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

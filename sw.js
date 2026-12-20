// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-b98e1e345e78
const VERSION = "atlas-b98e1e345e78";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-BZ3yCC_c.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-DaopBZLE.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-CShb4-DW.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-Dqs5ZtO2.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-BPtLC8Ym.js","assets/folio-karte-yXId4abx.js","assets/folio-seite-DanGfcdP.js","assets/gipfel-B7NXB5dO.css","assets/gipfel-V2gzp31L.js","assets/heute-BhL7peo1.css","assets/heute-DZIjJuit.js","assets/heute-extras-B_mB-Yyu.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-DFWgH56j.js","assets/index-BHB399hC.css","assets/index-BhbMg59u.js","assets/karteikarten-9LLZVd0-.js","assets/kopfmenue-Boh-aIuC.js","assets/leer-Bgwvbnhm.css","assets/leer-CWKd6Ogl.js","assets/lernen-DGCX3X2r.js","assets/lernen-GhKk3vBy.css","assets/lerntag-BohHqhNi.js","assets/lernzettel-WdyeNs_T.js","assets/mehr-BnBUbUIk.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-_AsQG2JL.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DiY5-km6.js","assets/mitschrift-buchdialog-C_4h5MRQ.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CzZE9xjE.js","assets/mitschrift-mappe-CoGzqRWV.js","assets/mitschrift-spur-CZQB6fUg.js","assets/mitschriften-BxyAclou.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-CxNJqkLF.js","assets/rechner-B87M63Sr.js","assets/rechner-BQAdEkpB.css","assets/schreibtisch-Di3KEZQU.js","assets/statistik-B22bC6qr.css","assets/statistik-DIyF1khu.js","assets/suche-oy3rQyos.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DhYQwzVT.js","assets/taeglich-XctRNPEB.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-r3AZ-e9v.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-CtV9Uevb.js","assets/vision-AlqppYi8.css","assets/vision-i8OlzmOt.js","assets/wischen-d8aeeN9f.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

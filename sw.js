// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-974bafa9948b
const VERSION = "atlas-974bafa9948b";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-HFLOEIdM.js","assets/aussehen-CB-khgt3.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-AgviS2KK.js","assets/berg-karte-CjnMBG1O.js","assets/bewegung-seite-DehYfoH9.js","assets/bilddatei-CFWLbAsx.js","assets/codes-DoGZM-Xf.js","assets/effekte-BmjpBcxF.css","assets/effekte-gqOJMHM8.js","assets/einfuehrung-XU1RVukG.js","assets/faecher-BOrrZph5.js","assets/gipfel-CUvZJwRT.js","assets/gipfel-DeQcjELS.css","assets/heute-15tGRcz4.css","assets/heute-CdABSSz-.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-l80BuvBE.js","assets/hinweis-CCDNliSB.js","assets/index-B7dNuTOt.js","assets/index-BwVUhD9k.css","assets/kalender-DqeaqN7k.js","assets/karteikarten-CIjo9UBg.js","assets/leer-C6l7xYaX.css","assets/leer-N-sLHlnj.js","assets/lernen-BY25yLlp.js","assets/lernen-GhKk3vBy.css","assets/lerntag-ZftDzKc8.js","assets/lernzettel-DTaBrDVy.js","assets/mehr-CWU7XpET.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-xWmRKghT.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CusfpCx4.js","assets/mindmaps-DDvmISrV.js","assets/minime-s7u8dxJb.js","assets/mitschrift-buchdialog-1nDDNUP5.js","assets/mitschrift-editor-BJ2S8ttI.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-D0SflhY-.js","assets/mitschrift-spur-BexG5Sl9.js","assets/mitschriften-BEUQqp70.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-BjmE7pmZ.js","assets/planen-Cq30A9ij.css","assets/rechner-BQAdEkpB.css","assets/rechner-CgWL3iYM.js","assets/reiter-BjjVJB9C.js","assets/statistik-_6zD105F.js","assets/suche-DPquAKs8.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-DYL7KrMD.js","assets/taeglich-hWpcnvol.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-DddCGDSH.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-BM3CDFe4.js","assets/vision-AlqppYi8.css","assets/vision-D0Zzi3QU.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

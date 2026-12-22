// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-0d5a0b0ed3ed
const VERSION = "atlas-0d5a0b0ed3ed";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-D4AmG9wr.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-Rt0mgaiA.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-6og0eddE.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-Jww0DVUt.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-1Z9q3_ZT.js","assets/folio-karte-DkTOgQDu.js","assets/folio-seite-DK0DakDI.js","assets/gipfel-BWXnhZeC.js","assets/gipfel-DbYoZvkR.css","assets/heute-BhL7peo1.css","assets/heute-extras-DUzhEuEd.css","assets/heute-extras-U3lV96E3.js","assets/heute-fsJcIhAQ.js","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-CwG_TcY7.js","assets/index-DRyu5fX2.js","assets/index-eFnWQuZ1.css","assets/karteikarten-GeSuRWVX.js","assets/kopfmenue-B4ChszJL.js","assets/leer-Bgwvbnhm.css","assets/leer-jmR3LhgZ.js","assets/lernen-GhKk3vBy.css","assets/lernen-gwTpwb8B.js","assets/lerntag-CZNZ1efU.js","assets/lernzettel-DFaN4soH.js","assets/mehr-C_QBoO0N.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BmuHR2Am.js","assets/mindmaps-AL2qAhKs.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-05o6XdsB.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-CaTGWVFv.js","assets/mitschrift-mappe-D95-Cn2G.js","assets/mitschrift-spur-C9vdlkiy.js","assets/mitschriften-Lg8QTdma.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-Wh7zFvIk.js","assets/rechner-BQAdEkpB.css","assets/rechner-CUrPQPaV.js","assets/schreibtisch-CtK0iRF8.js","assets/statistik-B22bC6qr.css","assets/statistik-CYaTot34.js","assets/suche-CS1ex9u3.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BK-LOXzJ.js","assets/taeglich-CT1s96go.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-H4eQoxwp.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-DMp7MmsF.js","assets/vision-AlqppYi8.css","assets/vision-DcKJ2rAU.js","assets/wischen-C822zFOn.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

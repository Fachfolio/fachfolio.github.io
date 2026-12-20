// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-92121440c380
const VERSION = "atlas-92121440c380";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-_JqKmeD_.js","assets/bewegung-seite-CxvqALlI.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-BS7nIFIX.js","assets/effekte-Cz9TR5Yz.css","assets/einfuehrung-DoCiaeip.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-B1bFjeNF.js","assets/folio-karte-B1RWOkQD.js","assets/folio-seite-Bq2GPogk.js","assets/gipfel-HHDuAzyM.js","assets/gipfel-qcQxwjGc.css","assets/heute-BhL7peo1.css","assets/heute-C-j1vGsf.js","assets/heute-extras--kOKIKhu.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/index-BHB399hC.css","assets/index-CyFHXLyz.js","assets/karteikarten-CYqYKzWd.js","assets/kopfmenue-1Bj7kHfK.js","assets/leer-BS2cX1zM.js","assets/leer-Bgwvbnhm.css","assets/lernen-DxN5xTTb.js","assets/lernen-GhKk3vBy.css","assets/lerntag-1Q_jQ6dS.js","assets/lernzettel-BW1fheYC.js","assets/mehr-BmAiLMHz.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-CnnMvrIo.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-CVJFCwwO.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-Lw2pF5wt.js","assets/mitschrift-editor-BpE06Uwg.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-B8IV4tGd.js","assets/mitschrift-spur-BPKSFJNg.js","assets/mitschriften-Di_nQTqn.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-DJqB956x.js","assets/rechner-BQAdEkpB.css","assets/rechner-BRvAOYUT.js","assets/statistik-B22bC6qr.css","assets/statistik-DQhILwEq.js","assets/suche-DVvek9Dg.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CG7tAARm.js","assets/taeglich-DKUJZgnQ.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BdHiv8tl.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-CoSak6BF.js","assets/vision-AlqppYi8.css","assets/vision-BpNCZmZ-.js","assets/wischen-BorW-Mdt.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-11f75d12ffba
const VERSION = "atlas-11f75d12ffba";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ausschnitt-CVEuRVPp.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-e75n-0kn.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-Cz9TR5Yz.css","assets/effekte-DI26bEYf.js","assets/einfuehrung-BxqqTD7e.js","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-CA3_dYiH.js","assets/folio-karte-u2CIQm-4.js","assets/folio-seite-DJWms1Nz.js","assets/gipfel-BWXnhZeC.js","assets/gipfel-DbYoZvkR.css","assets/heute-BhL7peo1.css","assets/heute-CwP_PDDQ.js","assets/heute-extras-B6oSBRPx.js","assets/heute-extras-DUzhEuEd.css","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-DmCkdJFe.js","assets/index-HwcoycSM.js","assets/index-eFnWQuZ1.css","assets/karteikarten-CypPm_-2.js","assets/kopfmenue-B0_HOBtU.js","assets/leer-Bgwvbnhm.css","assets/leer-f_juaYvH.js","assets/lernen-6kIfjt0o.js","assets/lernen-GhKk3vBy.css","assets/lerntag-DjAVPiU3.js","assets/lernzettel-BYuHso0P.js","assets/mehr-CbGwbXqo.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-Dqnz5i6K.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BwJLfh-t.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-BZMx6ss0.js","assets/mitschrift-editor-4QeJh7H_.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-BR42elqn.js","assets/mitschrift-spur-IJoK2A1k.js","assets/mitschriften-D_BjRrod.js","assets/mitschriften-Q7uV0f6a.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-DnILsdJe.js","assets/rechner-BQAdEkpB.css","assets/rechner-CsQ_qRTl.js","assets/schreibtisch-CCSsx9jP.js","assets/statistik-B22bC6qr.css","assets/statistik-Dq2QLVdU.js","assets/suche-D0qUf8Qb.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-B44-gdPj.js","assets/taeglich-fTcerS7J.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DIx7Rr_f.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-BEXeW4CC.js","assets/vision-AlqppYi8.css","assets/vision-BXYbDu1r.js","assets/wischen-CcR8IycO.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

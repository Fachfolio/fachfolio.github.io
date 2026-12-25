// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-742c483d8f81
const VERSION = "atlas-742c483d8f81";
const DATEIEN = ["./","apple-touch-icon.png","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-Dl7W1lzw.js","assets/bewegung-seite-CI24UkjA.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-DhUvXhxs.js","assets/faecher-BOrrZph5.js","assets/faecher-CPraM8JM.js","assets/gipfel-BIQnQU1i.js","assets/gipfel-DtcsaeFV.css","assets/ich-BMQ4EiIv.js","assets/ics-ablegen-7OoJK3LZ.js","assets/index-BY7-8Sdk.js","assets/index-kH8WVq18.css","assets/karteikarten-DywtWO0F.js","assets/kopfmenue-BSgdNZ7M.js","assets/leer-Bgwvbnhm.css","assets/leer-CANYLZso.js","assets/leer-Cv5uM490.js","assets/leer-DHGKYo8z.css","assets/lernen-7zZR0x_3.js","assets/lernen-COTJPRnQ.css","assets/lernen-DVbyYty2.js","assets/lernzettel-182CcPxR.js","assets/mehr-CbQeH8a1.js","assets/mindmap-editor-uJ6LWjEw.js","assets/mindmaps-4U3Tpeh4.js","assets/mindmaps-BPBJx6V1.js","assets/mindmaps-BslNdETe.css","assets/mitschrift-buchdialog-Dznx2x5L.js","assets/mitschrift-editor-DPE3ythk.js","assets/mitschrift-editor-DiUfIeiB.css","assets/mitschrift-mappe-BXPTH7gm.js","assets/mitschrift-spur-DnuK5DJE.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-Cef1yKun.js","assets/nachschlagen-DVxCJrQ8.js","assets/notizen-BvNfTnV6.js","assets/pdf-D4GgfvvP.js","assets/planen-3Ji66kpV.js","assets/planen-Dovo4BsU.css","assets/rechner-DC5lWoTp.css","assets/rechner-DlLBK8P_.js","assets/reiter-COcJM1TP.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schreibfeld-CPTTrscy.js","assets/schreibtisch-CKNcrWjk.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-BwP_XpBn.css","assets/seite-DJYQPNjQ.js","assets/startfilm-BW4CXGXd.js","assets/statistik-CbYWzlL6.js","assets/statistik-DafyeTvy.css","assets/stelle-BltjjmIv.js","assets/suche-EXsXAiGT.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-ClbE8LkX.js","assets/tagebuch-Bbbhr5xJ.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-wfPoUQ2X.js","assets/textseite-sMp2hr43.js","assets/vision-C7OyIViY.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-593332411bc6
const VERSION = "atlas-593332411bc6";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-BNW3vf1n.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-DrhV026f.js","assets/aussehen-CFsD1RxR.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-5lv5_xap.js","assets/berg-karte-DVd5f5sk.js","assets/bewegung-seite-DoVFkdGh.js","assets/bilddatei-CFWLbAsx.js","assets/chat-DJyo_Wcu.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-vHROKhkI.js","assets/dauer-B2njCoAh.js","assets/effekte-0AOm1x8x.js","assets/effekte-BmjpBcxF.css","assets/einfuehrung-DsiKIRE_.js","assets/erinnerungen-CshobCX8.js","assets/faecher-BOrrZph5.js","assets/freunde-C8gReKeI.js","assets/freunde-DGmdejGb.css","assets/gemeinsam-DPJzxDtn.js","assets/gipfel-B3LvsxNV.js","assets/gipfel-imag8mLo.css","assets/heute-15tGRcz4.css","assets/heute-extras-BrFxTkmG.js","assets/heute-extras-DEl2Y9py.css","assets/heute-sO3NXqR9.js","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-EK_lg9gN.js","assets/kalender-NISMiIiH.js","assets/karteikarten-D3QGAnBB.js","assets/leer-C6l7xYaX.css","assets/leer-DbZJLMOf.js","assets/lernen-CwzHtpra.js","assets/lernen-DjwNVlwU.css","assets/lerntag-RrvlCTeE.js","assets/lernzettel-DWQwemff.js","assets/mehr-rVgOS4Rg.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-etoSRhBK.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-DF9zpnLD.js","assets/minime-DI6QFKmR.js","assets/mitschrift-buchdialog-D2CXVb04.js","assets/mitschrift-editor--q6BE6lE.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-mappe-6-UU7BZC.js","assets/mitschrift-spur-kmev1FIb.js","assets/mitschriften-D4j5tjQJ.js","assets/mitschriften-Q7uV0f6a.css","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-D29FPXz9.js","assets/push-C4x3T9RQ.js","assets/rangliste-CfE7d86v.js","assets/reiter-DHxa5KSR.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-2_hyjrv7.js","assets/schach-BQyO5rf4.css","assets/statistik-BYGLPdbH.js","assets/suche-DvBAhtge.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CcnHeUmJ.js","assets/taeglich-D72MV98o.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-Does-9IL.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-grY5x00_.js","assets/vision-AlqppYi8.css","assets/vision-D9JxADJR.js","assets/wandergruppe-C_wSnMql.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

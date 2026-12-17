// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-e898e483027c
const VERSION = "atlas-e898e483027c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-BvbitDr8.js","assets/arena-D0Bzf24U.css","assets/ausschnitt-C07PhLQE.js","assets/ausschnitt-DcmaK4dF.css","assets/aussehen-CuzImM4g.js","assets/aussehen-DwSu-2-R.css","assets/berg-gross-B_oytbWD.js","assets/berg-karte-QAhT7xPY.js","assets/bewegung-seite-DtpAJQVv.js","assets/bilddatei-CFWLbAsx.js","assets/chat-D5iBpUgi.js","assets/chat-DgmTKbww.css","assets/chat-krypto-G_wJKAxK.js","assets/codes-B38R7G7D.js","assets/dauer-B2njCoAh.js","assets/effekte-BmjpBcxF.css","assets/effekte-DiMKzJy_.js","assets/einfuehrung-CujTQKy_.js","assets/erinnerungen-Dd0ISj8A.js","assets/faecher-BOrrZph5.js","assets/freunde-DGmdejGb.css","assets/freunde-DGokMJDt.js","assets/gemeinsam-C9TQ5w1O.js","assets/gipfel-DPLljAUi.js","assets/gipfel-Dg7AwW0D.css","assets/heute-15tGRcz4.css","assets/heute-DwMTtvRp.js","assets/heute-extras-B-BbnsDq.js","assets/heute-extras-DEl2Y9py.css","assets/hinweis-CCDNliSB.js","assets/index-CEVQweCS.css","assets/index-pP3kNwF_.js","assets/kalender-BAih6JMK.js","assets/karteikarten-u-fv00EW.js","assets/leer-C6l7xYaX.css","assets/leer-C7SY_-_Y.js","assets/lernen-DX8i3LB0.js","assets/lernen-GhKk3vBy.css","assets/lerntag-XzoNayXJ.js","assets/lernzettel-CYtQRTBw.js","assets/mehr-CHda9hCr.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-BK_XKWnH.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BDAcsQMv.js","assets/mindmaps-DDvmISrV.js","assets/minime-CIvJBa9E.js","assets/mitschrift-buchdialog-Df7EbJ60.js","assets/mitschrift-editor-CISsnw9c.css","assets/mitschrift-editor-McYwe-KG.js","assets/mitschrift-mappe-BhtIJCfG.js","assets/mitschrift-spur-CSPTZkFb.js","assets/mitschriften-Q7uV0f6a.css","assets/mitschriften-qI7EenQl.js","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-Cq30A9ij.css","assets/planen-yhkU25yf.js","assets/push-BrUlsmgS.js","assets/rangliste-gyow1rgN.js","assets/rechner-BQAdEkpB.css","assets/rechner-CT6K7awI.js","assets/reiter-B0G9eVFn.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/schach-BQyO5rf4.css","assets/schach-CNZ4PTi3.js","assets/statistik-CWwASr1S.js","assets/suche-BO4DPbJs.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BrSYN6x1.js","assets/taeglich-D7Nhkbsp.js","assets/tagebuch-BBFCNPpT.css","assets/tagebuch-BgUkmCUC.js","assets/tagebuch-DQuzIPLQ.js","assets/uebersichten-B6JN1cM8.css","assets/uebersichten-DGMHQ-hy.js","assets/vision-9ZOy3JAJ.js","assets/vision-AlqppYi8.css","assets/wandergruppe-ULgaLgrA.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

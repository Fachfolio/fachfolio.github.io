// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-753b8683072d
const VERSION = "atlas-753b8683072d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-vNrxjqcN.js","assets/ausschnitt-CCnIqwLM.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-BEZQM5uw.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-H3JNgRpZ.js","assets/code-Dt7LPRWN.js","assets/en-CoxbN4IH.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-DWTimMcU.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/held-CmSo3b3G.css","assets/held-DiWHJjuJ.js","assets/ich-B_2PnUIh.css","assets/ich-BxwIVbaf.js","assets/ics-ablegen-jO-kmeg2.js","assets/index-CDbISurm.css","assets/index-D68q46It.js","assets/karteikarten-CUrp8f7k.js","assets/konto-CHMSY7o6.js","assets/leer-BfTf2H85.js","assets/leer-D7_clslB.css","assets/lernen-COTJPRnQ.css","assets/lernen-Cl804MRU.js","assets/lernen-QWR-28Tf.js","assets/lernen-pmfCVeqY.js","assets/lernzettel-By3ywMt3.js","assets/mehr-DYRgeE3D.js","assets/mindmap-editor-Dq1Q_yjp.js","assets/mindmaps-BJRjVWQy.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-CBLuqVkn.js","assets/mitschrift-buchdialog-DdSoi84A.js","assets/mitschrift-editor-Belun5z-.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-Ce_WWU8r.js","assets/mitschrift-spur-UPAItIjY.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-CgaP4B3j.js","assets/mitschriften-rMsDXo5I.js","assets/monat-CQU2bBn1.js","assets/monat-DMeLyz8f.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-DxcaDbyN.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-Byb3Nur2.js","assets/notizen-X4pSDtBq.css","assets/oberflaeche-BOEsZxAV.js","assets/pdf-ufck98A1.js","assets/plan-Cx2X9p10.js","assets/planen-BghiFfim.css","assets/planen-D1BQtIQ8.js","assets/rechner-B6nKnxjs.js","assets/rechner-CgXHtCob.js","assets/rechner-DC5lWoTp.css","assets/reiter-CAWMS6h2.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-DgdiI_bA.js","assets/schreibfeld-BdNKjs06.js","assets/schreibtisch-CDlqZQBW.js","assets/schreibtisch-DGQBRNG-.css","assets/seite-CPVSRcot.css","assets/seite-LpjnCyDg.js","assets/startfilm-CTq68u2I.js","assets/statistik-DafyeTvy.css","assets/statistik-_uE5zdGk.js","assets/stelle-BXaA1KKa.js","assets/stundenplan-C-BTvZTB.css","assets/stundenplan-rP7ZIdGi.js","assets/suche-BKmbq9lO.js","assets/taeglich-Bc_a-rqD.css","assets/taeglich-CKyI5hJ8.js","assets/textseite-B7v4hVgx.js","assets/uebergang-CcAZ7AWR.js","assets/vision-D_mytUhR.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

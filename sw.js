// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-505ae1d08f8a
const VERSION = "atlas-505ae1d08f8a";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-D3TU1JlN.js","assets/ausschnitt-DcmaK4dF.css","assets/ausschnitt-Dv8j0_kU.js","assets/bewegung-seite-D-M2y78C.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-C5jarzBv.js","assets/code-Dt7LPRWN.js","assets/en-Cxdr6Ugt.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-Dxipo_Gf.js","assets/gipfel-B3Ty_Fx_.css","assets/gipfel-VrCR-Pry.js","assets/ich-HO-cMwmI.js","assets/ics-ablegen-BphhX2dq.js","assets/index-B85MIi9Q.css","assets/index-Dc9CRupV.js","assets/karteikarten-DqoL0ESW.js","assets/konto-BjnWQxrl.js","assets/leer-0Oz1H0DM.js","assets/leer-Bgwvbnhm.css","assets/leer-CNe1QBM2.js","assets/leer-D7_clslB.css","assets/lernen-COTJPRnQ.css","assets/lernen-CYytKHCV.js","assets/lernen-DMl7z5j3.js","assets/lernen-aj03C1gC.js","assets/lernzettel-B4AY_0v1.js","assets/mehr-CPgOmEph.js","assets/mindmap-editor-CBf4sw8S.js","assets/mindmaps-B4ADPGdu.js","assets/mindmaps-BslNdETe.css","assets/mindmaps-CDSU0zcm.js","assets/mitschrift-buchdialog-DvlyFDUd.js","assets/mitschrift-editor-CYyf6bmS.js","assets/mitschrift-editor-DjcKCtoy.css","assets/mitschrift-mappe-BR03udxA.js","assets/mitschrift-spur-BCTertyn.js","assets/mitschriften-B8BHhBJE.js","assets/mitschriften-CO_mRAIP.css","assets/mitschriften-rMsDXo5I.js","assets/monat-5DSYmyGW.js","assets/monat-DMeLyz8f.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/nachschlagen-i6miLKOU.js","assets/notizen-1wQnOQ-6.js","assets/oberflaeche-Ctjh9GFj.js","assets/pdf-Cgjh7KVF.js","assets/plan-Cx2X9p10.js","assets/planen-CR6SCiNs.js","assets/planen-Dovo4BsU.css","assets/rechner-CgXHtCob.js","assets/rechner-D8UjiSpi.js","assets/rechner-DC5lWoTp.css","assets/reiter-B-ObHELH.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-D2bCL731.js","assets/schreibfeld-CtrPECGO.js","assets/schreibtisch-DGQBRNG-.css","assets/schreibtisch-hQ32EE8-.js","assets/seite-Bu-gxXjk.js","assets/seite-dHnXzoiG.css","assets/startfilm-DuU7rm3j.js","assets/statistik-DafyeTvy.css","assets/statistik-H4khICxl.js","assets/stelle-C9QKTJz8.js","assets/suche-y0507T7G.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-D2ZhgryT.js","assets/textseite-DDlhWXGn.js","assets/vision-BuEtwv_I.js","assets/vision-m3PuXJ3n.css","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

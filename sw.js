// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-7afb1b3a1386
const VERSION = "atlas-7afb1b3a1386";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-Bh67tuoR.js","assets/ausschnitt-zGiXEgPx.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-DmA4t_1X.js","assets/code-Dt7LPRWN.js","assets/en-BXcgkhmM.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-CEOJm1ZD.js","assets/gipfel-gEp8Lq7j.js","assets/held-MWXZcElE.js","assets/ich-Bn-sm-d0.js","assets/ich-Bw5DyUxb.css","assets/ics-ablegen-sOdJqM2M.js","assets/index-A_0EdVaU.js","assets/index-C8q8yXYx.css","assets/karteikarten-CYkLk-AE.js","assets/konto-oELbfW93.js","assets/leer-C_p5zrwW.js","assets/leer-CdnVSjL6.css","assets/leer-Ck7qu8qn.js","assets/leer-vgvg8Mh5.css","assets/lernen-C-R9x48U.js","assets/lernen-CeMYBOO4.css","assets/lernen-Dr6l-1Rw.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-D15aFj0a.js","assets/mehr-BE5nmnuC.js","assets/mehr-Co37X--v.css","assets/mindmap-editor-CKhkm-7s.js","assets/mindmaps--BqRHwj4.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-CuVL0dlc.js","assets/mitschrift-buchdialog-BWC-bIyE.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-C-k8h1rX.js","assets/mitschrift-mappe-Da-Bjd4Z.js","assets/mitschrift-spur-Ct1e6JWf.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-CfwfZZLr.js","assets/monat-Crx7ZeIL.js","assets/monat-Vbyge1-k.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-BG9YiikB.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-Dc9AF8Wp.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/pdf-CF1GvV2a.js","assets/plan-Cx2X9p10.js","assets/planen-D3jFi-p7.js","assets/planen-DpaDpmSk.css","assets/rechner--Vvr1JVJ.css","assets/rechner-CIADjeVo.js","assets/rechner-YazPWEq3.js","assets/reiter-BNiCL3Nw.css","assets/reiter-t1XJ72RP.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/satz-Bd3De8pm.js","assets/schreibfeld-CL-QlMvJ.js","assets/schreibtisch-By5kuj0M.js","assets/schreibtisch-CBwn1lwW.css","assets/seite-CeT3f3HT.js","assets/seiten-DRzNrf4P.css","assets/startfilm--X55wW18.js","assets/stelle-D2XoVshs.js","assets/stundenplan-CNleFGLg.js","assets/stundenplan-DLNSMlmG.css","assets/suche-BSrZ5cIc.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-C0kXdDIL.css","assets/taeglich-CSZvvfgd.js","assets/textseite-BUlf0Jwv.js","assets/tippen-DBwkl9yn.js","assets/uebergang-Bcnbl68w.js","assets/vision-C5i_QAEW.css","assets/vision-DWUSbomB.js","assets/wischen-CXpvK8Cp.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

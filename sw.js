// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-78ad0c808ef3
const VERSION = "atlas-78ad0c808ef3";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-DueLUHAc.js","assets/ausschnitt-CekgUvD9.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-CEn3Q2Fz.js","assets/code-Dt7LPRWN.js","assets/docx-DVLLOT8u.js","assets/docx-Ohjpyenk.js","assets/dok-ablage-CrNngwWc.js","assets/dok-ausgabe-B9tOaAX5.js","assets/dok-befehlsliste-DJ6nyV_n.js","assets/dok-flaeche-Du1HV9O9.js","assets/dok-leisten-C76c9MXx.js","assets/dok-modell-D8htV3M9.js","assets/dok-palette-D5oclrK5.js","assets/dok-pdf-DYqWxTRt.js","assets/dok-vorschau-BiO7eMyB.js","assets/dok-werkzeug-CKc_7chp.js","assets/dokument-Bfs74mht.js","assets/dokument-BwRP3IsT.css","assets/dokumente-BaYL3Imx.js","assets/dokumente-CWQG46TV.js","assets/dokumente-D9DlKP-l.css","assets/eigen-ChIiEmTF.js","assets/en--gNzGcii.js","assets/epub-B_FErjJb.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-DCp-3DGz.js","assets/gemein-2MgJrpav.js","assets/gipfel-gEp8Lq7j.js","assets/held-CdTLutYd.js","assets/html-BAuxRzNB.js","assets/html-DXYnlYwE.js","assets/ich-Bw5DyUxb.css","assets/ich-CGVY_Pbm.js","assets/ics-ablegen-DA5urV76.js","assets/index-BdBR6roi.css","assets/index-EiduEglm.js","assets/karteikarten-C54FH2gv.js","assets/konto-oELbfW93.js","assets/leer-BLpWwtsh.js","assets/leer-CdnVSjL6.css","assets/leer-DEKcLX7L.js","assets/leer-vgvg8Mh5.css","assets/lernen-CYknrplW.js","assets/lernen-CeMYBOO4.css","assets/lernen-CiFj8KVz.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-CeLwPq-N.js","assets/mehr-4uOHan-v.js","assets/mehr-Co37X--v.css","assets/mindmap-editor-2Zna1ugc.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-D46KWLEN.js","assets/mindmaps-tcaSQNsE.js","assets/mitschrift-buchdialog-B9q7qRRt.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-DGHS5RVE.js","assets/mitschrift-mappe-Bx6-4nFK.js","assets/mitschrift-spur-CUdKvx9i.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-B5-GSJWp.js","assets/monat-BLVBQlQy.css","assets/monat-C-XC8BmU.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-BLuLgRU7.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-Brrb_IRA.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/odt-DLzC4gRY.js","assets/odt-DkHxrmQT.js","assets/pdf-tFLZfjes.js","assets/plan-Cx2X9p10.js","assets/planen-DpaDpmSk.css","assets/planen-b6Oo7D1f.js","assets/pruefen-p0rpBQuj.js","assets/rechner--Vvr1JVJ.css","assets/rechner-CIADjeVo.js","assets/rechner-DZnhnt9b.js","assets/reiter-15MHkWgf.js","assets/reiter-BNiCL3Nw.css","assets/rolldown-runtime-P3Pd_6ND.js","assets/rtf-DAjwKW-Z.js","assets/rtf-DaJYjTRP.js","assets/satz-BRBDzPGM.js","assets/schreibfeld-NHZ8pG9N.js","assets/schreibtisch-CBwn1lwW.css","assets/schreibtisch-CTFa3SeW.js","assets/seite-DSKnRgcS.js","assets/seiten-DRzNrf4P.css","assets/startfilm-D69AGhh9.js","assets/stelle-DHWDHmVs.js","assets/stundenplan-DLNSMlmG.css","assets/stundenplan-dXY82EUc.js","assets/suche-CbvpUiLr.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-C0kXdDIL.css","assets/taeglich-TtNKBojh.js","assets/text-BAlQIvhe.js","assets/text-BCE439Cw.js","assets/textseite-2C-O7Uz6.js","assets/tippen-BI7sGkJp.js","assets/uebergang-C-gV6OUX.js","assets/vision-BPCgiFC1.js","assets/vision-C5i_QAEW.css","assets/vorlagen-text-Dvvo13A9.js","assets/wischen-V9TnlJww.js","assets/xml-DJ4oERDd.js","assets/zip-CzfSEOnY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

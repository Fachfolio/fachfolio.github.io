// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-8dfb43e26b25
const VERSION = "atlas-8dfb43e26b25";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-C4sjSGXb.js","assets/ausschnitt-BzXqlKwJ.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-BJNjxFgd.js","assets/code-Dt7LPRWN.js","assets/docx-BUKOYI42.js","assets/docx-hy1FVWvy.js","assets/dok-ablage-bCKz1aG8.js","assets/dok-ausgabe-DIR1aj-F.js","assets/dok-befehlsliste-Dx-cFWIm.js","assets/dok-flaeche-B06eXSlp.js","assets/dok-leisten-CDQWO2cQ.js","assets/dok-modell-L64oiqrM.js","assets/dok-palette-XV-eIUme.js","assets/dok-pdf-DOSEYtY6.js","assets/dok-vorschau-Cifs-vSC.js","assets/dok-werkzeug-BSkWAWaA.js","assets/dokument-BumCXzMt.js","assets/dokument-BwRP3IsT.css","assets/dokumente-BaYL3Imx.js","assets/dokumente-D9DlKP-l.css","assets/dokumente-U2vjafT6.js","assets/eigen-BrCRXAGr.js","assets/en-A03klpT9.js","assets/epub-D5U8iIsl.js","assets/faecher-2eNF_zHT.js","assets/faecher-B2VlVt5W.js","assets/faecher-BOrrZph5.js","assets/gemein-DMiavh7S.js","assets/gipfel-gEp8Lq7j.js","assets/held-u_YS6yZj.js","assets/html-BJcW6zJp.js","assets/html-D3b7M3nb.js","assets/ich-B34-suqj.js","assets/ich-Bw5DyUxb.css","assets/ics-ablegen-DiRnPIlT.js","assets/index-5geMIEvB.css","assets/index-CkziEgED.js","assets/karteikarten-CXssGmNB.js","assets/konto-oELbfW93.js","assets/leer-Bpa_VIv0.js","assets/leer-CdnVSjL6.css","assets/leer-ChtPLd_R.js","assets/leer-vgvg8Mh5.css","assets/lernen--B8STYBU.js","assets/lernen-CeMYBOO4.css","assets/lernen-LNEC-QTr.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-ctZpoUCn.js","assets/mehr-Co37X--v.css","assets/mehr-Cxn75uUJ.js","assets/mindmap-editor-Cg20ni0X.js","assets/mindmaps-BDmEI_kW.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-Dqy5mbj1.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-buchdialog-nF7wTPBb.js","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-T2Gxzi4J.js","assets/mitschrift-mappe-CztXFQN_.js","assets/mitschrift-spur-DjeuGxA_.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-BLj4HUyj.js","assets/monat-CDd8biCE.js","assets/monat-Vbyge1-k.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-DznS38Pu.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-r63RH0RC.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/odt-5HSFDzfC.js","assets/odt-CGYXzyp9.js","assets/pdf-uqJtwgjm.js","assets/plan-Cx2X9p10.js","assets/planen-BxN8QGAU.js","assets/planen-DpaDpmSk.css","assets/pruefen-BhLo12aM.js","assets/rechner--Vvr1JVJ.css","assets/rechner-BND-HUds.js","assets/rechner-CIADjeVo.js","assets/reiter-BNiCL3Nw.css","assets/reiter-C9GEAs5S.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/rtf-TNURibzk.js","assets/rtf-lNc5lTyq.js","assets/satz-Bf7_mHO7.js","assets/schreibfeld-BNeqDLV_.js","assets/schreibtisch-CBwn1lwW.css","assets/schreibtisch-D3f0CsGb.js","assets/seite-splwT6i7.js","assets/seiten-DRzNrf4P.css","assets/startfilm-BBv-wIrF.js","assets/stelle-DV8x3SDP.js","assets/stundenplan-CPdPw_UR.js","assets/stundenplan-DLNSMlmG.css","assets/suche-B0giZVEL.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-B_1m9RBX.js","assets/taeglich-C0kXdDIL.css","assets/text-DpeC5tgZ.js","assets/text-DzfEg6WI.js","assets/textseite-BdA4fhaB.js","assets/tippen-giNtZB__.js","assets/uebergang-CDyyljxb.js","assets/vision-9wwo7yE4.js","assets/vision-C5i_QAEW.css","assets/vorlagen-text-D8xcUf9-.js","assets/wischen-DvH8SUYK.js","assets/xml-DJ4oERDd.js","assets/zip-CzfSEOnY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-1408bf6e7e6d
const VERSION = "atlas-1408bf6e7e6d";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-DuqVs1Ly.js","assets/ausschnitt-CxW3IV_u.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-DQmGBvXr.js","assets/code-Dt7LPRWN.js","assets/docx-7zbf5G44.js","assets/docx-DT5pHTHU.js","assets/dok-ablage-B4KSvTYR.js","assets/dok-ausgabe-B-qSGGFS.js","assets/dok-befehlsliste-UR0v1GkC.js","assets/dok-flaeche-DSMWVG2y.js","assets/dok-leisten-5JfNUkzh.js","assets/dok-modell-andK5uVf.js","assets/dok-palette-C4vFR1vN.js","assets/dok-pdf-C4jk3vxu.js","assets/dok-vorschau-6abokuXm.js","assets/dok-werkzeug-9NpESA49.js","assets/dokument-BwRP3IsT.css","assets/dokument-DEgcmTIQ.js","assets/dokumente-BaYL3Imx.js","assets/dokumente-Cl6ptDVw.js","assets/dokumente-D9DlKP-l.css","assets/eigen-bgA7DS1N.js","assets/en-DOL9Tze2.js","assets/epub-DogKsjC6.js","assets/faecher-2eNF_zHT.js","assets/faecher-BFxB6YT1.js","assets/faecher-BOrrZph5.js","assets/gemein-s0FVzY9p.js","assets/gipfel-gEp8Lq7j.js","assets/held-BgGYCRTr.js","assets/html-Bh_XuzQw.js","assets/html-CfzKxZKv.js","assets/ich-BmWd7cwb.js","assets/ich-Bw5DyUxb.css","assets/ics-ablegen-B9xd4vr5.js","assets/index-BH6Yw5li.css","assets/index-BvNmMC0J.js","assets/karteikarten-CWOOv2tF.js","assets/konto-oELbfW93.js","assets/leer-BHjJ2H8J.js","assets/leer-CdnVSjL6.css","assets/leer-CnxF_nao.js","assets/leer-vgvg8Mh5.css","assets/lernen-BXQh2Ri3.js","assets/lernen-BblDcQ4L.js","assets/lernen-CeMYBOO4.css","assets/lernen-qoa6HnuU.js","assets/lernzettel-BQ4PXU_Y.js","assets/mehr-Bg8LVKB0.js","assets/mehr-Co37X--v.css","assets/mindmap-editor-lZtAiAYW.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-BzpjD0fI.js","assets/mindmaps-DR2ynpy0.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-buchdialog-zslyivpU.js","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-BXu8H067.js","assets/mitschrift-mappe-BbkC0Y79.js","assets/mitschrift-spur-B-0VotNo.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-BXvhFVbd.js","assets/monat-C6y50iTN.js","assets/monat-Vbyge1-k.css","assets/muster-B7t4vGl2.js","assets/nachschlagen-CQJRX5ba.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-CnSbGSu5.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/odt-ChgiekwV.js","assets/odt-hiCqhdA-.js","assets/pdf-BDw5nfag.js","assets/plan-Cx2X9p10.js","assets/planen-BftITU5C.js","assets/planen-DpaDpmSk.css","assets/pruefen-DryNobPa.js","assets/rechner--Vvr1JVJ.css","assets/rechner-B9ipkAio.js","assets/rechner-CIADjeVo.js","assets/reiter-BNiCL3Nw.css","assets/reiter-CfjJoqVq.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/rtf-DqmhnacB.js","assets/rtf-O2v5qc65.js","assets/satz-BTK3FX_w.js","assets/schreibfeld-DCvJwblY.js","assets/schreibtisch-CBwn1lwW.css","assets/schreibtisch-CIxArcRt.js","assets/seite-CKFXcwP3.js","assets/seiten-DRzNrf4P.css","assets/startfilm-CdQEM5OR.js","assets/stelle-YrTFhLHh.js","assets/stundenplan-B7xSuy0_.js","assets/stundenplan-DLNSMlmG.css","assets/suche-CC1g1jN9.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-C0kXdDIL.css","assets/taeglich-D1Sk0jhc.js","assets/text-C-GCY-d3.js","assets/text-DJQAd_9K.js","assets/textseite-X2R-tBcV.js","assets/tippen-mUujbTjr.js","assets/uebergang-R3I6c6sE.js","assets/vision-C5i_QAEW.css","assets/vision-CT7MIrxQ.js","assets/vorlagen-text-CXcWbTKy.js","assets/wischen-AyvsoxK2.js","assets/xml-DJ4oERDd.js","assets/zip-CzfSEOnY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

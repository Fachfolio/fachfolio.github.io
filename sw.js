// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-5bdf9e3a989c
const VERSION = "atlas-5bdf9e3a989c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-BH9cG0Fi.js","assets/ausschnitt-CLKmY0Ib.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-Bxa-81Gf.js","assets/code-Dt7LPRWN.js","assets/docx-B-_mFJD3.js","assets/docx-ClqEruaQ.js","assets/dok-ablage-B50YN6d1.js","assets/dok-ausgabe-D8UYMKwI.js","assets/dok-befehlsliste-CUmF3YYq.js","assets/dok-flaeche-BO601klD.js","assets/dok-leisten-CIwcYf9_.js","assets/dok-modell-A4cqOsBc.js","assets/dok-palette-CaW2QDpp.js","assets/dok-pdf-CtqWI1ag.js","assets/dok-vorschau-BjUHWymC.js","assets/dok-werkzeug-y3L9teMo.js","assets/dokument-BwRP3IsT.css","assets/dokument-CsxvLtM4.js","assets/dokumente-BaYL3Imx.js","assets/dokumente-D9DlKP-l.css","assets/dokumente-DB0UQRgc.js","assets/eigen-DiHSSVdX.js","assets/en-EN7prBqI.js","assets/epub-VXvu80RP.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-DBArOaSX.js","assets/gemein-C6FRuHYa.js","assets/gipfel-gEp8Lq7j.js","assets/held-CgPXDWwX.js","assets/html-BzXrFf8h.js","assets/html-C8iYTydj.js","assets/ich-Bw5DyUxb.css","assets/ich-DBan08Wl.js","assets/ics-ablegen-Dmqqo-nh.js","assets/index-BmZbs1RX.js","assets/index-O4GCYPBD.css","assets/karteikarten-DbLTN7dg.js","assets/konto-oELbfW93.js","assets/leer-CH6VFmzx.js","assets/leer-CdnVSjL6.css","assets/leer-PBY-WSue.js","assets/leer-vgvg8Mh5.css","assets/lernen-CLGORaa7.js","assets/lernen-CeMYBOO4.css","assets/lernen-CtRVEL1u.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-BaJLi4Hy.js","assets/mehr-BvG7KjDE.js","assets/mehr-Co37X--v.css","assets/mindmap-editor-BIoom1Bx.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-CmAuj0NV.js","assets/mindmaps-N4FpQ2zH.js","assets/mitschrift-buchdialog-B9W29tCu.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-wtpBuDQM.js","assets/mitschrift-mappe-gWBUcHsw.js","assets/mitschrift-spur-D1XVlJLv.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-CpZkPBCr.js","assets/monat-BLVBQlQy.css","assets/monat-I6wR-aV4.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-e-PsNmoP.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-DK0pdBEf.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/odt-D5i6lEYo.js","assets/odt-DGLcYmVf.js","assets/pdf-C2ToBzwe.js","assets/plan-Cx2X9p10.js","assets/planen-CKO2F_Pd.js","assets/planen-DpaDpmSk.css","assets/pruefen-CZMzxYj7.js","assets/rechner--Vvr1JVJ.css","assets/rechner-CIADjeVo.js","assets/rechner-CMRtrWH6.js","assets/reiter-BNiCL3Nw.css","assets/reiter-CfqX1d85.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/rtf-Cc9gIt5l.js","assets/rtf-DKSx0OBp.js","assets/satz-7-3YjdgG.js","assets/schreibfeld-R5J650FL.js","assets/schreibtisch-CBwn1lwW.css","assets/schreibtisch-DiPTHuGi.js","assets/seite-Du47-rHR.js","assets/seiten-DRzNrf4P.css","assets/startfilm-CPaL9miV.js","assets/stelle-DRX_po_G.js","assets/stundenplan-C-D4kVmd.js","assets/stundenplan-DLNSMlmG.css","assets/suche-Bgu2ADcZ.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-C0kXdDIL.css","assets/taeglich-wefNUhlr.js","assets/text-AckqP_Zg.js","assets/text-CH5dHkVy.js","assets/textseite-B1kMqk5S.js","assets/tippen-BS_LR2Cs.js","assets/uebergang-BbelhtyX.js","assets/vision-C5i_QAEW.css","assets/vision-lW9odY63.js","assets/vorlagen-text-3qnZsUlZ.js","assets/wischen-Bbz52l2V.js","assets/xml-DJ4oERDd.js","assets/zip-CzfSEOnY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

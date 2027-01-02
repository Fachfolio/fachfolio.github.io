// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-cb9aec7ef6ca
const VERSION = "atlas-cb9aec7ef6ca";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-C0ci0T8Q.js","assets/ausschnitt-C_u--U7j.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-C1GgPbuX.js","assets/code-Dt7LPRWN.js","assets/docx-GnJQpoUd.js","assets/docx-gFnrsokC.js","assets/dok-ablage-BeR3eJng.js","assets/dok-ausgabe-B0u-KPri.js","assets/dok-befehlsliste-CUEepmUb.js","assets/dok-flaeche-aGfOSEZ7.js","assets/dok-leisten-BkDPVTQH.js","assets/dok-modell-BYiOzDC9.js","assets/dok-palette-mN4y4pr4.js","assets/dok-pdf-1pYEpOcl.js","assets/dok-vorschau-CwRlLiih.js","assets/dok-werkzeug-Ds7YjjnG.js","assets/dokument-Bp-Iet3c.js","assets/dokument-BwRP3IsT.css","assets/dokumente-BaYL3Imx.js","assets/dokumente-D9DlKP-l.css","assets/dokumente-DibyWFAK.js","assets/eigen-DqmWruSe.js","assets/en-vjc-cSAY.js","assets/epub-ClmMeDMO.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-dNpqy8aq.js","assets/gemein-BJ55CQ7H.js","assets/gipfel-gEp8Lq7j.js","assets/held-1UYIoInw.js","assets/html-BagMPEa-.js","assets/html-Drd6I3Cq.js","assets/ich-Bw5DyUxb.css","assets/ich-CPPW4cBc.js","assets/ics-ablegen-B9EM4rq2.js","assets/index-Cfsjh78d.js","assets/index-NbgNyZrr.css","assets/karteikarten-CYY7g4mZ.js","assets/konto-oELbfW93.js","assets/leer-AGYsSNbW.js","assets/leer-Bc_flBhX.js","assets/leer-CdnVSjL6.css","assets/leer-vgvg8Mh5.css","assets/lernen-CeMYBOO4.css","assets/lernen-DhSeJVQV.js","assets/lernen-_FLPfdnw.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-CM59AQ1c.js","assets/mehr-Co37X--v.css","assets/mehr-CvNBYt79.js","assets/mindmap-editor-CTQkTOkT.js","assets/mindmaps-1bzsQMtq.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-Bu2aQLcS.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-buchdialog-CoQT6hqd.js","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-rkQZB5X4.js","assets/mitschrift-mappe-CKpiJD8F.js","assets/mitschrift-spur-t2NhCxXi.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-5aueOfDv.js","assets/mitschriften-B3uR-nZl.js","assets/monat-BLVBQlQy.css","assets/monat-xYEuyd7w.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-DFKueBkf.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-Cnvn0LDe.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/odt-C9NmgV-K.js","assets/odt-CYrR0GlR.js","assets/pdf-C0xhiKUf.js","assets/plan-Cx2X9p10.js","assets/planen-BsXzOWNm.js","assets/planen-DpaDpmSk.css","assets/pruefen-BSsg_eul.js","assets/rechner--Vvr1JVJ.css","assets/rechner-CIADjeVo.js","assets/rechner-CdsxWCGL.js","assets/reiter-BNiCL3Nw.css","assets/reiter-CWF-br_8.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/rtf-BclRgsIx.js","assets/rtf-rjmrvKpx.js","assets/satz-BAOME2ZR.js","assets/schreibfeld-ClYZp3Qt.js","assets/schreibtisch-CBwn1lwW.css","assets/schreibtisch-DyJKQmn0.js","assets/seite-t5EpOVGg.js","assets/seiten-DRzNrf4P.css","assets/startfilm-RH3gxmhw.js","assets/stelle-DGS1GxFn.js","assets/stundenplan-BH_1A-LY.js","assets/stundenplan-DLNSMlmG.css","assets/suche-Cc4YE7ZN.css","assets/suche-DopuQfIU.js","assets/taeglich-C0kXdDIL.css","assets/taeglich-DD1burQq.js","assets/text-CsR98Hen.js","assets/text-CvgTmEqo.js","assets/textseite-DHT1KrXi.js","assets/tippen-SK0zsJbh.js","assets/uebergang-CNhkmxeC.js","assets/vision-C5i_QAEW.css","assets/vision-CZNt_dwV.js","assets/vorlagen-text-XEyh_f9t.js","assets/wischen-wOu4k8P1.js","assets/xml-DJ4oERDd.js","assets/zip-CzfSEOnY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

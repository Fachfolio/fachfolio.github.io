// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-605cc1759aa9
const VERSION = "atlas-605cc1759aa9";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-D235RQqz.js","assets/ausschnitt-CEt__KDI.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-Dghgq6qS.js","assets/code-Dt7LPRWN.js","assets/docx-Cx1MABnW.js","assets/docx-DifaBsN_.js","assets/dok-ablage-SN1Nmsb1.js","assets/dok-ausgabe-DjwIBMbN.js","assets/dok-befehlsliste-BAShZBPx.js","assets/dok-flaeche-BqZ-xNi4.js","assets/dok-leisten-DcF8qSyS.js","assets/dok-modell-ItGVz3se.js","assets/dok-palette-Bv850EfP.js","assets/dok-pdf-CN-jBXTs.js","assets/dok-vorschau-Uqbe49pB.js","assets/dok-werkzeug-DHsKlopo.js","assets/dokument-BwRP3IsT.css","assets/dokument-CuWM1x2L.js","assets/dokumente-BaYL3Imx.js","assets/dokumente-CP-AgxXU.js","assets/dokumente-D9DlKP-l.css","assets/eigen-C-wMkBrb.js","assets/en-IzilW5vs.js","assets/epub-qgHo538A.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-Dg57A-Jo.js","assets/gemein-ZLzKY12c.js","assets/gipfel-gEp8Lq7j.js","assets/held-BPfqBmUR.js","assets/html-BhyIatRN.js","assets/html-D0Ji4TCe.js","assets/ich-Bw5DyUxb.css","assets/ich-CftAV01M.js","assets/ics-ablegen-on7YBGKj.js","assets/index-D5GcRtvK.js","assets/index-DifkIyYn.css","assets/karteikarten-W77S7UiQ.js","assets/konto-oELbfW93.js","assets/leer-CN2V6CVk.js","assets/leer-CdnVSjL6.css","assets/leer-DvY5r16i.js","assets/leer-vgvg8Mh5.css","assets/lernen-BlF5uZhG.js","assets/lernen-CeMYBOO4.css","assets/lernen-lL3BDiz7.js","assets/lernen-qoa6HnuU.js","assets/lernzettel-BfY3pY0-.js","assets/mehr-Co37X--v.css","assets/mehr-DTw7hxLw.js","assets/mindmap-editor-p45YHMSp.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-DWr2qnct.js","assets/mindmaps-YUxPA8Oa.js","assets/mitschrift-buchdialog-BSyK2_BS.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-B5r8sKRT.js","assets/mitschrift-mappe-7dk4w_Gg.js","assets/mitschrift-spur-CNN6lrT1.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-CMS6qEBx.js","assets/monat-BLVBQlQy.css","assets/monat-CMB_O_fM.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-B5VfY8Tv.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-P1qne5A1.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/odt-D5re0SWe.js","assets/odt-DaUPZYMt.js","assets/pdf-CMJcfzt6.js","assets/plan-Cx2X9p10.js","assets/planen-BBV4DSVX.js","assets/planen-DpaDpmSk.css","assets/pruefen-DKXYrmGH.js","assets/rechner--Vvr1JVJ.css","assets/rechner-CIADjeVo.js","assets/rechner-ghzdx_wv.js","assets/reiter-BNiCL3Nw.css","assets/reiter-WGSV0DI4.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/rtf-Bl0Sbf8I.js","assets/rtf-yUNv9B1w.js","assets/satz-CiPy43Hv.js","assets/schreibfeld-N7a-OSin.js","assets/schreibtisch-CBwn1lwW.css","assets/schreibtisch-CK2AURnX.js","assets/seite-W7P_d5x1.js","assets/seiten-DRzNrf4P.css","assets/startfilm-BkxpL5gJ.js","assets/stelle-VIk_5kEx.js","assets/stundenplan-BTfPEFE8.js","assets/stundenplan-DLNSMlmG.css","assets/suche-Cc4YE7ZN.css","assets/suche-D8rFwsJ5.js","assets/taeglich-BWRrLT86.js","assets/taeglich-C0kXdDIL.css","assets/text-Bf86Q5PR.js","assets/text-CE9QgaJ7.js","assets/textseite-CPyAqOPP.js","assets/tippen-Cm7jPMa3.js","assets/uebergang-CU5AQYWp.js","assets/vision-BJdQ0_52.js","assets/vision-C5i_QAEW.css","assets/vorlagen-text-B6b5dF4d.js","assets/wischen-BH30XM5U.js","assets/xml-DJ4oERDd.js","assets/zip-CzfSEOnY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

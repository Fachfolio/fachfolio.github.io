// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-f05f56467015
const VERSION = "atlas-f05f56467015";
const DATEIEN = ["./","apple-touch-icon.png","assets/abitur-B3oVkCcE.css","assets/abitur-BhYh_vcW.js","assets/ausschnitt-Bhgdrdhn.js","assets/bilddatei-CFWLbAsx.js","assets/bilder-If-qAOFb.js","assets/code-Dt7LPRWN.js","assets/docx-CYlXphqF.js","assets/docx-n05Asd4s.js","assets/dok-ablage-DYngRBaa.js","assets/dok-ausgabe-lBLhwqra.js","assets/dok-befehlsliste-DHhc4Za0.js","assets/dok-flaeche-eeftcqY6.js","assets/dok-leisten-kxsrxSyl.js","assets/dok-modell-WdTYS9N8.js","assets/dok-palette-DUi0wP6H.js","assets/dok-pdf-DcfYliV4.js","assets/dok-vorschau-BZ_iqE6U.js","assets/dok-werkzeug-Do0UyR36.js","assets/dokument-BwRP3IsT.css","assets/dokument-CbMUXGoY.js","assets/dokumente-BQI1qYpy.js","assets/dokumente-BaYL3Imx.js","assets/dokumente-D9DlKP-l.css","assets/eigen-DwQyKKQZ.js","assets/en-Brl4gxs7.js","assets/epub-4o-_w2TF.js","assets/faecher-2eNF_zHT.js","assets/faecher-BOrrZph5.js","assets/faecher-CuXIRdug.js","assets/gemein-cGPYuobA.js","assets/gipfel-gEp8Lq7j.js","assets/held-cPVMIIKk.js","assets/html-BDWDuyiq.js","assets/html-CwOg8-rq.js","assets/ich-Bw5DyUxb.css","assets/ich-Cp_DqqHj.js","assets/ics-ablegen-Pomt1uOT.js","assets/index-BX5tdhiP.js","assets/index-NbgNyZrr.css","assets/karteikarten-2BtNr_x1.js","assets/konto-oELbfW93.js","assets/leer-C-ZZPVva.js","assets/leer-CdnVSjL6.css","assets/leer-YNDpsXHT.js","assets/leer-vgvg8Mh5.css","assets/lernen-BLyXZi0r.js","assets/lernen-CeMYBOO4.css","assets/lernen-qoa6HnuU.js","assets/lernen-te_foG3l.js","assets/lernzettel-BOgRbfqD.js","assets/mehr-Co37X--v.css","assets/mehr-Cpmf7QvC.js","assets/mindmap-editor-BA6f0_YJ.js","assets/mindmaps-BFsImXP1.js","assets/mindmaps-Bd9CpUTv.css","assets/mindmaps-DIrPt7Qc.js","assets/mitschrift-buchdialog-CnqV6Au_.css","assets/mitschrift-buchdialog-Cvd2B2Vf.js","assets/mitschrift-editor-7ilCkY_P.css","assets/mitschrift-editor-DKORnI5v.js","assets/mitschrift-mappe-DT84PYrY.js","assets/mitschrift-spur-iJrLOTjM.js","assets/mitschrift-stifte-C94yprhk.js","assets/mitschriften-B3uR-nZl.js","assets/mitschriften-DPVFqBGf.js","assets/monat-BLVBQlQy.css","assets/monat-FhlvOqUr.js","assets/muster-B7t4vGl2.js","assets/nachschlagen-BQRrka3M.js","assets/nachschlagen-en-BE4FFdVZ.js","assets/notizen-Cu6O2y9W.js","assets/notizen-v4EtIiGX.css","assets/oberflaeche-Buir78un.js","assets/odt-DJHPIAvg.js","assets/odt-Q7rxhhhp.js","assets/pdf-FZblXITb.js","assets/plan-Cx2X9p10.js","assets/planen-DpaDpmSk.css","assets/planen-yOgpAd8f.js","assets/pruefen-jhr_9gAe.js","assets/rechner--Vvr1JVJ.css","assets/rechner-CIADjeVo.js","assets/rechner-uPsx4SrO.js","assets/reiter-BNiCL3Nw.css","assets/reiter-DKRszN7j.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/rtf-CW9OIc9p.js","assets/rtf-e4Kbwify.js","assets/satz-O1F2u1gM.js","assets/schreibfeld-mHudOkHB.js","assets/schreibtisch-B8Itwbmo.js","assets/schreibtisch-CBwn1lwW.css","assets/seite-DnucZxWD.js","assets/seiten-DRzNrf4P.css","assets/startfilm-BxY4k3Sv.js","assets/stelle-ezB0mGEs.js","assets/stundenplan-DLNSMlmG.css","assets/stundenplan-FZdlGH6F.js","assets/suche-5YqaTj-R.js","assets/suche-Cc4YE7ZN.css","assets/taeglich-BcJzyEFI.js","assets/taeglich-C0kXdDIL.css","assets/text-BFrXu9pZ.js","assets/text-C_ofVhfQ.js","assets/textseite-wp-rjvUx.js","assets/tippen-B4O_RbFA.js","assets/uebergang-D0NoikaK.js","assets/vision-C5i_QAEW.css","assets/vision-hNPP2C4L.js","assets/vorlagen-text-BbDihlPq.js","assets/wischen-N1DqUq4J.js","assets/xml-DJ4oERDd.js","assets/zip-CzfSEOnY.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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

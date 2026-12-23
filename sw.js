// Service Worker von Fachfolio, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-14eeabcef591
const VERSION = "atlas-14eeabcef591";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-bjatK5i_.js","assets/ampel-C7eKbGNl.js","assets/ausgleichen-egFfg9VT.js","assets/ausschnitt-BfcDWpLp.js","assets/ausschnitt-DcmaK4dF.css","assets/bewegung-seite-LQ9sOmfY.js","assets/bilddatei-CFWLbAsx.js","assets/effekte-1FN-otd8.js","assets/effekte-DSbov-xX.css","assets/einfuehrung-DDNGydkV.js","assets/fachfolio-text-jQ3D8RpA.woff2","assets/faecher-BOrrZph5.js","assets/fokus-vollbild-B_PBSQvR.js","assets/folio-BoaZUi3q.js","assets/folio-karte-BpP2HpA8.js","assets/folio-seite-Ae12P-xT.js","assets/gipfel-CUQdHebT.js","assets/gipfel-cFj6LtNi.css","assets/heute-BPcrkAuD.js","assets/heute-DVveHCLa.css","assets/heute-extras-D-H91IZS.css","assets/heute-extras-QDoD3Edv.js","assets/hinweis-CCDNliSB.js","assets/ics-ablegen-47eld-oF.js","assets/index-C3m1SZQO.css","assets/index-XlJAPRuN.js","assets/karteikarten-DclARi8o.js","assets/kopfmenue-D-KPyGBO.js","assets/leer-Bgwvbnhm.css","assets/leer-MJO06lYk.js","assets/lernen-Bv0bG_HQ.js","assets/lernen-NQNtII3f.css","assets/lernzettel-CQLzgXRj.js","assets/mehr-DkAgQv4e.css","assets/mehr-fHjM9tRZ.js","assets/mindmap-editor-DLAZDzvr.js","assets/mindmaps-Bt_TlXBp.css","assets/mindmaps-CnDHrfGH.js","assets/mindmaps-DDvmISrV.js","assets/mitschrift-buchdialog-CMXSmUZQ.js","assets/mitschrift-editor-9uzV4uzM.css","assets/mitschrift-editor-DueXg-t1.js","assets/mitschrift-mappe-IqYCjx4z.js","assets/mitschrift-spur-C-UMj5EY.js","assets/mitschriften-Beq88jME.js","assets/mitschriften-C5Kw7WGw.css","assets/nachschlagen-DVxCJrQ8.js","assets/pdf-D4GgfvvP.js","assets/planen-BHvliOFm.js","assets/planen-CFJUSOqM.css","assets/rechner-C45JRht3.css","assets/rechner-K0gWb4rn.js","assets/schreibtisch-DcZAmqfl.js","assets/schrift-A4-JKFA8.css","assets/schrift-DX8ZZAFn.js","assets/statistik-C5zmHWTx.js","assets/statistik-DxtYtU3C.css","assets/suche-CaVN_Xag.js","assets/taeglich-65kGbqV6.js","assets/taeglich-B5IT1QPG.css","assets/taeglich-Bp_ilT-U.js","assets/tagebuch-DQuzIPLQ.js","assets/tagebuch-FshLAV8U.js","assets/tagebuch-xQe7H603.css","assets/uebersichten-CpqKbkVK.css","assets/uebersichten-DiNIvp6j.js","assets/vision-Bk7-xzmi.js","assets/vision-cH7IXAbj.css","assets/wischen-C_74CM5X.js","assets/zeit-streifen-BobHZX3G.js","darstellung.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest","schrift-lizenz.txt"];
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

// Setzt vor dem ersten Bild die gemerkte Darstellung (hell oder dunkel, grau oder nachtblau), damit beim Öffnen nichts in der falschen Farbe aufblitzt.
// Liest nur die Merker „atlas-darstellung“ (dunkel, hell oder geraet) und „atlas-dunkel“ (blau oder nichts), keine persönlichen Daten; ohne Merker gilt die Einstellung des Geräts. Gleiche Regel wie gemerktHell() in src/app/zustand.ts.
try {
  if (localStorage.getItem('atlas-dunkel') === 'blau') document.documentElement.setAttribute('data-nacht', '');
  var d = localStorage.getItem('atlas-darstellung');
  if (d === 'hell' || (d !== 'dunkel' && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches)) {
    document.documentElement.setAttribute('data-ghell', '');
  }
} catch (e) { /* ohne Speicherzugriff bleibt es dunkel */ }

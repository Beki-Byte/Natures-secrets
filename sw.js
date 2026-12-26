/* Nature's Secrets – Offline-Speicher. Die Dateiliste schreibt tools/offline_liste.py. */
const VERSION = "0b1ba50fe9";
const CACHE = "natures-secrets-" + VERSION;
const DATEIEN = /*DATEIEN*/["./", "index.html", "manifest.webmanifest", "css/style.css", "js/app.js", "js/himmel.js", "js/vendor/page-flip.browser.js", "data/bildnachweise.js", "data/gift.js", "data/kapitel1.js", "data/kapitel2.js", "data/kraeuter.js", "data/kraeuter2.js", "data/steine.js", "img/apple-touch-icon.png", "img/favicon.svg", "img/icon-192.png", "img/icon-512.png", "img/icon-maskable-512.png", "img/gift/aronstab.jpg", "img/gift/attich.jpg", "img/gift/baerenklau.jpg", "img/gift/bilsenkraut.jpg", "img/gift/eisenhut.jpg", "img/gift/fingerhut.jpg", "img/gift/herbstzeitlose.jpg", "img/gift/hundskamille.jpg", "img/gift/hundspetersilie.jpg", "img/gift/kreuzkraut.jpg", "img/gift/maigloeckchen.jpg", "img/gift/rauschbeere.jpg", "img/gift/schierling.jpg", "img/gift/stechapfel.jpg", "img/gift/sumpfschachtelhalm.jpg", "img/gift/tollkirsche.jpg", "img/gift/wasserschierling.jpg", "img/steine/achat.jpg", "img/steine/amazonit.jpg", "img/steine/amethyst.jpg", "img/steine/aquamarin.jpg", "img/steine/aventurin.jpg", "img/steine/bergkristall.jpg", "img/steine/bernstein.jpg", "img/steine/chrysokoll.jpg", "img/steine/citrin.jpg", "img/steine/fluorit.jpg", "img/steine/granat.jpg", "img/steine/haematit.jpg", "img/steine/jade.jpg", "img/steine/jaspis.jpg", "img/steine/karneol.jpg", "img/steine/labradorit.jpg", "img/steine/lapislazuli.jpg", "img/steine/malachit.jpg", "img/steine/mondstein.jpg", "img/steine/moosachat.jpg", "img/steine/obsidian.jpg", "img/steine/onyx.jpg", "img/steine/peridot.jpg", "img/steine/pyrit.jpg", "img/steine/rauchquarz.jpg", "img/steine/rhodonit.jpg", "img/steine/rosenquarz.jpg", "img/steine/rubin.jpg", "img/steine/schungit.jpg", "img/steine/selenit.jpg", "img/steine/smaragd.jpg", "img/steine/sodalith.jpg", "img/steine/tigerauge.jpg", "img/steine/tuerkis.jpg", "img/steine/turmalin.jpg", "img/kraeuter/anis.jpg", "img/kraeuter/arnika.jpg", "img/kraeuter/baerlauch.jpg", "img/kraeuter/baldrian.jpg", "img/kraeuter/beifuss.jpg", "img/kraeuter/beinwell.jpg", "img/kraeuter/birke.jpg", "img/kraeuter/breitwegerich.jpg", "img/kraeuter/brennnessel.jpg", "img/kraeuter/brombeere.jpg", "img/kraeuter/eibisch.jpg", "img/kraeuter/engelwurz.jpg", "img/kraeuter/fenchel.jpg", "img/kraeuter/frauenmantel.jpg", "img/kraeuter/gaensebluemchen.jpg", "img/kraeuter/giersch.jpg", "img/kraeuter/goldrute.jpg", "img/kraeuter/granatapfel.jpg", "img/kraeuter/gundermann.jpg", "img/kraeuter/hagebutte.jpg", "img/kraeuter/heidelbeere.jpg", "img/kraeuter/himbeere.jpg", "img/kraeuter/holunder.jpg", "img/kraeuter/hopfen.jpg", "img/kraeuter/ingwer.jpg", "img/kraeuter/johanniskraut.jpg", "img/kraeuter/kamille.jpg", "img/kraeuter/koenigskerze.jpg", "img/kraeuter/kuemmel.jpg", "img/kraeuter/lavendel.jpg", "img/kraeuter/linde.jpg", "img/kraeuter/loewenzahn.jpg", "img/kraeuter/maedesuess.jpg", "img/kraeuter/malve.jpg", "img/kraeuter/mariendistel.jpg", "img/kraeuter/melisse.jpg", "img/kraeuter/oregano.jpg", "img/kraeuter/pfefferminze.jpg", "img/kraeuter/ringelblume.jpg", "img/kraeuter/rosmarin.jpg", "img/kraeuter/rotklee.jpg", "img/kraeuter/salbei.jpg", "img/kraeuter/schachtelhalm.jpg", "img/kraeuter/schafgarbe.jpg", "img/kraeuter/schluesselblume.jpg", "img/kraeuter/sonnenhut.jpg", "img/kraeuter/spitzwegerich.jpg", "img/kraeuter/thymian.jpg", "img/kraeuter/vogelmiere.jpg", "img/kraeuter/weissdorn.jpg", "img/buch/cover.jpg", "img/buch/ruecken.jpg", "img/buch/rueckseite.jpg"]/*ENDE*/;
const SCHRIFTEN = "natures-secrets-schriften";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n.startsWith("natures-secrets-") && n !== CACHE && n !== SCHRIFTEN).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Schriften von Google: einmal laden, dann aus dem Speicher
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(SCHRIFTEN).then(async (c) => {
      const treffer = await c.match(e.request);
      if (treffer) return treffer;
      const antwort = await fetch(e.request);
      if (antwort.ok || antwort.type === "opaque") c.put(e.request, antwort.clone());
      return antwort;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Eigene Dateien: zuerst aus dem Speicher, sonst aus dem Netz
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((t) => t || fetch(e.request)));
});

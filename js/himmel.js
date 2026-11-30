/* Himmelsrechnung: Mondphase, Mond im Tierkreis, Jahreszeiten.
   Vereinfachte Formeln nach J. Meeus, "Astronomical Algorithms" (Kap. 25 & 47).
   Genauigkeit: Mondlänge ~0,1°, Phasenzeitpunkte auf wenige Minuten. */
(function () {
  const rad = Math.PI / 180;
  const norm = (x) => ((x % 360) + 360) % 360;
  const jd = (date) => date.getTime() / 86400000 + 2440587.5;

  function sonnenLaenge(T) {
    const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * rad;
    const C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    const om = (125.04 - 1934.136 * T) * rad;
    return norm(L0 + C - 0.00569 - 0.00478 * Math.sin(om));
  }

  function mondLaenge(T) {
    const Lp = 218.3164477 + 481267.88123421 * T;
    const D = (297.8501921 + 445267.1114034 * T) * rad;
    const M = (357.5291092 + 35999.0502909 * T) * rad;
    const Mp = (134.9633964 + 477198.8675055 * T) * rad;
    const F = (93.272095 + 483202.0175233 * T) * rad;
    const E = 1 - 0.002516 * T;
    const s =
      6.288774 * Math.sin(Mp) +
      1.274027 * Math.sin(2 * D - Mp) +
      0.658314 * Math.sin(2 * D) +
      0.213618 * Math.sin(2 * Mp) -
      0.185116 * E * Math.sin(M) -
      0.114332 * Math.sin(2 * F) +
      0.058793 * Math.sin(2 * D - 2 * Mp) +
      0.057066 * E * Math.sin(2 * D - M - Mp) +
      0.053322 * Math.sin(2 * D + Mp) +
      0.045758 * E * Math.sin(2 * D - M) -
      0.040923 * E * Math.sin(M - Mp) -
      0.03472 * Math.sin(D) -
      0.030383 * E * Math.sin(M + Mp) +
      0.015327 * Math.sin(2 * D - 2 * F) -
      0.012528 * Math.sin(Mp + 2 * F) +
      0.01098 * Math.sin(Mp - 2 * F) +
      0.010675 * Math.sin(4 * D - Mp) +
      0.010034 * Math.sin(3 * Mp) +
      0.008548 * Math.sin(4 * D - 2 * Mp) -
      0.007888 * E * Math.sin(2 * D + M - Mp) -
      0.006766 * E * Math.sin(2 * D + M) -
      0.005163 * Math.sin(D - Mp) +
      0.004987 * E * Math.sin(D + M) +
      0.004036 * E * Math.sin(2 * D - M + Mp) +
      0.003994 * Math.sin(2 * D + 2 * Mp) +
      0.003861 * Math.sin(4 * D) +
      0.003665 * Math.sin(2 * D - 3 * Mp);
    return norm(Lp + s);
  }

  function lage(date) {
    const T = (jd(date) - 2451545) / 36525;
    const mond = mondLaenge(T);
    const sonne = sonnenLaenge(T);
    const elong = norm(mond - sonne);
    return {
      mond, sonne, elong,
      licht: (1 - Math.cos(elong * rad)) / 2,
      zunehmend: elong < 180,
      zeichenIndex: Math.floor(mond / 30),
    };
  }

  /* Zeitpunkt, an dem die Elongation einen Zielwinkel erreicht (Bisektion). */
  function findeWinkel(start, ziel, richtung = 1) {
    const schritt = 6 * 3600e3 * richtung;
    let a = new Date(start.getTime());
    let da = norm(lage(a).elong - ziel + 180) - 180;
    for (let i = 0; i < 140; i++) {
      const b = new Date(a.getTime() + schritt);
      const db = norm(lage(b).elong - ziel + 180) - 180;
      if (da * db <= 0 && Math.abs(da - db) < 90) {
        let lo = a, hi = b, dlo = da;
        for (let k = 0; k < 40; k++) {
          const mid = new Date((lo.getTime() + hi.getTime()) / 2);
          const dm = norm(lage(mid).elong - ziel + 180) - 180;
          if (dlo * dm <= 0) { hi = mid; } else { lo = mid; dlo = dm; }
        }
        return new Date((lo.getTime() + hi.getTime()) / 2);
      }
      a = b; da = db;
    }
    return null;
  }

  const PHASEN = [
    { id: "neumond", name: "Neumond", waca: "Dunkler Mond", winkel: 0 },
    { id: "zunehmende-sichel", name: "Zunehmende Sichel", waca: "Junger Mond" },
    { id: "erstes-viertel", name: "Erstes Viertel", waca: "Halber Wachsmond", winkel: 90 },
    { id: "zunehmend", name: "Zunehmender Mond", waca: "Schwellender Mond" },
    { id: "vollmond", name: "Vollmond", waca: "Mondhoch", winkel: 180 },
    { id: "abnehmend", name: "Abnehmender Mond", waca: "Schwindender Mond" },
    { id: "letztes-viertel", name: "Letztes Viertel", waca: "Halber Schwindmond", winkel: 270 },
    { id: "abnehmende-sichel", name: "Abnehmende Sichel", waca: "Alter Mond" },
  ];

  /* Phase eines Kalendertages: Hauptphasen gelten für den Tag, an dem sie eintreten. */
  function phaseDesTages(tag) {
    const start = new Date(tag.getFullYear(), tag.getMonth(), tag.getDate(), 0, 0, 0);
    const ende = new Date(start.getTime() + 86400e3);
    const e0 = lage(start).elong, e1 = lage(ende).elong;
    const kreuzt = (w) => {
      const a = norm(e0 - w + 180) - 180, b = norm(e1 - w + 180) - 180;
      return a <= 0 && b > 0;
    };
    if (kreuzt(0)) return PHASEN[0];
    if (kreuzt(90)) return PHASEN[2];
    if (kreuzt(180)) return PHASEN[4];
    if (kreuzt(270)) return PHASEN[6];
    const e = lage(new Date(start.getTime() + 12 * 3600e3)).elong;
    if (e < 90) return PHASEN[1];
    if (e < 180) return PHASEN[3];
    if (e < 270) return PHASEN[5];
    return PHASEN[7];
  }

  function naechstePhasen(ab = new Date()) {
    return [0, 90, 180, 270].map((w) => ({
      phase: PHASEN.find((p) => p.winkel === w),
      zeit: findeWinkel(ab, w),
    })).sort((a, b) => a.zeit - b.zeit);
  }

  const TIERKREIS = ["Widder", "Stier", "Zwillinge", "Krebs", "Löwe", "Jungfrau", "Waage", "Skorpion", "Schütze", "Steinbock", "Wassermann", "Fische"];
  const ELEMENT = ["Feuer", "Erde", "Luft", "Wasser"];
  const TAGART = { Feuer: "Frucht- und Samentag", Erde: "Wurzeltag", Luft: "Blütentag", Wasser: "Blatttag" };

  function sonnenzeichen(date) {
    return Math.floor(lage(date).sonne / 30);
  }

  /* Jahreszeiten nach Art der Waldkatzen */
  const ZEITEN = [
    { id: "blattleere", name: "Blattleere", monate: [12, 1, 2], text: "Die Erde schläft unter Reif. Zeit der Wurzeln, Harze und getrockneten Vorräte." },
    { id: "blattfrische", name: "Blattfrische", monate: [3, 4, 5], text: "Das erste Grün bricht durch. Junge Blätter sind jetzt am zartesten und kräftigsten." },
    { id: "blattgruene", name: "Blattgrüne", monate: [6, 7, 8], text: "Die Sonne steht hoch. Blüten und Kraut stehen in voller Kraft." },
    { id: "blattfall", name: "Blattfall", monate: [9, 10, 11], text: "Die Blätter färben sich. Früchte, Samen und Wurzeln werden geerntet." },
  ];
  const jahreszeit = (date = new Date()) => ZEITEN.find((z) => z.monate.includes(date.getMonth() + 1));

  function mondSVG(elong, groesse = 48, titel) {
    const r = 10;
    const k = Math.cos(elong * rad);
    const s = elong < 180 ? 1 : -1;
    const rx = Math.abs(k) * r;
    const aus = s > 0 ? 1 : 0;
    const term = k > 0 ? 1 - aus : aus;
    const licht = (1 - k) / 2;
    let pfad = "";
    if (licht > 0.995) pfad = `<circle class="hell" cx="0" cy="0" r="${r}"/>`;
    else if (licht > 0.005) pfad = `<path class="hell" d="M0,${-r} A${r},${r} 0 0 ${aus} 0,${r} A${rx.toFixed(3)},${r} 0 0 ${term} 0,${-r} Z"/>`;
    const t = titel ? `<title>${titel}</title>` : "";
    return `<svg class="mond-svg" viewBox="-11 -11 22 22" width="${groesse}" height="${groesse}" role="img" aria-label="${titel || "Mondphase"}">${t}<circle class="dunkel" cx="0" cy="0" r="${r}"/>${pfad}</svg>`;
  }

  /* Jahreskreisfeste (Sonnenfeste astronomisch berechnet, Mondfeste fest) */
  function sonnenwende(jahr, winkel) {
    let t = new Date(Date.UTC(jahr, Math.floor(winkel / 30) + 2, 15));
    for (let i = 0; i < 50; i++) {
      const d = norm(lage(t).sonne - winkel + 180) - 180;
      t = new Date(t.getTime() - d * 86400e3 * 1.0146);
      if (Math.abs(d) < 1e-5) break;
    }
    return t;
  }

  window.Himmel = { lage, phaseDesTages, naechstePhasen, findeWinkel, PHASEN, TIERKREIS, ELEMENT, TAGART, sonnenzeichen, jahreszeit, ZEITEN, mondSVG, sonnenwende };
})();

/* Nature's Secrets – Seitenlogik */
(function () {
  "use strict";
  const H = window.Himmel;
  const KR = window.KRAEUTER || [];
  const ST = window.STEINE || [];
  const GIFT = window.GIFTPFLANZEN || [];
  const K1 = window.KAPITEL1 || {};
  const BILD = window.BILDER || {};

  const MONATE = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
  const MONATE_LANG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const WOCHENTAG = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

  /* ---------- Helfer ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kraut = (id) => KR.find((k) => k.id === id);
  const stein = (id) => ST.find((s) => s.id === id);
  const gift = (id) => GIFT.find((g) => g.id === id);
  const liste = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");
  const absatz = (s) => (s ? `<p>${s}</p>` : "");
  const bildSrc = (id, ordner) => (BILD[id] ? BILD[id].file : `img/${ordner}/${id}.jpg`);
  const bildNachweis = (id) => {
    const b = BILD[id];
    if (!b) return "";
    return `Foto: ${esc(b.author || "unbekannt")}, ${esc(b.license || "")}, <a href="${esc(b.source)}" rel="noopener" target="_blank">Wikimedia Commons</a>`;
  };
  const IM_ZEICHEN = { Widder:"im Widder", Stier:"im Stier", Zwillinge:"in den Zwillingen", Krebs:"im Krebs", "Löwe":"im Löwen", Jungfrau:"in der Jungfrau", Waage:"in der Waage", Skorpion:"im Skorpion", "Schütze":"im Schützen", Steinbock:"im Steinbock", Wassermann:"im Wassermann", Fische:"in den Fischen" };
  const imZeichen = (n) => IM_ZEICHEN[n] || `im ${n}`;
  const monatsName = (m) => MONATE_LANG[m - 1];
  const monatsSpanne = (arr) => {
    if (!arr || !arr.length) return "–";
    const s = [...arr].sort((a, b) => a - b);
    // zusammenhängende Spannen finden (auch über den Jahreswechsel)
    const gruppen = [];
    s.forEach((m) => {
      const g = gruppen[gruppen.length - 1];
      if (g && m === g[g.length - 1] + 1) g.push(m); else gruppen.push([m]);
    });
    if (gruppen.length > 1 && gruppen[0][0] === 1 && gruppen[gruppen.length - 1].slice(-1)[0] === 12) {
      const erste = gruppen.shift();
      gruppen[gruppen.length - 1].push(...erste);
    }
    return gruppen.map((g) => (g.length === 1 ? MONATE_LANG[g[0] - 1] : `${MONATE_LANG[g[0] - 1]} bis ${MONATE_LANG[g[g.length - 1] - 1]}`)).join(", ");
  };
  const jahreszeitenVon = (monate) => H.ZEITEN.filter((z) => z.monate.some((m) => (monate || []).includes(m)));

  const krautChip = (id) => {
    const k = kraut(id);
    return k ? `<a class="chip" href="#/kraeuter/${k.id}">${esc(k.name)}</a>` : "";
  };
  const steinChip = (id) => {
    const s = stein(id);
    return s ? `<a class="chip" href="#/steine/${s.id}">${esc(s.name)}</a>` : "";
  };
  const chips = (ids, fn) => `<ul class="verweise">${(ids || []).map((i) => fn(i)).filter(Boolean).map((c) => `<li>${c}</li>`).join("")}</ul>`;

  function monatsLeiste(k) {
    let html = `<div class="monate" aria-hidden="true"><span></span>${MONATE.map((m) => `<span class="m">${m[0]}</span>`).join("")}`;
    html += `<span class="lab">Blüte</span>${MONATE.map((_, i) => `<span class="z ${k.bluete?.includes(i + 1) ? "bl" : ""}"></span>`).join("")}`;
    html += `<span class="lab">Ernte</span>${MONATE.map((_, i) => `<span class="z ${k.ernte?.includes(i + 1) ? "er" : ""}"></span>`).join("")}</div>`;
    return html;
  }

  /* ---------- Kapitel-Zuordnung ---------- */
  const NACHT = ["steine", "reinigen", "sterne", "mond", "energie", "raeuchern", "kerzen", "wasser", "rituale", "jahr"];

  /* ---------- Seiten ---------- */
  const seiten = {};

  /* Titelseite */
  seiten[""] = () => {
    const jetzt = new Date();
    const zeit = H.jahreszeit(jetzt);
    const l = H.lage(jetzt);
    const ph = H.phaseDesTages(jetzt);
    const m = jetzt.getMonth() + 1;
    const jetztKraeuter = KR.filter((k) => k.ernte?.includes(m) && !k.nurAeusserlich && !/geschützt/i.test(k.standort || ""));
    const naechste = H.naechstePhasen(jetzt)[0];
    return `
    <div class="titelseite seite">
      <div class="titel-block">
        <h1>Nature's<span class="zeile2">Secrets</span></h1>
        <p class="untertitel">Das Buch der Kräuterkundigen: von Wurzeln, Blüten und Steinen, vom Mond und von den alten Wegen.</p>
      </div>

      <section class="heute" aria-labelledby="heute-titel">
        ${H.mondSVG(l.elong, 84, ph.name)}
        <div>
          <h2 id="heute-titel">Heute ist ${zeit.name}</h2>
          <p>${esc(zeit.text)}</p>
          <p>Der Mond: <a href="#/mond">${ph.name}</a> (${ph.waca}), ${Math.round(l.licht * 100)} % beleuchtet, im Zeichen ${H.TIERKREIS[l.zeichenIndex]}. Das ist ein ${H.TAGART[H.ELEMENT[l.zeichenIndex % 4]]}. Als Nächstes: ${naechste.phase.name} am ${naechste.zeit.toLocaleDateString("de-DE", { day: "numeric", month: "long" })}.</p>
          <p><strong>Was du im ${monatsName(m)} sammeln kannst:</strong></p>
        </div>
        <ul class="jetzt-liste">
          ${jetztKraeuter.length ? jetztKraeuter.map((k) => `<li>${krautChip(k.id)}</li>`).join("") : `<li class="meta">In diesem Mond ruht das Land. Zeit für Vorräte, Tees und Tinkturen aus dem Schrank.</li>`}
        </ul>
      </section>

      <section class="brief" aria-label="Einleitung">
        ${K1.einleitung || ""}
      </section>

      <section class="tueren" aria-label="Kapitel">
        <a class="tuer" href="#/kraeuter">
          <span class="kap">Chapter I</span>
          <h2>Herbal Guide</h2>
          <p>${KR.length} Heilkräuter mit Bild, Wirkung und Dosierung, dazu Zubereitung, Wildkräuterküche, Sammelkalender und die giftigen Doppelgänger, die jede Heilerin kennen muss.</p>
        </a>
        <a class="tuer nacht" href="#/steine">
          <span class="kap">Chapter II</span>
          <h2>Stones &amp; Energy</h2>
          <p>${ST.length} Steine und ihre Kräfte, Sternzeichen, Mondkalender, Energiearbeit, Räuchern, Kerzen, Mondwasser und das Kräuterjahr, alles verbunden mit den Kräutern aus Kapitel I.</p>
        </a>
      </section>
    </div>`;
  };

  /* ---------- Kapitel I ---------- */
  const BESCHWERDEN = K1.beschwerden || {};
  const filterZustand = { q: "", zeit: "", beschwerde: "", essbar: false };

  seiten["kraeuter"] = (id) => {
    if (id) return krautSeite(id);
    return `
    <div class="seite">
      <h1>Herbal Guide</h1>
      <p class="einleitung">Jedes Kraut hier ist ein Herbarbogen: ein Foto zum Wiedererkennen, ein Etikett mit Namen und Sammelzeit, und dahinter alles, was eine Heilerin wissen muss.</p>
      <div class="filter" role="search">
        <label class="visually-hidden" for="suche">Kräuter durchsuchen</label>
        <input id="suche" class="suche" type="search" placeholder="Name, lateinischer Name oder Beschwerde…" value="${esc(filterZustand.q)}">
        <div class="filter-gruppe" data-gruppe="zeit"><span>Erntezeit:</span>
          ${H.ZEITEN.map((z) => `<button type="button" data-wert="${z.id}" aria-pressed="${filterZustand.zeit === z.id}">${z.name}</button>`).join("")}
        </div>
        <div class="filter-gruppe" data-gruppe="beschwerde"><span>Hilft bei:</span>
          ${Object.entries(BESCHWERDEN).map(([k, v]) => `<button type="button" data-wert="${k}" aria-pressed="${filterZustand.beschwerde === k}">${esc(v.name)}</button>`).join("")}
        </div>
        <div class="filter-gruppe" data-gruppe="essbar"><span>Küche:</span>
          <button type="button" data-wert="1" aria-pressed="${filterZustand.essbar}">Essbar</button>
        </div>
      </div>
      ${(() => { const t = kraeuterTreffer(); return `<p class="anzahl" aria-live="polite">${t.length} von ${KR.length} Kräutern</p>
      <div class="bogen-raster">${t.map(herbarKarte).join("") || `<p class="leer">Kein Kraut passt zu dieser Suche. Nimm einen Filter heraus oder such nach einem anderen Wort.</p>`}</div>`; })()}
    </div>`;
  };

  function herbarKarte(k) {
    const warn = k.nurAeusserlich ? `<span class="marker"><span class="punkt">nur äußerlich</span></span>` : (k.kueche?.essbar ? `<span class="marker"><span class="punkt ess">essbar</span></span>` : `<span class="marker"><span class="punkt nicht-ess">nicht essbar</span></span>`);
    return `<a class="herbar" href="#/kraeuter/${k.id}">
      <div class="foto">${warn}<img src="${bildSrc(k.id, "kraeuter")}" alt="${esc(k.name)} (${esc(k.latein)})" loading="lazy" width="480" height="600"></div>
      <div class="etikett"><strong>${esc(k.name)}</strong><span class="latein">${esc(k.latein)}</span><span class="zeit">${k.ernte?.length ? `Ernte: ${monatsSpanne(k.ernte)}` : "Nicht heimisch, aus dem Laden"}</span></div>
    </a>`;
  }

  function kraeuterTreffer() {
    const q = filterZustand.q.trim().toLowerCase();
    const zeit = H.ZEITEN.find((z) => z.id === filterZustand.zeit);
    return KR.filter((k) => {
      if (q) {
        const heu = [k.name, k.latein, ...(k.alias || []), k.kurz, ...(k.wirkung || []), ...(k.beschwerden || []).map((b) => BESCHWERDEN[b]?.name || "")].join(" ").toLowerCase();
        if (!heu.includes(q)) return false;
      }
      if (zeit && !zeit.monate.some((m) => k.ernte?.includes(m))) return false;
      if (filterZustand.beschwerde && !k.beschwerden?.includes(filterZustand.beschwerde)) return false;
      if (filterZustand.essbar && !k.kueche?.essbar) return false;
      return true;
    });
  }

  function krautSeite(id) {
    const k = kraut(id);
    if (!k) return nichtGefunden();
    const zb = K1.zubereitungen || [];
    const dosisTabelle = k.dosis?.length ? `<div class="tabelle-wrap"><table class="dosis">
        <thead><tr><th scope="col">Form</th><th scope="col">Menge</th><th scope="col">Wie oft</th></tr></thead>
        <tbody>${k.dosis.map((d) => `<tr><td>${esc(d.form)}</td><td>${d.menge}</td><td>${d.haeufig || ""}${d.hinweis ? `<br><span class="klein">${d.hinweis}</span>` : ""}</td></tr>`).join("")}</tbody>
      </table></div>` : "";
    const sicherheit = [
      k.gegen?.length ? `<h4>Nicht anwenden</h4>${liste(k.gegen)}` : "",
      k.neben?.length ? `<h4>Mögliche Nebenwirkungen</h4>${liste(k.neben)}` : "",
      k.wechsel?.length ? `<h4>Wechselwirkungen</h4>${liste(k.wechsel)}` : "",
      k.schwanger ? `<h4>Schwangerschaft und Stillzeit</h4><p>${k.schwanger}</p>` : "",
      k.kinder ? `<h4>Kinder</h4><p>${k.kinder}</p>` : "",
    ].join("");
    const verw = (k.verwechslung || []).map((v) => {
      const g = gift(v.gift);
      return `<li>${g ? `<a href="#/doppelgaenger#${g.id}"><strong>${esc(g.name)}</strong></a>` : `<strong>${esc(v.name || v.gift)}</strong>`}: ${v.text}</li>`;
    }).join("");
    const passendeSteine = ST.filter((s) => s.kraeuter.includes(k.id)).map((s) => s.id);
    const zeichen = (window.TIERKREIS_INFO || []).filter((z) => z.kraeuter.includes(k.id)).map((z) => z.name);
    const raeuchern = (window.RAEUCHERWERK || []).find((r) => r.kraut === k.id);
    const rituale = (window.RITUALE || []).filter((r) => r.zutaten.kraeuter.includes(k.id));
    const zeiten = jahreszeitenVon(k.ernte).map((z) => z.name).join(", ");

    return `
    <article class="seite">
      <a class="zurueck" href="#/kraeuter">Zurück zum Herbal Guide</a>
      <div class="kraut-kopf">
        <figure class="kraut-bild">
          <img src="${bildSrc(k.id, "kraeuter")}" alt="${esc(k.name)} (${esc(k.latein)}) am natürlichen Standort" width="720" height="900">
          <figcaption>${bildNachweis(k.id)}</figcaption>
        </figure>
        <div class="kraut-titel">
          <h1>${esc(k.name)}</h1>
          <span class="latein">${esc(k.latein)}</span>
          ${k.waca ? `<p class="einleitung" style="margin-top:1rem">${k.waca}</p>` : ""}
          <dl class="steckbrief">
            ${k.alias?.length ? `<dt>Auch genannt</dt><dd>${esc(k.alias.join(", "))}</dd>` : ""}
            <dt>Familie</dt><dd>${esc(k.familie)}</dd>
            <dt>Verwendet</dt><dd>${esc(k.teil)}</dd>
            <dt>Blüte</dt><dd>${monatsSpanne(k.bluete)}</dd>
            <dt>Ernte</dt><dd>${k.ernte?.length ? monatsSpanne(k.ernte) : "nicht heimisch, frisch aus dem Laden"}${zeiten ? ` <span class="meta">(${zeiten})</span>` : ""}</dd>
            ${k.standort ? `<dt>Standort</dt><dd>${esc(k.standort)}</dd>` : ""}
            <dt>Grundlage</dt><dd>${esc(k.status || "")}</dd>
          </dl>
          ${k.nurAeusserlich ? `<div class="warnkasten"><h4>Nur äußerlich anwenden</h4><p>${k.nurAeusserlichText || "Dieses Kraut gehört nicht in Tee oder Essen."}</p></div>` : ""}
          ${k.warnung ? `<div class="warnkasten"><h4>Achtung</h4><p>${k.warnung}</p></div>` : ""}
        </div>
      </div>

      <div class="abschnitt">
        <h2>Wofür es gut ist</h2>
        ${absatz(k.kurz)}
        ${liste(k.wirkung)}
        ${k.beschwerden?.length ? `<ul class="verweise">${k.beschwerden.map((b) => BESCHWERDEN[b] ? `<li><a class="chip" href="#/beschwerden#${b}">${esc(BESCHWERDEN[b].name)}</a></li>` : "").join("")}</ul>` : ""}

        <h2>Wie viel und wie</h2>
        ${dosisTabelle}
        ${k.dauer ? `<p><strong>Anwendungsdauer:</strong> ${k.dauer}</p>` : ""}
        ${k.zubereitung?.length ? `<p>Passende Zubereitungen: ${k.zubereitung.map((z) => { const x = zb.find((y) => y.id === z); return x ? `<a href="#/zubereitung#${x.id}">${esc(x.name)}</a>` : ""; }).filter(Boolean).join(", ")}.</p>` : ""}
        ${k.rezept ? `<div class="hinweis">${k.rezept}</div>` : ""}

        ${sicherheit ? `<h2>Sicherheit</h2>${sicherheit}` : ""}
        ${verw ? `<div class="warnkasten"><h3>Verwechslungsgefahr</h3><ul>${verw}</ul></div>` : ""}

        <h2>Blüte, Ernte, Aufbewahrung</h2>
        <div class="legende"><span><i style="background:var(--gold-hell)"></i>Blüte</span><span><i style="background:var(--akzent)"></i>Erntezeit</span></div>
        ${monatsLeiste(k)}
        ${absatz(k.sammeln)}
        ${k.lagerung ? `<p><strong>Aufbewahrung:</strong> ${k.lagerung}</p>` : ""}

        ${k.kueche ? `<h2>In der Küche</h2>
          ${k.kueche.essbar ? "" : `<p class="meta">Kein Küchenkraut.</p>`}
          ${absatz(k.kueche.text)}
          ${liste(k.kueche.ideen)}
          ${k.kueche.passt?.length ? `<p><strong>Passt zu:</strong> ${esc(k.kueche.passt.join(", "))}</p>` : ""}` : ""}

        ${passendeSteine.length || zeichen.length || raeuchern || rituale.length ? `<h2>Kräuter und Steine</h2>` : ""}
        ${passendeSteine.length ? `<p>Passende Steine:</p>${chips(passendeSteine, steinChip)}` : ""}
        ${zeichen.length ? `<p>Kraut der Sternzeichen <a href="#/sterne">${esc(zeichen.join(", "))}</a>.</p>` : ""}
        ${raeuchern ? `<p>Zum Räuchern: ${esc(raeuchern.wirkung)} <a href="#/raeuchern">Mehr zum Räuchern</a>.</p>` : ""}
        ${rituale.length ? `<p>Verwendet in: ${rituale.map((r) => `<a href="#/jahr">${esc(r.name)}</a>`).join(", ")}.</p>` : ""}

        <p class="quelle">Quellen: ${esc(k.quelle || "")}</p>
      </div>
    </article>`;
  }

  seiten["beschwerden"] = () => `
    <div class="seite">
      <h1>Healer's Remedies</h1>
      <p class="einleitung">Die Hausapotheke, nach Beschwerden geordnet. Bei jedem Kraut steht kurz, wofür es hilft. Die genaue Menge findest du auf seinem Herbarbogen.</p>
      <div class="warnkasten"><p>Kräuter helfen bei leichten Beschwerden. Hohes oder anhaltendes Fieber, Atemnot, Blut im Urin oder Stuhl, starke Schmerzen, Brustschmerz oder Beschwerden, die nach einigen Tagen nicht besser werden, gehören zur Ärztin oder zum Arzt.</p></div>
      ${Object.entries(BESCHWERDEN).map(([key, b]) => {
        const ks = KR.filter((k) => k.beschwerden?.includes(key));
        return `<section id="${key}">
          <h2>${esc(b.name)}</h2>
          ${absatz(b.text)}
          <ul class="text">${ks.map((k) => `<li><a href="#/kraeuter/${k.id}"><strong>${esc(k.name)}</strong></a>: ${esc(k.kurz)}</li>`).join("")}</ul>
          ${b.mischung ? `<div class="hinweis text"><strong>Heilerinnen-Mischung:</strong> ${b.mischung}</div>` : ""}
        </section>`;
      }).join("")}
    </div>`;

  seiten["zubereitung"] = () => `
    <div class="seite">
      <h1>Preparations</h1>
      <p class="einleitung">Ein Kraut ist nur so gut wie seine Zubereitung. Hier steht, wie aus Blättern, Blüten und Wurzeln Tee, Tinktur, Öl, Salbe und Sirup werden.</p>
      ${K1.zubereitungIntro || ""}
      <div class="raster-2">
        ${(K1.zubereitungen || []).map((z) => `
          <section class="blatt" id="${z.id}">
            <h2 style="margin-top:0;font-size:1.6rem">${esc(z.name)}</h2>
            <p class="meta">${esc(z.fuer)}</p>
            ${absatz(z.text)}
            ${z.zutaten ? `<h4>Du brauchst</h4>${liste(z.zutaten)}` : ""}
            <h4>So geht es</h4>
            <ol>${z.schritte.map((s) => `<li>${s}</li>`).join("")}</ol>
            ${z.haltbar ? `<p><strong>Haltbarkeit:</strong> ${z.haltbar}</p>` : ""}
            ${z.achtung ? `<div class="warnkasten"><p>${z.achtung}</p></div>` : ""}
            ${z.kraeuter?.length ? `<p class="meta">Gut geeignet:</p>${chips(z.kraeuter, krautChip)}` : ""}
          </section>`).join("")}
      </div>
    </div>`;

  seiten["kueche"] = () => `
    <div class="seite">
      <h1>Wild Kitchen</h1>
      <p class="einleitung">Viele Heilkräuter sind auch Nahrung. Was die Zweibeiner Unkraut nennen, ist oft nahrhafter als der Salat aus dem Laden.</p>
      <div class="warnkasten text"><p>Iss nur, was du zu hundert Prozent sicher bestimmt hast. Sammle nicht an Straßenrändern, gespritzten Feldern oder Hundewiesen, und wasche Wildkräuter gründlich. Wegen des Fuchsbandwurms gilt: bodennahe Pflanzen besser erhitzen (über 60 °C).</p></div>
      <h2>Rezepte</h2>
      <div class="raster-2">
        ${(K1.rezepte || []).map((r) => `
          <section class="blatt">
            <h3>${esc(r.name)}</h3>
            <p class="meta">${esc(r.zeit)}${r.menge ? `, ${esc(r.menge)}` : ""}</p>
            ${absatz(r.text)}
            <h4>Zutaten</h4>${liste(r.zutaten)}
            <h4>Zubereitung</h4><ol>${r.schritte.map((s) => `<li>${s}</li>`).join("")}</ol>
            ${r.kraeuter?.length ? chips(r.kraeuter, krautChip) : ""}
          </section>`).join("")}
      </div>
      <h2>Welches Kraut passt wozu</h2>
      <div class="tabelle-wrap"><table class="dosis">
        <thead><tr><th scope="col">Gericht</th><th scope="col">Kräuter</th><th scope="col">Tipp</th></tr></thead>
        <tbody>${(K1.wuerztabelle || []).map((w) => `<tr><td><strong>${esc(w.gericht)}</strong></td><td>${w.kraeuter.map((id) => { const k = kraut(id); return k ? `<a href="#/kraeuter/${k.id}">${esc(k.name)}</a>` : esc(id); }).join(", ")}</td><td>${esc(w.tipp)}</td></tr>`).join("")}</tbody>
      </table></div>
      ${K1.kuecheRegeln || ""}
    </div>`;

  seiten["kalender"] = () => {
    const m = new Date().getMonth() + 1;
    const sortiert = [...KR].sort((a, b) => (Math.min(...(a.ernte || [13])) - Math.min(...(b.ernte || [13]))) || a.name.localeCompare(b.name));
    const zelle = (k, i) => {
      const bl = k.bluete?.includes(i), er = k.ernte?.includes(i);
      const c = bl && er ? "be" : bl ? "bl" : er ? "er" : "";
      return `<td class="${i === m ? "jetzt" : ""}">${c ? `<span class="${c}" title="${bl ? "Blüte" : ""}${bl && er ? " und " : ""}${er ? "Ernte" : ""}"></span>` : ""}</td>`;
    };
    return `
    <div class="seite">
      <h1>Harvest Calendar</h1>
      <p class="einleitung">Wann blüht was, wann wird was geerntet? Der aktuelle Mond ist umrandet. Die Monate gelten für Mitteleuropa im Flachland. In den Bergen und nach kalten Blattleeren verschiebt sich alles um zwei bis vier Wochen.</p>
      <div class="legende"><span><i style="background:var(--gold-hell)"></i>Blüte</span><span><i style="background:var(--akzent)"></i>Ernte</span><span><i style="background:linear-gradient(90deg,var(--gold-hell) 50%,var(--akzent) 50%)"></i>Blüte und Ernte</span></div>
      <div class="tabelle-wrap"><table class="kalender">
        <thead>
          <tr class="jahreszeit-kopf"><th></th><th colspan="2">Blattleere</th><th colspan="3">Blattfrische</th><th colspan="3">Blattgrüne</th><th colspan="3">Blattfall</th><th>Bl.</th></tr>
          <tr><th scope="col">Kraut</th>${MONATE.map((x, i) => `<th scope="col" class="${i + 1 === m ? "jetzt" : ""}">${x}</th>`).join("")}</tr>
        </thead>
        <tbody>${sortiert.map((k) => `<tr><td><a href="#/kraeuter/${k.id}">${esc(k.name)}</a></td>${MONATE.map((_, i) => zelle(k, i + 1)).join("")}</tr>`).join("")}</tbody>
      </table></div>
      ${K1.kalenderText || ""}
    </div>`;
  };

  seiten["sammeln"] = () => `<div class="seite"><div class="text">${K1.sammeln || ""}</div></div>`;

  seiten["doppelgaenger"] = () => `
    <div class="seite">
      <h1>Poisonous Twins</h1>
      <p class="einleitung">Für jedes Heilkraut wächst irgendwo ein Schatten, der ihm ähnlich sieht. Diese Seite ist die wichtigste im ganzen Buch.</p>
      <div class="warnkasten text notruf">
        <h3>Bei Verdacht auf Vergiftung</h3>
        <p>Sofort den Giftnotruf anrufen, nicht abwarten, bis Beschwerden kommen. Pflanzenreste und Fotos mitnehmen. Kein Erbrechen auslösen, keine Milch geben.</p>
        <p><strong>Deutschland:</strong> 112 im Notfall, Giftnotruf je nach Bundesland (z. B. Berlin 030 19240, München 089 19240, Bonn 0228 19240, Erfurt 0361 730730)<br><strong>Österreich:</strong> Vergiftungsinformationszentrale +43 1 406 43 43<br><strong>Schweiz:</strong> Tox Info Suisse 145</p>
      </div>
      ${K1.goldeneRegeln || ""}
      ${GIFT.map((g) => {
        const k = kraut(g.verwechselt[0]);
        return `<section class="paar" id="${g.id}">
          ${k ? `<figure><img src="${bildSrc(k.id, "kraeuter")}" alt="${esc(k.name)}" loading="lazy"><figcaption><strong>${esc(k.name)}</strong> <span class="latein">${esc(k.latein)}</span><br><span class="meta">Heilkraut</span><br><span class="klein">${bildNachweis(k.id)}</span></figcaption></figure>` : "<div></div>"}
          <figure class="gift"><img src="${bildSrc(g.id, "gift")}" alt="${esc(g.name)}, giftig" loading="lazy"><figcaption><strong>${esc(g.name)}</strong> <span class="latein">${esc(g.latein)}</span><br><span class="meta" style="color:var(--warnung)">${esc(g.grad)}</span><br><span class="klein">${bildNachweis(g.id)}</span></figcaption></figure>
          <div class="merkmale">
            <h2 style="margin-top:.5rem">${k ? `${esc(k.name)} oder ${esc(g.name)}?` : esc(g.name)}</h2>
            ${g.verwechselt.length > 1 ? `<p class="meta">Verwechselt mit: ${g.verwechselt.map((id) => { const x = kraut(id); return x ? `<a href="#/kraeuter/${x.id}">${esc(x.name)}</a>` : ""; }).filter(Boolean).join(", ")}</p>` : ""}
            <div class="tabelle-wrap"><table><tbody>
              ${g.merkmale.map((mm) => `<tr><th scope="row">${esc(mm[0])}</th><td>${mm[1]}</td></tr>`).join("")}
            </tbody></table></div>
            <p><strong>Gift und Wirkung:</strong> ${g.gift}</p>
            ${g.tipp ? `<p><strong>Merkregel:</strong> ${g.tipp}</p>` : ""}
          </div>
        </section>`;
      }).join("")}
    </div>`;

  /* ---------- Kapitel II ---------- */
  const steinFilter = { chakra: "", energie: "" };
  seiten["steine"] = (id) => {
    if (id) return steinSeite(id);
    const chakren = window.CHAKREN || [];
    return `
    <div class="seite">
      <h1>Crystal Lexicon</h1>
      <p class="einleitung">Steine sind die Knochen der Erde. Jeder trägt eine eigene Kraft, und jeder will auf seine Weise gepflegt werden.</p>
      <div class="filter">
        <div class="filter-gruppe" data-sgruppe="chakra"><span>Chakra:</span>
          ${chakren.map((c) => { const key = c.name.toLowerCase().replace("chakra", "").replace("plexus", "plexus"); return `<button type="button" data-wert="${chakraKey(c.name)}" aria-pressed="${steinFilter.chakra === chakraKey(c.name)}">${esc(c.name.replace("chakra", ""))}</button>`; }).join("")}
        </div>
        <div class="filter-gruppe" data-sgruppe="energie"><span>Wofür:</span>
          ${["Schutz", "Erdung", "Liebe", "Ruhe", "Mut", "Fülle", "Klarheit", "Intuition"].map((e) => `<button type="button" data-wert="${e}" aria-pressed="${steinFilter.energie === e}">${e}</button>`).join("")}
        </div>
      </div>
      ${(() => { const t = steineTreffer(); return `<p class="anzahl" aria-live="polite">${t.length} von ${ST.length} Steinen</p>
      <div class="vitrine-raster">${t.map((s) => `<a class="vitrine" href="#/steine/${s.id}"><div class="nische"><img src="${bildSrc(s.id, "steine")}" alt="${esc(s.name)}" loading="lazy" width="360" height="480"></div><strong>${esc(s.name)}</strong><span>${esc(s.energie.slice(0, 3).join(", "))}</span></a>`).join("") || `<p class="leer">Kein Stein passt zu beiden Filtern. Nimm einen heraus.</p>`}</div>`; })()}
    </div>`;
  };
  const chakraKey = (n) => ({ "Wurzelchakra": "wurzel", "Sakralchakra": "sakral", "Solarplexus": "solarplexus", "Herzchakra": "herz", "Halschakra": "hals", "Stirnchakra": "stirn", "Kronenchakra": "krone" }[n]);
  const ENERGIE_WORTE = { Schutz: ["Schutz", "Abschirmung"], Erdung: ["Erdung"], Liebe: ["Liebe", "Herz", "Sanftmut", "Selbstannahme", "Mitgefühl", "Vergebung"], Ruhe: ["Ruhe", "Gelassenheit", "Frieden", "Schlaf", "Harmonie"], Mut: ["Mut", "Kraft", "Ausdauer", "Willenskraft", "Leidenschaft", "Lebenskraft"], Fülle: ["Fülle", "Glück", "Wachstum"], Klarheit: ["Klarheit", "Fokus", "Konzentration", "Ordnung", "Logik", "Lernen", "Wahrheit"], Intuition: ["Intuition", "Träume", "Weisheit"] };

  function steineTreffer() {
    return ST.filter((s) => {
      if (steinFilter.chakra && s.chakra !== steinFilter.chakra) return false;
      if (steinFilter.energie) {
        const worte = ENERGIE_WORTE[steinFilter.energie];
        if (!s.energie.some((e) => worte.some((w) => e.includes(w)))) return false;
      }
      return true;
    });
  }

  const PFLEGE_NAMEN = { wasser: "Wasser", salz: "Salz", sonne: "Sonne", mond: "Mondlicht", erde: "Erde", rauch: "Rauch", klang: "Klang" };
  const pflegeWort = (v) => (v === true ? "geeignet" : v === "kurz" ? "nur kurz" : "meiden");
  const pflegeKlasse = (v) => (v === true ? "ja" : v === "kurz" ? "" : "nein");

  function steinSeite(id) {
    const s = stein(id);
    if (!s) return nichtGefunden();
    const ch = (window.CHAKREN || []).find((c) => chakraKey(c.name) === s.chakra);
    return `
    <article class="seite">
      <a class="zurueck" href="#/steine">Zurück zum Crystal Lexicon</a>
      <div class="stein-kopf">
        <figure class="stein-bild"><img src="${bildSrc(s.id, "steine")}" alt="${esc(s.name)}" width="540" height="720"><figcaption>${bildNachweis(s.id)}</figcaption></figure>
        <div>
          <h1>${esc(s.name)}</h1>
          ${s.alt ? `<p class="unterzeile">auch ${esc(s.alt)}</p>` : ""}
          <p class="einleitung">${esc(s.text)}</p>
          <dl class="steckbrief">
            <dt>Farbe</dt><dd>${esc(s.farbe)}</dd>
            <dt>Chakra</dt><dd>${ch ? `<a href="#/energie">${esc(ch.name)}</a>` : "–"}</dd>
            <dt>Element</dt><dd>${esc(s.element)}</dd>
            <dt>Planet</dt><dd>${esc(s.planet)}</dd>
            <dt>Sternzeichen</dt><dd><a href="#/sterne">${esc(s.zeichen.join(", "))}</a></dd>
            <dt>Energie</dt><dd>${esc(s.energie.join(", "))}</dd>
          </dl>
        </div>
      </div>
      <div class="abschnitt">
        <h2>Was er bewirkt</h2>
        ${liste(s.wirkung)}
        <h2>Reinigen und aufladen</h2>
        <ul class="pflege">${Object.entries(PFLEGE_NAMEN).map(([k, n]) => `<li class="${pflegeKlasse(s.pflege[k])}"><b>${n}</b><span>${pflegeWort(s.pflege[k])}</span></li>`).join("")}</ul>
        ${s.warnung ? `<div class="warnkasten"><p>${esc(s.pflegeText)}</p></div>` : `<p>${esc(s.pflegeText)}</p>`}
        ${window.STEINE_KEIN_WASSER.includes(s.id) ? `<p><strong>Kein direktes Edelsteinwasser.</strong> Wenn überhaupt, dann nur <a href="#/wasser">indirekt</a>.</p>` : ""}
        <p><a href="#/reinigen">Alle Reinigungsmethoden</a></p>
        <h2>Mit diesen Kräutern</h2>
        ${chips(s.kraeuter, krautChip)}
      </div>
    </article>`;
  }

  seiten["reinigen"] = () => `
    <div class="seite">
      <h1>Cleansing &amp; Charging</h1>
      <p class="einleitung">Steine nehmen auf, was um sie herum geschieht, wie ein Fell, das den Geruch des Waldes annimmt. Darum wollen sie gereinigt und neu geladen werden.</p>
      <div class="text">
        <h2>Wann reinigen?</h2>
        <ul>
          <li>Wenn ein Stein neu zu dir kommt. Er hat schon viele Pfoten berührt.</li>
          <li>Nach Heilarbeit, Streit, Krankheit oder schweren Tagen.</li>
          <li>Regelmäßig zu <a href="#/mond">Neumond</a> die ganze Sammlung, zu Vollmond aufladen.</li>
          <li>Wenn ein Stein sich „schwer“, stumpf oder fremd anfühlt.</li>
        </ul>
      </div>
      <h2>Reinigen</h2>
      <div class="raster-2">${(window.REINIGUNG || []).map((r) => `<section class="blatt"><h3>${esc(r.name)}</h3><p>${esc(r.text)}</p><p class="meta">${esc(r.wann)}</p></section>`).join("")}</div>
      <h2>Aufladen</h2>
      <div class="raster-2">${(window.AUFLADEN || []).map((r) => `<section class="blatt"><h3>${esc(r.name)}</h3><p>${esc(r.text)}</p></section>`).join("")}</div>
      <h2>Was verträgt welcher Stein?</h2>
      <p class="text">Das ist reine Materialkunde. Manche Steine rosten, lösen sich auf, bleichen aus oder geben Giftiges ab. <strong>ja</strong> heißt geeignet, <strong>kurz</strong> nur kurz, <strong>nein</strong> meiden.</p>
      <div class="tabelle-wrap"><table class="dosis pflegetabelle">
        <thead><tr><th scope="col">Stein</th>${Object.entries(PFLEGE_NAMEN).map(([k, n]) => `<th scope="col">${k === "mond" ? "Mond" : n}</th>`).join("")}</tr></thead>
        <tbody>${ST.map((s) => `<tr><td><a href="#/steine/${s.id}">${esc(s.name)}</a></td>${Object.keys(PFLEGE_NAMEN).map((k) => { const v = s.pflege[k]; return v === true ? `<td>ja</td>` : v === "kurz" ? `<td class="kurz">kurz</td>` : `<td class="nein">nein</td>`; }).join("")}</tr>`).join("")}</tbody>
      </table></div>
    </div>`;

  seiten["sterne"] = () => {
    const aktiv = H.TIERKREIS[H.sonnenzeichen(new Date())];
    const mondZ = H.TIERKREIS[H.lage(new Date()).zeichenIndex];
    return `
    <div class="seite">
      <h1>Star Signs</h1>
      <p class="einleitung">Die Sonne wandert durch zwölf Häuser, der Mond eilt in gut zwei Tagen durch jedes einzelne. Jedes Zeichen hat seine Steine, Kräuter, Düfte und Farben.</p>
      <p>Die Sonne steht gerade ${imZeichen(aktiv).replace(/(\S+)$/, "<strong>$1</strong>")}, der Mond ${imZeichen(mondZ).replace(/(\S+)$/, "<strong>$1</strong>")}.</p>
      <div class="zeichen-raster">${(window.TIERKREIS_INFO || []).map((z) => `
        <section class="zeichen-karte ${z.name === aktiv ? "aktiv" : ""}" id="${z.name.toLowerCase()}">
          <span class="sym" aria-hidden="true">${z.sym}&#xFE0E;</span>
          <h3>${z.name}</h3>
          <p class="meta">${z.daten}</p>
          <p>${esc(z.wesen)}</p>
          <dl>
            <dt>Element</dt><dd>${z.element}</dd>
            <dt>Planet</dt><dd>${z.planet}</dd>
            <dt>Körper</dt><dd>${z.koerper}</dd>
            <dt>Räuchern</dt><dd>${z.rauch}</dd>
            <dt>Kerze</dt><dd>${z.kerze}</dd>
          </dl>
          <p class="meta" style="margin:.6rem 0 .2rem">Steine</p>${chips(z.steine, steinChip)}
          <p class="meta" style="margin:.2rem 0 .2rem">Kräuter</p>${chips(z.kraeuter, krautChip)}
        </section>`).join("")}</div>
      <h2>Die vier Elemente</h2>
      <div class="raster-2 text-voll">
        <section class="blatt"><h3>Feuer</h3><p>Widder, Löwe, Schütze. Mut, Leidenschaft, Tatkraft. Mondtage im Feuer sind Frucht- und Samentage.</p></section>
        <section class="blatt"><h3>Erde</h3><p>Stier, Jungfrau, Steinbock. Beständigkeit, Körper, Fülle. Mondtage in der Erde sind Wurzeltage.</p></section>
        <section class="blatt"><h3>Luft</h3><p>Zwillinge, Waage, Wassermann. Gedanken, Worte, Beziehungen. Mondtage in der Luft sind Blütentage.</p></section>
        <section class="blatt"><h3>Wasser</h3><p>Krebs, Skorpion, Fische. Gefühl, Intuition, Träume. Mondtage im Wasser sind Blatttage.</p></section>
      </div>
    </div>`;
  };

  /* Mondkalender */
  let mondMonat = null;
  seiten["mond"] = () => {
    const jetzt = new Date();
    if (!mondMonat) mondMonat = new Date(jetzt.getFullYear(), jetzt.getMonth(), 1);
    const l = H.lage(jetzt);
    const ph = H.phaseDesTages(jetzt);
    const info = (window.MONDPHASEN || {})[ph.id] || {};
    const tagart = H.TAGART[H.ELEMENT[l.zeichenIndex % 4]];
    const naechste = H.naechstePhasen(jetzt);
    return `
    <div class="seite">
      <h1>Moon Calendar</h1>
      <p class="einleitung">Der Mond ist die große Uhr der Kräuterkundigen. Er sagt, wann man sät und erntet, reinigt und lädt, beginnt und loslässt. Alle Werte werden live für deinen Ort und deine Zeit berechnet.</p>
      <section class="mond-jetzt" aria-labelledby="mond-heute">
        ${H.mondSVG(l.elong, 200, ph.name)}
        <div>
          <h2 id="mond-heute" style="margin-top:0">${ph.name}</h2>
          <p class="unterzeile">${ph.waca}, ${Math.round(l.licht * 100)} % beleuchtet, ${l.zunehmend ? "zunehmend" : "abnehmend"}</p>
          <p>${esc(info.energie || "")}</p>
          <p>Der Mond steht <a href="#/sterne">${imZeichen(H.TIERKREIS[l.zeichenIndex])}</a> (${H.ELEMENT[l.zeichenIndex % 4]}), heute ist ein <strong>${tagart}</strong>: ${esc((window.MOND_TAGE || {})[tagart] || "")}</p>
          <p><strong>Die nächsten Mondpunkte:</strong></p>
          <ul>${naechste.map((n) => `<li>${n.phase.name}: ${n.zeit.toLocaleString("de-DE", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })} Uhr</li>`).join("")}</ul>
        </div>
      </section>
      <section aria-labelledby="mm-titel">
        <div class="mond-navi">
          <button type="button" data-mond="-1" aria-label="Voriger Monat">‹</button>
          <h3 id="mm-titel">${MONATE_LANG[mondMonat.getMonth()]} ${mondMonat.getFullYear()}</h3>
          <button type="button" data-mond="1" aria-label="Nächster Monat">›</button>
          <button type="button" data-mond="0">Heute</button>
        </div>
        <div class="mondmonat">${mondMonatHTML()}</div>
      </section>
      <h2>Die acht Gesichter des Mondes</h2>
      <div class="phasen">${H.PHASEN.map((p, i) => {
        const x = (window.MONDPHASEN || {})[p.id] || {};
        return `<section class="phase">${H.mondSVG(i * 45, 48, p.name)}<h3>${p.name}</h3><p class="meta">${p.waca}</p><p>${esc(x.energie || "")}</p>${liste(x.tun)}<p><strong>Kräuterarbeit:</strong> ${esc(x.kraeuter || "")}</p>${chips(x.steine, steinChip)}</section>`;
      }).join("")}</div>
      <h2>Mond im Tierkreis: die Pflanztage</h2>
      <div class="raster-2">${Object.entries(window.MOND_TAGE || {}).map(([k, v]) => `<section class="blatt"><h3>${k}</h3><p>${esc(v)}</p></section>`).join("")}</div>
      <p class="meta text">Der Mondkalender nutzt hier den tropischen Tierkreis, wie die meisten Mondkalender im Handel. Berechnet nach den Formeln von J. Meeus. Die Zeiten weichen höchstens einige Minuten ab.</p>
    </div>`;
  };

  function mondMonatHTML() {
    const j = mondMonat.getFullYear(), m = mondMonat.getMonth();
    const tage = new Date(j, m + 1, 0).getDate();
    const versatz = (new Date(j, m, 1).getDay() + 6) % 7;
    const heute = new Date();
    let html = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((w) => `<div class="wt">${w}</div>`).join("");
    for (let i = 0; i < versatz; i++) html += `<div></div>`;
    for (let d = 1; d <= tage; d++) {
      const t = new Date(j, m, d, 12);
      const l = H.lage(t);
      const ph = H.phaseDesTages(t);
      const istHeute = heute.getFullYear() === j && heute.getMonth() === m && heute.getDate() === d;
      const haupt = ph.winkel !== undefined;
      html += `<div class="tag ${istHeute ? "heute" : ""}"><span class="nr">${d}</span>${H.mondSVG(l.elong, 26, ph.name)}${haupt ? `<span class="ev">${ph.name}</span>` : ""}<span class="zeichen">${H.TIERKREIS[l.zeichenIndex]}</span></div>`;
    }
    return html;
  }

  seiten["energie"] = () => `
    <div class="seite">
      <h1>Energy Work</h1>
      <p class="einleitung">Alles Lebendige schwingt: der Baum, der Bach, die Katze auf der Mauer und du. Energiearbeit heißt, diese Schwingung wahrzunehmen, zu schützen und zu lenken.</p>
      <div class="text">${(window.ENERGIE_TEXT || "")}</div>
      <h2>Die sieben Chakren</h2>
      <ul class="chakren">${(window.CHAKREN || []).map((c) => `<li><span class="farbe" style="background:${c.farbe}"></span><div><h3 style="margin:0">${c.name} <span class="meta">(${c.sanskrit})</span></h3><p class="meta" style="margin:0 0 .3rem">${c.ort}</p><p style="margin:0 0 .4rem">${c.thema}</p>${chips(c.steine, steinChip)}${chips(c.kraeuter, krautChip)}</div></li>`).join("")}</ul>
    </div>`;

  seiten["raeuchern"] = () => `
    <div class="seite">
      <h1>Smoke &amp; Incense</h1>
      <p class="einleitung">Rauch trägt Gebete nach oben und Schweres nach draußen. Schon unsere Ahnen räucherten Haus und Stall in den langen Nächten der Blattleere.</p>
      <div class="text">${window.RAEUCHERN_TEXT || ""}</div>
      <h2>Räucherwerk</h2>
      <div class="raster-2">${(window.RAEUCHERWERK || []).map((r) => `<section class="blatt"><h3>${esc(r.name)}</h3><p class="meta">${esc(r.teil)}. ${esc(r.anlass)}</p><p>${esc(r.wirkung)}</p>${r.hinweis ? `<p class="klein"><strong>Hinweis:</strong> ${esc(r.hinweis)}</p>` : ""}${r.kraut ? chips([r.kraut], krautChip) : ""}</section>`).join("")}</div>
      <h2>Mischungen</h2>
      <div class="raster-2">${(window.RAEUCHERMISCHUNGEN || []).map((r) => `<section class="blatt"><h3>${esc(r.name)}</h3><p><em>${esc(r.teile)}</em></p><p>${esc(r.text)}</p></section>`).join("")}</div>
    </div>`;

  seiten["kerzen"] = () => `
    <div class="seite">
      <h1>Candles &amp; Stones</h1>
      <p class="einleitung">Eine Flamme ist ein kleines Stück Sonne, das du in die Nacht holst. Neben einem Stein bringt sie Farben und Kristalle zum Leuchten, und mit dem richtigen Duft wird aus einem Abend ein Wohlfühlabend.</p>
      <h2>Welche Kerze passt zu welchem Stein</h2>
      <p class="text">Drei Farben pro Stein, die neben ihm schön aussehen. Stell den Stein etwa eine Handbreit neben die Flamme, nie direkt daneben, damit er nicht heiß wird.</p>
      <div class="raster-2">${(window.KERZE_STEIN || []).map((p) => { const st = stein(p.stein); return `<section class="blatt kerzenpaar">
        <div class="kp-kopf">${st ? `<img src="${bildSrc(st.id, "steine")}" alt="${esc(st.name)}" loading="lazy" width="96" height="96">` : ""}<h3>${st ? `<a href="#/steine/${st.id}">${esc(st.name)}</a>` : ""}</h3></div>
        <ul class="kp-farben">${p.kerzen.map(([n, hex]) => `<li><span class="kerze" style="background:${hex}"></span>${esc(n)}</li>`).join("")}</ul>
        <p>${esc(p.text)}</p></section>`; }).join("")}</div>
      <h2>Was Farben ausstrahlen</h2>
      <div class="tabelle-wrap"><table class="dosis"><tbody>${(window.KERZENFARBEN || []).map((f) => `<tr><td style="width:2.5rem"><span class="kerze" style="background:${f.hex}"></span></td><td><strong>${f.farbe}</strong></td><td>${f.wirkung}</td></tr>`).join("")}</tbody></table></div>
      <h2>Duftkerzen</h2>
      <p class="text">Duftpaare aus Kräutern und Blüten, jeweils mit einem Stein, der gut dazu aussieht.</p>
      <div class="raster-2">${(window.DUFTKERZEN || []).map((d) => `<section class="blatt"><h3>${esc(d.name)}</h3><p class="meta">${esc(d.duft)}</p><p>${esc(d.text)}</p>${chips([d.stein], steinChip)}</section>`).join("")}</div>
      <div class="text">${window.KERZEN_TEXT || ""}</div>
    </div>`;

  seiten["wasser"] = () => `
    <div class="seite">
      <h1>Moon &amp; Sun Waters</h1>
      <p class="einleitung">Wasser nimmt das Licht des Mondes auf, die Wärme der Sonne und die Frische von Regen und Schnee.</p>
      <div class="hinweis text"><p>Für alle Wasser gilt: saubere Gläser, frisches Wasser, abdecken gegen Insekten und Staub. Regen-, Sturm- und Schneewasser sind nur für äußere Zwecke, nie zum Trinken.</p></div>
      <div class="raster-2">${(window.WASSER || []).map((w) => `<section class="blatt" id="${w.id}"><h3>${esc(w.name)}</h3><p class="meta">${esc(w.wann)}</p><p>${esc(w.text)}</p><p><strong>Wofür:</strong> ${esc(w.nutzen)}</p><p><strong>Haltbarkeit:</strong> ${esc(w.haltbar)}</p>${w.warnung ? `<div class="warnkasten"><p>${esc(w.warnung)}</p></div>` : ""}</section>`).join("")}</div>
    </div>`;

  seiten["jahr"] = () => `
    <div class="seite">
      <h1>The Herbal Year</h1>
      <p class="einleitung">Hier fließt alles zusammen: Kraut und Stein, Mond und Kerze, Wasser und Rauch. Durch die vier Jahreszeiten und mit kleinen Anwendungen, die Körper und Seele guttun.</p>
      <h2>Das Kräuterjahr</h2>
      <div class="jahresrad">${(window.JAHRESKREIS || []).map((f) => `<section class="blatt"><h3>${f.name}</h3><p class="meta">${f.datum}, ${f.zeit}</p><p>${esc(f.bedeutung)}</p><p><strong>Was jetzt zu tun ist:</strong> ${esc(f.brauch)}</p><p class="meta">Kräuter</p>${chips(f.kraeuter, krautChip)}<p class="meta">Steine</p>${chips(f.steine, steinChip)}</section>`).join("")}</div>
      <h2>Wohlfühl-Anwendungen</h2>
      <div class="raster-2">${(window.RITUALE || []).map((r) => `<section class="blatt"><h3>${esc(r.name)}</h3><p class="meta">Passende Mondphase: ${esc(r.mond)}. Kerze: ${esc(r.zutaten.kerze)}</p><ol>${r.schritte.map((s) => `<li>${esc(s)}</li>`).join("")}</ol><p class="meta">Kräuter</p>${chips(r.zutaten.kraeuter, krautChip)}<p class="meta">Steine</p>${chips(r.zutaten.steine, steinChip)}</section>`).join("")}</div>
    </div>`;
  seiten["rituale"] = seiten["jahr"];

  seiten["quellen"] = () => `
    <div class="seite">
      <h1>Sources &amp; Credits</h1>
      <div class="text">${K1.quellen || ""}</div>
      <h2>Bildnachweise</h2>
      <p class="text">Alle Fotos stammen von Wikimedia Commons und stehen unter freien Lizenzen. Ein Klick führt zur Originaldatei mit vollständigen Lizenzangaben.</p>
      <ul class="credits">${Object.entries(BILD).map(([id, b]) => {
        const name = kraut(id)?.name || stein(id)?.name || gift(id)?.name || id;
        return `<li><strong>${esc(name)}</strong>: ${esc(b.author || "unbekannt")}, ${esc(b.license)}, <a href="${esc(b.source)}" rel="noopener" target="_blank">Quelle</a></li>`;
      }).join("")}</ul>
      <div class="buchende">
        <p>Hier endet das Buch. Möge der SternenClan deinen Weg erleuchten.</p>
        <button type="button" class="buch-zu" data-zu="hinten">Buch zuklappen</button>
      </div>
    </div>`;

  function nichtGefunden() {
    return `<div class="seite text"><h1>Diese Seite ist verweht</h1><p>Hier liegt kein Blatt. Vielleicht hat der Wind es mitgenommen.</p></div>`;
  }

  /* =====================================================================
     Das Buch: Abschnitte → Buchseiten → Blättern
     ===================================================================== */
  const NACHT_SET = new Set(NACHT);
  const ABS = [];
  const neuerAbschnitt = (id, titel, fn) => ABS.push({ id, titel, fn, nacht: NACHT_SET.has(id.split("/")[0]), start: 0, anzahl: 0 });
  neuerAbschnitt("", "", seiten[""]);
  neuerAbschnitt("kraeuter", "Herbal Guide", () => seiten["kraeuter"]());
  KR.forEach((k) => neuerAbschnitt("kraeuter/" + k.id, k.name, () => krautSeite(k.id)));
  [["beschwerden", "Healer's Remedies"], ["zubereitung", "Preparations"], ["kueche", "Wild Kitchen"], ["kalender", "Harvest Calendar"], ["sammeln", "Gathering & Storing"], ["doppelgaenger", "Poisonous Twins"]]
    .forEach(([i, t]) => neuerAbschnitt(i, t, seiten[i]));
  neuerAbschnitt("steine", "Crystal Lexicon", () => seiten["steine"]());
  ST.forEach((st) => neuerAbschnitt("steine/" + st.id, st.name, () => steinSeite(st.id)));
  [["reinigen", "Cleansing & Charging"], ["sterne", "Star Signs"], ["mond", "Moon Calendar"], ["energie", "Energy Work"], ["raeuchern", "Smoke & Incense"], ["kerzen", "Candles & Stones"], ["wasser", "Moon & Sun Waters"], ["jahr", "The Herbal Year"], ["quellen", "Sources & Credits"]]
    .forEach(([i, t]) => neuerAbschnitt(i, t, seiten[i]));
  const abschnitt = (id) => ABS.find((x) => x.id === id);

  const mess = document.getElementById("mess");
  const ATOM = ".verweise,p,h1,h2,h3,h4,h5,figure,img,svg,a,button,input,label,li,tr,dt,dd,blockquote,.herbar,.vitrine,.chip,.kp-kopf,.mondmonat,.monate,.mond-navi,.legende,.etikett,.tuer,.pflege,.titel-block,.kraut-bild,.stein-bild,.unterzeile,.anzahl";
  const teilbar = (n) => n.nodeType === 1 && !n.matches(ATOM) && n.children.length > 0;

  /* Verteilt das HTML eines Abschnitts auf Seiten fester Höhe. */
  function seitenteilen(html) {
    const quelle = document.createElement("div");
    quelle.innerHTML = html.trim();
    const wurzel = quelle.firstElementChild || quelle;
    const hoehe = mess.clientHeight - 6;
    const ergebnis = [];
    const pfad = [];
    let seite = null, platziert = 0, letztes = null;
    const passt = () => seite.offsetHeight <= hoehe + 1;
    const behaelter = () => (pfad.length ? pfad[pfad.length - 1].kopie : seite);

    function neueSeite() {
      let mitnehmen = null;
      // Eine Überschrift oder ein Steckbrief-Etikett (dt) nie allein am Seitenende stehen lassen (leere Hüllen danach zählen nicht)
      const nurLeereHuellen = (el) => { for (let n = el.nextElementSibling; n; n = n.nextElementSibling) { if (!(n.hasAttribute("data-huelle") && !n.textContent.trim())) return false; } return true; };
      if (letztes && letztes.nodeType === 1 && /^(H[1-4]|DT)$/.test(letztes.tagName) && platziert > 1 && letztes.parentNode && nurLeereHuellen(letztes)) {
        mitnehmen = letztes; letztes.remove();
      }
      seite = wurzel.cloneNode(false);
      mess.replaceChildren(seite);
      ergebnis.push(seite);
      platziert = 0;
      let eltern = seite;
      for (const p of pfad) {
        const k = p.orig.cloneNode(false);
        k.removeAttribute("id");
        k.setAttribute("data-huelle", "");
        k.setAttribute("data-fortsetzung", "");
        if (p.kopf) k.appendChild(p.kopf.cloneNode(true));
        if (p.orig.tagName === "OL" && p.kopie) { k.setAttribute("start", String(parseInt(p.kopie.getAttribute("start") || "1", 10) + p.kopie.querySelectorAll(":scope > li").length)); }
        eltern.appendChild(k);
        p.kopie = k;
        eltern = k;
      }
      if (mitnehmen) { behaelter().appendChild(mitnehmen); platziert = 1; }
    }

    function setze(node) {
      if (node.nodeType === 3) { if (!node.textContent.trim()) return; }
      else if (node.nodeType !== 1) return;
      const b = behaelter();
      b.appendChild(node);
      if (passt()) { platziert++; letztes = node; return; }
      b.removeChild(node);
      if (teilbar(node)) {
        const huelle = node.cloneNode(false);
        huelle.setAttribute("data-huelle", "");
        b.appendChild(huelle);
        if (!passt() && platziert > 0) { b.removeChild(huelle); neueSeite(); setze(node); return; }
        const th = node.tagName === "TABLE" ? node.querySelector(":scope > thead") : null;
        pfad.push({ orig: node, kopie: huelle, kopf: th ? th.cloneNode(true) : null });
        for (const kind of [...node.childNodes]) setze(kind);
        pfad.pop();
        return;
      }
      if (platziert === 0) { b.appendChild(node); platziert++; letztes = node; if (node.classList) node.classList.add("zu-gross"); return; }
      neueSeite();
      setze(node);
    }

    neueSeite();
    for (const kind of [...wurzel.childNodes]) setze(kind);
    mess.replaceChildren();
    ergebnis.forEach((sei) => sei.querySelectorAll("[data-huelle]").forEach((e) => { if (!e.textContent.trim() && !e.querySelector("img,svg,input")) e.remove(); }));
    return ergebnis.filter((sei) => sei.textContent.trim() || sei.querySelector("img,svg"));
  }

  function baueSeite(inhalt, a) {
    const el = document.createElement("div");
    el.className = "buchseite" + (a.nacht ? " nacht" : "");
    el.dataset.abschnitt = a.id;
    el.innerHTML = `<div class="kolumne">${esc(a.titel)}</div><div class="seiteninhalt"></div><div class="seitenzahl"></div>`;
    el.querySelector(".seiteninhalt").appendChild(inhalt);
    return el;
  }

  let blaetter = [];
  let anker = {};
  function nummerieren() {
    blaetter.forEach((el, i) => {
      el.querySelector(".seitenzahl").textContent = i === 0 ? "" : String(i);
      el.classList.toggle("links", quer && i % 2 === 0);
      el.classList.toggle("rechts", !quer || i % 2 === 1);
      el.dataset.nr = i;
    });
    anker = {};
    blaetter.forEach((el, i) => el.querySelectorAll(".seiteninhalt [id]").forEach((e) => { if (anker[e.id] === undefined) anker[e.id] = i; }));
    lesezeichenZeigen();
  }

  const pause = () => new Promise((r) => setTimeout(r, 0));
  async function binden() {
    blaetter = [];
    for (let i = 0; i < ABS.length; i++) {
      const a = ABS[i];
      a.start = blaetter.length;
      const teile = seitenteilen(a.fn());
      teile.forEach((t) => blaetter.push(baueSeite(t, a)));
      a.anzahl = teile.length;
      if (i % 8 === 7) await pause();
    }
    nummerieren();
  }

  function neuBinden(id) {
    const a = abschnitt(id);
    const i = ABS.indexOf(a);
    const teile = seitenteilen(a.fn()).map((t) => baueSeite(t, a));
    blaetter.splice(a.start, a.anzahl, ...teile);
    const diff = teile.length - a.anzahl;
    a.anzahl = teile.length;
    for (let j = i + 1; j < ABS.length; j++) ABS[j].start += diff;
    nummerieren();
    if (pf) { pf.updateFromHtml(blaetter); pf.turnToPage(a.start); nachBlaettern(); }
  }

  /* ---------- Größe der Seiten ---------- */
  const bereich = document.getElementById("buchbereich");
  const rahmen = document.getElementById("buchrahmen");
  let quer = true, mass = { w: 0, h: 0 };
  /* Seitenformat DIN A5 (148 × 210 mm): die Doppelseite ist A4 quer.
     Auf Tablet und Computer so groß wie möglich, die Knöpfe neben dem Buch. */
  const A5 = 210 / 148;
  let seitlich = false;
  function berechneMass() {
    const W = bereich.clientWidth, H = bereich.clientHeight;
    const gross = window.innerWidth >= 600;
    const rahmenRand = window.innerWidth >= 900 ? 16 : 12;
    const rand = gross ? 8 : 6;
    let w, h;
    if (gross) {
      const passend = (hoch, breit, zweiseitig) => {
        let ww = zweiseitig ? breit / 2 : breit;
        ww = Math.min(ww, hoch / A5);
        return [ww, ww * A5];
      };
      const innenB = W - 2 * rand - rahmenRand;
      const innenH = H - 2 * rand - rahmenRand;
      quer = window.innerWidth >= 900 && W > H * 1.05;
      // Variante 1: Knöpfe links und rechts neben dem Buch
      let [w1, h1] = passend(innenH, innenB - 2 * 64, quer);
      // Variante 2: Knopfleiste unter dem Buch
      let [w2, h2] = passend(innenH - 58, innenB, quer);
      if (w1 >= w2) { w = w1; h = h1; seitlich = true; } else { w = w2; h = h2; seitlich = false; }
      if (quer && w < 300) { quer = false; [w, h] = passend(innenH - 58, innenB, false); seitlich = false; }
    } else {
      quer = false;
      seitlich = false;
      w = Math.min(W - 2 * rand - rahmenRand, 600);
      h = Math.min(H - 2 * rand - rahmenRand - 96, Math.round(w * 1.9));
    }
    bereich.classList.toggle("seitlich", seitlich);
    mass = { w: Math.floor(w), h: Math.floor(h) };
    const px = quer ? Math.round(Math.max(26, mass.w * 0.065)) : (gross ? 30 : 20);
    document.documentElement.style.setProperty("--sw", mass.w + "px");
    document.documentElement.style.setProperty("--sh", mass.h + "px");
    document.documentElement.style.setProperty("--px", px + "px");
  }

  /* ---------- StPageFlip ---------- */
  let pf = null;
  function aufbauen(startSeite) {
    if (pf) { try { pf.destroy(); } catch (e) { /* schon weg */ } pf = null; }
    const block = document.createElement("div");
    block.id = "buchblock";
    rahmen.querySelector("#buchblock")?.remove();
    rahmen.prepend(block);
    const breite = quer ? mass.w * 2 : mass.w;
    rahmen.style.width = breite + 2 * parseFloat(getComputedStyle(rahmen).paddingLeft) + "px";
    block.style.width = breite + "px";
    pf = new St.PageFlip(block, {
      width: mass.w, height: mass.h, size: "fixed", autoSize: true,
      minWidth: mass.w, maxWidth: mass.w, minHeight: mass.h, maxHeight: mass.h,
      usePortrait: true, showCover: false, startPage: Math.max(0, Math.min(startSeite, blaetter.length - 1)),
      mobileScrollSupport: false, clickEventForward: true, disableFlipByClick: true,
      showPageCorners: true, maxShadowOpacity: 0.45, flippingTime: ruhig() ? 1 : 850, swipeDistance: 25, startZIndex: 2,
    });
    pf.loadFromHTML(blaetter);
    pf.on("flip", () => nachBlaettern());
    pf.on("changeOrientation", () => nachBlaettern());
    nachBlaettern();
  }

  const aktuelleSeite = () => (pf ? pf.getCurrentPageIndex() : 0);
  function abschnittVon(i) {
    let tr = ABS[0];
    for (const a of ABS) { if (a.start <= i) tr = a; else break; }
    return tr;
  }
  function sichtbarerAbschnitt() {
    const i = aktuelleSeite();
    const kandidat = quer && blaetter[i + 1] ? i + 1 : i;
    return abschnittVon(kandidat);
  }

  let eigenerHash = false;
  const anzeige = document.getElementById("seitenanzeige");
  function nachBlaettern() {
    const i = aktuelleSeite();
    const a = sichtbarerAbschnitt();
    const ziel = "#/" + a.id;
    if (location.hash !== ziel && !(a.id === "" && (location.hash === "" || location.hash === "#/"))) {
      eigenerHash = true;
      history.replaceState(null, "", ziel);
      eigenerHash = false;
    }
    const oberteil = a.id.split("/")[0];
    document.querySelectorAll(".register a").forEach((x) => {
      const t = x.getAttribute("href").replace(/^#\/?/, "");
      if (t && t === oberteil) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current");
    });
    const bis = quer && blaetter[i + 1] ? `–${i + 1}` : "";
    anzeige.textContent = i === 0 ? `Titelseite${quer ? " und Seite 1" : ""}, ${blaetter.length - 1} Seiten` : `Seite ${i}${bis} von ${blaetter.length - 1}${a.titel ? `: ${a.titel}` : ""}`;
    document.title = a.titel ? `${a.titel} – Nature's Secrets` : "Nature's Secrets";
    lesezeichenKnopf();
  }

  function springe(ziel) {
    const [pfad, ank] = ziel.replace(/^#\/?/, "").split("#");
    const a = abschnitt(pfad);
    if (!a) return;
    let seite = a.start;
    if (ank && anker[ank] !== undefined) seite = anker[ank];
    if (!pf) { startBei = seite; return; }
    const i = aktuelleSeite();
    const sichtbar = quer ? [i, i + 1] : [i];
    if (sichtbar.includes(seite)) { nachBlaettern(); return; }
    if (ruhig()) pf.turnToPage(seite); else pf.flip(seite);
  }

  /* ---------- Lesezeichen ---------- */
  const LZ_KEY = "natures-secrets-lesezeichen";
  const lzLesen = () => { try { return JSON.parse(localStorage.getItem(LZ_KEY) || "null"); } catch (e) { return null; } };
  const lzSchreiben = (v) => { try { if (v) localStorage.setItem(LZ_KEY, JSON.stringify(v)); else localStorage.removeItem(LZ_KEY); } catch (e) { /* privat */ } };
  function lzSeite() {
    const lz = lzLesen();
    if (!lz) return null;
    const a = abschnitt(lz.abschnitt);
    if (!a) return null;
    return a.start + Math.min(lz.versatz || 0, Math.max(0, a.anzahl - 1));
  }
  function lesezeichenZeigen() {
    const n = lzSeite();
    blaetter.forEach((el, i) => el.classList.toggle("lesezeichen", i === n));
    document.querySelectorAll("[data-lz-springen]").forEach((b) => { b.hidden = n === null; });
  }
  const btnLz = document.getElementById("lesezeichen-setzen");
  function lesezeichenKnopf() {
    const n = lzSeite();
    const i = aktuelleSeite();
    const hier = n !== null && (n === i || (quer && n === i + 1));
    btnLz.setAttribute("aria-pressed", String(hier));
    btnLz.querySelector("span").textContent = hier ? "Lesezeichen entfernen" : "Lesezeichen setzen";
  }
  btnLz.addEventListener("click", () => {
    const n = lzSeite();
    const i = aktuelleSeite();
    if (n !== null && (n === i || (quer && n === i + 1))) lzSchreiben(null);
    else {
      const ziel = quer && blaetter[i + 1] && i !== 0 ? i + 1 : i;
      const a = abschnittVon(ziel);
      lzSchreiben({ abschnitt: a.id, versatz: ziel - a.start });
    }
    lesezeichenZeigen();
    lesezeichenKnopf();
  });
  function zumLesezeichen() {
    const n = lzSeite();
    if (n === null || !pf) return;
    register(false);
    if (ruhig()) pf.turnToPage(n); else pf.flip(n);
  }

  /* ---------- Bedienung ---------- */
  document.getElementById("zurueck-blaettern").addEventListener("click", () => pf && pf.flipPrev());
  document.getElementById("vor-blaettern").addEventListener("click", () => pf && pf.flipNext());
  document.addEventListener("keydown", (e) => {
    if (!pf || !szene.hidden || e.target.closest("input,textarea,select")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); pf.flipNext(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); pf.flipPrev(); }
  });

  // Filter, Suche und Mondkalender innerhalb der Seiten
  let suchTimer = null;
  document.addEventListener("click", (e) => {
    const lzb = e.target.closest("[data-lz-springen]");
    if (lzb) { zumLesezeichen(); return; }
    const kb = e.target.closest(".filter-gruppe[data-gruppe] button");
    if (kb) {
      const gruppe = kb.closest(".filter-gruppe").dataset.gruppe;
      if (gruppe === "essbar") filterZustand.essbar = !filterZustand.essbar;
      else filterZustand[gruppe] = filterZustand[gruppe] === kb.dataset.wert ? "" : kb.dataset.wert;
      neuBinden("kraeuter");
      return;
    }
    const sb = e.target.closest("[data-sgruppe] button");
    if (sb) {
      const gr = sb.closest("[data-sgruppe]").dataset.sgruppe;
      steinFilter[gr] = steinFilter[gr] === sb.dataset.wert ? "" : sb.dataset.wert;
      neuBinden("steine");
      return;
    }
    const mb = e.target.closest("[data-mond]");
    if (mb) {
      const d = +mb.dataset.mond;
      const n = new Date();
      mondMonat = d === 0 ? new Date(n.getFullYear(), n.getMonth(), 1) : new Date(mondMonat.getFullYear(), mondMonat.getMonth() + d, 1);
      neuBinden("mond");
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id !== "suche") return;
    filterZustand.q = e.target.value;
    clearTimeout(suchTimer);
    suchTimer = setTimeout(() => {
      neuBinden("kraeuter");
      const fokus = (n) => {
        const f = document.getElementById("suche");
        if (!f) return;
        f.focus({ preventScroll: true });
        f.setSelectionRange(f.value.length, f.value.length);
        if (document.activeElement !== f && n > 0) setTimeout(() => fokus(n - 1), 60);
      };
      requestAnimationFrame(() => fokus(5));
    }, 450);
  });

  /* Register (Inhaltsverzeichnis) als Schublade auf kleineren Bildschirmen */
  const knopf = document.querySelector(".baendchen");
  const reg = document.getElementById("register");
  function register(offen) {
    reg.classList.toggle("offen", offen);
    knopf.setAttribute("aria-expanded", String(offen));
  }
  knopf.addEventListener("click", () => register(!reg.classList.contains("offen")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") register(false); });
  document.addEventListener("click", (e) => { if (reg.classList.contains("offen") && !reg.contains(e.target) && !knopf.contains(e.target)) register(false); });
  reg.addEventListener("click", (e) => { if (e.target.closest("a")) register(false); });

  window.addEventListener("hashchange", () => {
    if (eigenerHash) return;
    if (!szene.hidden && !laeuft) { zeigeBuch(); merke("1"); }
    springe(location.hash || "#/");
  });

  /* Neu binden nur bei echten Größenänderungen (Drehen, Fenstergröße),
     nicht wenn der Browser beim Wischen seine Adressleiste ein- und ausblendet. */
  let groesseTimer = null;
  let letzteGroesse = { b: window.innerWidth, h: window.innerHeight };
  function neuMessen(erzwingen) {
    clearTimeout(groesseTimer);
    groesseTimer = setTimeout(async function pruefen() {
      const b = window.innerWidth, h = window.innerHeight;
      const breiteAnders = Math.abs(b - letzteGroesse.b) > 2;
      const hoeheAnders = Math.abs(h - letzteGroesse.h) > Math.max(140, letzteGroesse.h * 0.18);
      if (!erzwingen && !breiteAnders && !hoeheAnders) return;
      if (!pf) return;
      if (pf.getState() !== "read") { groesseTimer = setTimeout(pruefen, 400); return; }
      letzteGroesse = { b, h };
      const alt = { ...mass, quer };
      const a = sichtbarerAbschnitt();
      const versatz = aktuelleSeite() - a.start;
      berechneMass();
      if (alt.w === mass.w && alt.h === mass.h && alt.quer === quer) return;
      await binden();
      aufbauen(a.start + Math.max(0, Math.min(versatz, a.anzahl - 1)));
    }, erzwingen ? 350 : 400);
  }
  window.addEventListener("resize", () => neuMessen(false));

  /* ---------- Vollbild ---------- */
  const btnVoll = document.getElementById("vollbild");
  const istApp = () => window.matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches || navigator.standalone === true;
  const kannVoll = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  btnVoll.hidden = !kannVoll || istApp();
  btnVoll.addEventListener("click", () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else {
      const el = document.documentElement;
      const r = (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: "hide" });
      if (r && r.catch) r.catch(() => {});
    }
  });
  const nachVollbild = () => {
    const an = !!(document.fullscreenElement || document.webkitFullscreenElement);
    btnVoll.setAttribute("aria-pressed", String(an));
    btnVoll.querySelector("span").textContent = an ? "Vollbild beenden" : "Vollbild";
    neuMessen(true);
  };
  document.addEventListener("fullscreenchange", nachVollbild);
  document.addEventListener("webkitfullscreenchange", nachVollbild);

  /* ---------- Das geschlossene Buch: öffnen, schließen, umdrehen ---------- */
  const szene = document.getElementById("szene");
  const buch3d = document.getElementById("buch3d");
  const buch = document.getElementById("buch");
  const btnAuf = document.getElementById("buch-oeffnen");
  const btnDreh = document.getElementById("buch-umdrehen");
  const btnLzSzene = document.getElementById("buch-lesezeichen");
  function ruhig() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  const warte = (ms) => new Promise((r) => setTimeout(r, ruhig() ? 0 : ms));
  const merke = (v) => { try { sessionStorage.setItem("buchOffen", v); } catch (e) { /* privat */ } };
  const gemerkt = () => { try { return sessionStorage.getItem("buchOffen") === "1"; } catch (e) { return false; } };
  let laeuft = false;
  let startBei = 0;
  let gebunden = null;

  function zeigeSzene() {
    szene.hidden = false;
    szene.classList.remove("weg");
    buch.setAttribute("aria-hidden", "true");
    buch.inert = true;
    btnLzSzene.hidden = lzLesen() === null;
  }
  function zeigeBuch() {
    szene.hidden = true;
    buch.removeAttribute("aria-hidden");
    buch.inert = false;
    buch.classList.remove("erscheint"); void buch.offsetWidth; buch.classList.add("erscheint");
  }

  async function oeffnen(zumLz) {
    if (laeuft) return; laeuft = true;
    buch3d.classList.remove("hinten");
    buch3d.classList.add("dreht");
    await warte(650);
    buch3d.classList.add("offen");
    await Promise.all([warte(1150), gebunden]);
    if (zumLz === true) { const n = lzSeite(); if (n !== null) pf.turnToPage(n); }
    else if (!location.hash || location.hash === "#/") pf.turnToPage(0);
    nachBlaettern();
    szene.classList.add("weg");
    await warte(450);
    zeigeBuch();
    merke("1");
    laeuft = false;
  }

  async function schliessen(seite) {
    if (laeuft) return; laeuft = true;
    register(false);
    merke("0");
    btnAuf.hidden = seite === "hinten";
    btnLzSzene.hidden = seite === "hinten" || lzLesen() === null;
    btnDreh.hidden = seite !== "hinten";
    if (seite === "hinten") {
      buch3d.classList.remove("offen", "dreht");
      buch3d.classList.add("hinten");
      zeigeSzene();
      btnLzSzene.hidden = true;
    } else {
      buch3d.classList.remove("hinten");
      buch3d.classList.add("dreht", "offen");
      zeigeSzene();
      await warte(80);
      buch3d.classList.remove("offen");
      await warte(1100);
      buch3d.classList.remove("dreht");
    }
    (seite === "hinten" ? btnDreh : btnAuf).focus();
    laeuft = false;
  }

  btnAuf.addEventListener("click", () => oeffnen(false));
  btnLzSzene.addEventListener("click", () => oeffnen(true));
  btnDreh.addEventListener("click", () => {
    buch3d.classList.remove("hinten");
    btnDreh.hidden = true; btnAuf.hidden = false;
    btnLzSzene.hidden = lzLesen() === null;
    btnAuf.focus();
  });
  buch3d.addEventListener("click", () => { if (!buch3d.classList.contains("hinten")) oeffnen(false); });
  document.addEventListener("click", (e) => {
    const zu = e.target.closest("[data-zu]");
    if (zu) schliessen(zu.dataset.zu);
  });

  /* ---------- Als App installieren und offline lesen ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  let installAngebot = null;
  const installKnoepfe = () => document.querySelectorAll("[data-installieren]");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installAngebot = e;
    if (!istApp()) installKnoepfe().forEach((b) => { b.hidden = false; });
  });
  window.addEventListener("appinstalled", () => { installAngebot = null; installKnoepfe().forEach((b) => { b.hidden = true; }); });
  document.addEventListener("click", async (e) => {
    if (!e.target.closest("[data-installieren]") || !installAngebot) return;
    installAngebot.prompt();
    await installAngebot.userChoice.catch(() => null);
    installAngebot = null;
    installKnoepfe().forEach((b) => { b.hidden = true; });
  });
  const istApple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (istApple && !istApp()) document.querySelectorAll(".ios-hinweis").forEach((p) => { p.hidden = false; });

  /* ---------- Schriften: vor dem Messen der Seiten wirklich laden ---------- */
  async function schriftenLaden() {
    const schnitte = ['400 1rem "Alegreya"', 'italic 400 1rem "Alegreya"', '500 1rem "Alegreya"', '700 1rem "Alegreya"', 'italic 500 1rem "Alegreya"', '400 1rem "IM Fell English"', 'italic 400 1rem "IM Fell English"'];
    const laden = Promise.all(schnitte.map((f) => document.fonts.load(f).catch(() => null))).then(() => document.fonts.ready);
    await Promise.race([laden, new Promise((r) => setTimeout(r, 5000))]);
  }
  // Kommt eine Schrift erst später an (langsames Netz), das Buch an derselben Stelle neu setzen
  let schriftTimer = null;
  document.fonts.addEventListener("loadingdone", () => {
    if (!pf) return;
    clearTimeout(schriftTimer);
    schriftTimer = setTimeout(async () => {
      if (pf.getState() !== "read") return;
      const a = sichtbarerAbschnitt();
      const versatz = aktuelleSeite() - a.start;
      await binden();
      aufbauen(a.start + Math.max(0, Math.min(versatz, a.anzahl - 1)));
    }, 300);
  });

  /* ---------- Druckmodus für das PDF (index.html?druck) ---------- */
  if (new URLSearchParams(location.search).has("druck")) {
    document.documentElement.classList.add("druckmodus");
    szene.hidden = true;
    (async () => {
      await schriftenLaden();
      quer = true;
      document.documentElement.style.setProperty("--sw", "148mm");
      document.documentElement.style.setProperty("--sh", "210mm");
      document.documentElement.style.setProperty("--px", "16mm");
      await binden();
      const ziel = document.createElement("div");
      ziel.className = "druck";
      const deckel = (src, alt) => { const d = document.createElement("div"); d.className = "druck-deckel"; d.innerHTML = `<img src="${src}" alt="${alt}">`; return d; };
      ziel.appendChild(deckel("img/buch/cover.jpg", "Cover"));
      blaetter.forEach((el) => ziel.appendChild(el));
      ziel.appendChild(deckel("img/buch/rueckseite.jpg", "Rückseite"));
      document.body.replaceChildren(ziel);
      ziel.querySelectorAll("img").forEach((i) => i.removeAttribute("loading"));
      await Promise.all([...ziel.querySelectorAll("img")].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
      document.body.dataset.fertig = String(blaetter.length);
    })();
    return;
  }

  /* ---------- Start ---------- */
  const startseite = location.hash.replace(/^#\/?/, "") === "";
  if (startseite && !gemerkt()) zeigeSzene(); else zeigeBuch();
  gebunden = (async () => {
    await schriftenLaden();
    berechneMass();
    await binden();
    const ziel = location.hash.replace(/^#\/?/, "");
    if (ziel) springe("#/" + ziel);
    aufbauen(startBei);
    bereich.classList.add("gebunden");
  })();
})();

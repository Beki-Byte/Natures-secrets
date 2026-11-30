# Nature's Secrets

Ein interaktives Kräuter- und Steinbuch, ganz auf Deutsch, mit einem Hauch Waldkatzen-Sprache (Blattfrische, Blattgrüne, Blattfall, Blattleere).

- **Chapter I: Herbal Guide.** 49 Heilkräuter mit echten Fotos, Wirkung, Dosierung, Gegenanzeigen, Blüte- und Erntezeit, Aufbewahrung, Küche und passenden Steinen. Dazu Zubereitungen (Tee, Tinktur, Öl, Salbe, Sirup, Oxymel…), Wildkräuterküche mit Rezepten, Sammelkalender, Sammel- und Lagerwissen und die giftigen Doppelgänger.
- **Chapter II: Stones & Energy.** 35 Steine mit Energie und Pflege, Reinigen und Aufladen, Sternzeichen, ein live berechneter Mondkalender, Energiearbeit und Chakren, Räuchern, Kerzen und Steine (Farbpaare, Duftkerzen), Mond- und Sonnenwasser, das Kräuterjahr und Wohlfühl-Anwendungen. Alles mit den Kräutern verknüpft.

## Das Buch

Die Seite startet mit dem geschlossenen Buch (Cover, Buchrücken und Rückseite in `img/buch/`). „Buch öffnen“ klappt den Deckel auf. Danach ist es ein echtes Blätterbuch:

- Alle Kapitel, jedes Kraut und jeder Stein werden automatisch auf Buchseiten fester Größe verteilt (`js/app.js`, Funktion `seitenteilen`). Listen, Raster und Tabellen werden dabei sauber über Seiten umbrochen.
- Blättern: Seite mit Maus oder Finger an der Ecke greifen und ziehen, wischen, die Pfeile unter dem Buch oder die Pfeiltasten. Das Umblättern macht die Bibliothek [StPageFlip](https://github.com/Nodlik/StPageFlip) (MIT, in `js/vendor/`, leicht angepasst, damit Links, Knöpfe und das Suchfeld in den Seiten anklickbar bleiben).
- Am großen Bildschirm liegt das Buch als Doppelseite da, das Inhaltsverzeichnis daneben. Am Handy ist es eine Seite, das rote Lesebändchen öffnet das Inhaltsverzeichnis.
- Lesezeichen: „Lesezeichen setzen“ unter dem Buch. Es wird im Browser gespeichert und erscheint als rotes Bändchen auf der Seite. „Zum Lesezeichen“ im Inhaltsverzeichnis und „Beim Lesezeichen weiterlesen“ auf dem Cover springen dorthin.

## Ansehen

Einfach `index.html` im Browser öffnen. Es braucht keinen Server und keinen Build-Schritt.

## Veröffentlichen mit GitHub Pages

1. Diesen Stand nach `main` mergen.
2. Im Repository unter **Settings → Pages** bei „Source“ **GitHub Actions** wählen.
3. Der Workflow `.github/workflows/pages.yml` veröffentlicht die Seite bei jedem Push auf `main`.

## Aufbau

| Ordner | Inhalt |
| --- | --- |
| `index.html` | Seitengerüst |
| `css/style.css` | Gestaltung (Kapitel I: Herbarium bei Tag, Kapitel II: Sternenkabinett bei Nacht) |
| `js/app.js` | Seiten und Navigation |
| `js/himmel.js` | Mondphasen, Mond im Tierkreis, Sonnwenden (nach J. Meeus) |
| `data/kraeuter.js`, `data/kraeuter2.js` | Die Herbarbögen |
| `data/gift.js` | Giftige Doppelgänger |
| `data/kapitel1.js` | Einleitung, Beschwerden, Zubereitungen, Rezepte, Sammelwissen, Quellen |
| `data/steine.js`, `data/kapitel2.js` | Steine, Mond, Sterne, Räuchern, Kerzen, Wasser, Kräuterjahr |
| `data/bildnachweise.json` | Lizenzangaben der Fotos (Wikimedia Commons) |
| `research_notes/`, `reports/` | Recherche: Abgleich mit den EU-Monographien (HMPC/EMA), BfR, Kommission E |

Ein neues Kraut hinzufügen: einen Eintrag in `data/kraeuter2.js` nach dem Muster der anderen ergänzen und ein Foto als `img/kraeuter/<id>.jpg` ablegen. Für die Bildnachweise den Eintrag in `data/bildnachweise.json` ergänzen und `python3 tools/bildnachweise.py` ausführen.

## Quellen und Sicherheit

Dosierungen und Gegenanzeigen folgen den aktuellen EU-Monographien des HMPC (Europäische Arzneimittel-Agentur), geprüft am 30.11.2026. Wo es keine gibt, stützen sie sich auf die Kommission E oder sind als Volksheilkunde gekennzeichnet. Das Buch ersetzt keine ärztliche oder pharmazeutische Beratung.

Fotos: Wikimedia Commons, freie Lizenzen, Nachweise im Anhang der Seite.

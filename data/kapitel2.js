/* Kapitel II – Stones & Energy: Mond, Sterne, Energie, Räuchern, Kerzen, Wasser, Rituale */

window.MONDPHASEN = {
  "neumond": {
    energie: "Stille, Rückzug, Same im dunklen Boden. Die Nacht ist am tiefsten, und alles Neue beginnt unsichtbar.",
    tun: ["Wünsche und Absichten aufschreiben","Steine reinigen (Neumond ist Reinigungszeit)","Fasten, ruhen, Räume entrümpeln","Neue Vorhaben still beginnen"],
    kraeuter: "Gut zum Ansetzen neuer Tinkturen und Ölauszüge, die mit dem Mond wachsen sollen. Reinigende Tees wie Brennnessel oder Löwenzahn passen.",
    steine: ["mondstein","obsidian","labradorit","rauchquarz"]
  },
  "zunehmende-sichel": {
    energie: "Der erste silberne Faden am Abendhimmel. Hoffnung, Planung, sanfter Anfang.",
    tun: ["Pläne schmieden und erste Schritte gehen","Samen säen, Stecklinge setzen","Absicht in eine Kerze ritzen"],
    kraeuter: "Blattkräuter sammeln, die man frisch verwenden will. Aufbauende Tees.",
    steine: ["aventurin","moosachat","citrin"]
  },
  "erstes-viertel": {
    energie: "Halbes Licht, ganzer Wille. Hindernisse zeigen sich, und man wächst an ihnen.",
    tun: ["Entscheidungen treffen","Mut-Rituale mit roter oder oranger Kerze","Dranbleiben"],
    kraeuter: "Kräftigende Kräuter: Brennnessel, Thymian, Rosmarin.",
    steine: ["karneol","tigerauge","jaspis"]
  },
  "zunehmend": {
    energie: "Der Mond schwillt an, Kraft sammelt sich. Was jetzt genährt wird, wächst.",
    tun: ["Fülle- und Glücksrituale","Pflanzen düngen, Kräuter pflegen","Kräftigende Bäder"],
    kraeuter: "Oberirdische Pflanzenteile gelten jetzt als besonders saftig. Gut für Salben, die „aufbauen“ sollen.",
    steine: ["citrin","pyrit","granat"]
  },
  "vollmond": {
    energie: "Mondhoch. Alles ist voll, hell, offen. Gefühle und Ahnungen sind stark, Schlaf ist oft leicht.",
    tun: ["Steine im Mondlicht aufladen","Mondwasser ansetzen","Dankbarkeitsritual","Weissagen, Träume deuten, Tarot"],
    kraeuter: "Traditionell die Nacht, um Blüten und Zauberkräuter für Rituale zu schneiden (Johanniskraut, Beifuß, Holunderblüten).",
    steine: ["mondstein","selenit","bergkristall","amethyst"]
  },
  "abnehmend": {
    energie: "Der Mond gibt ab, was er gesammelt hat. Zeit zu ernten, zu teilen und zu lösen.",
    tun: ["Loslass-Rituale","Räuchern zur Reinigung","Schlechte Gewohnheiten ablegen"],
    kraeuter: "Gute Zeit für Wurzeln (Baldrian, Engelwurz, Löwenzahn) und zum Trocknen von Kräutern.",
    steine: ["rauchquarz","turmalin","obsidian"]
  },
  "letztes-viertel": {
    energie: "Rückblick und Bilanz. Was hat gedient, was darf gehen?",
    tun: ["Aufräumen, Ausmisten","Bannkreis und Schutzrituale","Vergebung üben"],
    kraeuter: "Entschlackende und reinigende Tees, Räucherungen mit Salbei und Wacholder.",
    steine: ["rhodonit","schungit","onyx"]
  },
  "abnehmende-sichel": {
    energie: "Der alte Mond, kurz vor der Dunkelheit. Ruhe, Heilung, Schlaf.",
    tun: ["Ausruhen und schlafen","Meditieren","Steine für die Neumond-Reinigung bereitlegen"],
    kraeuter: "Beruhigende Schlaftees: Melisse, Lavendel, Hopfen, Baldrian.",
    steine: ["amethyst","selenit","rauchquarz"]
  }
};

/* Mond im Tierkreis – traditionelle Pflanztage */
window.MOND_TAGE = {
  "Wurzeltag": "Wurzeln graben, Wurzelgemüse säen, Wurzeltinkturen ansetzen.",
  "Blatttag": "Blattkräuter sammeln und gießen. Für Tee zum Trocknen eher meiden (traditionell feuchte Tage).",
  "Blütentag": "Blüten pflücken, Blütenöle und Blütensirup ansetzen, Blumen schneiden.",
  "Frucht- und Samentag": "Früchte und Samen ernten (Hagebutten, Holunderbeeren, Fenchel), Obstbäume pflegen."
};

window.TIERKREIS_INFO = [
  { name:"Widder", sym:"♈", daten:"21. März – 20. April", element:"Feuer", planet:"Mars", wesen:"Mutig, ungeduldig, voller Anfangskraft. Der erste Funke der Blattfrische.", steine:["karneol","rubin","haematit","jaspis"], kraeuter:["brennnessel","ingwer","rosmarin","thymian"], rauch:"Rosmarin, Wacholder", kerze:"Rot", koerper:"Kopf" },
  { name:"Stier", sym:"♉", daten:"21. April – 20. Mai", element:"Erde", planet:"Venus", wesen:"Genießerisch, treu, beständig. Liebt gutes Essen, weiche Kissen und blühende Gärten.", steine:["rosenquarz","smaragd","aventurin","moosachat"], kraeuter:["malve","frauenmantel","hagebutte","thymian"], rauch:"Rose, Benzoe", kerze:"Grün oder Rosa", koerper:"Hals, Nacken" },
  { name:"Zwillinge", sym:"♊", daten:"21. Mai – 21. Juni", element:"Luft", planet:"Merkur", wesen:"Neugierig, gesprächig, wendig. Hat immer drei Gedanken zugleich.", steine:["citrin","achat","tigerauge","aquamarin"], kraeuter:["pfefferminze","lavendel","fenchel","anis"], rauch:"Lavendel, Mastix", kerze:"Gelb", koerper:"Lunge, Arme, Hände" },
  { name:"Krebs", sym:"♋", daten:"22. Juni – 22. Juli", element:"Wasser", planet:"Mond", wesen:"Fürsorglich, gefühlvoll, häuslich. Hüter des Nests und der Erinnerungen.", steine:["mondstein","selenit","rubin","smaragd"], kraeuter:["melisse","kamille","linde","frauenmantel"], rauch:"Myrrhe, Kamille", kerze:"Silber oder Weiß", koerper:"Brust, Magen" },
  { name:"Löwe", sym:"♌", daten:"23. Juli – 23. August", element:"Feuer", planet:"Sonne", wesen:"Großherzig, stolz, strahlend. Steht gern im Licht und wärmt alle um sich.", steine:["bernstein","tigerauge","citrin","pyrit"], kraeuter:["johanniskraut","ringelblume","rosmarin","kamille"], rauch:"Weihrauch, Johanniskraut", kerze:"Gold oder Orange", koerper:"Herz, Rücken" },
  { name:"Jungfrau", sym:"♍", daten:"24. August – 23. September", element:"Erde", planet:"Merkur", wesen:"Genau, heilkundig, hilfsbereit. Die geborene Kräuterkundige mit ordentlichem Vorratsschrank.", steine:["moosachat","amazonit","peridot","karneol"], kraeuter:["fenchel","kuemmel","baldrian","pfefferminze"], rauch:"Fenchelsamen, Salbei", kerze:"Braun oder Grün", koerper:"Darm, Verdauung" },
  { name:"Waage", sym:"♎", daten:"24. September – 23. Oktober", element:"Luft", planet:"Venus", wesen:"Harmonisch, gerecht, schönheitsliebend. Sucht immer die Mitte.", steine:["rosenquarz","jade","lapislazuli","peridot"], kraeuter:["maedesuess","rotklee","thymian","hagebutte"], rauch:"Rosenblüten, Sandelholz", kerze:"Rosa oder Hellblau", koerper:"Nieren, Haut" },
  { name:"Skorpion", sym:"♏", daten:"24. Oktober – 22. November", element:"Wasser", planet:"Mars, Pluto", wesen:"Tief, leidenschaftlich, verwandelnd. Kennt die Schatten und fürchtet sie nicht.", steine:["obsidian","granat","malachit","labradorit"], kraeuter:["engelwurz","beifuss","brombeere","ingwer"], rauch:"Myrrhe, Beifuß", kerze:"Tiefrot oder Schwarz", koerper:"Unterleib, Blase" },
  { name:"Schütze", sym:"♐", daten:"23. November – 21. Dezember", element:"Feuer", planet:"Jupiter", wesen:"Abenteuerlustig, philosophisch, frei. Folgt dem Pfad hinter dem Horizont.", steine:["lapislazuli","tuerkis","sodalith","amethyst"], kraeuter:["salbei","loewenzahn","mariendistel","anis"], rauch:"Salbei, Zeder", kerze:"Violett oder Königsblau", koerper:"Hüfte, Leber" },
  { name:"Steinbock", sym:"♑", daten:"22. Dezember – 20. Januar", element:"Erde", planet:"Saturn", wesen:"Ausdauernd, ernst, verlässlich. Steigt langsam, aber sicher auf jeden Gipfel.", steine:["onyx","rauchquarz","turmalin","granat"], kraeuter:["beinwell","schachtelhalm","koenigskerze","beifuss"], rauch:"Fichtenharz, Wacholder", kerze:"Dunkelgrün oder Braun", koerper:"Knochen, Knie, Haut" },
  { name:"Wassermann", sym:"♒", daten:"21. Januar – 19. Februar", element:"Luft", planet:"Uranus, Saturn", wesen:"Eigenwillig, visionär, freundschaftlich. Denkt Dinge, die noch niemand gedacht hat.", steine:["amethyst","aquamarin","labradorit","amazonit"], kraeuter:["holunder","schafgarbe","fenchel","pfefferminze"], rauch:"Lavendel, Benzoe", kerze:"Türkis oder Elektrischblau", koerper:"Waden, Kreislauf" },
  { name:"Fische", sym:"♓", daten:"20. Februar – 20. März", element:"Wasser", planet:"Neptun, Jupiter", wesen:"Träumerisch, mitfühlend, durchlässig. Schwimmt zwischen den Welten.", steine:["amethyst","aquamarin","fluorit","mondstein"], kraeuter:["linde","hopfen","lavendel","holunder"], rauch:"Myrrhe, Lavendel", kerze:"Meergrün oder Lila", koerper:"Füße, Lymphe" }
];

window.CHAKREN = [
  { name:"Wurzelchakra", sanskrit:"Muladhara", farbe:"#B3261E", ort:"Beckenboden", thema:"Erdung, Sicherheit, Urvertrauen", steine:["haematit","jaspis","granat","turmalin","rauchquarz"], kraeuter:["engelwurz","loewenzahn","brennnessel","baldrian"] },
  { name:"Sakralchakra", sanskrit:"Svadhisthana", farbe:"#E07020", ort:"Unterbauch", thema:"Lebensfreude, Kreativität, Sinnlichkeit", steine:["karneol","mondstein"], kraeuter:["frauenmantel","ringelblume","schafgarbe"] },
  { name:"Solarplexus", sanskrit:"Manipura", farbe:"#E9B824", ort:"Magengrube", thema:"Selbstwert, Willenskraft, Mitte", steine:["citrin","tigerauge","pyrit","bernstein"], kraeuter:["kamille","pfefferminze","fenchel","johanniskraut"] },
  { name:"Herzchakra", sanskrit:"Anahata", farbe:"#3F9B4F", ort:"Brustmitte", thema:"Liebe, Mitgefühl, Vergebung", steine:["rosenquarz","aventurin","jade","rhodonit","malachit"], kraeuter:["weissdorn","melisse","hagebutte","linde"] },
  { name:"Halschakra", sanskrit:"Vishuddha", farbe:"#3D8FD1", ort:"Kehle", thema:"Ausdruck, Wahrheit, Stimme", steine:["aquamarin","amazonit","tuerkis","chrysokoll"], kraeuter:["salbei","thymian","spitzwegerich","koenigskerze","malve"] },
  { name:"Stirnchakra", sanskrit:"Ajna", farbe:"#3F3F9E", ort:"zwischen den Augenbrauen", thema:"Intuition, Weitblick, inneres Auge", steine:["lapislazuli","sodalith","fluorit","labradorit"], kraeuter:["lavendel","rosmarin","beifuss"] },
  { name:"Kronenchakra", sanskrit:"Sahasrara", farbe:"#8D5BB8", ort:"Scheitel", thema:"Verbindung, Spiritualität, Frieden", steine:["amethyst","bergkristall","selenit"], kraeuter:["lavendel","linde"] }
];

window.REINIGUNG = [
  { id:"wasser", name:"Fließendes Wasser", text:"Den Stein unter kühles, fließendes Wasser halten (Bach, Regen oder Wasserhahn) und dabei vorstellen, wie alles Schwere davonfließt. 1–2 Minuten reichen. Danach gut trocknen lassen.", wann:"Nach Gebrauch, nach Heilarbeit, wenn ein Stein „trüb“ wirkt." },
  { id:"salz", name:"Salz (trocken, indirekt)", text:"Der sanfteste Weg: Den Stein in eine kleine Glasschale legen und diese in eine größere Schale mit grobem Meersalz stellen. So zieht das Salz, ohne den Stein zu berühren. Über Nacht. Salz danach wegwerfen, nie wiederverwenden. Direktes Salz oder Salzwasser nur für sehr harte Steine wie Bergkristall, Jaspis oder Granat.", wann:"Bei starker Belastung, nach Krankheit oder Streit." },
  { id:"rauch", name:"Rauch", text:"Den Stein durch den Rauch von Salbei, Beifuß, Wacholder oder Weihrauch führen, mehrmals im Uhrzeigersinn. Für alle Steine geeignet, auch für die empfindlichen.", wann:"Immer möglich, besonders zu Neumond." },
  { id:"klang", name:"Klang", text:"Klangschale, Glöckchen, Stimmgabel oder einfach Summen: Der Ton schüttelt alte Schwingungen ab. Ideal für viele Steine auf einmal und für empfindliche Steine.", wann:"Regelmäßig, zum Beispiel jeden Neumond für die ganze Sammlung." },
  { id:"erde", name:"Erde", text:"Den Stein für einen Tag bis einen Mondzyklus in Gartenerde oder einen Blumentopf vergraben. Die Erde nimmt auf, was er trägt. Danach abbürsten. Nicht für poröse und wasserempfindliche Steine.", wann:"Wenn ein Stein sehr erschöpft wirkt oder lange vergessen lag." },
  { id:"druse", name:"Bergkristall-Druse oder Selenit", text:"Den Stein über Nacht auf eine Amethyst- oder Bergkristall-Druse oder eine Selenitplatte legen. Reinigt und lädt zugleich, für alle Steine.", wann:"Täglich möglich, ideal für Schmuck und Handschmeichler." },
  { id:"kraeuterbett", name:"Kräuterbett", text:"Den Stein in eine Schale mit getrockneten Rosenblüten, Lavendel, Salbei oder Ringelblumen betten. Sanft und duftend. Kräuter danach dem Feuer oder der Erde übergeben.", wann:"Für Herzsteine (Rosenquarz, Rhodonit) und Schlafsteine (Amethyst)." },
  { id:"atem", name:"Atem", text:"Den Stein in die Hand nehmen, eine klare Absicht fassen und dreimal kräftig darüber pusten. Die schnellste Methode, wenn nichts anderes zur Hand ist.", wann:"Unterwegs, zwischendurch." }
];

window.AUFLADEN = [
  { name:"Vollmondlicht", text:"Steine am Vollmondabend aufs Fensterbrett oder nach draußen legen und am Morgen vor Sonnenaufgang wieder hereinholen. Für alle Steine geeignet und besonders für Mondsteine, Selenit, Amethyst und Rosenquarz." },
  { name:"Morgensonne", text:"Eine bis zwei Stunden in der milden Morgensonne. Nur für Feuersteine wie Karneol, Citrin (kurz), Jaspis, Pyrit, Granat und Tigerauge. Farbsteine bleichen aus! Klare Kugeln nie in die Sonne (Brandgefahr)." },
  { name:"Bergkristall", text:"Kleine Bergkristalle um den Stein legen oder ihn auf eine Druse setzen. Der Bergkristall verstärkt und füllt auf." },
  { name:"Erde und Pflanzen", text:"Den Stein in einen Topf mit einer gesunden Pflanze legen (Rosmarin, Salbei oder Lavendel). Pflanze und Stein stärken sich gegenseitig." },
  { name:"Absicht", text:"Den gereinigten Stein in beide Hände nehmen, ans Herz halten und laut oder in Gedanken sagen, wofür er dir dienen soll. Ein Stein ohne Auftrag ist wie eine Kerze ohne Docht." }
];

window.RAEUCHERWERK = [
  { id:"salbei", name:"Gartensalbei", teil:"Blätter", wirkung:"Reinigt Räume, Steine und die Aura. Klärt nach Streit und Krankheit.", anlass:"Hausreinigung, Neumond, Umzug", kraut:"salbei", hinweis:"Heimischer Gartensalbei ist dem Weißen Salbei ebenbürtig. Weißen Salbei nur aus nachhaltigem Anbau kaufen, Wildbestände sind übererntet." },
  { id:"beifuss", name:"Beifuß", teil:"Kraut", wirkung:"Das „Mutterkraut“ der Räucherkunst. Öffnet für Träume und Visionen, schützt, begleitet Übergänge.", anlass:"Sonnwende, Samhain, Traumarbeit", kraut:"beifuss", hinweis:"In der Schwangerschaft nicht räuchern." },
  { id:"wacholder", name:"Wacholder", teil:"Nadeln, Beeren, Holz", wirkung:"Alter Schutz- und Reinigungsrauch der Alpen und des Nordens. Desinfizierend, vertreibt Schweres.", anlass:"Rauhnächte, Krankenzimmer lüften, Schutz", kraut:null, hinweis:"Nur sicher bestimmten Gemeinen Wacholder verwenden. Sadebaum und andere Zierwacholder sind giftig." },
  { id:"fichtenharz", name:"Fichten- und Kiefernharz", teil:"Harz", wirkung:"Der Weihrauch des Nordens. Stärkt, wärmt, gibt Halt und Mut in der dunklen Zeit.", anlass:"Blattleere, Erschöpfung, Rauhnächte", kraut:null, hinweis:"Nur Harz sammeln, das schon ausgetreten ist. Nie den Baum anritzen." },
  { id:"weihrauch", name:"Weihrauch", teil:"Harz (Boswellia)", wirkung:"Heiligt Räume, hebt die Stimmung, verbindet mit dem Göttlichen.", anlass:"Segnung, Meditation, Feste", kraut:null, hinweis:"Nicht zu viel. Gut lüften." },
  { id:"myrrhe", name:"Myrrhe", teil:"Harz", wirkung:"Erdet, heilt, tröstet. Ein Rauch für Abschied und Trauer.", anlass:"Trauer, Loslassen, Neumond", kraut:null, hinweis:"" },
  { id:"lavendel", name:"Lavendel", teil:"Blüten", wirkung:"Entspannt, reinigt sanft, bringt Frieden ins Schlafzimmer.", anlass:"Abends, Schlaf, Kinderzimmer (sparsam, gut lüften)", kraut:"lavendel", hinweis:"" },
  { id:"rosmarin", name:"Rosmarin", teil:"Nadeln", wirkung:"Belebt, schärft den Geist, schützt. Wurde früher in Krankenzimmern verbrannt.", anlass:"Lernen, Morgen, Schutz", kraut:"rosmarin", hinweis:"" },
  { id:"johanniskraut", name:"Johanniskraut", teil:"Blüten, Kraut", wirkung:"Bringt Sonnenlicht ins Haus, vertreibt Schwermut. Das Kraut der Sommersonnwende.", anlass:"Litha, Blattleere-Trübsinn", kraut:"johanniskraut", hinweis:"" },
  { id:"maedesuess", name:"Mädesüß", teil:"Blüten", wirkung:"Süßer, mandelartiger Duft. Für Liebe, Frieden und Freude.", anlass:"Liebesrituale, Hochzeiten, Beltane", kraut:"maedesuess", hinweis:"" },
  { id:"engelwurz", name:"Engelwurz", teil:"Wurzel", wirkung:"Stärkster heimischer Schutzrauch. Gibt Kraft und Engelsschutz.", anlass:"Schutz, Rauhnächte, Kraftlosigkeit", kraut:"engelwurz", hinweis:"Engelwurz nur aus der Apotheke oder sicher bestimmt sammeln, Verwechslung mit Schierling ist tödlich." },
  { id:"thymian", name:"Thymian", teil:"Kraut", wirkung:"Mut und Reinigung. Vertreibt Albträume.", anlass:"Mut, Krankenzimmer", kraut:"thymian", hinweis:"" },
  { id:"rose", name:"Rosenblüten", teil:"Blüten", wirkung:"Öffnet das Herz, für Liebe und Selbstliebe.", anlass:"Liebe, Versöhnung, Venus-Freitag", kraut:"hagebutte", hinweis:"" },
  { id:"holunder", name:"Holunderblüten", teil:"Blüten", wirkung:"Der Holunder ist Wohnort der Frau Holle. Seine Blüten schützen Haus und Ahnen.", anlass:"Ahnen, Schutz, Samhain", kraut:"holunder", hinweis:"" },
  { id:"kamille", name:"Kamille", teil:"Blüten", wirkung:"Beruhigt, tröstet, macht milde. Gut für Kinder- und Krankenzimmer.", anlass:"Trost, Beruhigung", kraut:"kamille", hinweis:"" }
];

window.RAEUCHERMISCHUNGEN = [
  { name:"Hausreinigung zu Neumond", teile:"2 Teile Salbei, 1 Teil Wacholder, 1 Teil Beifuß, eine Prise Fichtenharz", text:"Von hinten nach vorne durch jeden Raum gehen, besonders in Ecken und hinter Türen. Danach alle Fenster öffnen, damit das Alte gehen kann." },
  { name:"Schutzkreis", teile:"1 Teil Engelwurz, 1 Teil Wacholder, 1 Teil Johanniskraut, 1 Teil Weihrauch", text:"Für Schwellen, Haustür und den eigenen Schlafplatz." },
  { name:"Traumpfad", teile:"2 Teile Beifuß, 1 Teil Lavendel, 1 Teil Holunderblüten", text:"Kurz vor dem Schlafen ganz sparsam im Schlafzimmer räuchern, dann gut lüften. Traumtagebuch bereitlegen." },
  { name:"Herzöffner", teile:"2 Teile Rosenblüten, 1 Teil Mädesüß, 1 Teil Melisse, eine Prise Benzoe", text:"Für Freitage, Versöhnung und Liebesrituale." },
  { name:"Blattleere-Sonne", teile:"2 Teile Johanniskraut, 1 Teil Fichtenharz, 1 Teil Rosmarin, ein paar Orangenschalen", text:"Gegen Trübsinn in dunklen Wochen. Bringt Wärme und Licht ins Haus." },
  { name:"Rauhnacht-Mischung", teile:"Wacholder, Fichtenharz, Beifuß, Salbei, Engelwurz, zu gleichen Teilen", text:"Für die zwölf Nächte zwischen den Jahren. Jede Nacht ein Raum oder das ganze Haus." }
];

window.KERZENFARBEN = [
  { farbe:"Weiß", hex:"#F4F2EA", wirkung:"Reinheit, Schutz, Neubeginn. Ersetzt jede andere Farbe." },
  { farbe:"Rot", hex:"#A3262A", wirkung:"Leidenschaft, Mut, Lebenskraft, Liebe." },
  { farbe:"Rosa", hex:"#E7A3B8", wirkung:"Selbstliebe, Freundschaft, Zärtlichkeit, Versöhnung." },
  { farbe:"Orange", hex:"#E0782C", wirkung:"Freude, Kreativität, Erfolg, Antrieb." },
  { farbe:"Gelb", hex:"#E8C33C", wirkung:"Lernen, Kommunikation, Heiterkeit, Sonne." },
  { farbe:"Grün", hex:"#3E8A4C", wirkung:"Heilung, Wachstum, Fülle, Natur, Kräuterzauber." },
  { farbe:"Hellblau", hex:"#8DB8DE", wirkung:"Frieden, Ruhe, Wahrheit, Schlaf." },
  { farbe:"Dunkelblau", hex:"#27407A", wirkung:"Weisheit, Intuition, Schutz bei Nacht." },
  { farbe:"Violett", hex:"#6E4C9A", wirkung:"Spiritualität, Magie, Weissagung, Verbindung." },
  { farbe:"Braun", hex:"#7A5432", wirkung:"Erdung, Haus und Heim, Tiere, Stabilität." },
  { farbe:"Schwarz", hex:"#1E1E22", wirkung:"Bannen, Schutz, Loslassen, Schattenarbeit." },
  { farbe:"Silber", hex:"#BFC5CF", wirkung:"Mond, Intuition, Träume, weibliche Kraft." },
  { farbe:"Gold", hex:"#C9A13E", wirkung:"Sonne, Erfolg, Wohlstand, Feiern." }
];

window.WOCHENTAGE = [
  { tag:"Montag", planet:"Mond", farbe:"Silber, Weiß", fuer:"Träume, Intuition, Familie, Mondwasser", stein:"mondstein", kraut:"melisse" },
  { tag:"Dienstag", planet:"Mars", farbe:"Rot", fuer:"Mut, Kraft, Schutz, Durchsetzung", stein:"karneol", kraut:"brennnessel" },
  { tag:"Mittwoch", planet:"Merkur", farbe:"Gelb, Orange", fuer:"Lernen, Reisen, Briefe, Verhandlungen", stein:"achat", kraut:"pfefferminze" },
  { tag:"Donnerstag", planet:"Jupiter", farbe:"Blau, Violett", fuer:"Wohlstand, Wachstum, Glück, Gerechtigkeit", stein:"lapislazuli", kraut:"salbei" },
  { tag:"Freitag", planet:"Venus", farbe:"Rosa, Grün", fuer:"Liebe, Freundschaft, Schönheit, Versöhnung", stein:"rosenquarz", kraut:"hagebutte" },
  { tag:"Samstag", planet:"Saturn", farbe:"Schwarz, Braun", fuer:"Bannen, Schutz, Ordnung, Abschluss", stein:"onyx", kraut:"schachtelhalm" },
  { tag:"Sonntag", planet:"Sonne", farbe:"Gold, Gelb", fuer:"Erfolg, Gesundheit, Lebensfreude", stein:"citrin", kraut:"johanniskraut" }
];

window.WASSER = [
  { id:"mondwasser", name:"Vollmondwasser", wann:"Vollmondnacht", text:"Eine Glaskaraffe oder ein Einmachglas mit frischem Trinkwasser oder Quellwasser füllen, locker abdecken (Tuch oder Deckel ohne festen Verschluss) und über Nacht ins Mondlicht stellen, draußen oder ans Fenster. Vor Sonnenaufgang hereinholen. Wer mag, legt einen gereinigten Bergkristall oder Mondstein daneben (nicht hinein, siehe Edelsteinwasser) und spricht eine Absicht.", nutzen:"Zum Besprühen von Räumen und Steinen, für Rituale und Bäder, zum Gießen der Kräuter, ins Badewasser. Zum Trinken nur, wenn es Trinkwasser war, abgedeckt stand und am selben Tag verbraucht wird.", haltbar:"Zum Trinken: am selben Tag. Für Rituale: kühl gelagert etwa eine Woche, mit einem Schuss Alkohol (z. B. Wodka, 1:4) länger." },
  { id:"neumondwasser", name:"Neumondwasser", wann:"Neumondnacht", text:"Wie Mondwasser, aber in der dunklen Nacht des Neumonds angesetzt. Es trägt die Kraft des Anfangs und der Reinigung.", nutzen:"Für Reinigungsrituale, zum Abwaschen von Türschwellen, für Wunschrituale.", haltbar:"Wie Mondwasser." },
  { id:"sonnenwasser", name:"Sonnenwasser", wann:"Ein klarer Morgen, am kräftigsten zur Sommersonnwende", text:"Wasser in einem klaren Glas von Sonnenaufgang bis Mittag in die Sonne stellen. Mit Johanniskraut- oder Ringelblumenblüten daneben wird es zum Sonnenzauber.", nutzen:"Für Kraft, Mut, Erfolg und Freude, zum Gießen, für Waschungen am Morgen.", haltbar:"1–2 Tage kühl." },
  { id:"regenwasser", name:"Regenwasser", wann:"Bei sanftem Regen", text:"In einer sauberen Schale im Freien auffangen, nicht von Dächern oder Regenrinnen. Blattfrische-Regen gilt als besonders fruchtbar, der erste Regen im Mai als Schönheitswasser.", nutzen:"Zum Gießen der Kräuter, für Wachstumsrituale, zum Reinigen von Steinen. Nicht trinken.", haltbar:"Wenige Tage." },
  { id:"sturmwasser", name:"Sturmwasser", wann:"Bei Gewitter und Sturm", text:"Regenwasser, das während eines Gewitters aufgefangen wird, trägt wilde, aufrüttelnde Kraft. Nur auffangen, wenn man dabei sicher im Haus bleiben kann!", nutzen:"Für Mut, Durchbruch, Bann- und Schutzzauber. Nicht trinken.", haltbar:"Wenige Tage, kühl und dunkel." },
  { id:"tauwasser", name:"Morgentau", wann:"Vor Sonnenaufgang, besonders am 1. Mai und zur Johannisnacht", text:"Tau mit einem sauberen Tuch von Gras und Frauenmantelblättern abstreifen und in ein Glas auswringen. Die Tropfen in den Frauenmantelblättern hießen bei den Alchemisten „Himmelswasser“.", nutzen:"Traditionell als Schönheitswasser fürs Gesicht (abseits von Straßen und Hundewiesen sammeln).", haltbar:"Sofort verwenden." },
  { id:"schneewasser", name:"Schneewasser", wann:"Blattleere, nach frischem Schnee", text:"Frischen, sauberen Schnee weit weg von Straßen in einer Schale sammeln und langsam im Haus schmelzen lassen.", nutzen:"Für Reinigung, Ruhe, Neubeginn und Rauhnacht-Rituale. Nicht trinken.", haltbar:"Wenige Tage." },
  { id:"quellwasser", name:"Quellwasser", wann:"Jederzeit", text:"Wasser aus einer bekannten, sauberen Quelle schöpfen und der Quelle zum Dank etwas zurückgeben, etwa ein Lied oder ein paar Haferflocken, aber nichts, das nicht in den Wald gehört.", nutzen:"Basis für alle anderen Wasser. Trinkqualität ist bei Naturquellen nicht garantiert.", haltbar:"1–2 Tage." },
  { id:"edelsteinwasser", name:"Edelsteinwasser (indirekt)", wann:"Jederzeit, gern zu Vollmond", text:"Die sichere Methode: Den gereinigten Stein in ein kleines, sauberes Glas oder Fläschchen legen und dieses in eine Karaffe mit Wasser stellen. So überträgt sich die Energie, ohne dass der Stein das Wasser berührt. Mehrere Stunden oder über Nacht stehen lassen. Direkt ins Wasser dürfen nur harte, ungefärbte, unbehandelte Quarze (Bergkristall, Amethyst, Rosenquarz, Rauchquarz).", nutzen:"Zum Trinken (wenn es Trinkwasser war und am selben Tag), Besprühen, Gießen.", haltbar:"Am selben Tag verbrauchen.", warnung:"Viele Steine enthalten giftige Stoffe (Kupfer, Schwefel, Fluor) oder lösen sich auf. Niemals direkt ins Trinkwasser: Malachit, Chrysokoll, Türkis, Azurit, Pyrit, Lapislazuli, Fluorit, Selenit, Hämatit, Bernstein, Zinnober, Realgar, Auripigment, Galenit sowie alle gefärbten oder geklebten Steine." },
  { id:"kraeuterwasser", name:"Kräuterwasser und Blütenwasser", wann:"Zur Blütezeit", text:"Eine Handvoll frischer, sicher bestimmter Blüten (Rose, Lavendel, Holunder, Ringelblume) in ein Glas geben, mit frisch abgekochtem, warmem Wasser übergießen, abdecken und einige Stunden ziehen lassen, je nach Ritual in Sonne oder Mond. Abseihen.", nutzen:"Als Gesichtswasser, Raumspray, Ritualbad, zum Segnen von Steinen.", haltbar:"Im Kühlschrank 2–3 Tage. Für länger ein Schuss Alkohol oder kleine Mengen einfrieren." }
];

window.RITUALE = [
  { name:"Schlafkissen der stillen Nacht", mond:"abnehmend", zutaten:{ kraeuter:["lavendel","hopfen","melisse","kamille"], steine:["amethyst"], kerze:"Hellblau" },
    schritte:["Je eine Handvoll getrockneter Hopfenzapfen, Lavendelblüten, Melisse und Kamille mischen.","In ein kleines Leinensäckchen füllen, einen gereinigten Amethyst dazulegen und zunähen.","Bei hellblauer Kerze halten und dreimal sagen: „Ruh dich aus, mein müdes Herz.“","Neben oder unter das Kopfkissen legen. Alle zwei bis drei Monde erneuern."] },
  { name:"Schutzsäckchen für die Schwelle", mond:"abnehmend oder Neumond", zutaten:{ kraeuter:["johanniskraut","engelwurz","rosmarin","salbei"], steine:["turmalin","obsidian"], kerze:"Schwarz oder Weiß" },
    schritte:["Haus vorher mit Salbei ausräuchern.","Getrocknete Kräuter mit einem Stück Schörl in ein rotes oder schwarzes Säckchen geben.","Dreimal knoten und bei Kerzenlicht den Schutzwunsch sprechen.","Über die Haustür hängen oder in die Nähe der Schwelle legen."] },
  { name:"Neumond-Wunschkerze", mond:"neumond", zutaten:{ kraeuter:["rosmarin","thymian"], steine:["mondstein","bergkristall"], kerze:"Weiß oder Grün" },
    schritte:["Einen Wunsch in der Gegenwartsform auf Papier schreiben („Ich bin…“, „Ich habe…“).","Den Wunsch mit einer Nadel in die Kerze ritzen, die Kerze mit etwas Kräuteröl von der Mitte zu den Enden salben.","Mondstein und Bergkristall davorlegen, die Kerze anzünden und den Wunsch laut lesen.","Kerze unter Aufsicht abbrennen lassen oder an den folgenden Abenden weiterbrennen bis Vollmond."] },
  { name:"Vollmond-Dankbarkeit", mond:"vollmond", zutaten:{ kraeuter:["holunder","linde","beifuss"], steine:["selenit","mondstein","bergkristall"], kerze:"Silber oder Weiß" },
    schritte:["Mondwasser ansetzen und alle Steine zum Aufladen ins Mondlicht legen.","Mit Beifuß und Holunderblüten räuchern.","Drei Dinge aufschreiben, für die du in diesem Mondzyklus dankbar bist, und drei, die du loslassen willst.","Das Loslass-Papier sicher verbrennen und die Asche am nächsten Tag der Erde übergeben."] },
  { name:"Herzbad zur Selbstliebe", mond:"zunehmend (am liebsten ein Freitag)", zutaten:{ kraeuter:["hagebutte","melisse","lavendel","ringelblume"], steine:["rosenquarz","rhodonit"], kerze:"Rosa" },
    schritte:["Rosenblüten, Melisse, Lavendel und Ringelblumen mit heißem Wasser übergießen und 10 Minuten ziehen lassen.","Abseihen und ins Badewasser geben (oder als Fußbad).","Rosenquarz an den Wannenrand legen (nicht ins Wasser mit Rhodonit), rosa Kerze anzünden.","Sich selbst drei liebevolle Sätze sagen, laut."] },
  { name:"Lernhilfe für Prüfungen", mond:"zunehmend", zutaten:{ kraeuter:["rosmarin","pfefferminze","salbei"], steine:["fluorit","sodalith","achat"], kerze:"Gelb" },
    schritte:["Einen Zweig Rosmarin auf den Schreibtisch legen (Rosmarin ist das Kraut der Erinnerung).","Fluorit oder Sodalith neben die Bücher legen.","Vor dem Lernen eine Tasse Pfefferminztee trinken und eine gelbe Kerze entzünden.","Am Prüfungstag den Achat in die Tasche stecken."] },
  { name:"Erdungsritual nach schweren Tagen", mond:"jederzeit", zutaten:{ kraeuter:["brennnessel","engelwurz"], steine:["haematit","rauchquarz","jaspis"], kerze:"Braun" },
    schritte:["Barfuß auf Erde oder Gras stellen (im Winter: Hände auf einen Baum legen).","In jeder Hand einen Erdungsstein halten.","Sich vorstellen, wie Wurzeln aus den Füßen tief in die Erde wachsen und alles Schwere abfließt.","Danach eine Tasse Brennnesseltee trinken."] },
  { name:"Wohlstandsglas", mond:"zunehmend", zutaten:{ kraeuter:["thymian","rosmarin","kamille","loewenzahn"], steine:["citrin","pyrit","aventurin"], kerze:"Grün oder Gold" },
    schritte:["Ein kleines Glas schichten mit Reis, Kamillenblüten, Thymian, Rosmarin und getrockneten Löwenzahnblüten.","Eine Münze, einen Citrin und ein Stück Aventurin hineinlegen. Pyrit trocken obenauf.","Mit grünem Kerzenwachs versiegeln.","Ins Arbeitszimmer oder neben die Kasse stellen."] },
  { name:"Mut-Tee für große Schritte", mond:"erstes Viertel", zutaten:{ kraeuter:["thymian","ingwer","rosmarin"], steine:["karneol","tigerauge"], kerze:"Rot oder Orange" },
    schritte:["Eine Tasse Thymian-Ingwer-Tee aufgießen (1 TL Thymian, 2 Scheiben frischer Ingwer, 10 Minuten).","Karneol in die linke, Tigerauge in die rechte Hand nehmen.","Beim Trinken dreimal das Vorhaben aussprechen.","Die Steine an dem großen Tag bei dir tragen."] },
  { name:"Kräutersegen für die Hausapotheke", mond:"vollmond", zutaten:{ kraeuter:["schafgarbe","johanniskraut","kamille","ringelblume"], steine:["moosachat","bergkristall"], kerze:"Grün" },
    schritte:["Alle frisch gefüllten Tee- und Salbengläser auf einen Tisch stellen.","Moosachat und Bergkristall in die Mitte legen, grüne Kerze entzünden.","Mit Mondwasser sanft die Gläser besprühen und um Heilkraft bitten.","Gläser beschriften (Kraut, Datum, Mondphase) und dunkel verstauen."] }
];

window.JAHRESKREIS = [
  { name:"Imbolc", datum:"1./2. Februar", zeit:"Blattleere", bedeutung:"Das Licht kehrt zurück. Lichtmess, das Fest der ersten Regung unter der Erde und der Reinigung.", kraeuter:["gaensebluemchen","birke","brennnessel"], steine:["bergkristall","amethyst","granat"], brauch:"Haus gründlich reinigen, weiße Kerzen in alle Fenster stellen, Samen segnen, Brigid-Kreuz flechten." },
  { name:"Ostara", datum:"Frühlings-Tagundnachtgleiche (um 20. März)", zeit:"Blattfrische", bedeutung:"Tag und Nacht im Gleichgewicht. Das Leben erwacht, alles drängt ans Licht.", kraeuter:["loewenzahn","baerlauch","vogelmiere","gaensebluemchen"], steine:["aventurin","rosenquarz","moosachat"], brauch:"Erste Wildkräuter sammeln, Eier mit Pflanzenfarben färben, Saatgut ausbringen, Neunkräutersuppe kochen." },
  { name:"Beltane", datum:"30. April / 1. Mai", zeit:"Blattfrische", bedeutung:"Walpurgis und Maifest. Fruchtbarkeit, Liebe, Lebensfeuer, die Schleier zur Feenwelt sind dünn.", kraeuter:["weissdorn","gundermann","schluesselblume","gaensebluemchen"], steine:["karneol","rosenquarz","smaragd"], brauch:"Weißdornzweige über die Tür, Maibowle, Tau am Morgen des 1. Mai sammeln, über ein kleines Feuer springen." },
  { name:"Litha", datum:"Sommersonnwende (um 21. Juni), Johannistag 24. Juni", zeit:"Blattgrüne", bedeutung:"Der längste Tag. Die Sonne steht auf ihrem Mondhoch, die Kräuter auf dem Gipfel ihrer Kraft.", kraeuter:["johanniskraut","beifuss","schafgarbe","kamille","holunder"], steine:["citrin","bernstein","tigerauge"], brauch:"Johanniskraut sammeln und Rotöl ansetzen, Sonnwendfeuer, Kräuterkranz aus neun Kräutern binden, Sonnenwasser." },
  { name:"Lughnasadh", datum:"1. August", zeit:"Blattgrüne", bedeutung:"Schnitterfest, erste Ernte. Dank für das Korn und die Fülle.", kraeuter:["maedesuess","kamille","rotklee","brombeere"], steine:["citrin","jaspis","moosachat"], brauch:"Brot backen, Kräuter für den Winter trocknen, Erntekranz binden." },
  { name:"Mabon", datum:"Herbst-Tagundnachtgleiche (um 22. September)", zeit:"Blattfall", bedeutung:"Zweite Ernte und Gleichgewicht. Dank, Teilen und Vorräte anlegen.", kraeuter:["hagebutte","holunder","fenchel","engelwurz"], steine:["achat","granat","rauchquarz"], brauch:"Hagebuttenmus und Holundersaft kochen, Samen sammeln, Dankbarkeitsliste." },
  { name:"Samhain", datum:"31. Oktober / 1. November", zeit:"Blattfall", bedeutung:"Das Jahr der Kelten endet. Die Ahnen sind nah, der Schleier zwischen den Welten ist dünn.", kraeuter:["beifuss","salbei","holunder","baldrian"], steine:["obsidian","onyx","labradorit"], brauch:"Ahnenkerze ins Fenster, Räuchern mit Beifuß und Salbei, Wurzeln graben, ein Gedeck für die Verstorbenen." },
  { name:"Yule", datum:"Wintersonnwende (um 21. Dezember), Beginn der Rauhnächte", zeit:"Blattleere", bedeutung:"Die längste Nacht, die Wiedergeburt der Sonne. Danach wird es Tag für Tag heller.", kraeuter:["rosmarin","johanniskraut","engelwurz"], steine:["granat","rubin","bergkristall"], brauch:"Immergrüne Zweige ins Haus holen, Julblock oder große Kerze anzünden, Fichtenharz räuchern, Rauhnächte beginnen." }
];

window.RAUHNAECHTE = "Die zwölf Rauhnächte vom 25. Dezember bis 6. Januar (in manchen Gegenden ab der Thomasnacht am 21. Dezember) gelten als Zeit „zwischen den Jahren“. Jede Nacht steht für einen Monat des kommenden Jahres: Was man in ihr träumt und erlebt, soll Hinweise auf diesen Monat geben. Man räuchert Haus und Stall mit Wacholder, Fichtenharz, Beifuß und Engelwurz, wäscht keine Wäsche, räumt auf, schreibt dreizehn Wünsche auf Zettel und verbrennt jede Nacht einen davon, ungelesen. Der letzte Wunsch, der übrig bleibt, gehört dir: um ihn musst du dich selbst kümmern.";

window.ENERGIE_TEXT = `
<h2>Erdung: Wurzeln schlagen</h2>
<p>Wer nicht geerdet ist, wird vom Wind getragen. Gedanken kreisen, man ist fahrig, müde und doch unruhig. Erdung holt die Energie zurück in den Körper.</p>
<ul>
<li><strong>Barfuß gehen</strong> auf Gras, Moos, Sand oder Waldboden, mindestens zehn Atemzüge lang.</li>
<li><strong>Der Baum:</strong> Stell dich aufrecht hin, die Füße hüftbreit. Stell dir vor, wie aus deinen Fußsohlen Wurzeln tief in die Erde wachsen, bis zu einem warmen, roten Glühen im Erdinneren. Mit jedem Einatmen steigt diese Kraft durch die Wurzeln in dich, mit jedem Ausatmen fließt Schweres hinab.</li>
<li><strong>Erdungssteine</strong> in den Händen halten oder in die Hosentasche stecken: Hämatit, Rauchquarz, Roter Jaspis, Schörl.</li>
<li><strong>Erdige Kräuter:</strong> Wurzeltees (Löwenzahn, Engelwurz), Brennnessel, ein warmes Fußbad mit Rosmarin.</li>
<li><strong>Essen</strong>: Wurzelgemüse, Nüsse, etwas Warmes. Auch das erdet.</li>
</ul>

<h2>Schutz: der Kreis um dich</h2>
<p>So wie eine Katze ihr Revier markiert, darfst auch du deine Grenze ziehen.</p>
<ul>
<li><strong>Lichtmantel:</strong> Stell dir vor, wie aus deinem Herzen ein Licht strömt, das dich wie ein Ei umhüllt, etwa eine Armlänge um dich herum. Gib ihm eine Farbe: Weiß oder Gold für Schutz, Violett für Spiritualität, Grün für Heilung. Sag: „Nur was mir dient, darf hinein.“</li>
<li><strong>Schutzkreis ziehen:</strong> Vor einem Ritual mit dem Finger, einem Zweig oder Salz einen Kreis im Uhrzeigersinn ziehen, beginnend im Osten. Die vier Richtungen grüßen. Am Ende gegen den Uhrzeigersinn wieder öffnen und danken.</li>
<li><strong>Schutzsteine</strong>: Schörl an der Tür, Obsidian am Bett, Tigerauge in der Tasche, Labradorit für die Aura.</li>
<li><strong>Schutzkräuter</strong>: Johanniskraut, Engelwurz, Rosmarin, Wacholder, Holunder, Beifuß. Als Räucherung, Säckchen oder Zweig über der Tür.</li>
</ul>

<h2>Die Aura reinigen</h2>
<p>Nach Menschenmengen, Streit oder Krankheit klebt Fremdes an uns wie Kletten im Fell.</p>
<ul>
<li><strong>Ausstreichen:</strong> Mit den Händen eine Handbreit über dem Körper vom Kopf zu den Füßen streichen und das Fremde abschütteln, als würdest du Wasser von den Händen schleudern.</li>
<li><strong>Räuchern:</strong> Salbei- oder Beifußrauch von unten nach oben um den Körper führen.</li>
<li><strong>Salzbad</strong>: eine Handvoll Meersalz mit Lavendel ins Badewasser, danach kalt abduschen.</li>
<li><strong>Abwaschen</strong> mit fließendem Wasser oder Neumondwasser: Hände und Gesicht, dabei loslassen.</li>
</ul>

<h2>Energie lenken und aufladen</h2>
<ul>
<li><strong>Atem:</strong> Vier Zählzeiten einatmen, vier halten, vier ausatmen, vier halten. Bringt Ruhe und Sammlung.</li>
<li><strong>Hände aktivieren:</strong> Die Handflächen 30 Sekunden kräftig aneinander reiben, dann langsam auseinander ziehen. Das Kribbeln dazwischen ist deine Energie. Mit ihr kannst du Kräuter, Steine und Tees segnen.</li>
<li><strong>Sonne und Mond:</strong> Morgens ein paar Minuten Sonne ins Gesicht für Kraft, bei Vollmond ein paar Minuten Mondlicht für Intuition.</li>
<li><strong>Natur:</strong> Kein Ritual lädt so stark auf wie ein Spaziergang im Wald. Die Japaner nennen es Waldbaden.</li>
<li><strong>Absicht:</strong> Energie folgt der Aufmerksamkeit. Was du klar benennst und dir vorstellst, bekommt Kraft.</li>
</ul>

<h2>Energieräuber erkennen</h2>
<p>Müde nach bestimmten Begegnungen, gereizt in bestimmten Räumen? Das sind Hinweise. Hilfreich sind dann ein Schutzstein in der Tasche, ein Abstand, ein „Nein“, eine Reinigung danach und ein Tee aus Melisse, der das Herz beruhigt.</p>
`;

window.RAEUCHERN_TEXT = `
<h2>Drei Wege zu räuchern</h2>
<ul>
<li><strong>Auf Räucherkohle:</strong> Eine Kohletablette in eine feuerfeste Schale mit Sand legen, mit Zange halten und anzünden, warten, bis sie durchgeglüht und grau ist (5–10 Minuten). Dann eine kleine Prise Räucherwerk auflegen. Ideal für Harze. Kräftiger Rauch.</li>
<li><strong>Auf dem Stövchen (Räuchersieb):</strong> Ein feines Metallsieb über einem Teelicht. Das Räucherwerk verglimmt sanft und duftet, ohne viel Rauch. Ideal für Kräuter, Blüten und für drinnen.</li>
<li><strong>Räucherbündel:</strong> Getrocknete Kräuter, zu einem Stab gebunden, an der Spitze anzünden, ausblasen und glimmen lassen.</li>
</ul>

<h2>Ein Räucherbündel binden</h2>
<ol>
<li>Frische, sicher bestimmte Kräuterstängel schneiden, etwa 15–20 cm lang: Salbei, Beifuß, Lavendel, Rosmarin, Thymian, Johanniskraut, dazu ein paar Rosenblüten.</li>
<li>Die Stängel bündeln, die dicken Enden nach unten. Ein Stück Baumwollgarn (kein Kunststoff!) am unteren Ende fest verknoten.</li>
<li>Das Garn straff spiralförmig nach oben wickeln, oben einmal herum, dann über Kreuz wieder nach unten. Unten verknoten.</li>
<li>Das Bündel kopfüber an einem luftigen, schattigen Ort zwei bis drei Wochen trocknen lassen. Die Kräuter schrumpfen, also nach einer Woche das Garn nachziehen.</li>
<li>Zum Räuchern die Spitze anzünden, nach ein paar Sekunden ausblasen und den Rauch mit der Hand oder einer Feder verteilen. Zum Löschen in Sand drücken.</li>
</ol>

<h2>So räucherst du ein Haus</h2>
<ol>
<li>Vorher aufräumen und lüften. Eine klare Absicht fassen.</li>
<li>Im hintersten Raum beginnen und sich zur Haustür vorarbeiten. Ecken, Türen, Fenster und Schränke besonders bedenken.</li>
<li>Dabei kann man ein Lied summen, ein Glöckchen läuten oder einen Segen sprechen.</li>
<li>Zum Schluss die Fenster weit öffnen, damit das Alte gehen kann. Danach eventuell mit Lavendel oder Rosen sanft „füllen“.</li>
</ol>

<div class="warnkasten">
<h3>Sicher räuchern</h3>
<ul>
<li>Nie unbeaufsichtigt, nie in der Nähe von Vorhängen, immer auf feuerfester Unterlage mit Sand.</li>
<li>Gut lüften. Nicht in Räumen mit Babys, Kleinkindern, Vögeln, Asthmatikern oder Schwangeren räuchern.</li>
<li>Nur Pflanzen räuchern, die du sicher kennst. Giftpflanzen wie Stechapfel, Bilsenkraut, Eibe, Fingerhut, Oleander oder Sadebaum gehören niemals ins Feuer, ihr Rauch kann vergiften.</li>
<li>Rauchmelder nicht abklemmen, lieber am Fenster räuchern.</li>
</ul>
</div>
`;

window.KERZEN_TEXT = `
<h2>Eine Kerze für ein Ritual vorbereiten</h2>
<ol>
<li><strong>Reinigen:</strong> Die Kerze durch Räucherrauch führen oder mit einem Tuch und etwas Mondwasser abwischen.</li>
<li><strong>Ritzen:</strong> Mit einer Nadel, einem Dorn oder einem Zahnstocher Name, Wunsch, Rune oder Symbol in das Wachs ritzen.</li>
<li><strong>Salben:</strong> Ein paar Tropfen Kräuteröl (Johanniskrautöl, Lavendelöl, Rosenöl) auf die Fingerspitzen geben. Für Anziehendes von oben und unten zur Mitte streichen, für Loslassendes von der Mitte nach außen.</li>
<li><strong>Kräuter:</strong> Die geölte Kerze in fein zerriebenen getrockneten Kräutern rollen, aber nur eine hauchdünne Schicht und nur im unteren Teil, nie direkt am Docht.</li>
<li><strong>Entzünden:</strong> Mit einem Streichholz anzünden (nicht pusten zum Löschen, sondern mit einem Kerzenlöscher oder angefeuchteten Fingern), die Absicht sprechen, in die Flamme schauen.</li>
</ol>

<h2>Bienenwachskerzen selbst rollen</h2>
<ol>
<li>Eine Bienenwachsplatte (aus dem Bastelladen) bei Raumtemperatur oder mit einem Föhn leicht anwärmen, bis sie biegsam ist.</li>
<li>Einen Docht passender Stärke an die kurze Kante legen und die Platte straff darum rollen.</li>
<li>Für eine Kräuterkerze vor dem Rollen ganz wenig getrocknete Blüten (Lavendel, Ringelblume, Kornblume) auf die Innenseite drücken, nicht an den Rand.</li>
<li>Den Rand mit warmen Fingern andrücken, den Docht kürzen. Ein Mondstein oder Bergkristall daneben lädt die Kerze auf.</li>
</ol>

<h2>Was die Flamme erzählt</h2>
<ul>
<li><strong>Ruhig und hoch:</strong> Die Energie fließt gut.</li>
<li><strong>Flackernd, tanzend:</strong> Viel Bewegung, Gefühle oder ein Luftzug.</li>
<li><strong>Klein, schwach:</strong> Widerstand, noch Geduld nötig.</li>
<li><strong>Rußend, schwarzer Rauch:</strong> Hindernisse oder Reinigungsbedarf (oder einfach ein zu langer Docht).</li>
<li><strong>Erlischt von selbst:</strong> Das Ritual ist für heute beendet. Nicht nachzünden, sondern danken.</li>
</ul>

<div class="warnkasten">
<h3>Sicher mit Feuer</h3>
<ul>
<li>Kerzen nie unbeaufsichtigt brennen lassen. Wenn du schläfst oder gehst: löschen.</li>
<li>Immer auf einem feuerfesten Halter, fern von Vorhängen, Büchern, getrockneten Kräutern und Kinder- oder Katzenpfoten.</li>
<li>Kräuter und Öle nur dünn und nie am Docht: Sie können aufflammen.</li>
<li>Docht auf etwa 1 cm kürzen, Zugluft vermeiden.</li>
</ul>
</div>
`;

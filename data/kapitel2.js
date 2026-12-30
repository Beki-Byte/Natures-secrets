/* Kapitel II – Stones & Energy: Mond, Sterne, Energie, Räuchern, Kerzen, Wasser, Kräuterjahr */

window.MONDPHASEN = {
  "neumond": {
    energie: "Stille, Rückzug, Same im dunklen Boden. Die Nacht ist am tiefsten, und alles Neue beginnt unsichtbar.",
    tun: ["Pläne und Vorsätze aufschreiben","Steine reinigen (Neumond ist Reinigungszeit)","Fasten, ruhen, Räume entrümpeln","Neue Vorhaben still beginnen"],
    kraeuter: "Gut zum Ansetzen neuer Tinkturen und Ölauszüge, die mit dem Mond wachsen sollen. Reinigende Tees wie Brennnessel oder Löwenzahn passen.",
    steine: ["mondstein","obsidian","labradorit","rauchquarz"]
  },
  "zunehmende-sichel": {
    energie: "Der erste silberne Faden am Abendhimmel. Hoffnung, Planung, sanfter Anfang.",
    tun: ["Pläne schmieden und erste Schritte gehen","Samen säen, Stecklinge setzen","Eine neue Kerze anzünden und den Monat planen"],
    kraeuter: "Blattkräuter sammeln, die man frisch verwenden will. Aufbauende Tees.",
    steine: ["aventurin","moosachat","citrin"]
  },
  "erstes-viertel": {
    energie: "Halbes Licht, ganzer Wille. Hindernisse zeigen sich, und man wächst an ihnen.",
    tun: ["Entscheidungen treffen","Eine rote oder orange Kerze für Schwung und Mut","Dranbleiben"],
    kraeuter: "Kräftigende Kräuter: Brennnessel, Thymian, Rosmarin.",
    steine: ["karneol","tigerauge","jaspis"]
  },
  "zunehmend": {
    energie: "Der Mond schwillt an, Kraft sammelt sich. Was jetzt genährt wird, wächst.",
    tun: ["Vorräte anlegen, Neues lernen","Pflanzen düngen, Kräuter pflegen","Kräftigende Bäder"],
    kraeuter: "Oberirdische Pflanzenteile gelten jetzt als besonders saftig. Gut für Salben, die „aufbauen“ sollen.",
    steine: ["citrin","pyrit","granat"]
  },
  "vollmond": {
    energie: "Mondhoch. Alles ist voll, hell, offen. Gefühle und Ahnungen sind stark, Schlaf ist oft leicht.",
    tun: ["Steine im Mondlicht aufladen","Mondwasser ansetzen","Aufschreiben, wofür man dankbar ist","Ein Abendspaziergang im Mondlicht"],
    kraeuter: "Traditionell eine gute Zeit, um Blüten zu schneiden (Johanniskraut, Holunderblüten, Kamille).",
    steine: ["mondstein","selenit","bergkristall","amethyst"]
  },
  "abnehmend": {
    energie: "Der Mond gibt ab, was er gesammelt hat. Zeit zu ernten, zu teilen und zu lösen.",
    tun: ["Altes loslassen und aufräumen","Räuchern zur Reinigung","Schlechte Gewohnheiten ablegen"],
    kraeuter: "Gute Zeit für Wurzeln (Baldrian, Engelwurz, Löwenzahn) und zum Trocknen von Kräutern.",
    steine: ["rauchquarz","turmalin","obsidian"]
  },
  "letztes-viertel": {
    energie: "Rückblick und Bilanz. Was hat gedient, was darf gehen?",
    tun: ["Aufräumen, Ausmisten","Wohnung lüften und räuchern","Vergebung üben"],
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
  { id:"atem", name:"Atem", text:"Den Stein in die Hand nehmen, tief einatmen und dreimal kräftig darüber pusten. Die schnellste Methode, wenn nichts anderes zur Hand ist.", wann:"Unterwegs, zwischendurch." }
];

window.AUFLADEN = [
  { name:"Vollmondlicht", text:"Steine am Vollmondabend aufs Fensterbrett oder nach draußen legen und am Morgen vor Sonnenaufgang wieder hereinholen. Für alle Steine geeignet und besonders für Mondsteine, Selenit, Amethyst und Rosenquarz." },
  { name:"Morgensonne", text:"Eine bis zwei Stunden in der milden Morgensonne. Nur für Feuersteine wie Karneol, Citrin (kurz), Jaspis, Pyrit, Granat und Tigerauge. Farbsteine bleichen aus! Klare Kugeln nie in die Sonne (Brandgefahr)." },
  { name:"Bergkristall", text:"Kleine Bergkristalle um den Stein legen oder ihn auf eine Druse setzen. Der Bergkristall verstärkt und füllt auf." },
  { name:"Erde und Pflanzen", text:"Den Stein in einen Topf mit einer gesunden Pflanze legen (Rosmarin, Salbei oder Lavendel). Pflanze und Stein stärken sich gegenseitig." },
  { name:"In der Hand", text:"Den gereinigten Stein eine Weile in beiden Händen halten und ruhig atmen. Körperwärme und Ruhe sind der einfachste Weg, mit einem Stein vertraut zu werden." }
];

window.RAEUCHERWERK = [
  { id:"salbei", name:"Gartensalbei", teil:"Blätter", wirkung:"Reinigt Räume, Steine und die Aura. Klärt nach Streit und Krankheit.", anlass:"Hausreinigung, Neumond, Umzug", kraut:"salbei", hinweis:"Heimischer Gartensalbei ist dem Weißen Salbei ebenbürtig. Weißen Salbei nur aus nachhaltigem Anbau kaufen, Wildbestände sind übererntet." },
  { id:"beifuss", name:"Beifuß", teil:"Kraut", wirkung:"Das klassische heimische Räucherkraut. Würzig-herb, reinigt die Luft und beruhigt.", anlass:"Hausreinigung, Herbst, ruhige Abende", kraut:"beifuss", hinweis:"In der Schwangerschaft nicht räuchern." },
  { id:"wacholder", name:"Wacholder", teil:"Nadeln, Beeren, Holz", wirkung:"Alter Reinigungsrauch der Alpen und des Nordens. Desinfizierend, vertreibt Schweres.", anlass:"Blattleere, Krankenzimmer lüften", kraut:null, hinweis:"Nur sicher bestimmten Gemeinen Wacholder verwenden. Sadebaum und andere Zierwacholder sind giftig." },
  { id:"fichtenharz", name:"Fichten- und Kiefernharz", teil:"Harz", wirkung:"Der Weihrauch des Nordens. Stärkt, wärmt, gibt Halt und Mut in der dunklen Zeit.", anlass:"Blattleere, Erschöpfung, gemütliche Abende", kraut:null, hinweis:"Nur Harz sammeln, das schon ausgetreten ist. Nie den Baum anritzen." },
  { id:"weihrauch", name:"Weihrauch", teil:"Harz (Boswellia)", wirkung:"Schafft eine feierliche, ruhige Stimmung und hebt die Laune.", anlass:"Feste, Gäste, Besinnung", kraut:null, hinweis:"Nicht zu viel. Gut lüften." },
  { id:"myrrhe", name:"Myrrhe", teil:"Harz", wirkung:"Erdet und tröstet. Ein warmer, harziger Duft für stille Tage.", anlass:"Trauer, Ruhe, Neumond", kraut:null, hinweis:"" },
  { id:"lavendel", name:"Lavendel", teil:"Blüten", wirkung:"Entspannt, reinigt sanft, bringt Frieden ins Schlafzimmer.", anlass:"Abends, Schlaf, Kinderzimmer (sparsam, gut lüften)", kraut:"lavendel", hinweis:"" },
  { id:"rosmarin", name:"Rosmarin", teil:"Nadeln", wirkung:"Belebt und schärft den Geist. Wurde früher in Krankenzimmern verbrannt, um die Luft zu reinigen.", anlass:"Lernen, Morgen, frische Luft", kraut:"rosmarin", hinweis:"" },
  { id:"johanniskraut", name:"Johanniskraut", teil:"Blüten, Kraut", wirkung:"Warm und sonnig im Duft, hellt dunkle Tage auf.", anlass:"Blattleere, trübe Tage", kraut:"johanniskraut", hinweis:"" },
  { id:"maedesuess", name:"Mädesüß", teil:"Blüten", wirkung:"Süßer, mandelartiger Duft. Für Liebe, Frieden und Freude.", anlass:"Feste, Hochzeiten, Frühsommer", kraut:"maedesuess", hinweis:"" },
  { id:"engelwurz", name:"Engelwurz", teil:"Wurzel", wirkung:"Kräftig, würzig und wärmend. Gibt Kraft an erschöpften Tagen.", anlass:"Blattleere, Kraftlosigkeit", kraut:"engelwurz", hinweis:"Engelwurz nur aus der Apotheke oder sicher bestimmt sammeln, Verwechslung mit Schierling ist tödlich." },
  { id:"thymian", name:"Thymian", teil:"Kraut", wirkung:"Reinigt die Luft und schenkt Mut.", anlass:"Mut, Krankenzimmer", kraut:"thymian", hinweis:"" },
  { id:"rose", name:"Rosenblüten", teil:"Blüten", wirkung:"Weich und blumig, öffnet das Herz.", anlass:"Versöhnung, Wohlfühlabende", kraut:"hagebutte", hinweis:"" },
  { id:"holunder", name:"Holunderblüten", teil:"Blüten", wirkung:"Süß und blumig, erinnert an Frühsommerabende.", anlass:"Frühsommer, Gästezimmer", kraut:"holunder", hinweis:"" },
  { id:"kamille", name:"Kamille", teil:"Blüten", wirkung:"Beruhigt, tröstet, macht milde. Gut für Kinder- und Krankenzimmer.", anlass:"Trost, Beruhigung", kraut:"kamille", hinweis:"" }
];

window.RAEUCHERMISCHUNGEN = [
  { name:"Frische für das ganze Haus", teile:"2 Teile Salbei, 1 Teil Wacholder, 1 Teil Beifuß, eine Prise Fichtenharz", text:"Von hinten nach vorne durch jeden Raum gehen, besonders in Ecken und hinter Türen. Danach alle Fenster weit öffnen, damit die verbrauchte Luft und das Schwere gehen können." },
  { name:"Ruhiger Abend", teile:"2 Teile Lavendel, 1 Teil Kamille, 1 Teil Melisse", text:"Eine Stunde vor dem Schlafen sparsam auf dem Stövchen verglimmen lassen, dann gut lüften." },
  { name:"Herzwärme", teile:"2 Teile Rosenblüten, 1 Teil Mädesüß, 1 Teil Melisse, eine Prise Benzoe", text:"Ein weicher, blumiger Duft für Versöhnung, Besuch und Wohlfühlabende." },
  { name:"Blattleere-Sonne", teile:"2 Teile Johanniskraut, 1 Teil Fichtenharz, 1 Teil Rosmarin, ein paar Orangenschalen", text:"Gegen Trübsinn in dunklen Wochen. Bringt Wärme und einen sonnigen Duft ins Haus." },
  { name:"Klarer Kopf", teile:"2 Teile Rosmarin, 1 Teil Pfefferminze, 1 Teil Thymian", text:"Vor dem Lernen oder Arbeiten, kurz und sparsam. Danach Fenster auf." },
  { name:"Wald im Winter", teile:"Wacholder, Fichtenharz, Engelwurz, Salbei, zu gleichen Teilen", text:"Ein kräftiger, harziger Duft für kalte Abende in der Blattleere." }
];

window.KERZENFARBEN = [
  { farbe:"Weiß", hex:"#F4F2EA", wirkung:"Reinheit, Ruhe, Neubeginn. Passt zu allem." },
  { farbe:"Rot", hex:"#A3262A", wirkung:"Leidenschaft, Mut, Lebenskraft, Liebe." },
  { farbe:"Rosa", hex:"#E7A3B8", wirkung:"Selbstliebe, Freundschaft, Zärtlichkeit, Versöhnung." },
  { farbe:"Orange", hex:"#E0782C", wirkung:"Freude, Kreativität, Erfolg, Antrieb." },
  { farbe:"Gelb", hex:"#E8C33C", wirkung:"Lernen, Kommunikation, Heiterkeit, Sonne." },
  { farbe:"Grün", hex:"#3E8A4C", wirkung:"Erholung, Wachstum, Natur, Frische." },
  { farbe:"Hellblau", hex:"#8DB8DE", wirkung:"Frieden, Ruhe, Wahrheit, Schlaf." },
  { farbe:"Dunkelblau", hex:"#27407A", wirkung:"Weisheit, Ruhe, Nachtstimmung." },
  { farbe:"Violett", hex:"#6E4C9A", wirkung:"Ruhe, Tiefe, Besinnung, Abendstimmung." },
  { farbe:"Braun", hex:"#7A5432", wirkung:"Erdung, Haus und Heim, Tiere, Stabilität." },
  { farbe:"Schwarz", hex:"#1E1E22", wirkung:"Eleganz, Halt, Klarheit. Schön als Kontrast zu hellen Steinen." },
  { farbe:"Silber", hex:"#BFC5CF", wirkung:"Mond, Intuition, Träume, weibliche Kraft." },
  { farbe:"Gold", hex:"#C9A13E", wirkung:"Sonne, Erfolg, Wohlstand, Feiern." }
];


window.WASSER = [
  { id:"mondwasser", name:"Vollmondwasser", wann:"Vollmondnacht", text:"Eine Glaskaraffe oder ein Einmachglas mit frischem Trinkwasser oder Quellwasser füllen, locker abdecken (Tuch oder Deckel ohne festen Verschluss) und über Nacht ins Mondlicht stellen, draußen oder ans Fenster. Vor Sonnenaufgang hereinholen. Wer mag, legt einen gereinigten Bergkristall oder Mondstein daneben (nicht hinein, siehe Edelsteinwasser).", nutzen:"Zum Besprühen von Räumen und Steinen, für Bäder, zum Gießen der Kräuter, ins Badewasser. Zum Trinken nur, wenn es Trinkwasser war, abgedeckt stand und am selben Tag verbraucht wird.", haltbar:"Zum Trinken: am selben Tag. Für Bäder und zum Besprühen: kühl gelagert etwa eine Woche, mit einem Schuss Alkohol (z. B. Wodka, 1:4) länger." },
  { id:"neumondwasser", name:"Neumondwasser", wann:"Neumondnacht", text:"Wie Mondwasser, aber in der dunklen Nacht des Neumonds angesetzt. Es trägt die Kraft des Anfangs und der Reinigung.", nutzen:"Zum Reinigen von Steinen und zum Abwischen von Fensterbänken und Regalen.", haltbar:"Wie Mondwasser." },
  { id:"sonnenwasser", name:"Sonnenwasser", wann:"Ein klarer Morgen, am kräftigsten zur Sommersonnwende", text:"Wasser in einem klaren Glas von Sonnenaufgang bis Mittag in die Sonne stellen. Mit Johanniskraut- oder Ringelblumenblüten daneben fängt es die Farbe des Sommers ein.", nutzen:"Für Kraft, Mut, Erfolg und Freude, zum Gießen, für Waschungen am Morgen.", haltbar:"1–2 Tage kühl." },
  { id:"regenwasser", name:"Regenwasser", wann:"Bei sanftem Regen", text:"In einer sauberen Schale im Freien auffangen, nicht von Dächern oder Regenrinnen. Blattfrische-Regen gilt als besonders fruchtbar, der erste Regen im Mai als Schönheitswasser.", nutzen:"Zum Gießen der Kräuter, für Zimmerpflanzen, zum Reinigen von Steinen. Nicht trinken.", haltbar:"Wenige Tage." },
  { id:"sturmwasser", name:"Sturmwasser", wann:"Bei Gewitter und Sturm", text:"Regenwasser, das während eines Gewitters aufgefangen wird, trägt wilde, aufrüttelnde Kraft. Nur auffangen, wenn man dabei sicher im Haus bleiben kann!", nutzen:"Zum Gießen und Reinigen von Steinen. Nicht trinken.", haltbar:"Wenige Tage, kühl und dunkel." },
  { id:"tauwasser", name:"Morgentau", wann:"Vor Sonnenaufgang, besonders am 1. Mai und zur Johannisnacht", text:"Tau mit einem sauberen Tuch von Gras und Frauenmantelblättern abstreifen und in ein Glas auswringen. Die Tropfen in den Frauenmantelblättern hießen bei den Alchemisten „Himmelswasser“.", nutzen:"Traditionell als Schönheitswasser fürs Gesicht (abseits von Straßen und Hundewiesen sammeln).", haltbar:"Sofort verwenden." },
  { id:"schneewasser", name:"Schneewasser", wann:"Blattleere, nach frischem Schnee", text:"Frischen, sauberen Schnee weit weg von Straßen in einer Schale sammeln und langsam im Haus schmelzen lassen.", nutzen:"Zum Reinigen von Steinen und Gießen von Zimmerpflanzen. Nicht trinken.", haltbar:"Wenige Tage." },
  { id:"quellwasser", name:"Quellwasser", wann:"Jederzeit", text:"Wasser aus einer bekannten, sauberen Quelle schöpfen und der Quelle zum Dank etwas zurückgeben, etwa ein Lied oder ein paar Haferflocken, aber nichts, das nicht in den Wald gehört.", nutzen:"Basis für alle anderen Wasser. Trinkqualität ist bei Naturquellen nicht garantiert.", haltbar:"1–2 Tage." },
  { id:"edelsteinwasser", name:"Edelsteinwasser (indirekt)", wann:"Jederzeit, gern zu Vollmond", text:"Die sichere Methode: Den gereinigten Stein in ein kleines, sauberes Glas oder Fläschchen legen und dieses in eine Karaffe mit Wasser stellen. So überträgt sich die Energie, ohne dass der Stein das Wasser berührt. Mehrere Stunden oder über Nacht stehen lassen. Direkt ins Wasser dürfen nur harte, ungefärbte, unbehandelte Quarze (Bergkristall, Amethyst, Rosenquarz, Rauchquarz).", nutzen:"Zum Trinken (wenn es Trinkwasser war und am selben Tag), Besprühen, Gießen.", haltbar:"Am selben Tag verbrauchen.", warnung:"Viele Steine enthalten giftige Stoffe (Kupfer, Schwefel, Fluor) oder lösen sich auf. Niemals direkt ins Trinkwasser: Malachit, Chrysokoll, Türkis, Azurit, Pyrit, Lapislazuli, Fluorit, Selenit, Hämatit, Bernstein, Zinnober, Realgar, Auripigment, Galenit sowie alle gefärbten oder geklebten Steine." },
  { id:"kraeuterwasser", name:"Kräuterwasser und Blütenwasser", wann:"Zur Blütezeit", text:"Eine Handvoll frischer, sicher bestimmter Blüten (Rose, Lavendel, Holunder, Ringelblume) in ein Glas geben, mit frisch abgekochtem, warmem Wasser übergießen, abdecken und einige Stunden ziehen lassen, in der Sonne oder über Nacht. Abseihen.", nutzen:"Als Gesichtswasser, Raumspray, Badezusatz, zum Reinigen von Steinen.", haltbar:"Im Kühlschrank 2–3 Tage. Für länger ein Schuss Alkohol oder kleine Mengen einfrieren." }
];

window.RITUALE = [
  { name:"Schlafkissen der stillen Nacht", mond:"abnehmend", zutaten:{ kraeuter:["lavendel","hopfen","melisse","kamille"], steine:["amethyst"], kerze:"Hellblau" },
    schritte:["Je eine Handvoll getrockneter Hopfenzapfen, Lavendelblüten, Melisse und Kamille mischen.","In ein kleines Leinensäckchen füllen und zunähen. Ein Amethyst auf dem Nachttisch passt gut dazu.","Neben das Kopfkissen legen, der Duft hilft beim Einschlafen.","Alle zwei bis drei Monate neu füllen, wenn der Duft nachlässt."] },
  { name:"Herzbad zur Selbstfürsorge", mond:"zunehmend", zutaten:{ kraeuter:["hagebutte","melisse","lavendel","ringelblume"], steine:["rosenquarz","rhodonit"], kerze:"Rosa" },
    schritte:["Rosenblüten, Melisse, Lavendel und Ringelblumen mit heißem Wasser übergießen und 10 Minuten ziehen lassen.","Abseihen und ins Badewasser geben (oder als Fußbad).","Einen Rosenquarz an den Wannenrand legen und eine rosa Kerze anzünden.","20 Minuten genießen und danach eine halbe Stunde ruhen."] },
  { name:"Lernecke für Prüfungen", mond:"zunehmend", zutaten:{ kraeuter:["rosmarin","pfefferminze","salbei"], steine:["fluorit","sodalith","achat"], kerze:"Gelb" },
    schritte:["Einen Zweig Rosmarin auf den Schreibtisch legen. Sein Duft hält wach.","Fluorit oder Sodalith neben die Bücher legen.","Vor dem Lernen eine Tasse Pfefferminztee trinken und eine gelbe Kerze anzünden.","Am Prüfungstag einen Achat als Handschmeichler in die Tasche stecken."] },
  { name:"Erdungsübung nach schweren Tagen", mond:"jederzeit", zutaten:{ kraeuter:["brennnessel","engelwurz"], steine:["haematit","rauchquarz","jaspis"], kerze:"Braun" },
    schritte:["Barfuß auf Erde oder Gras stellen (im Winter: Hände an einen Baum legen).","In jeder Hand einen Erdungsstein halten.","Tief und langsam atmen und spüren, wie die Füße fest auf dem Boden stehen.","Danach eine Tasse Brennnesseltee trinken."] },
  { name:"Mut-Tee für große Tage", mond:"erstes Viertel", zutaten:{ kraeuter:["thymian","ingwer","rosmarin"], steine:["karneol","tigerauge"], kerze:"Orange" },
    schritte:["Eine Tasse Thymian-Ingwer-Tee aufgießen (1 TL Thymian, 2 Scheiben frischer Ingwer, 10 Minuten).","Karneol und Tigerauge in die Hände nehmen und in Ruhe trinken.","Die Steine an dem großen Tag als Handschmeichler dabeihaben."] },
  { name:"Die Hausapotheke einräumen", mond:"vollmond", zutaten:{ kraeuter:["schafgarbe","johanniskraut","kamille","ringelblume"], steine:["moosachat","bergkristall"], kerze:"Grün" },
    schritte:["Alle frisch gefüllten Tee- und Salbengläser auf einen Tisch stellen.","Jedes Glas beschriften: Kraut, Pflanzenteil, Fundort, Datum.","Alte Vorräte prüfen: Was muffig riecht oder älter als ein Jahr ist, kommt auf den Kompost.","Alles dunkel und trocken verstauen. Moosachat und Bergkristall dürfen als Schmuck im Regal stehen."] }
];

window.JAHRESKREIS = [
  { name:"Blattleere", datum:"Dezember bis Februar", zeit:"Winter", bedeutung:"Die Erde ruht unter Reif und Schnee. Zeit der Vorräte, der warmen Tees und der langen Abende am Feuer.", kraeuter:["hagebutte","holunder","rosmarin","ingwer"], steine:["granat","bergkristall","rauchquarz"], brauch:"Tees und Tinkturen aus dem Vorrat nutzen, Hagebuttenmus kochen, mit Fichtenharz räuchern, Samen und Gartenpläne für die Blattfrische vorbereiten. Vogelmiere wächst in milden Wintern sogar unter dem Schnee." },
  { name:"Blattfrische", datum:"März bis Mai", zeit:"Frühling", bedeutung:"Das erste Grün bricht durch. Junge Blätter sind jetzt am zartesten und voller Kraft.", kraeuter:["loewenzahn","baerlauch","brennnessel","gaensebluemchen","birke","giersch"], steine:["aventurin","rosenquarz","moosachat"], brauch:"Frühjahrskur mit Brennnessel, Löwenzahn und Birke, die ersten Wildkräutersalate, Bärlauch sammeln (vorsichtig!), Kräuterbeete anlegen, Holunderblüten und Weißdorn im Mai." },
  { name:"Blattgrüne", datum:"Juni bis August", zeit:"Sommer", bedeutung:"Die Sonne steht hoch. Blüten und Kräuter stehen in voller Kraft. Die große Sammelzeit beginnt.", kraeuter:["johanniskraut","kamille","schafgarbe","linde","maedesuess","lavendel","holunder"], steine:["citrin","bernstein","tigerauge"], brauch:"Johanniskraut-Rotöl ansetzen, Kamille, Linde und Lavendel trocknen, Holunderblütensirup kochen, Kräutersalz und Kräuteröle herstellen." },
  { name:"Blattfall", datum:"September bis November", zeit:"Herbst", bedeutung:"Die Blätter färben sich. Früchte, Samen und Wurzeln werden geerntet und für die kalte Zeit eingelagert.", kraeuter:["hagebutte","holunder","fenchel","baldrian","engelwurz","brombeere"], steine:["achat","granat","karneol"], brauch:"Hagebutten und Holunderbeeren verarbeiten, Wurzeln graben, Samen sammeln und trocknen, die Hausapotheke für den Winter auffüllen." }
];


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

<h2>Grenzen: dein eigener Raum</h2>
<p>So wie eine Katze ihr Revier kennt, darfst auch du deine Grenze spüren und schützen.</p>
<ul>
<li><strong>Lichtmantel:</strong> Stell dir vor, wie aus deinem Herzen ein Licht strömt, das dich wie ein Ei umhüllt, etwa eine Armlänge um dich herum. Gib ihm eine Farbe: Weiß oder Gold für Ruhe und Halt, Grün für Erholung. Das hilft, sich in vollen Räumen nicht zu verlieren.</li>
<li><strong>Steine</strong>: Schörl neben dem Bildschirm, Rauchquarz am Bett, Tigerauge als Handschmeichler in der Tasche.</li>
<li><strong>Kräuter</strong>: Melisse und Lavendel als Tee beruhigen, Rosmarin und Wacholder als Räucherung machen die Luft klar.</li>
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
<li><strong>Hände aktivieren:</strong> Die Handflächen 30 Sekunden kräftig aneinander reiben, dann langsam auseinander ziehen. Das Kribbeln dazwischen ist deine Energie.</li>
<li><strong>Sonne und Mond:</strong> Morgens ein paar Minuten Sonne ins Gesicht für Kraft, bei Vollmond ein paar Minuten Mondlicht für Intuition.</li>
<li><strong>Natur:</strong> Nichts lädt so stark auf wie ein Spaziergang im Wald. Die Japaner nennen es Waldbaden.</li>
<li><strong>Aufmerksamkeit:</strong> Energie folgt der Aufmerksamkeit. Wer bewusst atmet, isst und geht, hat mehr Kraft für den Tag.</li>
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

<h2>Bakhoor, der Duft der Gastfreundschaft</h2>
<p>Bakhoor (arabisch بخور) kommt aus der arabischen Welt und ist auch in Marokko beliebt. Meist sind es Holzspäne, oft Adlerholz (Oud), getränkt mit Duftölen, Harzen, Moschus oder Rose. Man beduftet damit Wohnung und Kleidung, wenn Gäste kommen, am Freitag, zum Eid und bei Hochzeiten.</p>
<ul>
<li><strong>Klassisch:</strong> In der Mabkhara, dem arabischen Räuchergefäß, auf einer durchgeglühten Räucherkohle.</li>
<li><strong>Elektrisch:</strong> Ein elektrischer Räucherbrenner braucht keine Kohle und raucht weniger.</li>
<li><strong>Menge:</strong> Ein erbsengroßes Stück reicht für ein Zimmer.</li>
<li><strong>Kleidung:</strong> Nur mit viel Abstand in den Duft halten, nie über offene Glut hängen.</li>
<li><strong>Aufbewahren:</strong> Fest verschlossen, trocken und dunkel, damit der Duft nicht verfliegt.</li>
</ul>

<h2>Räuchern ohne Räuchergefäß</h2>
<ul>
<li><strong>Mit Teelicht (am einfachsten):</strong> Ein Teestövchen aus Metall oder Keramik nehmen. Aus zwei Lagen Alufolie ein kleines Schälchen formen, oben auflegen und ein erbsengroßes Stück hineingeben. Das Teelicht wärmt es von unten, nach einigen Minuten duftet es. Die Luftlöcher des Stövchens frei lassen.</li>
<li><strong>Mit Räucherkohle:</strong> Eine dicke Schale aus Metall oder feuerfester Keramik mindestens drei Zentimeter hoch mit trockenem Sand füllen und auf eine Fliese stellen. Die Kohle kommt auf den Sand. Am besten draußen oder am weit offenen Fenster.</li>
<li><strong>Nicht geeignet:</strong> Trinkgläser, dünnes Porzellan, Plastik und Holz. Sie können springen, schmelzen oder brennen.</li>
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
<li>Vorher aufräumen und lüften. Ruhig werden.</li>
<li>Im hintersten Raum beginnen und sich zur Haustür vorarbeiten. Ecken, Türen, Fenster und Schränke besonders bedenken.</li>
<li>Dabei kann man ein Lied summen, oder ein Glöckchen läuten.</li>
<li>Zum Schluss die Fenster weit öffnen, damit das Alte gehen kann. Danach eventuell mit Lavendel oder Rosen sanft „füllen“.</li>
</ol>

<div class="warnkasten">
<h3>Sicher räuchern</h3>
<ul>
<li>Nie unbeaufsichtigt, nie in der Nähe von Vorhängen, immer auf feuerfester Unterlage mit Sand.</li>
<li>Glühende Kohle gibt giftiges Kohlenmonoxid ab, das man nicht riecht. Nie im Schlafzimmer oder bei geschlossenem Fenster, und niemals Grillkohle im Haus verwenden.</li>
<li>Gut lüften. Nicht in Räumen mit Babys, Kleinkindern, Vögeln, Asthmatikern oder Schwangeren räuchern.</li>
<li>Nur Pflanzen räuchern, die du sicher kennst. Giftpflanzen wie Stechapfel, Bilsenkraut, Eibe, Fingerhut, Oleander oder Sadebaum gehören niemals ins Feuer, ihr Rauch kann vergiften.</li>
<li>Rauchmelder nicht abklemmen, lieber am Fenster räuchern.</li>
</ul>
</div>
`;

window.KERZEN_TEXT = `
<h2>Duftkerzen selbst gießen</h2>
<ol>
<li><strong>Wachs:</strong> Sojawachs oder Rapswachs nimmt Duft gut auf und brennt sauber. Bienenwachs duftet schon selbst nach Honig und braucht kaum Zusatz.</li>
<li><strong>Behälter:</strong> Ein hitzefestes Glas, ein altes Marmeladenglas oder eine Teetasse. Den Docht mit einem Klebeplättchen mittig auf den Boden setzen und oben mit zwei Holzstäbchen halten.</li>
<li><strong>Schmelzen:</strong> Das Wachs im Wasserbad schmelzen (nicht direkt auf der Platte). Für Sojawachs etwa 70 bis 80 °C.</li>
<li><strong>Duft:</strong> Vom Herd nehmen, auf etwa 60 °C abkühlen lassen und dann den Duft einrühren. Bei ätherischen Ölen höchstens 6 bis 8 % (also 6 bis 8 g auf 100 g Wachs), bei Kerzenduftölen nach Packungsangabe.</li>
<li><strong>Gießen:</strong> Langsam eingießen und mindestens 24 Stunden, besser eine Woche ruhen lassen. Erst dann entfaltet sich der Duft richtig.</li>
<li><strong>Dekorieren:</strong> Getrocknete Blüten (Lavendel, Ringelblume, Rosenblätter) nur außen an den Rand drücken oder oben auf den Rand streuen, nie in die Nähe des Dochts.</li>
</ol>

<h2>Bienenwachskerzen rollen</h2>
<ol>
<li>Eine Bienenwachsplatte bei Raumtemperatur oder mit einem Föhn leicht anwärmen, bis sie biegsam ist.</li>
<li>Einen Docht passender Stärke an die kurze Kante legen und die Platte straff darum rollen.</li>
<li>Für eine Blütenkerze vor dem Rollen ganz wenige getrocknete Blüten auf die Außenseite der letzten Lage drücken, nicht an den Rand.</li>
<li>Den Rand mit warmen Fingern andrücken, den Docht auf etwa 1 cm kürzen.</li>
</ol>

<div class="warnkasten">
<h3>Sicher mit Feuer und Duft</h3>
<ul>
<li>Kerzen nie unbeaufsichtigt brennen lassen. Wenn du schläfst oder gehst: löschen.</li>
<li>Immer auf einem feuerfesten Untersetzer, fern von Vorhängen, Büchern, getrockneten Kräutern und Kinder- oder Katzenpfoten.</li>
<li>Docht auf etwa 1 cm kürzen, Zugluft vermeiden, nach dem Brennen lüften.</li>
<li><strong>Katzen und Hunde</strong> vertragen viele ätherische Öle schlecht, vor allem Teebaum, Eukalyptus, Pfefferminze, Zitrusöle und Zimt. In Räumen mit Haustieren lieber unparfümierte Bienenwachskerzen verwenden und gut lüften.</li>
<li>Bei Asthma, Kopfschmerzen oder Duftallergie: lieber ohne Duft.</li>
</ul>
</div>
`;

window.KERZE_STEIN = [
  { stein:"amethyst", kerzen:[["Lavendel","#B9A3D6"],["Silber","#BFC5CF"],["Creme","#F1EAD8"]], text:"Violett und Lavendel spiegeln sich, Silber lässt die Kristallspitzen funkeln." },
  { stein:"rosenquarz", kerzen:[["Altrosa","#D9A3AA"],["Weiß","#F4F2EA"],["Salbeigrün","#A9BFA0"]], text:"Zartes Rosa auf Weiß wirkt leicht und sanft, Salbeigrün ist ein schöner Gegenpol." },
  { stein:"citrin", kerzen:[["Honiggelb","#E2B44C"],["Weiß","#F4F2EA"],["Waldgrün","#3E6B4A"]], text:"Honiggelbe Bienenwachskerzen lassen Citrin von innen leuchten." },
  { stein:"bergkristall", kerzen:[["Weiß","#F4F2EA"],["Silber","#BFC5CF"],["Eisblau","#BFD6E3"]], text:"Neben einer Flamme bricht Bergkristall das Licht in kleine Regenbögen." },
  { stein:"karneol", kerzen:[["Orange","#E0782C"],["Terrakotta","#B65E3C"],["Creme","#F1EAD8"]], text:"Warme Erdtöne für gemütliche Blattfall-Abende." },
  { stein:"aventurin", kerzen:[["Moosgrün","#5E7D4A"],["Weiß","#F4F2EA"],["Holzbraun","#7A5432"]], text:"Grün in Grün wirkt wie ein kleiner Wald, Holzbraun erdet." },
  { stein:"lapislazuli", kerzen:[["Nachtblau","#27407A"],["Gold","#C9A13E"],["Weiß","#F4F2EA"]], text:"Blau und Gold greifen die Goldsprenkel im Stein auf, wie ein Sternenhimmel." },
  { stein:"rauchquarz", kerzen:[["Taupe","#9A8E80"],["Bernstein","#C88A3A"],["Schwarz","#1E1E22"]], text:"Gedeckte Töne passen zu seinem rauchigen Braun." },
  { stein:"mondstein", kerzen:[["Perlweiß","#EEEDE6"],["Hellblau","#8DB8DE"],["Silber","#BFC5CF"]], text:"Helle, kühle Töne holen den blauen Schimmer hervor." },
  { stein:"granat", kerzen:[["Weinrot","#7A1F2B"],["Gold","#C9A13E"],["Tannengrün","#2F4F3A"]], text:"Festlich für die Blattleere: Weinrot, Gold und Tannengrün." },
  { stein:"tigerauge", kerzen:[["Karamell","#B07A3B"],["Schwarz","#1E1E22"],["Creme","#F1EAD8"]], text:"Karamell lässt den goldenen Schimmer spielen." },
  { stein:"malachit", kerzen:[["Smaragdgrün","#1F7A55"],["Gold","#C9A13E"],["Weiß","#F4F2EA"]], text:"Kräftiges Grün mit Gold wirkt edel. Malachit nicht nass werden lassen." },
  { stein:"obsidian", kerzen:[["Weiß","#F4F2EA"],["Silber","#BFC5CF"],["Rot","#A3262A"]], text:"Auf dunklem Glas spiegelt sich die Flamme wie in einem See." },
  { stein:"bernstein", kerzen:[["Honig","#D9A441"],["Creme","#F1EAD8"],["Dunkelbraun","#4A3222"]], text:"Bienenwachs und Bernstein gehören zusammen. Bernstein nicht zu nah an die Flamme, er ist ein Harz." }
];

window.DUFTKERZEN = [
  { name:"Ruhiger Abend", duft:"Lavendel und Kamille", stein:"amethyst", text:"Weich und beruhigend, für das Schlafzimmer eine Stunde vor dem Schlafen." },
  { name:"Klarer Kopf", duft:"Rosmarin und Zitrone", stein:"fluorit", text:"Frisch und belebend, für den Schreibtisch." },
  { name:"Sommerwiese", duft:"Holunderblüte und Melisse", stein:"aventurin", text:"Leicht und blumig, erinnert an die Blattgrüne." },
  { name:"Waldspaziergang", duft:"Fichtennadel und Wacholder", stein:"moosachat", text:"Harzig und grün, holt den Wald ins Haus." },
  { name:"Blattleere-Wärme", duft:"Orange, Zimt und Nelke", stein:"granat", text:"Warm und würzig für kalte Abende. Nicht in Räumen mit Katzen." },
  { name:"Rosengarten", duft:"Rose und Geranie", stein:"rosenquarz", text:"Sanft und blumig, für Wohlfühlabende." },
  { name:"Morgenfrische", duft:"Pfefferminze und Eukalyptus", stein:"bergkristall", text:"Kühl und klar. Nicht bei Kleinkindern und Haustieren." },
  { name:"Honig und Heu", duft:"reines Bienenwachs, eventuell eine Spur Vanille", stein:"bernstein", text:"Bienenwachs duftet von selbst, ganz ohne Zusätze." }
];

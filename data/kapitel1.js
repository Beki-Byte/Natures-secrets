/* Kapitel I – Texte, Zubereitungen, Rezepte, Sammelwissen */
window.KAPITEL1 = {

einleitung: `
<p>Komm näher, junge Heilerschülerin, junger Heilerschüler, und setz dich zu mir ans Feuer. Der Wind streicht durch die Farne, und über uns funkelt das Silbervlies, wo die Krieger des SternenClans über uns wachen. Lange habe ich darauf gewartet, dass jemand kommt, dem ich dieses Buch weitergeben kann.</p>
<p>Was du in den Pfoten hältst, ist das Wissen vieler Blattfrischen und Blattleeren. Es erzählt, welches Kraut den Husten löst und welches den Schlaf bringt, wann die Holunderblüte duftet und wann die Hagebutte reif ist, wie man aus Ringelblumen eine Salbe rührt und aus Löwenzahn einen Salat, der nach Sonne schmeckt. Und es erzählt von dem, was hinter den Pflanzen liegt: von Steinen, die Kraft speichern, vom Mond, der die Zeit misst, vom Rauch, der reinigt, und von Wasser, das Licht trinkt.</p>
<p>Eines aber musst du mir versprechen, bevor du das erste Blatt umschlägst: Pflücke nie, was du nicht sicher kennst. Für jedes Heilkraut wächst irgendwo ein Schatten, der ihm ähnelt, und mancher Schatten schickt dich schneller zum SternenClan, als dir lieb ist. Eine gute Heilerin erkennt man nicht daran, wie viel sie sammelt, sondern daran, was sie stehen lässt.</p>
<p>Nimm von jeder Pflanze nur so viel, wie du brauchst, und lass genug für die Bienen, die Vögel und die nächste Blattfrische. Bedanke dich bei der Erde und beim SternenClan. Und wenn ein Leiden größer ist als dein Wissen, dann schick die Kranken zu den Zweibeinern mit ihren weißen Kitteln. Auch das ist Heilkunst.</p>
<p>Das erste Kapitel gehört den Kräutern, dem Tag und der Sonne. Das zweite gehört den Steinen, der Nacht und dem Mond, und dem Himmel, an dem der SternenClan leuchtet. Geh langsam. Das Wissen läuft dir nicht davon.</p>
<p class="gruss">Möge der SternenClan deinen Weg erleuchten.</p>`,

beschwerden: {
  erkaeltung: { name:"Erkältung und Fieber", text:"Schweißtreibende Blütentees am Abend, heiß getrunken, danach ins Bett. Bei Fieber über 39 °C, das länger als drei Tage anhält, bei Atemnot oder starkem Krankheitsgefühl gehört man zum Arzt.", mischung:"Holunderblüten und Lindenblüten zu gleichen Teilen, 2 TL auf eine große Tasse, 10 Minuten abgedeckt ziehen lassen, so heiß wie möglich trinken." },
  husten: { name:"Husten und Hals", text:"Schleimkräuter (Eibisch, Malve, Spitzwegerich, Königskerze) legen sich beruhigend über gereizte Schleimhäute und helfen bei trockenem Reizhusten. Thymian und Schlüsselblume lösen festsitzenden Schleim. Salbei hilft zum Gurgeln.", mischung:"Für Reizhusten: Eibischwurzel als Kaltauszug. Für festsitzenden Husten: Thymian und Spitzwegerich zu gleichen Teilen als Aufguss." },
  magen: { name:"Magen und Verdauung", text:"Bitterkräuter (Löwenzahn, Schafgarbe, Engelwurz) regen den Appetit und die Verdauungssäfte an, am besten vor dem Essen. Doldenblütler-Samen (Fenchel, Kümmel, Anis) lösen Blähungen und Krämpfe. Kamille und Pfefferminze beruhigen den Magen.", mischung:"Der klassische Vier-Winde-Tee: Fenchel, Kümmel und Anis zu gleichen Teilen, frisch angestoßen, dazu etwas Kamille." },
  schlaf: { name:"Schlaf und Nerven", text:"Beruhigende Kräuter wirken sanft und brauchen oft ein bis zwei Wochen regelmäßiger Anwendung. Abends eine Stunde vor dem Schlafen trinken. Baldrian und Hopfen machen das Reaktionsvermögen langsamer, danach nicht Auto fahren.", mischung:"Melisse, Lavendel und Hopfen zu gleichen Teilen, 1–2 TL auf eine Tasse, 10 Minuten ziehen lassen." },
  haut: { name:"Haut und Wunden", text:"Ringelblume, Kamille und Spitzwegerich helfen bei kleinen Wunden, Schürfungen, Insektenstichen und gereizter Haut. Tiefe, stark blutende, verschmutzte oder entzündete Wunden und Tierbisse gehören zum Arzt.", mischung:"Erste Hilfe auf der Wiese: ein frisches Spitzwegerichblatt zerkauen oder zerreiben und auf den Insektenstich drücken." },
  harn: { name:"Blase und Niere", text:"Durchspülungstees (Brennnessel, Birke, Goldrute, Schachtelhalm, Löwenzahn) helfen bei leichten Harnwegsbeschwerden, aber nur mit viel Flüssigkeit. Nicht bei Wassereinlagerungen durch Herz- oder Nierenschwäche. Bei Fieber, Blut im Urin, Krämpfen oder Rückenschmerzen sofort zum Arzt.", mischung:"Birkenblätter, Goldrute und Brennnessel zu gleichen Teilen, über den Tag verteilt 3–4 Tassen und zusätzlich reichlich Wasser." },
  frauen: { name:"Frauenkräuter", text:"Frauenmantel, Schafgarbe, Himbeerblätter und Mädesüß begleiten die Frauen seit Jahrhunderten durch den Zyklus. Bei starken Schmerzen, ungewöhnlichen Blutungen und in der Schwangerschaft: ärztlich abklären.", mischung:"Bei Regelkrämpfen: Schafgarbe und Frauenmantel zu gleichen Teilen, ab einigen Tagen vor der Regel 2–3 Tassen täglich." },
  gelenke: { name:"Muskeln und Gelenke", text:"Für Prellungen, Verstauchungen, Muskelkater und Gelenkschmerzen gibt es Kräuter zum Auftragen (Arnika, Beinwell) und zum Trinken (Mädesüß, Brennnessel).", mischung:"Bei Prellungen: Arnika- oder Beinwellsalbe auf die unverletzte Haut, nie auf offene Wunden." },
  herz: { name:"Herz und Kreislauf", text:"Weißdorn ist das Herzkraut der Kräuterkundigen. Rosmarin weckt einen müden Kreislauf. Herzbeschwerden aber gehören immer zuerst zum Arzt: Kräuter begleiten, sie ersetzen keine Abklärung.", mischung:"" },
  leber: { name:"Leber und Galle", text:"Bitterstoffe und Mariendistel unterstützen die Verdauung von Fett. Bei Gallensteinen, Gelbsucht oder Schmerzen im rechten Oberbauch: nicht selbst behandeln.", mischung:"" },
  mund: { name:"Mund und Zahnfleisch", text:"Gerbstoffreiche Kräuter (Salbei, Brombeerblätter, Frauenmantel) ziehen entzündetes Zahnfleisch zusammen. Zum Spülen und Gurgeln: lauwarm, mehrmals täglich, nicht schlucken.", mischung:"Salbeitee, stark aufgegossen (2 TL auf eine Tasse), zum Gurgeln." },
  staerkung: { name:"Stärkung und Frühjahrskur", text:"Die ersten Blattfrische-Kräuter sind voller Vitamine und Mineralstoffe. Eine Frühjahrskur mit Brennnessel, Löwenzahn, Giersch und Birke weckt den Körper aus der Blattleere.", mischung:"Vier Wochen lang täglich einen Wildkräutersalat oder eine Brennnesselsuppe, dazu morgens eine Tasse Brennnessel-Birken-Tee." }
},

zubereitungIntro: `
<div class="hinweis text">
<p><strong>Die Maßeinheiten der Heilerin:</strong> 1 Teelöffel getrocknetes Blattkraut wiegt etwa 1 bis 1,5 g, 1 Teelöffel Blüten etwa 0,5 bis 1 g, 1 Teelöffel Samen oder geschnittene Wurzel etwa 2 bis 3 g. Eine Tasse fasst 150 ml, ein großer Becher 250 ml. Die genauen Mengen stehen auf jedem Herbarbogen. Für Tinkturen und Öle gilt: Gewicht der Pflanze zu Gewicht der Flüssigkeit, also 1:5 = 20 g Kraut auf 100 g Alkohol.</p>
</div>`,

zubereitungen: [
  { id:"aufguss", name:"Tee als Aufguss", fuer:"Für Blätter, Blüten und zartes Kraut",
    text:"Die häufigste Zubereitung. Kochendes Wasser löst die Wirkstoffe, der Deckel hält die ätherischen Öle in der Tasse.",
    zutaten:["Getrocknetes Kraut (Menge siehe Herbarbogen, meist 1–2 TL)","150–250 ml frisch kochendes Wasser","Tasse mit Deckel oder Untertasse"],
    schritte:["Kraut in die Tasse oder in ein Teesieb geben.","Mit kochendem Wasser übergießen. Für Blüten mit viel Duft (Kamille, Lavendel) darf es kurz unter dem Siedepunkt sein.","<strong>Abdecken</strong>, damit die ätherischen Öle nicht verfliegen. Das Kondenswasser vom Deckel zurück in die Tasse tropfen lassen.","5 bis 10 Minuten ziehen lassen, dann abseihen.","Schluckweise und warm trinken."],
    haltbar:"Frisch trinken. Höchstens einen Tag im Kühlschrank.",
    kraeuter:["kamille","pfefferminze","melisse","linde","brennnessel","schafgarbe"] },
  { id:"abkochung", name:"Abkochung", fuer:"Für Wurzeln, Rinden, harte Samen und Früchte",
    text:"Harte Pflanzenteile geben ihre Kraft nur langsam ab. Darum werden sie gekocht.",
    zutaten:["Geschnittene Wurzel, Rinde oder Frucht","Kaltes Wasser"],
    schritte:["Die Kräuter mit kaltem Wasser in einen kleinen Topf geben.","Langsam zum Kochen bringen.","5 bis 15 Minuten leise köcheln lassen (getrocknete Heidelbeeren und Hagebutten etwa 10 Minuten).","Vom Herd nehmen, noch einige Minuten ziehen lassen, abseihen."],
    haltbar:"Frisch trinken.",
    kraeuter:["loewenzahn","engelwurz","heidelbeere","hagebutte","ingwer"] },
  { id:"kaltauszug", name:"Kaltauszug (Mazerat)", fuer:"Für Schleimkräuter: Eibisch, Malve",
    text:"Schleimstoffe werden durch Hitze zerstört, Stärke verkleistert. Darum ziehen Eibischwurzel und Malve in kaltem Wasser.",
    zutaten:["Eibischwurzel oder Malvenblätter (z. B. 2 g Eibischwurzel auf 150 ml)","Kaltes Trinkwasser"],
    schritte:["Die Kräuter mit kaltem Wasser übergießen.","1 bis 2 Stunden (Eibisch) oder bis zu 8 Stunden ziehen lassen, ab und zu umrühren.","Abseihen.","Aus hygienischen Gründen kurz auf Trinktemperatur erwärmen oder einmal aufkochen lassen, dann schluckweise trinken."],
    haltbar:"Am selben Tag verbrauchen: Kaltauszüge verderben schnell.",
    achtung:"Schleimkräuter verzögern die Aufnahme von Medikamenten. Mindestens eine halbe bis eine Stunde Abstand halten.",
    kraeuter:["eibisch","malve"] },
  { id:"tinktur", name:"Tinktur", fuer:"Konzentrierter, haltbarer Auszug in Alkohol",
    text:"Alkohol löst mehr Wirkstoffe als Wasser und konserviert sie für Jahre. Tinkturen werden tropfenweise eingenommen, in etwas Wasser verdünnt, oder äußerlich verwendet.",
    zutaten:["Getrocknetes Kraut: 1 Teil Kraut auf 5 Teile Alkohol (z. B. 20 g auf 100 g). Frisches Kraut: Glas locker füllen und bedecken (etwa 1:2).","Alkohol: getrocknete Pflanzen 60–70 % (Weingeist aus der Apotheke, verdünnt), frische Pflanzen mindestens 40 % (Korn, Wodka), weil sie selbst Wasser mitbringen","Schraubglas, dunkle Tropfflaschen, Etiketten"],
    schritte:["Kraut zerkleinern und ins saubere Glas füllen.","Mit Alkohol übergießen, bis alles <strong>vollständig bedeckt</strong> ist (sonst schimmelt es).","Verschließen und beschriften: Kraut, Alkohol, Datum, Mondphase.","2 bis 6 Wochen an einem warmen, dunklen Ort ziehen lassen, täglich schütteln.","Durch ein Tuch abseihen und gut auspressen. In dunkle Tropfflaschen füllen."],
    haltbar:"Kühl und dunkel mehrere Jahre.",
    achtung:"Tinkturen enthalten Alkohol: nicht für Kinder, Schwangere, Stillende, trockene Alkoholiker und Menschen mit Lebererkrankungen. Für Kinder gibt es Glycerin-Auszüge oder Tee.",
    kraeuter:["johanniskraut","baldrian","schafgarbe","arnika","ringelblume","melisse"] },
  { id:"oelauszug", name:"Ölauszug (Kräuteröl)", fuer:"Für Salben, Massage und Hautpflege",
    text:"Fettlösliche Wirkstoffe, Farbstoffe und Düfte gehen ins Öl über. Die Grundlage jeder Salbe.",
    zutaten:["Getrocknete Kräuter (oder angewelkte frische Blüten)","Gutes Pflanzenöl: Olivenöl, Sonnenblumenöl, Mandelöl, Jojoba","Sauberes, trockenes Schraubglas"],
    schritte:["<strong>Kaltauszug:</strong> Glas zu etwa einem Drittel bis zur Hälfte mit getrockneten Kräutern füllen, mit Öl bedecken (die Kräuter müssen 1–2 cm unter der Oberfläche bleiben). 3 bis 6 Wochen an einem warmen Ort stehen lassen, täglich sanft schwenken.","<strong>Warmauszug</strong> (schneller): Kräuter und Öl im Wasserbad 2 bis 3 Stunden bei 40 bis 60 °C ziehen lassen, nie kochen.","<strong>Johanniskraut-Rotöl</strong> ist die Ausnahme: frische, angewelkte Blüten in Olivenöl, offen mit einem Tuch bedeckt in die Sonne stellen, bis das Öl tiefrot ist (4 bis 6 Wochen).","Durch ein Tuch abseihen, gut auspressen, absetzen lassen und vom Bodensatz abgießen. In dunkle Flaschen füllen."],
    haltbar:"Kühl und dunkel 6 bis 12 Monate. Riecht es ranzig, wegwerfen.",
    achtung:"Frische Pflanzen bringen Wasser ins Öl und können schimmeln. Darum Kräuter vorher mindestens einen Tag anwelken lassen oder getrocknet verwenden. Kondenswasser am Deckel abwischen.",
    kraeuter:["ringelblume","johanniskraut","arnika","lavendel","kamille"] },
  { id:"salbe", name:"Salbe", fuer:"Aus Kräuteröl und Bienenwachs",
    text:"Eine Salbe ist ein Kräuteröl, das mit Wachs fest gemacht wird. So bleibt es auf der Haut.",
    zutaten:["100 ml Kräuteröl (z. B. Ringelblumenöl)","8–10 g Bienenwachs für eine weiche Salbe, 12–15 g für eine feste Salbe oder einen Balsam","Optional: 5–10 g Sheabutter, wenige Tropfen ätherisches Öl","Saubere, ausgekochte Tiegel"],
    schritte:["Öl und Bienenwachs im Wasserbad sanft schmelzen, bis das Wachs gerade gelöst ist (nicht über 70 °C).","<strong>Probe:</strong> Ein Tropfen auf einen kalten Teller. Ist er nach einer Minute zu weich, etwas Wachs zugeben, ist er zu fest, etwas Öl.","Vom Herd nehmen, eventuell ätherisches Öl unterrühren.","In die Tiegel gießen und offen abkühlen lassen (sonst bildet sich Kondenswasser).","Verschließen und beschriften."],
    haltbar:"Kühl und dunkel etwa 6 bis 12 Monate. Mit einem sauberen Spatel entnehmen, nicht mit den Fingern.",
    kraeuter:["ringelblume","arnika","spitzwegerich","kamille"] },
  { id:"sirup", name:"Kräutersirup", fuer:"Für Husten und für die Küche",
    text:"Zucker und Honig konservieren und machen bittere Kräuter für Kinder trinkbar.",
    zutaten:["Starker Kräutertee (z. B. 4 EL Thymian auf 500 ml Wasser) oder frische Blüten","Zucker oder Honig, etwa gleiche Menge wie Flüssigkeit"],
    schritte:["Einen starken Tee aufgießen, 15 Minuten ziehen lassen und abseihen.","Mit der gleichen Menge Zucker aufkochen und einige Minuten köcheln lassen, bis er leicht sirupartig wird. Mit Honig: Tee etwas abkühlen lassen (unter 40 °C) und Honig einrühren.","Heiß in saubere Flaschen füllen.","Bei Husten mehrmals täglich einen Teelöffel."],
    haltbar:"Mit Zucker gekocht: kühl mehrere Monate. Mit Honig: im Kühlschrank einige Wochen.",
    achtung:"Kein Honig für Babys unter 12 Monaten (Gefahr von Säuglingsbotulismus).",
    kraeuter:["thymian","spitzwegerich","holunder","fenchel"] },
  { id:"oxymel", name:"Oxymel (Sauerhonig)", fuer:"Eine uralte Arznei aus Honig und Essig",
    text:"Schon Hippokrates kannte Oxymel. Er schmeckt süß-sauer, ist alkoholfrei und lange haltbar.",
    zutaten:["1 Teil naturtrüber Apfelessig","1 bis 3 Teile Honig (je nach Geschmack)","Kräuter: Thymian, Salbei, Rosmarin, Ingwer, Holunderblüten"],
    schritte:["Kräuter locker in ein Glas füllen.","Honig und Essig verrühren und darüber gießen, bis alles bedeckt ist.","2 bis 4 Wochen ziehen lassen, regelmäßig schwenken. Ein Stück Backpapier unter dem Metalldeckel schützt vor Rost.","Abseihen und in Flaschen füllen. Täglich 1 bis 3 Teelöffel pur oder in warmem Wasser."],
    haltbar:"Kühl etwa 6 bis 12 Monate.",
    achtung:"Kein Honig für Babys unter 12 Monaten.",
    kraeuter:["thymian","salbei","rosmarin","ingwer"] },
  { id:"umschlag", name:"Umschläge, Wickel und Auflagen", fuer:"Für die Anwendung auf der Haut",
    text:"Warme Wickel entspannen und lösen, kühle beruhigen und ziehen Hitze aus Schwellungen.",
    schritte:["<strong>Kräuterumschlag:</strong> Ein Baumwolltuch in starken Kräutertee (Kamille, Schafgarbe, Ringelblume) tauchen, auswringen und auf die Stelle legen. Mit einem trockenen Tuch abdecken, 20 bis 30 Minuten.","<strong>Frische Blattauflage:</strong> Spitzwegerich- oder Breitwegerichblätter zerquetschen und auflegen, bei Insektenstichen und kleinen Wunden.","<strong>Kamillendampf:</strong> 1 EL Kamillenblüten mit 1 Liter heißem Wasser übergießen, Kopf mit Handtuch darüber, 5 bis 10 Minuten inhalieren.","<strong>Warmer Bauchwickel:</strong> Tuch in heißen Kamillen- oder Schafgarbentee, auswringen, auf den Bauch, darüber eine Wärmflasche."],
    achtung:"Dampfinhalationen nicht bei kleinen Kindern (Verbrühungsgefahr). Arnika und Beinwell nie auf offene Wunden.",
    kraeuter:["kamille","schafgarbe","spitzwegerich","breitwegerich","ringelblume"] },
  { id:"bad", name:"Kräuterbad und Fußbad", fuer:"Entspannung, Erkältung, Haut",
    schritte:["Für ein Vollbad 50 bis 100 g getrocknete Kräuter mit 1 bis 2 Liter kochendem Wasser übergießen und 15 Minuten ziehen lassen.","Abseihen und ins Badewasser (36 bis 38 °C) geben.","15 bis 20 Minuten baden, danach eine halbe Stunde ruhen.","Für ein Fußbad reicht ein Viertel der Menge."],
    achtung:"Heiße Vollbäder nicht bei Herzschwäche, hohem Blutdruck, Fieber, Krampfadern. Rosmarinbäder nicht am Abend (wirken anregend).",
    kraeuter:["lavendel","rosmarin","kamille","melisse","thymian","schachtelhalm"] },
  { id:"peeling", name:"Dusch-Peeling (Body Scrub)", fuer:"Für weiche Haut an Armen, Beinen und Füßen",
    text:"In einer Minute gerührt, aus Dingen, die fast jeder zu Hause hat. Die Mengen reichen für ein bis zwei Mal duschen.",
    zutaten:["<strong>Zucker und Honig</strong> (trockene Haut): 4 EL Zucker, 2 EL Olivenöl, 1 TL Honig","<strong>Kaffee</strong> (morgens): 3 EL Kaffeesatz, 2 EL Zucker, 2 EL Öl","<strong>Hafer und Joghurt</strong> (empfindliche Haut): 3 EL fein gemahlene Haferflocken, 2 EL Naturjoghurt, 1 TL Honig","<strong>Salz</strong> (Füße, Knie, Ellbogen): 4 EL feines Salz, 2 EL Öl","<strong>Lavendel oder Rose</strong> (abends): 4 EL Zucker, 2 EL Öl, 1 TL zerriebene getrocknete Blüten","<strong>Granatapfel</strong>: 4 EL Zucker, 2 EL Öl, ½ TL Schalenpulver"],
    schritte:["Alles verrühren, bis es wie nasser Sand ist. Zu trocken: etwas mehr Öl. Zu flüssig: mehr Zucker.","Erst normal duschen, dann das Wasser ausmachen.","1 bis 2 Minuten sanft in Kreisen einreiben, nicht fest schrubben.","Lauwarm abspülen und trocken tupfen."],
    haltbar:"Mischungen aus Zucker oder Salz und Öl halten in einem trockenen Schraubglas einige Wochen, solange kein Wasser hineinkommt. Hafer-Joghurt sofort und Kaffeesatz am selben Tag verbrauchen.",
    achtung:"Öl macht den Duschboden rutschig, danach heiß nachspülen. Höchstens 1- bis 2-mal pro Woche. Nicht auf Wunden, Sonnenbrand, Ekzeme oder frisch rasierte Haut, nicht ins Gesicht und nicht in den Intimbereich. Neue Zutaten erst am Arm testen.",
    kraeuter:["lavendel","hagebutte","ringelblume","granatapfel"] }
],

rezepte: [
  { name:"Löwenzahnsalat mit Gänseblümchen", zeit:"Blattfrische, 15 Minuten", menge:"für 2",
    text:"Der erste Salat des Jahres. Die jungen Blätter vor der Blüte sind am mildesten.",
    zutaten:["2 Handvoll junge Löwenzahnblätter","1 Handvoll Gänseblümchenblüten und -blätter","Ein paar Vogelmiere-Triebe","1 hart gekochtes Ei oder geröstete Brotwürfel","3 EL Olivenöl, 1 EL Apfelessig, 1 TL Honig, Salz, Pfeffer"],
    schritte:["Löwenzahnblätter waschen, in Streifen schneiden. Wer es milder mag, legt sie 20 Minuten in lauwarmes Wasser.","Dressing aus Öl, Essig, Honig, Salz und Pfeffer verrühren.","Blätter mit Vogelmiere und dem Dressing mischen.","Mit Ei oder Brotwürfeln anrichten und mit Gänseblümchen bestreuen."],
    kraeuter:["loewenzahn","gaensebluemchen","vogelmiere"] },
  { name:"Brennnesselsuppe", zeit:"Blattfrische, 30 Minuten", menge:"für 4",
    text:"Die Suppe der Heilerinnen: grün, kräftig und voller Eisen.",
    zutaten:["4 Handvoll junge Brennnesselspitzen (mit Handschuhen pflücken)","1 Zwiebel, 2 mehligkochende Kartoffeln","1 EL Butter, 1 l Gemüsebrühe","100 ml Sahne, Salz, Pfeffer, Muskat"],
    schritte:["Brennnesseln waschen, die Stängel entfernen.","Zwiebel in Butter glasig dünsten, gewürfelte Kartoffeln dazugeben, mit Brühe ablöschen und 15 Minuten kochen.","Brennnesseln hinzufügen und 3 Minuten mitkochen. Beim Erhitzen verlieren sie ihr Brennen.","Pürieren, Sahne einrühren, mit Salz, Pfeffer und Muskat abschmecken."],
    kraeuter:["brennnessel","giersch"] },
  { name:"Bärlauchpesto", zeit:"März bis Mai, 15 Minuten", menge:"1 Glas",
    text:"Nur aus Blättern, die du einzeln geprüft hast.",
    zutaten:["100 g Bärlauch (jedes Blatt einzeln bestimmt!)","50 g Sonnenblumenkerne oder Walnüsse, ohne Fett geröstet","50 g Parmesan oder Bergkäse, gerieben","150 ml Olivenöl, ½ TL Salz, ein Spritzer Zitrone"],
    schritte:["Bärlauch waschen und trocken tupfen.","Mit Kernen, Käse, Salz und der Hälfte des Öls im Mixer zerkleinern.","Restliches Öl einrühren, mit Zitrone abschmecken.","In ein sauberes Glas füllen und mit Öl bedecken."],
    kraeuter:["baerlauch"] },
  { name:"Giersch-Spinat", zeit:"April bis Juni, 15 Minuten", menge:"für 2",
    text:"Der Gartenfeind wird zur Delikatesse. Giersch schmeckt nach Petersilie und Möhre.",
    zutaten:["4 Handvoll junge, noch glänzende Gierschblätter","1 Schalotte, 1 Knoblauchzehe","1 EL Butter, Salz, Pfeffer, Muskat, ein Schuss Sahne"],
    schritte:["Giersch waschen und grob hacken.","Schalotte und Knoblauch in Butter andünsten.","Giersch dazugeben und unter Rühren 3 bis 4 Minuten zusammenfallen lassen.","Würzen und mit Sahne verfeinern. Zu Kartoffeln oder Spiegelei."],
    kraeuter:["giersch"] },
  { name:"Wildkräuterquark", zeit:"Blattfrische bis Blattfall, 10 Minuten", menge:"für 4",
    zutaten:["500 g Quark, 100 ml Milch oder Joghurt","2 Handvoll gemischte Wildkräuter: Vogelmiere, Giersch, Gundermann (wenig!), Spitzwegerich, Gänseblümchen, Schafgarbe (wenig!)","1 kleine Zwiebel, Salz, Pfeffer"],
    schritte:["Kräuter waschen und fein hacken.","Quark mit Milch glatt rühren.","Kräuter und fein gewürfelte Zwiebel unterheben, würzen.","Zu Pellkartoffeln oder auf Brot."],
    kraeuter:["vogelmiere","giersch","gundermann","spitzwegerich","gaensebluemchen","schafgarbe"] },
  { name:"Holunderblütensirup", zeit:"Mai bis Juni, 2 Tage Ziehzeit", menge:"etwa 2 Liter",
    text:"Der Duft der Blattgrüne in Flaschen. Blüten an einem sonnigen Vormittag pflücken und nicht waschen, nur ausschütteln: Der Blütenstaub trägt das Aroma.",
    zutaten:["20 bis 25 voll aufgeblühte Holunderdolden","2 Bio-Zitronen in Scheiben","1,5 l Wasser","1,5 kg Zucker","25 g Zitronensäure (Apotheke)"],
    schritte:["Wasser mit Zucker aufkochen, bis der Zucker gelöst ist, und abkühlen lassen.","Holunderdolden (dicke Stiele entfernt), Zitronenscheiben und Zitronensäure in einen großen Topf geben und mit dem Zuckerwasser übergießen.","Abgedeckt 2 bis 3 Tage kühl ziehen lassen, täglich umrühren.","Durch ein Tuch abseihen, noch einmal aufkochen und heiß in sterilisierte Flaschen füllen."],
    kraeuter:["holunder"] },
  { name:"Holunderküchle", zeit:"Mai bis Juni, 20 Minuten", menge:"für 4",
    zutaten:["12 Holunderdolden mit Stiel","200 g Mehl, 2 Eier, 250 ml Milch oder Bier, 1 Prise Salz","Öl zum Ausbacken, Puderzucker, Zimt"],
    schritte:["Teig aus Mehl, Eiern, Milch und Salz rühren und 15 Minuten quellen lassen.","Dolden am Stiel in den Teig tauchen, abtropfen lassen.","In heißem Öl goldbraun ausbacken, die Blüten nach unten.","Auf Küchenpapier abtropfen lassen, mit Zimt und Puderzucker bestreuen. Die Stiele nicht mitessen."],
    kraeuter:["holunder"] },
  { name:"Holunderbeersaft", zeit:"August bis September, 1 Stunde", menge:"etwa 1 Liter",
    text:"Holunderbeeren nie roh essen: Sie enthalten Sambunigrin, das Übelkeit und Erbrechen auslöst. Erst das Erhitzen macht sie bekömmlich.",
    zutaten:["1 kg reife, schwarze Holunderbeeren (Dolden müssen hängen)","250 ml Wasser","Zucker oder Honig nach Geschmack, Saft einer Zitrone"],
    schritte:["Beeren mit einer Gabel von den Stielen streifen, grüne und unreife aussortieren.","Mit Wasser aufkochen und mindestens <strong>10 bis 15 Minuten kochen</strong>.","Durch ein Tuch abseihen, mit Zucker und Zitrone noch einmal aufkochen.","Heiß in Flaschen füllen. In der Blattleere heiß mit Wasser trinken."],
    kraeuter:["holunder"] },
  { name:"Hagebuttenmus", zeit:"Oktober bis November, 1 Stunde", menge:"2 Gläser",
    text:"Nach dem ersten Frost werden Hagebutten süß und weich.",
    zutaten:["1 kg Hagebutten","250 ml Wasser","Zucker oder Gelierzucker nach Geschmack, Saft einer Zitrone"],
    schritte:["Hagebutten waschen, Stiel und Blütenrest abschneiden.","Mit Wasser weich kochen (etwa 20 Minuten).","Durch die Flotte Lotte oder ein feines Sieb streichen. So bleiben die kratzenden Kerne und Härchen zurück.","Mus mit Zucker und Zitrone aufkochen und heiß in Gläser füllen."],
    kraeuter:["hagebutte"] },
  { name:"Löwenzahnblütensirup („Löwenzahnhonig“)", zeit:"April bis Mai, 1 Tag", menge:"2 Gläser",
    zutaten:["4 Handvoll offene Löwenzahnblüten (nur die gelben Köpfe)","1 l Wasser, 1 Bio-Zitrone in Scheiben","750 g bis 1 kg Zucker"],
    schritte:["Blüten kurz ausschütteln (Käfer!), mit Wasser und Zitrone aufkochen und 15 Minuten köcheln.","Über Nacht ziehen lassen, dann durch ein Tuch abseihen und gut ausdrücken.","Mit Zucker unter Rühren einkochen, bis er dickflüssig wie Honig ist (etwa 1 bis 2 Stunden).","Heiß in Gläser füllen."],
    kraeuter:["loewenzahn"] },
  { name:"Wildkräutersalz", zeit:"Ganze Blattgrüne", menge:"1 Glas",
    zutaten:["100 g grobes Meersalz","2 Handvoll frische Kräuter: Giersch, Brennnessel, Bärlauch, Thymian, Rosmarin, Oregano, Schafgarbe (wenig)"],
    schritte:["Kräuter fein hacken und mit dem Salz im Mörser oder Mixer vermahlen.","Auf einem Backblech dünn verteilen und an einem warmen Ort oder bei maximal 40 °C im Ofen trocknen.","Noch einmal fein mahlen, in ein Glas füllen."],
    kraeuter:["giersch","brennnessel","baerlauch","thymian","rosmarin","oregano"] },
  { name:"Brennnesselchips", zeit:"Blattfrische bis Blattgrüne, 20 Minuten", menge:"1 Schale",
    zutaten:["Große, junge Brennnesselblätter","Olivenöl, Salz, eventuell Paprika"],
    schritte:["Blätter mit Handschuhen pflücken, waschen und gut trocknen.","Mit sehr wenig Öl benetzen und salzen.","Auf einem Backblech bei 150 °C etwa 8 bis 10 Minuten knusprig backen. Beim Backen verlieren sie ihr Brennen."],
    kraeuter:["brennnessel"] }
],

wuerztabelle: [
  { gericht:"Salat", kraeuter:["loewenzahn","vogelmiere","gaensebluemchen","giersch","spitzwegerich","malve","Kresse"], tipp:"Junge Blätter, Blüten zum Schluss darüberstreuen." },
  { gericht:"Suppen und Eintöpfe", kraeuter:["brennnessel","giersch","thymian","Liebstöckel","baerlauch"], tipp:"Zarte Kräuter erst am Ende dazugeben." },
  { gericht:"Kartoffeln", kraeuter:["rosmarin","thymian","kuemmel","baerlauch","Schnittlauch"], tipp:"Rosmarin und Thymian mitbraten, Schnittlauch frisch." },
  { gericht:"Quark und Kräuterbutter", kraeuter:["giersch","baerlauch","gundermann","schafgarbe","Schnittlauch","Petersilie"], tipp:"Gundermann und Schafgarbe sind kräftig, nur wenig." },
  { gericht:"Tomaten, Pizza, Pasta", kraeuter:["oregano","Basilikum","thymian","rosmarin"], tipp:"Oregano wird getrocknet sogar aromatischer." },
  { gericht:"Fisch", kraeuter:["fenchel","Dill","melisse","Petersilie"], tipp:"Fenchelgrün und Melisse frisch zum Schluss." },
  { gericht:"Fleisch und Wild", kraeuter:["rosmarin","thymian","salbei","Wacholder"], tipp:"Salbei kurz in Butter braten, er wird knusprig." },
  { gericht:"Brot", kraeuter:["kuemmel","fenchel","anis","Koriander"], tipp:"Das klassische Brotgewürz: Kümmel, Fenchel, Anis und Koriander zu gleichen Teilen." },
  { gericht:"Kohl und Hülsenfrüchte", kraeuter:["kuemmel","fenchel","Bohnenkraut","Majoran"], tipp:"Macht Schweres bekömmlich und verhindert Blähungen." },
  { gericht:"Desserts und Gebäck", kraeuter:["holunder","melisse","pfefferminze","lavendel","maedesuess"], tipp:"Lavendel sparsam, sonst schmeckt es nach Seife." },
  { gericht:"Getränke und Limonade", kraeuter:["melisse","pfefferminze","holunder","Gundermann","ingwer","maedesuess"], tipp:"Mädesüßblüten in Bowlen schmecken nach Mandel und Honig." },
  { gericht:"Essig und Öl", kraeuter:["thymian","rosmarin","baerlauch","salbei","oregano"], tipp:"Nur getrocknete Kräuter in Öl einlegen: Frische können Botulismus verursachen." }
],

kuecheRegeln: `
<h2>Regeln der Wildkräuterküche</h2>
<ul class="text">
<li><strong>Jung pflücken:</strong> Blätter schmecken vor der Blüte am mildesten. Nach der Blüte werden viele bitter und zäh.</li>
<li><strong>Gründlich waschen</strong> und alles Welke aussortieren.</li>
<li><strong>Wenig Bitteres:</strong> Gundermann, Schafgarbe, Beifuß und Rainfarn sind Würz-, keine Salatkräuter. Rainfarn nicht essen.</li>
<li><strong>Bärlauch, Brennnessel und Giersch</strong> lassen sich gut einfrieren: waschen, hacken, in Eiswürfelformen mit etwas Wasser oder Öl.</li>
<li><strong>Kräuteröl nie mit frischen Kräutern</strong> lange aufbewahren: Wasser im Öl kann zu Botulismus führen. Frisches Kräuteröl im Kühlschrank innerhalb einer Woche verbrauchen.</li>
<li><strong>Erst kosten, dann ernten:</strong> Eine neue Pflanze erst in kleinen Mengen essen, um Unverträglichkeiten zu bemerken.</li>
</ul>`,

kalenderText: `
<h2>Faustregeln für die Erntezeit</h2>
<ul class="text">
<li><strong>Blätter und Kraut</strong> kurz vor oder zu Beginn der Blüte, dann ist die Wirkkraft am höchsten.</li>
<li><strong>Blüten</strong> wenn sie sich gerade geöffnet haben, an einem trockenen, sonnigen Vormittag, sobald der Tau getrocknet ist.</li>
<li><strong>Früchte und Samen</strong> wenn sie reif sind. Hagebutten und Schlehen werden nach dem ersten Frost süßer.</li>
<li><strong>Wurzeln</strong> im Blattfall, wenn das Kraut einzieht, oder im zeitigen Frühjahr, bevor es austreibt. Dann steckt die Kraft im Boden.</li>
<li><strong>Bei abnehmendem Mond</strong> gelten Wurzeln nach alter Überlieferung als besonders kräftig, bei zunehmendem Mond Blätter und Blüten.</li>
</ul>`,

goldeneRegeln: `
<div class="hinweis text">
<h3>Die fünf goldenen Regeln</h3>
<ol>
<li>Pflücke nur, was du <strong>zu hundert Prozent</strong> erkennst. Lieber stehen lassen als vergiften.</li>
<li>Prüfe <strong>jede Pflanze einzeln</strong>, nie büschelweise rupfen.</li>
<li>Nutze <strong>mehrere Merkmale</strong>: Geruch, Blatt, Stängel, Blüte, Wurzel, Standort. Ein Merkmal allein genügt nie.</li>
<li>Lerne neue Pflanzen <strong>über ein ganzes Jahr</strong> kennen: vom Austrieb über die Blüte bis zur Frucht.</li>
<li>Bestimme mit einem <strong>guten Bestimmungsbuch</strong> oder einer Kräuterführung, nicht nur mit einer App.</li>
</ol>
</div>`,

sammeln: `
<h1>Gathering &amp; Storing</h1>
<p class="einleitung">Eine gute Heilerin sammelt mit offenen Augen, leisen Pfoten und einem dankbaren Herzen. Und sie weiß, wie man die Kraft der Blattgrüne bis in die Blattleere bewahrt.</p>

<h2>Wo sammeln</h2>
<ul>
<li><strong>Abseits</strong> von Straßen (mindestens 50 bis 100 Meter), Bahngleisen, Industrieflächen und konventionell gespritzten Feldern.</li>
<li><strong>Nicht auf Hundewiesen</strong>, an Hauswänden oder Wegrändern, wo Hunde markieren.</li>
<li><strong>Nicht in Naturschutzgebieten</strong> und Nationalparks. Dort ist das Pflücken verboten.</li>
<li>Auf Privatgrund nur mit Erlaubnis.</li>
<li>Gesunde, kräftige Bestände wählen. Was kränkelt, verpilzt oder angefressen ist, bleibt stehen.</li>
</ul>

<h2>Was das Gesetz sagt</h2>
<p>In Deutschland erlaubt § 39 Abs. 3 Bundesnaturschutzgesetz, wild lebende Blumen, Gräser, Farne, Moose, Flechten, Früchte, Pilze, Tee- und Heilkräuter sowie Zweige in geringen Mengen für den persönlichen Bedarf zu pflücken: die sogenannte <strong>Handstraußregel</strong>. Das gilt nicht in Schutzgebieten und nicht für besonders geschützte Arten. Österreich und die Schweiz regeln das je nach Land oder Kanton ähnlich.</p>
<p><strong>Besonders geschützt</strong> und darum nicht zu sammeln sind unter anderem: Arnika, Echte Schlüsselblume (wild), alle Enziane, Küchenschelle, Frauenschuh, Seidelbast und viele Orchideen. Kaufe diese Kräuter in der Apotheke oder ziehe sie im eigenen Garten.</p>

<h2>Wie sammeln</h2>
<ul>
<li>Mit Schere oder Messer schneiden, <strong>nicht ausreißen</strong>. Wurzeln nur graben, wo die Pflanze massenhaft wächst.</li>
<li>Nie mehr als ein Drittel eines Bestandes nehmen. Lass genug für Insekten, Vögel und die Aussaat.</li>
<li>In luftige Körbe oder Stoffbeutel sammeln, <strong>nie in Plastiktüten</strong>: Dort schwitzen die Kräuter und werden braun.</li>
<li>Jede Kräuterart getrennt sammeln, so gibt es keine Verwechslung zu Hause.</li>
<li>Zur besten Zeit: an trockenen Tagen am Vormittag, wenn der Tau getrocknet ist, aber die Mittagssonne die ätherischen Öle noch nicht verflüchtigt hat.</li>
</ul>

<h2>Fuchsbandwurm</h2>
<p>Die Eier des Fuchsbandwurms können an bodennahen Pflanzen und Beeren haften. Die Erkrankung ist selten (in Deutschland etwa 40 bis 60 Fälle im Jahr), aber ernst. Waschen allein entfernt die Eier nicht sicher. Sicher ist <strong>Erhitzen auf über 60 °C</strong>, also kochen, backen, als Tee aufgießen. Einfrieren in der Gefriertruhe tötet die Eier <em>nicht</em>. Wer roh essen möchte, sammelt oberhalb der Kniehöhe und abseits von Fuchsrevieren, oder nimmt Kräuter aus dem eigenen eingezäunten Garten.</p>

<h2>Trocknen</h2>
<ol>
<li>Kräuter <strong>nicht waschen</strong> (nur ausschütteln), wenn sie getrocknet werden sollen. Wurzeln dagegen gründlich bürsten und klein schneiden.</li>
<li><strong>Im Bund:</strong> Kleine Sträuße kopfüber an einem luftigen, schattigen, warmen Ort aufhängen. Gut für Kraut mit Stängel: Thymian, Schafgarbe, Johanniskraut, Beifuß, Pfefferminze.</li>
<li><strong>Auf Rahmen:</strong> Blätter und Blüten locker auf Papier, Gaze oder einem Fliegengitter ausbreiten, täglich wenden. Gut für Blüten: Kamille, Ringelblume, Holunder, Linde.</li>
<li><strong>Im Dörrgerät oder Ofen:</strong> bei höchstens 35 bis 40 °C (aromatische Kräuter) oder 40 bis 45 °C (Wurzeln), Ofentür einen Spalt offen.</li>
<li>Nie in der prallen Sonne. Sie bleicht Farbe und Wirkstoffe.</li>
<li><strong>Fertig</strong> sind die Kräuter, wenn sie rascheln und sich zwischen den Fingern zerreiben lassen. Stängel sollen brechen, nicht biegen. Je nach Kraut dauert das wenige Tage bis zwei Wochen.</li>
</ol>

<h2>Aufbewahren</h2>
<ul>
<li>In <strong>dunklen Schraubgläsern</strong>, Blechdosen oder Papiertüten, trocken, kühl und vor Licht geschützt.</li>
<li>Möglichst <strong>ganz lassen</strong> und erst kurz vor dem Gebrauch zerkleinern: Zerriebene Kräuter verlieren ihre ätherischen Öle schneller.</li>
<li>Immer <strong>beschriften</strong>: Name, Pflanzenteil, Fundort, Sammeldatum.</li>
<li>Regelmäßig prüfen: Riecht etwas muffig, zeigt Schimmel oder Gespinste von Motten, wird es weggeworfen.</li>
</ul>
<div class="tabelle-wrap"><table class="dosis">
<thead><tr><th>Was</th><th>Haltbarkeit</th></tr></thead>
<tbody>
<tr><td>Getrocknete Blüten und Blätter</td><td>etwa 1 Jahr, bis zur nächsten Ernte</td></tr>
<tr><td>Getrocknete Wurzeln, Rinden, Samen</td><td>1 bis 2 Jahre</td></tr>
<tr><td>Tinkturen</td><td>mehrere Jahre</td></tr>
<tr><td>Kräuteröle</td><td>6 bis 12 Monate</td></tr>
<tr><td>Salben</td><td>6 bis 12 Monate</td></tr>
<tr><td>Sirup (mit Zucker gekocht)</td><td>mehrere Monate</td></tr>
<tr><td>Eingefrorene Kräuter</td><td>etwa 6 bis 12 Monate</td></tr>
</tbody></table></div>

<h2>Was eine Heilerin sonst noch weiß</h2>
<ul>
<li><strong>Das Kräuterbuch führen:</strong> Notiere, was du wann und wo gesammelt hast, wie du es zubereitet hast und wie es gewirkt hat. Das ist dein eigenes Herbarium.</li>
<li><strong>Ein Herbarium anlegen:</strong> Pflanzen zwischen Zeitungspapier in einem schweren Buch zwei bis drei Wochen pressen, auf Karton kleben und beschriften. So lernst du sie wirklich kennen.</li>
<li><strong>Die Signaturenlehre</strong> der Alten sagte, die Form einer Pflanze zeige, wofür sie hilft: Das Johanniskraut mit seinen durchlöcherten Blättern für Wunden, der Augentrost mit seinen Augen-Blüten für die Augen. Heute weiß man, dass das oft Zufall ist, aber es ist eine schöne Gedächtnisstütze.</li>
<li><strong>Weniger ist mehr:</strong> Lieber wenige Kräuter gut kennen als viele halb. Die alten Heilerinnen kannten oft nur zwanzig Pflanzen, aber die kannten sie in allen Jahreszeiten.</li>
<li><strong>Kräuter sind Arznei:</strong> Auch Natürliches kann Nebenwirkungen haben. Teekuren dauern in der Regel einige Wochen, dann folgt eine Pause oder ein Wechsel.</li>
</ul>
`,

quellen: `
<p>Die Angaben zu Wirkung, Dosierung, Anwendungsdauer, Gegenanzeigen und Wechselwirkungen im Herbal Guide folgen, wo vorhanden, den <strong>Monographien des Ausschusses für pflanzliche Arzneimittel (HMPC) der Europäischen Arzneimittel-Agentur (EMA)</strong> in ihrer jeweils aktuellen Fassung. Wo es keine HMPC-Monographie gibt, stützen sich die Angaben auf die Monographien der <strong>Kommission E</strong> des ehemaligen Bundesgesundheitsamtes, auf Fachinformationen, die Pharmazeutische Zeitung, die Deutsche Apotheker Zeitung und das Arzneipflanzenlexikon. Bei Kräutern ohne jede Monographie (z. B. Giersch, Gundermann, Vogelmiere) handelt es sich um Erfahrungen der Volksheilkunde. Das ist auf dem jeweiligen Herbarbogen vermerkt.</p>
<p>Warnungen zu Verwechslungen und Vergiftungen stammen vom <strong>Bundesinstitut für Risikobewertung (BfR)</strong>, von den Giftinformationszentren (Deutschland, Österreich, Tox Info Suisse) und botanischen Instituten (Universität Bayreuth, KIT).</p>
<p>Als Standardwerke für weitere Lektüre empfohlen: M. Pahlow, <em>Das große Buch der Heilpflanzen</em>; U. Bühring, <em>Praxis-Lehrbuch Heilpflanzenkunde</em>; S. G. Fleischhauer, J. Guthmann, R. Spiegelberger, <em>Enzyklopädie Essbare Wildpflanzen</em>. Die Inhalte dieser Bücher wurden für diese Seite nicht wörtlich übernommen.</p>
<p>Das zweite Kapitel (Steine und Energie) gibt überliefertes Wissen und Brauchtum wieder. Die Hinweise zur Pflege der Steine (Wasser, Salz, Sonne) und zur Giftigkeit beim Edelsteinwasser beruhen auf Mineralkunde und sind ernst gemeint.</p>
<p>Die ausführlichen Recherche-Notizen mit allen Monographie-Nummern liegen im Ordner <code>research_notes/</code> dieses Projekts.</p>
<div class="warnkasten"><p>Nature's Secrets ist ein Nachschlagewerk und ersetzt keine ärztliche oder pharmazeutische Beratung. Die Angaben wurden sorgfältig geprüft, trotzdem können Fehler enthalten sein. Bei ernsten oder anhaltenden Beschwerden, in Schwangerschaft und Stillzeit, bei Kindern und bei Einnahme von Medikamenten: vorher fragen.</p></div>
`
};

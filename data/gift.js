/* Giftige Doppelgänger. verwechselt[0] ist das Heilkraut, neben dem die Giftpflanze gezeigt wird.
   Quellen: BfR (Bärlauch-Warnungen, Vergiftungsstatistik), Giftinformationszentren, Uni Bayreuth/KIT (Schachtelhalm),
   Tox Info Suisse; Details in research_notes/. */
window.GIFTPFLANZEN = [
{ id:"maigloeckchen", name:"Maiglöckchen", latein:"Convallaria majalis", grad:"stark giftig, Herzglykoside", verwechselt:["baerlauch"],
  merkmale:[
    ["Geruch","Bärlauch riecht beim Zerreiben deutlich nach Knoblauch. Maiglöckchen riecht nicht danach. <em>Aber:</em> Der Geruch haftet an den Fingern, nach dem ersten Blatt riecht alles nach Knoblauch. Jedes Blatt einzeln prüfen, Hände zwischendurch waschen."],
    ["Blattstiel","Bärlauch: jedes Blatt hat einen eigenen, dünnen Stiel und wächst einzeln aus dem Boden. Maiglöckchen: meist zwei Blätter umfassen sich gegenseitig am Grund, wie eine Tüte, ohne eigenen Stiel."],
    ["Blattunterseite","Bärlauch: matt. Maiglöckchen: glänzend."],
    ["Blüte","Bärlauch: weiße Sternblüten in einer Dolde (April bis Mai). Maiglöckchen: weiße, duftende Glöckchen an einem einseitigen Stängel (Mai)."]
  ],
  gift:"Herzglykoside (Convallatoxin): Übelkeit, Erbrechen, Durchfall, Herzrhythmusstörungen. Kann tödlich sein.",
  tipp:"Ein Blatt, ein Stiel, ein Geruch: jedes Blatt einzeln pflücken, nie büschelweise rupfen." },
{ id:"herbstzeitlose", name:"Herbstzeitlose", latein:"Colchicum autumnale", grad:"sehr stark giftig, oft tödlich", verwechselt:["baerlauch"],
  merkmale:[
    ["Wann","Blätter erscheinen im Frühjahr gleichzeitig mit dem Bärlauch, die lila Krokusblüten aber erst im Herbst, wenn keine Blätter mehr da sind. Im Frühjahr sieht man oft die Samenkapsel in der Blattmitte."],
    ["Wuchs","Bärlauch: einzelne Blätter mit Stiel. Herbstzeitlose: mehrere breite, stiellose Blätter wachsen wie eine Rosette direkt aus dem Boden, umschließen einander."],
    ["Standort","Bärlauch: schattiger, feuchter Laubwald. Herbstzeitlose: eher feuchte Wiesen. Sie kann aber auch am Waldrand stehen."],
    ["Geruch","Kein Knoblauchgeruch. Laut BfR ist der Geruchstest nicht sicher genug."]
  ],
  gift:"Colchicin: Nach 2 bis 12 Stunden Brennen im Mund, Erbrechen, schwere Durchfälle. Dann scheinbare Besserung für 1 bis 3 Tage, danach Organversagen. Es gibt kein Gegengift. In Deutschland und der Schweiz kommt es fast jedes Jahr zu Todesfällen.",
  tipp:"Bärlauch nur dort sammeln, wo du ihn schon zur Blütezeit gesehen hast. Bei der geringsten Unsicherheit: stehen lassen." },
{ id:"aronstab", name:"Gefleckter Aronstab", latein:"Arum maculatum", grad:"giftig", verwechselt:["baerlauch"],
  merkmale:[
    ["Blattform","Pfeil- oder spießförmig mit zwei Zipfeln am Grund. Bärlauch: lanzettlich, zum Stiel hin schmal."],
    ["Blattadern","Aronstab: netzartig verzweigt. Bärlauch: parallel verlaufend."],
    ["Flecken","Oft dunkle Flecken auf dem Blatt (nicht immer)."],
    ["Früchte","Im Sommer leuchtend rote Beeren an einem Kolben."]
  ],
  gift:"Scharfstoffe und Oxalat-Nadeln: brennender Schmerz und Schwellung in Mund und Rachen, Erbrechen, Durchfall.",
  tipp:"Parallele Adern wie bei einem Grashalm: Bärlauch. Ein Adernetz wie bei einem Buchenblatt: weg damit." },
{ id:"schierling", name:"Gefleckter Schierling", latein:"Conium maculatum", grad:"sehr stark giftig, tödlich", verwechselt:["giersch","engelwurz","fenchel","kuemmel","anis"],
  merkmale:[
    ["Stängel","Rund, hohl, kahl, bläulich bereift und im unteren Teil mit <strong>rotbraunen Flecken</strong>. Giersch: dreikantiger Stängel, keine Flecken."],
    ["Geruch","Beim Zerreiben unangenehm nach <strong>Mäuseurin</strong>. Giersch riecht nach Möhre oder Petersilie, Engelwurz würzig-aromatisch."],
    ["Blätter","Fein, mehrfach gefiedert wie Petersilie. Giersch hat dagegen große Blätter, dreimal dreigeteilt."],
    ["Größe","Bis 2 Meter hoch."]
  ],
  gift:"Coniin: Brennen im Mund, Lähmung von den Beinen aufwärts bis zur Atemlähmung, bei klarem Bewusstsein. Der Schierlingsbecher des Sokrates.",
  tipp:"Doldenblütler nur sammeln, wer sie wirklich kennt. Rote Flecken plus Mäusegeruch: Finger weg, Hände waschen." },
{ id:"wasserschierling", name:"Wasserschierling", latein:"Cicuta virosa", grad:"sehr stark giftig, eine der giftigsten Pflanzen Europas", verwechselt:["engelwurz","giersch"],
  merkmale:[
    ["Standort","An Gräben, Teichen, im Sumpf, oft mit den Füßen im Wasser."],
    ["Wurzelstock","Dick, knollig, innen hohl und <strong>gekammert</strong> wie ein Kammerstock, mit gelbem Saft."],
    ["Geruch","Nach Sellerie, was ihn besonders tückisch macht."],
    ["Blätter","Doppelt bis dreifach gefiedert, mit schmalen, gesägten Zipfeln."]
  ],
  gift:"Cicutoxin: Krämpfe, Erbrechen, Atemlähmung. Schon ein Stück Wurzel kann tödlich sein.",
  tipp:"Engelwurz nie selbst ausgraben, wenn du unsicher bist. Getrocknete Engelwurz aus der Apotheke ist sicher." },
{ id:"hundspetersilie", name:"Hundspetersilie", latein:"Aethusa cynapium", grad:"giftig", verwechselt:["giersch","kuemmel"],
  merkmale:[
    ["Blattunterseite","Auffällig <strong>glänzend</strong>. Petersilie und Kerbel sind matt."],
    ["Hüllblättchen","Unter den kleinen Döldchen hängen drei lange, schmale Hüllblättchen nach außen und unten, wie ein Bart."],
    ["Geruch","Unangenehm, lauchartig bis widerlich, nicht nach Petersilie."]
  ],
  gift:"Coniin-ähnliche Alkaloide: Übelkeit, Erbrechen, Lähmungserscheinungen.",
  tipp:"Glänzt die Unterseite und hängt ein Bart unter den Döldchen: Hundspetersilie." },
{ id:"fingerhut", name:"Roter Fingerhut", latein:"Digitalis purpurea", grad:"sehr stark giftig, Herzglykoside", verwechselt:["beinwell","koenigskerze"],
  merkmale:[
    ["Blattrand","Beinwell: glatter Blattrand, die Blätter laufen am Stängel als Flügel herab. Fingerhut: fein gekerbt oder gezähnt."],
    ["Behaarung","Beinwell: rau und kratzig wie Schmirgelpapier. Fingerhut: weich und filzig, vor allem unterseits. Königskerze: noch weicher, wollig."],
    ["Erstes Jahr","Im ersten Jahr bildet Fingerhut nur eine Blattrosette und ist dann am leichtesten zu verwechseln."],
    ["Blüte","Purpurne Fingerhut-Glocken an hohem Stängel (Juni bis August)."]
  ],
  gift:"Digitoxin und andere Herzglykoside: Übelkeit, Sehstörungen (Gelbsehen), schwere Herzrhythmusstörungen. Es sind Fälle dokumentiert, in denen Beinwell-Tee aus Fingerhut zubereitet wurde.",
  tipp:"Beinwell ist rau wie eine Katzenzunge, Fingerhut weich wie ein Kaninchenohr. Und Beinwell gehört sowieso nicht in Tee." },
{ id:"eisenhut", name:"Blauer Eisenhut", latein:"Aconitum napellus", grad:"giftigste Pflanze Europas", verwechselt:["engelwurz"],
  merkmale:[
    ["Blüte","Tiefblau, helmförmig, an hohem Stängel (Juni bis August)."],
    ["Blätter","Handförmig tief geteilt, dunkelgrün glänzend. Erinnert manchmal an Wiesenknöterich oder Wildsellerie."],
    ["Standort","Feuchte Bergwiesen, Bachufer, aber auch als Zierpflanze im Garten."]
  ],
  gift:"Aconitin: Kribbeln und Taubheit in Mund und Händen, Kältegefühl, Herzrhythmusstörungen. Tödlich ab etwa 3 bis 6 mg Aconitin, das sind etwa 2 bis 15 g Wurzel. Wirkt auch über die Haut: nur mit Handschuhen anfassen.",
  tipp:"Den Eisenhut nie pflücken und Kindern zeigen, wie er aussieht." },
{ id:"tollkirsche", name:"Schwarze Tollkirsche", latein:"Atropa belladonna", grad:"sehr stark giftig", verwechselt:["heidelbeere"],
  merkmale:[
    ["Wuchs","Staude bis 1,5 Meter hoch. Heidelbeere: niedriger Zwergstrauch, kaum kniehoch."],
    ["Frucht","Einzeln stehende, glänzend schwarze Beere, kirschgroß, mit einem <strong>fünfzipfeligen grünen Stern</strong> (Kelch) darunter. Heidelbeere: kleiner, bläulich bereift, mit Krönchen oben."],
    ["Blüte","Braunviolette Glocken (Juni bis August)."]
  ],
  gift:"Atropin: weite Pupillen, rote, trockene Haut, Herzrasen, Verwirrung, Halluzinationen. Für Kinder können schon 3 bis 5 Beeren tödlich sein.",
  tipp:"Heidelbeeren wachsen am Boden, nicht auf Hüfthöhe." },
{ id:"rauschbeere", name:"Rauschbeere", latein:"Vaccinium uliginosum", grad:"schwach giftig in größeren Mengen", verwechselt:["heidelbeere"],
  merkmale:[
    ["Fruchtfleisch","Heidelbeere: innen tiefrot-blau, färbt Finger und Zunge. Rauschbeere: innen <strong>hell und farblos</strong>."],
    ["Blätter","Rauschbeere: bläulich-grün, ganzrandig, rundlicher. Heidelbeere: hellgrün, fein gesägt."],
    ["Standort","Moore und Hochlagen."]
  ],
  gift:"In größeren Mengen Übelkeit, Rauschzustände, Sehstörungen (vermutlich durch einen Pilz auf den Beeren).",
  tipp:"Beere zerdrücken: Bleibt der Finger blau, ist es eine Heidelbeere." },
{ id:"bilsenkraut", name:"Schwarzes Bilsenkraut", latein:"Hyoscyamus niger", grad:"sehr stark giftig", verwechselt:["koenigskerze"],
  merkmale:[
    ["Blüte","Schmutzig gelb mit <strong>violettem Adernetz</strong> und dunklem Schlund."],
    ["Blätter","Klebrig behaart, buchtig gezähnt, riechen unangenehm."],
    ["Standort","Schuttplätze, Wegränder."]
  ],
  gift:"Scopolamin und Hyoscyamin: Halluzinationen, Verwirrung, Herzrasen, Atemlähmung. Früher eine Hexenpflanze für Flugsalben. Nie räuchern!",
  tipp:"Klebrig und stinkend: Bilsenkraut. Weich und wollig: Königskerze." },
{ id:"stechapfel", name:"Gemeiner Stechapfel", latein:"Datura stramonium", grad:"sehr stark giftig", verwechselt:["koenigskerze"],
  merkmale:[
    ["Blüte","Große weiße Trichterblüten, die sich abends öffnen."],
    ["Frucht","Stachelige Kapsel, walnussgroß, voller schwarzer Samen."],
    ["Geruch","Blätter riechen unangenehm."]
  ],
  gift:"Scopolamin und Atropin: Verwirrung, Halluzinationen, Herzrasen. Samen sind gelegentlich als Verunreinigung in Hirse oder Buchweizen gefunden worden.",
  tipp:"Stachelfrüchte im Kräuterbeet: weg, mit Handschuhen." },
{ id:"kreuzkraut", name:"Jakobs-Greiskraut", latein:"Jacobaea vulgaris (Senecio jacobaea)", grad:"giftig, leberschädigend", verwechselt:["johanniskraut","rotklee"],
  merkmale:[
    ["Blüte","Gelbe Korbblüten mit meist <strong>13 Zungenblüten</strong> rund um eine Scheibe. Johanniskraut hat <strong>fünf</strong> Blütenblätter mit schwarzen Pünktchen. Rainfarn hat knopfartige Blüten ohne Zungenblüten."],
    ["Rotfärbung","Johanniskrautblüten färben zerrieben die Finger rot. Greiskraut nicht."],
    ["Blätter","Fiederteilig, krausig. Johanniskrautblätter: klein, ganzrandig, gegen das Licht durchscheinend punktiert."]
  ],
  gift:"Pyrrolizidinalkaloide: schädigen die Leber, auch in kleinen Mengen über lange Zeit, und können Krebs fördern. Laut BfR ein Risiko auch als Verunreinigung in Kräutertees.",
  tipp:"Fünf Blütenblätter und rote Finger: Johanniskraut." },
{ id:"attich", name:"Zwerg-Holunder (Attich)", latein:"Sambucus ebulus", grad:"giftig", verwechselt:["holunder"],
  merkmale:[
    ["Wuchs","Attich ist eine <strong>krautige</strong> Staude bis 2 Meter, die jeden Winter abstirbt. Schwarzer Holunder ist ein verholzter Strauch oder Baum."],
    ["Fruchtstand","Attich: Dolden stehen <strong>aufrecht</strong>, auch mit reifen Beeren. Schwarzer Holunder: Dolden hängen mit reifen Beeren nach unten."],
    ["Geruch","Unangenehm."],
    ["Staubbeutel","Attich-Blüten haben rötlich-violette Staubbeutel, Holunder gelbe."]
  ],
  gift:"Übelkeit, Erbrechen, Durchfall. Die Einstufung schwankt zwischen „gering“ und „stark giftig“.",
  tipp:"Holunder ist ein Baum mit hängenden Beeren. Attich ist ein Kraut mit stehenden Beeren." },
{ id:"sumpfschachtelhalm", name:"Sumpf-Schachtelhalm", latein:"Equisetum palustre", grad:"giftig (vor allem für Weidetiere)", verwechselt:["schachtelhalm"],
  merkmale:[
    ["Astglied","Beim Acker-Schachtelhalm ist das <strong>unterste Glied</strong> jedes Seitenastes <strong>länger</strong> als die Scheide am Hauptstängel. Beim Sumpf-Schachtelhalm ist es kürzer."],
    ["Standort","Feuchte Wiesen, Gräben, Ufer. Acker-Schachtelhalm: Äcker, Wegränder, Bahndämme."],
    ["Stängel","Sumpf-Schachtelhalm: hohl mit weiter Zentralhöhle, kaum Seitenäste oben."]
  ],
  gift:"Palustrin und Thiaminase: für Pferde und Rinder tödlich. Für Menschen umstritten, aber nicht zu verwenden.",
  tipp:"Schachtelhalm besser getrocknet aus der Apotheke kaufen." },
{ id:"baerenklau", name:"Riesen-Bärenklau", latein:"Heracleum mantegazzianum", grad:"phototoxisch, schwere Hautverbrennungen", verwechselt:["engelwurz","giersch"],
  merkmale:[
    ["Größe","Riesig: 2 bis 4 Meter hoch, Dolden bis 50 cm breit."],
    ["Stängel","Bis armdick, mit <strong>dunkelroten Flecken</strong> und Borsten."],
    ["Blätter","Riesig, tief eingeschnitten, bis 3 Meter lang."]
  ],
  gift:"Furocumarine im Saft: Auf der Haut plus Sonnenlicht entstehen nach 1 bis 2 Tagen Blasen wie Verbrennungen 2. Grades, die monatelang Flecken hinterlassen. Nur mit Schutzkleidung entfernen. Hautkontakt sofort abwaschen und die Stelle 48 Stunden vor Sonne schützen.",
  tipp:"Wenn eine Dolde größer ist als dein Kopf: nicht anfassen." },
{ id:"hundskamille", name:"Acker-Hundskamille", latein:"Anthemis arvensis", grad:"wirkungslos, kann Allergien auslösen", verwechselt:["kamille"],
  merkmale:[
    ["Blütenboden","Echte Kamille: Blütenboden <strong>hohl</strong> und kegelförmig gewölbt. Längs durchschneiden! Hundskamille: markig gefüllt, mit Spreublättchen."],
    ["Geruch","Echte Kamille: der typische, süßlich-warme Kamillenduft. Hundskamille: kaum oder unangenehm."],
    ["Zungenblüten","Bei echter Kamille klappen die weißen Blütenblätter bei reifer Blüte nach unten."]
  ],
  gift:"Nicht gefährlich giftig, aber ohne Heilwirkung und reizend für Allergiker.",
  tipp:"Durchschneiden und riechen: hohl und duftend ist echt." }
];

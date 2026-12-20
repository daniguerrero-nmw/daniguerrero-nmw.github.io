/* confiserie.ch – Redesign · SEITENINHALTE (DE/EN) – Inhalt von confiserie.ch, Stand 2.12.2026 */
window.PAGES = {
  home: {
    de: {
      title: "Online-Shop für Pralinés, Torten, Geschenke und Apéros",
      h1: "Wir schenken Ihnen täglich einen Genussmoment.",
      lead: (F) => `Bäckerei, Patisserie, Confiserie und eigene Schokolade – seit ${F.founded} täglich frisch aus unserer Backstube im Herzen von Luzern.`,
      cta1: "Schokolade entdecken", cta2: "Torte bestellen",
      seasonT: "Samichlaus-Geschenke", seasonP: "Jetzt in allen Fachgeschäften und online.", seasonL: "Zu den Samichlaus-Geschenken",
      catsT: "Was darf es sein?",
      lucerneT: "Ein Stück Luzern zum Mitnehmen",
      lucerneP: "Unsere Spezialitäten erzählen Geschichten aus der Stadt, in der wir seit 1934 backen.",
      lucerne: [
        ["Wasserturm Stein®", "Das kulinarische Wahrzeichen von Luzern – hergestellt nach dem Originalrezept und als Schutzmarke eingetragen.", "wasserturmstein-6er"],
        ["Lozärner Chatzestreckerli®", "Die Luzerner heissen im Scherz «Chatzestrecker», nach dem Chatzestrick auf dem Pilgerweg nach Einsiedeln. Seit über 50 Jahren backen nur wir sie.", "chatzestreckerli"],
        ["Pralinés de Lucerne", "Eine exklusive Blechdose mit 15 hausgemachten Pralinés – das ideale Mitbringsel.", "dose-lucerne-pralines-ohne-alk"]
      ],
      bakeryT: "Aus unserer Backstube",
      bakery: (F) => [`Über ${F.bakers} Konditorinnen und Bäcker stellen an 365 Tagen im Jahr über ${F.productsPerDay} Produkte her – alles in unserer Backstube an der Werkhofstrasse in Luzern.`, `${F.exclusive} % davon gibt es nur bei uns: in unseren ${F.shops} Fachgeschäften und hier im Onlineshop.`],
      bakeryL: "Über uns",
      expT: "Erleben Sie Bachmann",
      exp: [["Konditor-Workshops", "Cupcakes verzieren, Schokolade giessen, Figuren herstellen – in unserer Backstube, für 3 bis 8 Personen.", "erlebnisse"], ["Chocolate Tasting", "15 Pralinés & Truffes, 2 Macarons und Liquid Hot Chocolate – am Schwanenplatz, an der Bahnhofstrasse und im La vie en rose.", "erlebnisse"], ["Detektiv Trail", "Ein Rätselabenteuer durch Luzern oder Zürich, kostenlos und mit süssem Preis im Ziel.", "erlebnisse"]],
      angelT: "Ein Schutzengeli sagt mehr als 1000 Worte",
      angelP: "Vom Gewinn aus dem Verkauf der Schutzengeli® gehen jährlich 10 % an die Bachmann-Stiftung – für Schulen in Ghana und an der Elfenbeinküste, wo unser Kakao wächst.",
      angelL: "Schutzengeli® entdecken",
      news: [["Ein Schutzengeli für Herzenswünsche", "Gemeinsam mit der Stiftung Kinderhilfe Sternschnuppe schaffen wir besondere Momente für Kinder und ihre Familien.", "news2"], ["Samichlaus-Geschenke", "Vom Grittibänz bis zum Schoggi-Samichlaus: Genussmomente für kühle Tage.", "news1"], ["Ein Tag im Frontcooking", "Wir haben eine Mitarbeiterin einen Tag lang an ihrem Arbeitsplatz begleitet.", "news3"]],
      cardT: "Die Bachmann-Kundenkarte", cardP: "Rabatte auf Kaffee, Tee, Pain Paillasse und Wasserturm Steine, Bonus beim Aufladen und Treuepunkte bei jedem Einkauf.", cardL: "Vorteile ansehen"
    },
    en: {
      title: "Online shop for pralines, cakes, gifts and apéros",
      h1: "Every day, we give you a moment of enjoyment.",
      lead: (F) => `Bakery, patisserie, confiserie and our own chocolate – fresh every day since ${F.founded} from our bakery in the heart of Lucerne.`,
      cta1: "Discover chocolate", cta2: "Order a cake",
      seasonT: "St Nicholas gifts", seasonP: "Now in all our shops and online.", seasonL: "See St Nicholas gifts",
      catsT: "What would you like?",
      lucerneT: "A piece of Lucerne to take home",
      lucerneP: "Our specialities tell stories from the city where we have been baking since 1934.",
      lucerne: [
        ["Wasserturm Stein®", "Lucerne's culinary landmark – made to the original recipe and registered as a trademark.", "wasserturmstein-6er"],
        ["Lozärner Chatzestreckerli®", "People from Lucerne are jokingly called “Chatzestrecker”, after the Chatzestrick pass on the pilgrimage to Einsiedeln. For over 50 years, only we have baked them.", "chatzestreckerli"],
        ["Pralinés de Lucerne", "An exclusive tin of 15 homemade pralines – the perfect souvenir.", "dose-lucerne-pralines-ohne-alk"]
      ],
      bakeryT: "From our bakery",
      bakery: (F) => [`Over ${F.bakers} confectioners and bakers make over ${F.productsPerDay} products 365 days a year – all in our bakery on Werkhofstrasse in Lucerne.`, `${F.exclusive}% of them are only available from us: in our ${F.shops} shops and here in the online shop.`],
      bakeryL: "About us",
      expT: "Experience Bachmann",
      exp: [["Confectioner workshops", "Decorate cupcakes, pour chocolate, make figures – in our bakery, for 3 to 8 people.", "erlebnisse"], ["Chocolate tasting", "15 pralines & truffles, 2 macarons and liquid hot chocolate – at Schwanenplatz, Bahnhofstrasse and La vie en rose.", "erlebnisse"], ["Detective trail", "A puzzle adventure through Lucerne or Zurich, free of charge, with a sweet prize at the finish.", "erlebnisse"]],
      angelT: "A Schutzengeli says more than 1,000 words",
      angelP: "Every year, 10% of the profit from Schutzengeli® sales goes to the Bachmann Foundation – for schools in Ghana and Côte d'Ivoire, where our cocoa grows.",
      angelL: "Discover Schutzengeli®",
      news: [["A Schutzengeli for heartfelt wishes", "Together with the Sternschnuppe children's foundation, we help create special moments for children and their families.", "news2"], ["St Nicholas gifts", "From Grittibänz to chocolate St Nicholas: moments of enjoyment for chilly days.", "news1"], ["A day in front cooking", "We spent a day with one of our colleagues at her workplace.", "news3"]],
      cardT: "The Bachmann customer card", cardP: "Discounts on coffee, tea, Pain Paillasse and Wasserturm Steine, a bonus when you top up, and loyalty points with every purchase.", cardL: "See the benefits"
    }
  },

  "ueber-uns": {
    de: { t: "Über uns", h1: "Herzlich willkommen in der Welt der Confiserie Bachmann",
      lead: (F, y) => `Seit ${y} Jahren und bereits in der ${F.generation}. Generation bürgt unser Familienunternehmen für Brot, feine Backwaren und Spezialitäten von höchster Qualität. Nach alter Tradition und mit überlieferten Rezepturen, kombiniert mit modernster Technik, stellen wir in unserer Backstube im Herzen von Luzern täglich über ${F.productsPerDay} verschiedene Produkte frisch für Sie her.`,
      bakeryT: "Unsere Backstube im Herzen von Luzern",
      bakery: (F) => [`An der Werkhofstrasse 20 im Tribschenquartier befindet sich unser Hauptstandort, die Backstube im 1. Stock. Hier entstehen alle Produkte tagesfrisch und werden anschliessend an unsere ${F.shops} Fachgeschäfte ausgeliefert – bis zu ${F.deliveries}-mal täglich.`, "Dank der zentralen Lage kommen die meisten Mitarbeitenden mit dem Velo oder dem ÖV zur Arbeit. Die meisten Produkte und Dienstleistungen beziehen wir aus der Umgebung – das schafft Wertschöpfung in der Region.", `Über ${F.bakers} Konditorinnen, Konditoren, Bäckerinnen und Bäcker sind an 365 Tagen im Jahr im Einsatz. Viele sind seit Jahrzehnten bei uns, nicht wenige schon seit der Lehre.`],
      figuresT: "Kennzahlen aus der Backstube",
      figures: (F) => [[`${F.exclusive} %`, "der Produkte werden exklusiv in unseren Fachgeschäften verkauft"], [`${F.areaM2.toLocaleString("de-CH")} m²`, "Fläche der Backstube im Tribschenquartier"], [`${F.breads}`, "Sorten Brot und Brötli täglich"], [`${F.patisserie}`, "Konditorei-Artikel und Desserts täglich"], [`über ${F.pralines}`, "Pralinésorten, stetig frisch"], [`${F.chocolateT} t`, "Schokolade pro Jahr verarbeitet"], [`${F.iceT} t`, "hausgemachte Glace pro Jahr"], [`über ${F.wishCakes}`, "Wunschtorten (für 4 bis 1000 Personen) jedes Wochenende"]],
      promiseT: "Anspruchsvolles Handwerk – Qualität und Frische sind oberstes Ziel",
      promiseP: "Verarbeitet werden nur erstklassige Rohstoffe, wenn immer möglich aus der Region. Auf chemische Zusätze, Konservierungsstoffe und Fremdaromen verzichten wir konsequent. Weil wir ein gewerblicher Betrieb sind, können wir flexibel auf Kundenwünsche eingehen.",
      promise: [["Frische", "Auf dem kürzesten Weg von der Backstube zu Ihnen."], ["Aussehen", "So schön und ansprechend, dass wir stolz auf die Präsentation sein können."], ["Rohstoffe", "Nur beste Qualität – für höchsten Genuss."], ["Hygiene", "Absolute Sauberkeit bei Verarbeitung, Transport und Bedienung."], ["Geschmack", "Der geschmackliche Höhepunkt ist unser Berufsstolz."], ["Garantie", "Natürliche Rohstoffe, keine chemischen Zusätze, ohne Konservierungsmittel, ohne künstliche Aromen. Klare Deklaration."]],
      quote: "Was wir nicht selber mit Genuss essen würden, wird nicht verarbeitet.", quoteBy: "Unsere Feinschmecker-Regel beim Einkauf",
      orgT: "Unsere Organisation", orgP: "Es liegt uns am Herzen, den Kontakt zu allen Mitarbeitenden zu pflegen. Damit trotzdem alles geordnet und effizient abläuft, sind wir so organisiert:", orgL: "Organigramm ansehen", careers: "Zur Karriereseite" },
    en: { t: "About us", h1: "Welcome to the world of Confiserie Bachmann",
      lead: (F, y) => `For ${y} years, and now in its ${F.generation}th generation, our family business has stood for bread, fine baked goods and specialities of the highest quality. Following old traditions and handed-down recipes, combined with the latest technology, our bakery in the heart of Lucerne makes over ${F.productsPerDay} different products fresh for you every day.`,
      bakeryT: "Our bakery in the heart of Lucerne",
      bakery: (F) => [`Our head office is at Werkhofstrasse 20 in the Tribschen quarter, with the bakery on the 1st floor. Everything is made fresh here and then delivered to our ${F.shops} shops – up to ${F.deliveries} times a day.`, "Thanks to the central location, most employees come to work by bike or public transport. We source most products and services locally, creating value in the region.", `Over ${F.bakers} confectioners and bakers work 365 days a year. Many have been with us for decades, quite a few since their apprenticeship.`],
      figuresT: "The bakery in figures",
      figures: (F) => [[`${F.exclusive}%`, "of products are sold exclusively in our shops"], [`${F.areaM2.toLocaleString("en-GB")} m²`, "bakery floor space in the Tribschen quarter"], [`${F.breads}`, "kinds of bread and rolls every day"], [`${F.patisserie}`, "patisserie items and desserts every day"], [`over ${F.pralines}`, "praline varieties, always fresh"], [`${F.chocolateT} t`, "of chocolate processed a year"], [`${F.iceT} t`, "of homemade ice cream a year"], [`over ${F.wishCakes}`, "custom cakes (for 4 to 1,000 people) every weekend"]],
      promiseT: "Demanding craft – quality and freshness come first",
      promiseP: "We only use first-class ingredients, from the region wherever possible. We never use chemical additives, preservatives or artificial flavours. Because we are a craft business, we can respond flexibly to customer wishes.",
      promise: [["Freshness", "The shortest way from our bakery to you."], ["Appearance", "So beautiful that we are proud of how it looks."], ["Ingredients", "Only the best quality – for the greatest enjoyment."], ["Hygiene", "Absolute cleanliness in production, transport and service."], ["Taste", "The highlight of flavour is our professional pride."], ["Guarantee", "Natural ingredients, no chemical additives, no preservatives, no artificial flavours. Clear labelling."]],
      quote: "If we wouldn't enjoy eating it ourselves, it doesn't go in.", quoteBy: "Our gourmet rule for buying ingredients",
      orgT: "Our organisation", orgP: "We care about staying in touch with all our employees. To keep everything orderly and efficient, this is how we are organised:", orgL: "View the organisation chart", careers: "Go to careers" }
  },

  geschichte: {
    de: { t: "Geschichte", h1: "Bachmann – seit 1897",
      lead: "Vier Generationen, eine Leidenschaft: Jede Generation hat unser Familienunternehmen neu für die Zukunft ausgerichtet.",
      gens: [["1897", "Die erste Generation: Wo alles begann", "Die Bäckerei in der Stadtmühle Sursee wird zur Keimzelle einer Erfolgsgeschichte, die bis heute weitergeschrieben wird.", "y1897"], ["1934", "Die zweite Generation: Auf nach Luzern", "Hans Bachmann zieht ins Wesemlin-Quartier und führt bald Süssgebäck ein. Er engagiert sich für das Quartier und wird liebevoll «Wäsmeli-Beck» genannt. Seither gehört Bachmann zur Stadt wie der Butterzopf zum Sonntagmorgen.", "wesemlin"], ["1965", "Vom Quartierbeck zum Luzerner Aushängeschild", "Raymond Bachmann eröffnet die erste Filiale im Hotel Monopol. Mit traditionellen Rezepturen und raffinierten Kreationen versüsst er Gross und Klein die Gaumenfreuden. Er stellt die Rekordtorte (18-stöckig) auf und steht dafür im Guinnessbuch. Heute ist er als Senior Chef mehrmals pro Woche in der Backstube.", "raymond"], ["2006", "1 Familienunternehmen, 2 Brüder, 1000 Ideen", "Matthias und Raphael Bachmann sammeln von 1993 bis 1997 Erfahrung in Paris, Aix-en-Provence, Brüssel, Bahrain, Dubai, Japan, Südkorea und Spanien. 1997 steigen sie ein, 2006 übernehmen sie. Sie eröffnen das erste Fachgeschäft ausserhalb des Kantons und wagen 2013 den Schritt nach Zürich.", "paris1995"]],
      pinkT: "Warum Bachmann pink ist",
      pink: "Raymond wusste, dass starkes Marketing wichtig ist, und setzte auf Rat seines Künstler-Nachbarn konsequent auf Pink. Damals ein mutiger Schritt: Pink galt als feminin, und Männer liessen sich nicht gern mit pinken Bachmann-Taschen sehen. Was damals mutig war, ist heute unser bestes Markenzeichen.",
      chronT: "Chronik",
      chron: [[1897, "Übernahme der Bäckerei Stadtmühle in Sursee"], [1934, "2. Generation: Wesemlin-Bäckerei in Luzern"], [1962, "Erste Filiale im Hotel Monopol"], [1965, "Raymond und Margrith Bachmann-Bieri übernehmen"], [1980, "Produktionsstätte im Tribschengebiet"], [1985, "Weltrekordtorte im Guinnessbuch"], [1997, "4. Generation tritt ein, E-Shop geht online"], [2004, "Chocolate World am Schwanenplatz"], [2006, "Übergabe an Matthias und Raphael Bachmann"], [2011, "Schutzengeli® und Bachmann-Stiftung"], [2013, "100 % Naturstrom, erstes Fachgeschäft in Zürich"], [2016, "Flowing Chocolate Wall"], [2018, "Flagship Bahnhofstrasse und 3D-Tortenkonfigurator"], [2020, "Surseepark – zurück zu den Wurzeln"], [2021, "Falstaff: beliebteste Bäckerei-Confiserie der Schweiz"], [2024, "Schutzengeli Dubai-Style"], [2025, "Flughafen The Circle, Stadelhofen, Glattzentrum"], [2026, "Zürich HB und Pop-up am Rennweg"]] },
    en: { t: "History", h1: "Bachmann – since 1897",
      lead: "Four generations, one passion: each generation re-aligned our family business for the future.",
      gens: [["1897", "The first generation: where it all began", "The bakery in the Stadtmühle in Sursee becomes the seed of a success story that is still being written today.", "y1897"], ["1934", "The second generation: off to Lucerne", "Hans Bachmann moves to the Wesemlin quarter and soon introduces sweet pastries. He is devoted to the neighbourhood and affectionately called the “Wäsmeli-Beck”. Since then, Bachmann has belonged to the city like a butter plait to Sunday morning.", "wesemlin"], ["1965", "From neighbourhood bakery to Lucerne institution", "Raymond Bachmann opens the first branch in the Hotel Monopol. With traditional recipes and refined creations he delights young and old. He sets the record for the largest birthday cake (18 tiers) and earns a place in the Guinness Book. Today, as Senior Chef, he visits the bakery several times a week.", "raymond"], ["2006", "1 family business, 2 brothers, 1,000 ideas", "From 1993 to 1997, Matthias and Raphael Bachmann gain experience in Paris, Aix-en-Provence, Brussels, Bahrain, Dubai, Japan, South Korea and Spain. They join in 1997 and take over in 2006, open the first shop outside the canton and move into Zurich in 2013.", "paris1995"]],
      pinkT: "Why Bachmann is pink",
      pink: "Raymond knew that strong marketing matters and, on the advice of his artist neighbour, went all-in on pink. A bold move at the time: pink was seen as feminine, and men did not like to be seen with pink Bachmann bags. What was bold then is our best trademark today.",
      chronT: "Chronicle",
      chron: [[1897, "Takeover of the Stadtmühle bakery in Sursee"], [1934, "2nd generation: the Wesemlin bakery in Lucerne"], [1962, "First branch in the Hotel Monopol"], [1965, "Raymond and Margrith Bachmann-Bieri take over"], [1980, "Production site in Tribschen"], [1985, "World-record cake in the Guinness Book"], [1997, "4th generation joins, e-shop goes live"], [2004, "Chocolate World at Schwanenplatz"], [2006, "Handover to Matthias and Raphael Bachmann"], [2011, "Schutzengeli® and the Bachmann Foundation"], [2013, "100% renewable electricity, first shop in Zurich"], [2016, "Flowing Chocolate Wall"], [2018, "Bahnhofstrasse flagship and 3D cake configurator"], [2020, "Surseepark – back to the roots"], [2021, "Falstaff: Switzerland's most popular bakery-confectionery"], [2024, "Schutzengeli Dubai Style"], [2025, "Zurich Airport The Circle, Stadelhofen, Glattzentrum"], [2026, "Zürich HB and pop-up on Rennweg"]] }
  },

  marke: {
    de: { t: "Die Marke", h1: "Think Pink – die Geschichte einer Farbe",
      lead: "Wir waren schon rosarot, als man Rosarot noch nicht mit Süssem verband und sich kein Mann freiwillig mit rosaroten Tüten auf der Strasse ertappen lassen wollte. Trotzdem blieben wir dabei und wurden dafür belächelt. Heute werden wir um unser konsequentes Farbmarketing beneidet.",
      evoT: "Evolution einer kulinarischen Marke", years: ["1897", "1936", "1965", "1976", "1998", "2006", "seit 2019"],
      archT: "Inserate, Kalender und Verpackungen aus vergangenen Zeiten" },
    en: { t: "The brand", h1: "Think Pink – the story of a colour",
      lead: "We were pink before pink was associated with sweets, and back when no man would willingly be seen on the street with pink bags. We stuck with it anyway and were smiled at for it. Today, our consistent colour marketing is the envy of others.",
      evoT: "Evolution of a culinary brand", years: ["1897", "1936", "1965", "1976", "1998", "2006", "since 2019"],
      archT: "Ads, calendars and packaging from times gone by" }
  },

  einzigartigkeiten: {
    de: { t: "Einzigartigkeiten", h1: "Einzigartigkeiten – ein Genussmoment mit Charakter",
      lead: "Ein Biss, und man spürt es: Hier stecken Leidenschaft, Handwerkskunst und Luzerner Herzblut drin. Jede Spezialität erzählt ihre eigene Geschichte.",
      items: [
        ["Schutzengeli®", "Mit einer Extraportion Nächstenliebe kreiert: Premium-Knuspertruffes mit zartschmelzender Pralinécrème, jedes einzelne von Hand gerollt. Vier Sorten, dazu Dubai-Style und Twist.", "sSchutzengeli", "schokolade"],
        ["The XXL – Fresh Chocolate", "Die einzig wahre, originale Frischschokolade von Bachmann. Nüsse und Mandeln werden frisch geröstet und caramelisiert, die Tafeln täglich gegossen und gebrochen.", "sXXL", "schokolade"],
        ["Wasserturm Stein®", "Das kulinarische Wahrzeichen von Luzern: Kirschwasser- oder Baileys-Füllung, zartes Biscuit, Gianduja und feinste Schokolade – eingetragene Schutzmarke.", "sWTS", "schokolade"],
        ["Lozärner Chatzestreckerli®", "Knusprig zartes Florentinergebäck mit Honig, Mandeln und leicht aprikosigem Geschmack. Seit über 50 Jahren exklusiv von Bachmann, seit 1982 geschützt, reisefähig.", "sChatze", "saison"],
        ["Macarons", "Color your life: Das Geheimnis brachten Matthias und Raphael aus den besten Pâtisseries von Paris mit – bei uns etwas kleiner, nur 8 bis 10 Gramm leicht.", "sMacaron", "saison"],
        ["Grand Cru", "Criollo-Edelkakao aus «Sur del Lago» am Maracaibo-See in Venezuela – fair entlöhnt, in kleinen Chargen schonend geröstet.", "sGrandCru", "schokolade"],
        ["Luzerner Spezialitäten", "Birnenweggen mit Luzerner Hinterlandbirnen und Grossvaters Gewürzmischung, Luzerner Lebkuchen und Luzerner Torte.", "sLebkuchen", "saison"],
        ["Bachmann-Glace", "Bella Italia – Bella Bachmann: Frischmilch aus Nidwalden, Sorbets mit bis zu 55 % Frucht und 24 Stunden Reifezeit bei 3 °C.", "sGlace", ""],
        ["Apéro", "Die grosse Kunst der kleinen Verführung – für kleine Feiern und grosse Firmen-Events.", "sApero", "apero"],
        ["Panettone Gottardo", "Zur Eröffnung des Gotthard-Basistunnels 2016 mit der Pasticceria Loison kreiert: Butter aus Airolo, Felchlin-Schokolade, eine Form wie eine Bergsilhouette.", "sPanettone", ""],
        ["Festtage", "Weihnachtsnaschereien täglich frisch, zu Ostern klassische Hasen und Trendhäsli – von Hand gefertigt.", "sFesttage", "saison"]
      ] },
    en: { t: "Specialities", h1: "Specialities – moments of enjoyment with character",
      lead: "One bite and you can tell: passion, craftsmanship and Lucerne heart go into these. Each speciality tells its own story.",
      items: [
        ["Schutzengeli®", "Created with an extra portion of kindness: premium crispy truffles with a melt-in-the-mouth praline cream, each one rolled by hand. Four flavours, plus Dubai Style and Twist.", "sSchutzengeli", "schokolade"],
        ["The XXL – Fresh Chocolate", "Bachmann's one true, original fresh chocolate. Nuts and almonds are freshly roasted and caramelised, the bars poured and broken every day.", "sXXL", "schokolade"],
        ["Wasserturm Stein®", "Lucerne's culinary landmark: kirsch or Baileys filling, delicate biscuit, gianduja and the finest chocolate – a registered trademark.", "sWTS", "schokolade"],
        ["Lozärner Chatzestreckerli®", "Crisp, delicate Florentine biscuit with honey, almonds and a hint of apricot. Made exclusively by Bachmann for over 50 years, protected since 1982, travels well.", "sChatze", "saison"],
        ["Macarons", "Color your life: Matthias and Raphael brought the secret back from the best pâtisseries in Paris – ours are a little smaller, just 8 to 10 grams.", "sMacaron", "saison"],
        ["Grand Cru", "Criollo fine cocoa from “Sur del Lago” by Lake Maracaibo in Venezuela – fairly paid, gently roasted in small batches.", "sGrandCru", "schokolade"],
        ["Lucerne specialities", "Pear loaf with Lucerne hinterland pears and grandfather's spice mix, Lucerne gingerbread and Lucerne cake.", "sLebkuchen", "saison"],
        ["Bachmann ice cream", "Bella Italia – Bella Bachmann: fresh milk from Nidwalden, sorbets with up to 55% fruit and 24 hours of maturing at 3 °C.", "sGlace", ""],
        ["Apéro", "The great art of small temptation – for small celebrations and big company events.", "sApero", "apero"],
        ["Panettone Gottardo", "Created with Pasticceria Loison for the opening of the Gotthard base tunnel in 2016: butter from Airolo, Felchlin chocolate, a mould shaped like a mountain silhouette.", "sPanettone", ""],
        ["Festive seasons", "Fresh Christmas treats every day; at Easter, classic and trendy chocolate bunnies – made by hand.", "sFesttage", "saison"]
      ] }
  },

  erlebnisse: {
    de: { t: "Tasting & Events", h1: "Erleben Sie die Welt der Confiserie Bachmann",
      lead: "In kreativen Konditor-Workshops, bei spannenden Tastings oder auf dem Detektiv Trail steht das gemeinsame Erleben im Mittelpunkt.",
      wsT: "Konditor-Workshops", wsP: "Für Kleingruppen von 3 bis 8 Personen in unserer Backstube an der Werkhofstrasse 20, Montag bis Donnerstag am Nachmittag, auf Deutsch. Bitte melden Sie sich mindestens 72 Stunden vor Kursbeginn an; die Gebühr wird im Voraus bezahlt. Grössere Gruppen auf Anfrage.",
      ws: [["Cupcakes verzieren", "45 Min.", "CHF 110 + 20 pro Person", "Zwei Cupcakes mit hausgemachtem Frosting garnieren und mit Schreibschokolade beschriften."], ["Eigene Schokolade giessen", "60 Min.", "CHF 130 + 30 pro Person", "Die persönliche Tafel aus diversen Zutaten zusammenstellen und eigenhändig giessen – mit Degustation."], ["Schokoladenfigur herstellen", "90 Min.", "CHF 150 + 35 pro Person", "Eine Hohlfigur Schritt für Schritt dekorieren und giessen – ein selbstgemachtes Souvenir."], ["Lebkuchenherz dekorieren", "30 Min., Nov.–Dez.", "CHF 110 + 20 pro Person", "Lebkuchenherzen mit Eiweiss-Spritzglasur nach Herzenslust verzieren."]],
      ask: "Workshop anfragen",
      tsT: "Tastings", ts: [["Chocolate Tasting", "CHF 45", "15 hausgemachte Pralinés & Truffes, 2 Macarons, 1 Glas Liquid Hot Chocolate, Wasser und Tasting-Broschüre (Deutsch, Englisch oder Portugiesisch). Am Schwanenplatz Luzern, an der Bahnhofstrasse Zürich und im La vie en rose."], ["Bachmann's Best", "CHF 26", "4 Schutzengeli Mix, 3 Macarons, ein Chatzestreckerli-Riegel, ein Wassertürmli und ein Heissgetränk nach Wahl. In zehn Fachgeschäften mit Café."]],
      tsNote: "Eine Voranmeldung ist nicht nötig. Wir brauchen 20 bis 30 Minuten, um Ihr Tasting-Set frisch anzurichten; gerne reservieren wir Ihnen telefonisch einen Platz.",
      trT: "Detektiv Trail", tr: "Ein Rätselspass für die ganze Familie durch Luzern (zwei Routen) oder Zürich: 4 bis 4,5 km, 2 bis 3 Stunden, Start im Hauptbahnhof, jederzeit und kostenlos. Mit der richtigen Lösungszahl wartet ein Preis am Schwanenplatz oder in Stadelhofen. Unterlagen auf Deutsch, Englisch, Französisch und Portugiesisch." },
    en: { t: "Tasting & events", h1: "Experience the world of Confiserie Bachmann",
      lead: "In creative confectioner workshops, exciting tastings or on the detective trail, the shared experience comes first.",
      wsT: "Confectioner workshops", wsP: "For small groups of 3 to 8 people in our bakery at Werkhofstrasse 20, Monday to Thursday afternoons, in German. Please book at least 72 hours in advance; the fee is paid beforehand. Larger groups on request.",
      ws: [["Decorate cupcakes", "45 min", "CHF 110 + 20 per person", "Pipe homemade frosting on two cupcakes and write on them with chocolate."], ["Pour your own chocolate", "60 min", "CHF 130 + 30 per person", "Choose your ingredients and pour your own bar – with a tasting."], ["Make a chocolate figure", "90 min", "CHF 150 + 35 per person", "Decorate and pour a hollow figure step by step – a homemade souvenir."], ["Decorate a gingerbread heart", "30 min, Nov–Dec", "CHF 110 + 20 per person", "Decorate gingerbread hearts with royal icing to your heart's content."]],
      ask: "Request a workshop",
      tsT: "Tastings", ts: [["Chocolate Tasting", "CHF 45", "15 homemade pralines & truffles, 2 macarons, a glass of liquid hot chocolate, water and a tasting brochure (German, English or Portuguese). At Schwanenplatz Lucerne, Bahnhofstrasse Zurich and La vie en rose."], ["Bachmann's Best", "CHF 26", "4 Schutzengeli mix, 3 macarons, a Chatzestreckerli bar, a Wassertürmli and a hot drink of your choice. In ten shops with a café."]],
      tsNote: "No booking needed. It takes us 20 to 30 minutes to prepare your tasting set fresh; we're happy to reserve a seat for you by phone.",
      trT: "Detective trail", tr: "A puzzle adventure for the whole family through Lucerne (two routes) or Zurich: 4 to 4.5 km, 2 to 3 hours, starting at the main station, any time and free of charge. With the right final number, a prize awaits you at Schwanenplatz or Stadelhofen. Materials in German, English, French and Portuguese." }
  },

  nachhaltigkeit: {
    de: { t: "Nachhaltigkeit", h1: "Genuss, der auch Gutes bewirkt",
      lead: "Nachhaltigkeit ist für uns mehr als ein Versprechen – sie ist Teil unserer täglichen Arbeit.",
      items: [["Nachhaltige Schokolade", "Mit der Max Felchlin AG beziehen wir den Kakao direkt bei den Bauern – ohne Zwischenhändler, mit langfristigen Verträgen. Über Elucid finanzieren wir zudem Arztbesuche für Kakaobauern und ihre Familien.", "felchlin"], ["Nachhaltige Verpackungen", "Menüverpackungen aus FSC-zertifiziertem, ungebleichtem Kraftkarton mit kompostierbarer Biopolymer-Beschichtung, Einwegbesteck aus plastikfreiem CPLA, Druck mit wasserbasierten Farben.", "becher"], ["Gegen Food Waste", "Was nach Ladenschluss übrig bleibt, geben wir an «Tischlein deck dich», die Äss-Bar Luzern und «Teller statt Kübel» in Dietikon weiter. Als Mitglied von United Against Waste wollen wir den Lebensmittelabfall in der Branche halbieren.", "uaw"], ["Lokale Partner", "Seit über 15 Jahren liefert uns die Molki Stans mehrmals pro Woche frische Milch von drei Bauern aus der Region; den Kaffee röstet seit über 20 Jahren Rast Kaffee in Ebikon. Unser Demeter-Dinkel wächst in Sempach Station.", "molki"], ["Umwelt & Energie", "100 % Naturstrom seit 2013. Unsere Wärmerückgewinnung (über CHF 1 Mio. investiert) heizt die Backstube und liefert Warmwasser für 170 Haushalte in Luzern. Zielvereinbarung mit der Energie-Agentur der Wirtschaft, vom Bund auditiert.", "naturstrom"]] },
    en: { t: "Sustainability", h1: "Enjoyment that also does good",
      lead: "For us, sustainability is more than a promise – it is part of our daily work.",
      items: [["Sustainable chocolate", "With Max Felchlin AG we buy cocoa directly from farmers – no middlemen, long-term contracts. Through Elucid we also fund doctor's visits for cocoa farmers and their families.", "felchlin"], ["Sustainable packaging", "Menu packaging made of FSC-certified, unbleached kraft board with a compostable biopolymer coating, plastic-free CPLA cutlery, printing with water-based inks.", "becher"], ["Against food waste", "What's left after closing goes to “Tischlein deck dich”, Äss-Bar Lucerne and “Teller statt Kübel” in Dietikon. As a member of United Against Waste we aim to halve food waste in our industry.", "uaw"], ["Local partners", "For over 15 years, Molki Stans has delivered fresh milk from three local farms several times a week; for over 20 years, Rast Kaffee in Ebikon has roasted our coffee. Our Demeter spelt grows in Sempach Station.", "molki"], ["Environment & energy", "100% renewable electricity since 2013. Our heat recovery system (over CHF 1 million invested) heats the bakery and supplies hot water to 170 households in Lucerne. A target agreement with the Energy Agency for Industry, audited by the federal government.", "naturstrom"]] }
  },

  stiftung: {
    de: { t: "Bachmann-Stiftung", h1: "Etwas vom Glück zurückgeben",
      lead: "Die Bachmann-Stiftung wurde am 2. März 2011 mit einem Startkapital von 20 000 Franken gegründet. Sie fördert die medizinische Versorgung benachteiligter und behinderter Kinder, humanitäre Hilfe, die Bekämpfung des Hungers und Hilfe bei Umweltkatastrophen.",
      how: "Vom Gewinn aus dem Verkauf der Schutzengeli® gehen jährlich 10 % an die Stiftung. Zusätzlich spendet die Confiseur Bachmann AG alle verfügbaren Sponsoringbeiträge. Der Stiftungsrat arbeitet unentgeltlich, die Spenden werden zu 100 % zweckgebunden eingesetzt.",
      ghT: "Ghana – eine Reise zum Ursprung", gh: "Im November 2011 reiste Raphael Bachmann nach Ghana, um sich selbst zu überzeugen, dass die Kakaofrüchte nicht von Kinderhänden geerntet werden. Der Besuch des Anbaugebiets und der Nana Korkor Daa JHS Schule, die die Stiftung unterstützt, wurde zur Tradition im Hause Bachmann.",
      ciT: "Elfenbeinküste – eine Schule für die Zukunft", ci: "Die IFER-Schule in Afféry wurde im Herbst 2018 eröffnet. Jugendliche zwischen 16 und 25 Jahren absolvieren hier eine dreijährige Berufsausbildung im Agrarsektor – von Kakaoanbau bis Betriebsführung." },
    en: { t: "Bachmann Foundation", h1: "Giving back some of our good fortune",
      lead: "The Bachmann Foundation was founded on 2 March 2011 with start-up capital of CHF 20,000. It supports medical care for disadvantaged and disabled children, humanitarian aid, the fight against hunger and help after environmental disasters.",
      how: "Every year, 10% of the profit from Schutzengeli® sales goes to the foundation. Confiseur Bachmann AG also donates all available sponsorship money. The board works unpaid and donations are used 100% for their intended purpose.",
      ghT: "Ghana – a journey to the origin", gh: "In November 2011, Raphael Bachmann travelled to Ghana to see for himself that cocoa is not harvested by children. Visiting the growing area and the Nana Korkor Daa JHS school, which the foundation supports, has become a Bachmann tradition.",
      ciT: "Côte d'Ivoire – a school for the future", ci: "The IFER school in Afféry opened in autumn 2018. Young people aged 16 to 25 complete a three-year vocational training in agriculture here – from cocoa growing to business management." }
  },

  kundenkarte: {
    de: { t: "Kundenkarte", h1: "Die Bachmann-Kundenkarte",
      lead: "Als treue Kundin oder treuer Kunde profitieren Sie von exklusiven Rabatten. Sie werden direkt abgezogen und auf dem Kassenbon ausgewiesen. Die Karte gibt es gratis in allen Fachgeschäften – physisch oder digital im Apple oder Google Wallet.",
      discT: "Rabatte bei jedem Einkauf", disc: [["6 %", "auf alle Kaffeegetränke"], ["6 %", "auf alle Tees"], ["5 %", "auf alle Wasserturm Steine"], ["4 %", "auf Pain-Paillasse-Brote"], ["4 %", "auf das Füürobig-Brot"], ["2 %", "auf alle Salate"]],
      topT: "Mehr Wert beim Aufladen", top: [["CHF 100", "CHF 101"], ["CHF 200", "CHF 204"], ["CHF 300", "CHF 309"], ["CHF 400", "CHF 416"]],
      pts: "Für jeden vollen Franken erhalten Sie einen Treuepunkt (Bestellungen ausgenommen). Die Punkte lösen Sie in unseren Fachgeschäften ein.",
      order: "Karte bestellen", charge: "Aufladen", get: "Gutschrift" },
    en: { t: "Customer card", h1: "The Bachmann customer card",
      lead: "As a loyal customer you benefit from exclusive discounts, deducted directly and shown on your receipt. The card is free in all our shops – as a physical card or digitally in Apple or Google Wallet.",
      discT: "Discounts on every purchase", disc: [["6%", "on all coffee drinks"], ["6%", "on all teas"], ["5%", "on all Wasserturm Steine"], ["4%", "on Pain Paillasse breads"], ["4%", "on Füürobig bread"], ["2%", "on all salads"]],
      topT: "More value when you top up", top: [["CHF 100", "CHF 101"], ["CHF 200", "CHF 204"], ["CHF 300", "CHF 309"], ["CHF 400", "CHF 416"]],
      pts: "You earn one loyalty point for every full franc (orders excluded). Redeem your points in our shops.",
      order: "Order a card", charge: "Top-up", get: "Credit" }
  },

  standorte: { de: { t: "Standorte", h1: "Unsere 26 Fachgeschäfte", lead: "In den Kantonen Luzern, Zürich, Zug, Nidwalden und Aargau – viele mit Café, manche auch sonntags offen." },
               en: { t: "Locations", h1: "Our 26 shops", lead: "In the cantons of Lucerne, Zurich, Zug, Nidwalden and Aargau – many with a café, some also open on Sundays." } },

  kontakt: {
    de: { t: "Kontakt", h1: "Wir helfen Ihnen gerne",
      lead: "Für Bestellungen, Fragen und Rückmeldungen erreichen Sie unseren Kundendienst per Telefon oder E-Mail.",
      blocks: [["Kundendienst", "kundendienst@confiserie.ch", "041 227 70 70"], ["Grossbestellungen", "Lena Huynh", "041 227 70 16"], ["Grossbestellungen B2B", "Jessica Franke", "041 227 70 11"], ["Events & Workshops", "events@confiserie.ch", ""]],
      addrT: "Hauptsitz", addr: "Confiseur Bachmann AG, Werkhofstrasse 20, 6005 Luzern (bitte voranmelden)",
      formsT: "Weitere Anliegen", forms: [["Offertanfrage", "https://www.confiserie.ch/offertanfrage/"], ["Lob & Tadel", "https://www.confiserie.ch/lob-tadel/"], ["Lieferbedingungen", "https://www.confiserie.ch/bachmann/online-shop/lieferbedingungen"], ["Zahlungsarten", "https://www.confiserie.ch/bachmann/online-shop/zahlungsarten"]] },
    en: { t: "Contact", h1: "We're happy to help",
      lead: "For orders, questions and feedback, you can reach our customer service by phone or email.",
      blocks: [["Customer service", "kundendienst@confiserie.ch", "041 227 70 70"], ["Large orders", "Lena Huynh", "041 227 70 16"], ["Large B2B orders", "Jessica Franke", "041 227 70 11"], ["Events & workshops", "events@confiserie.ch", ""]],
      addrT: "Head office", addr: "Confiseur Bachmann AG, Werkhofstrasse 20, 6005 Lucerne (please let us know in advance)",
      formsT: "Other requests", forms: [["Request a quote", "https://www.confiserie.ch/offertanfrage/"], ["Praise & criticism", "https://www.confiserie.ch/lob-tadel/"], ["Delivery terms", "https://www.confiserie.ch/bachmann/online-shop/lieferbedingungen"], ["Payment methods", "https://www.confiserie.ch/bachmann/online-shop/zahlungsarten"]] }
  },

  product16: {
    de: { long: ["Schutzengeli sind nicht nur feine Knuspertruffes, sondern vermitteln auch ganz persönliche Botschaften: «Viel Glück!», «Bleib gesund!» oder ganz einfach «Danke». Wir brauchen doch alle ab und zu ein Schutzengeli. Oder zwei … oder drei.", "Jedes Schutzengeli ist handgemacht und einzigartig. Unsere Chocolatiers rollen jedes einzelne von Hand in auserlesenen Nüssen und bester Schweizer Schokolade. Der knusprige Waffelkrokant ist mit einer zartschmelzenden Pralinécrème gefüllt.", "Vom Gewinn aus dem Verkauf der Schutzengeli gehen jährlich 10 % an die Bachmann-Stiftung."],
      facts: [["Inhalt", "16 Stück, 230 g"], ["Haltbarkeit", "90 Tage"], ["Sorten", "Milch, Dunkel, Caramel, Erdbeere"], ["Hinweis", "Vegetarisch"]] },
    en: { long: ["Schutzengeli aren't just fine crispy truffles – they carry personal messages too: “Good luck!”, “Get well!” or simply “Thank you”. We all need a guardian angel now and then. Or two … or three.", "Every Schutzengeli is handmade and unique. Our chocolatiers roll each one by hand in selected nuts and the finest Swiss chocolate. The crispy wafer brittle is filled with a melt-in-the-mouth praline cream.", "Every year, 10% of the profit from Schutzengeli sales goes to the Bachmann Foundation."],
      facts: [["Contents", "16 pieces, 230 g"], ["Shelf life", "90 days"], ["Flavours", "Milk, dark, caramel, strawberry"], ["Note", "Vegetarian"]] },
    nutrition: [["Energie / Energy", "2451 kJ / 562 kcal"], ["Fett / Fat", "42.7 g"], ["davon gesättigt / saturates", "21.8 g"], ["Kohlenhydrate / Carbohydrate", "44.8 g"], ["davon Zucker / sugars", "41.6 g"], ["Ballaststoffe / Fibre", "3.1 g"], ["Eiweiss / Protein", "6.0 g"], ["Salz / Salt", "0.1 g"]],
    ingredients: "Zucker, Kakaobutter, Vollmilchpulver, Magermilchpulver, Kakaokerne, Emulgator: Sonnenblumenlecithin, Vanille-Extrakt aus Madagaskar, Haselnüsse, Palmkernöl, Palmöl, Sonnenblumenöl, Mandeln, Weizenmehl, fettarmes Kakaopulver, Caramilk roasted, Erdbeerpulver, Säureregulator: Zitronensäure, Butter, Molkenpulver, Kakaomasse, Maltodextrin, Kokosöl, Rahmpulver, Rapsöl, Emulgator: Sojalecithin, Wasser, Aroma, Salz, Gerstenmalzextrakt, Butterreinfett, natürliches Aroma, Farbstoff: Paprikaextrakt, Caramel, Alpensalz."
  }
};

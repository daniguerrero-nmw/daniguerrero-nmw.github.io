/* =========================================================
   confiserie.ch – Redesign-Vorschlag · DATEN
   Inhalt = confiserie.ch (Stand 2.12.2026), DE + EN.
   Korrigiert: Zahlen aus einer Quelle (FACTS), Tippfehler,
   ®/©, Adresse, Sie/du (Kundschaft = Sie).
   ========================================================= */

window.FACTS = {
  founded: 1897, generation: 4, employees: 750, bakers: 220, shops: 26, productsPerDay: 500,
  areaM2: 10000, exclusive: 95, breads: 40, patisserie: 100, pralines: 20, chocolateT: 85,
  iceT: 94, wishCakes: 200, cakes: 600, weddingCakes: 150, aperoIdeas: 200, paillasseH: 48,
  deliveries: 4, shipFrom: 8.9, freeShip: 60, vat: "2.6",
  phone: "041 227 70 70", phoneHref: "tel:+41412277070", mail: "kundendienst@confiserie.ch",
  events: "events@confiserie.ch",
  address: "Werkhofstrasse 20, 6005 Luzern"
};
window.yearsSince = () => new Date().getFullYear() - window.FACTS.founded;

const P = "https://www.confiserie.ch/media/catalog/product/";
const W = "https://cms.confiserie.ch/wp-content/uploads/";
const SHOP = "https://www.confiserie.ch/de/";

window.IMG = {
  heroSeason: W + "Wichtel.png",
  apero: W + "apero_1_177.jpg",
  schutzengeli: W + "Schutzengeli-Stern.png",
  torten: W + "Torten.png",
  gebaeck: W + "Gebaeck.png",
  b2b: W + "740x370_Schutzengeli_b2b_V2.jpg",
  brot: W + "csm_PainPaillasse_02jpg_7ef037cdae.jpg",
  dinkel: W + "csm_Dinkel_120221_44_BILD5_e56aef3152.jpg",
  sempach: W + "csm_Biokorn_Sempach_2_1f156b143c.jpg",
  brothers: W + "csm_3_Bachmann-Brueder_6e56151fdd.jpg",
  paris1995: W + "Raphael_und_Matthias_Bachmann_Paris_1995_b-1.jpg",
  raymond: W + "Bachmann_Raymond_VR-1.jpg",
  team: W + "Team.jpg",
  erdbeer: "img/erdbeertoertli.jpg", // lokale Kopie (Original: cms.confiserie.ch …Erdbeertörtli_210824_DSC_3509.jpg)
  pinsel: "img/pinsel.jpg", // lokale Kopie (Original: cms.confiserie.ch …Pinsel_140824_DSC_1378.jpg)
  konditorei: W + "Konditorei140824_DSC_0987.jpg",
  gruppenbild: W + "csm_Gruppenbild_Karriereseite_Blog_7e70ce59e9.jpg",
  y1897: W + "1897.jpg",
  wesemlin: W + "Baeckerei-Wesmelin_groesser_01-1.jpg",
  y1985: W + "csm_1985_chronik_confiserie_bachmann_fcdb955b91.jpg",
  y1989: W + "csm_1989_chronik_confiserie_bachmann_1a06c9c757.jpg",
  organigramm: W + "CB_Organigramm_ohneNamen-scaled.jpg",
  sXXL: W + "The-XXL-Mixed-2.png",
  sWTS: W + "weltbeste-schokolade1_01.jpg",
  sChatze: W + "csm_Chatzestreckerli_neu_d3e2db40bc.jpg",
  sMacaron: W + "Macarons-Platte.jpg",
  sGrandCru: W + "grand-cru-4_01.jpg",
  sLebkuchen: W + "csm_luzerner-lebkuchen-rahmen_f5fa9f7700.jpg",
  sGlace: W + "glace-00021_big.jpg",
  sApero: W + "2025/08/apero.png",
  sPanettone: W + "Panettone.jpg",
  sFesttage: W + "Weihnachtskonfekt-2.jpg",
  sSchutzengeli: W + "Schutzengeli_16er_2021_Quer-1.jpg",
  felchlin: W + "csm_umstellung-felchlin-nachhaltigkeitsseite-bilder_drying_ad43a958a6-1.jpg",
  becher: W + "kaffeebecher-1.jpg",
  uaw: W + "csm_United-Against-Waste_d_01_a75615f428.jpg",
  molki: W + "Molki-Stans-4-1.png",
  naturstrom: W + "csm_naturstrom_81c5386367.jpg",
  events: W + "csm_Header_Betriebsfuehrung_1500x550_2_53cb319ff4-2.jpg",
  stiftungCI: W + "csm_Elfenbeinkueste-Bachmann-Stiftung__55__c3fd7edfdf.jpg",
  stiftungGH: W + "csm_Ghana_Reise_zum_Ursprung01_06_095c2ff4d2.jpg",
  news1: W + "Wichtel.png",
  news2: W + "Schutzengeli_16er_2021_Quer-1.jpg",
  news3: "https://www.bachmann-karriere.ch/wp-content/uploads/2024/10/ServiceLaVie_290824_DSC_6752-min-1-1024x683.jpg",
  logos: ["Logo1897-1.jpg", "Logo1936-1.jpg", "Logo1965-1.jpg", "Logo1984-1.jpg", "Logo1998-1.jpg", "CB_Logo_Standard_pink-1.jpg", "CB_Logo_2019-1.jpg"].map((f) => W + f),
  archive: ["geschichte-Genusskalender1.jpg", "geschichte-zartschmelzende.jpg", "geschichte-praline.jpg", "geschichte-lozaerner-chatzestreckerli.jpg", "geschichte-wassertuermli.jpg", "Verpackung.jpg"].map((f) => W + f),
  logo: "https://www.bachmann-karriere.ch/wp-content/themes/bachmann-karriere-theme/images/confiserie-bm-logo.svg"
};

/* ---------- Products (real names, prices, images – 2.12.2026) ---------- */
window.PRODUCTS = [
  { id: "schutzengeli-16er", cat: "schokolade", n: "Schutzengeli® 16er", p: 35.5, img: P + "mpiowebpcache/376550291f0b07c370a96cc20f301bc2/s/c/schutzengeli_16er_weihnachten.webp", best: 1,
    d: { de: "16 Knuspertruffes in vier Sorten: je vier Stück Milch, Dunkel, Caramel und Erdbeere.", en: "16 crispy truffles in four flavours: four each of milk, dark, caramel and strawberry." }, full: true },
  { id: "schutzengeli-stern-mixed-21er", cat: "schokolade", n: "Schutzengeli® Stern Mixed 21er", p: 46.0, img: P + "mpiowebpcache/376550291f0b07c370a96cc20f301bc2/s/c/schutzengelistern_21er_verpackung.webp", best: 1 },
  { id: "schutzengeliherz-12er", cat: "schokolade", n: "Schutzengeli® 12er Herz", p: 29.2, img: P + "cache/376550291f0b07c370a96cc20f301bc2/s/c/schutz.12er_1.jpg", best: 1 },
  { id: "schutzengeli-8er-dubai-style", cat: "schokolade", n: "Schutzengeli® 8er Dubai-Style", p: 14.5, img: P + "cache/376550291f0b07c370a96cc20f301bc2/s/c/schutzengeli_8er_dubai_style_halboffen_1.jpg",
    d: { de: "Pistache-Füllung, umhüllt von Milchschokolade mit knusprigen Kadayif-Fäden. Dubai zum Geniessen. Made in Luzern.", en: "Pistachio filling coated in milk chocolate with crispy kadayif threads. Dubai to enjoy. Made in Lucerne." } },
  { id: "schutzengeli-twist-milch-12", cat: "schokolade", n: "Schutzengeli®-Twist Milch 12er", p: 15.9, img: P + "cache/376550291f0b07c370a96cc20f301bc2/s/c/schutzengeli_twist_12er_milch.jpg" },
  { id: "grand-cru-16", cat: "schokolade", n: "Grand Cru 16er", p: 31.3, img: P + "cache/376550291f0b07c370a96cc20f301bc2/1/6/16er_box_grandcru_pralin__13708.jpg", best: 1,
    d: { de: "Pralinés aus Criollo-Edelkakao aus «Sur del Lago», Venezuela.", en: "Pralines made with Criollo fine cocoa from “Sur del Lago”, Venezuela." } },
  { id: "gemischte-truffes-16", cat: "schokolade", n: "Gemischte Truffes 16er", p: 29.2, img: P + "cache/376550291f0b07c370a96cc20f301bc2/1/6/16er_box_truffes_weihnacht_25_1.jpg", best: 1 },
  { id: "dose-lucerne-pralines-ohne-alk", cat: "schokolade", n: "Dose Lucerne Pralinés", p: 31.0, img: P + "cache/376550291f0b07c370a96cc20f301bc2/1/5/15er_dose.jpg",
    d: { de: "Exklusive Blechdose mit 15 hausgemachten, zartschmelzenden Bachmann-Pralinés.", en: "Exclusive tin with 15 homemade, melt-in-the-mouth Bachmann pralines." } },
  { id: "wasserturmstein-6er", cat: "schokolade", n: "Wasserturm Stein® 6er", p: 24.4, img: P + "cache/376550291f0b07c370a96cc20f301bc2/w/t/wts_6er_kirsch_verpackung_2022.jpg", best: 1,
    d: { de: "Das kulinarische Wahrzeichen von Luzern: Kirschwasserfüllung, zartes Biscuit, Gianduja und feinste Schokolade.", en: "Lucerne's culinary landmark: kirsch filling, delicate biscuit, gianduja and the finest chocolate." } },
  { id: "wasserturmstein-2er", cat: "schokolade", n: "Wasserturm Stein® 2er", p: 8.3, img: P + "cache/376550291f0b07c370a96cc20f301bc2/w/t/wts_2er_kirsch_verpackung_2022.jpg" },
  { id: "the-xxl-dose", cat: "schokolade", n: "The XXL Dose", p: 37.0, img: P + "cache/376550291f0b07c370a96cc20f301bc2/t/h/the_xxl_box_mixed_halb_offen_xmas_.jpg", best: 1,
    d: { de: "Die originale Frischschokolade von Bachmann – mit frisch gerösteten, caramelisierten Nüssen und Mandeln.", en: "Bachmann's original fresh chocolate – with freshly roasted, caramelised nuts and almonds." } },
  { id: "the-xxl-mixed-310g", cat: "schokolade", n: "The XXL Mixed 310 g", p: 22.4, img: P + "cache/376550291f0b07c370a96cc20f301bc2/t/h/the-xxl-mixed-310g.jpg" },

  { id: "macaronschachtel-12er", cat: "saison", n: "Macaron 12er", p: 13.8, img: P + "cache/376550291f0b07c370a96cc20f301bc2/m/a/macarons_18er_04_1.jpg", best: 1,
    d: { de: "Knusprig und cremig zugleich – 8 bis 10 Gramm leicht, nach dem Pariser Vorbild.", en: "Crisp and creamy at once – just 8 to 10 grams each, in the Parisian tradition." } },
  { id: "chatzestreckerli", cat: "saison", n: "Lozärner Chatzestreckerli®", p: 17.6, img: P + "cache/376550291f0b07c370a96cc20f301bc2/c/h/chatzestreckerli_classic_hauptbild.jpg", best: 1,
    d: { de: "Knusprig zartes Florentinergebäck mit Honig, Mandeln und leicht aprikosigem Geschmack. Seit 1982 eingetragene Schutzmarke.", en: "Crisp, delicate Florentine biscuit with honey, almonds and a hint of apricot. A registered trademark since 1982." } },

  { id: "schutzengeli-torte", cat: "torten", n: "Schutzengeli Torte", p: 35.9, img: P + "cache/376550291f0b07c370a96cc20f301bc2/s/c/schutzengeli_torte_2025_2.jpg" },
  { id: "haselnuss-buche", cat: "torten", n: "Haselnuss-Bûche", p: 35.9, img: P + "cache/376550291f0b07c370a96cc20f301bc2/b/u/buche_2025.jpg" },
  { id: "mandarinen-joghurt-torte", cat: "torten", n: "Mandarinen-Joghurt-Torte", p: 35.9, img: P + "cache/376550291f0b07c370a96cc20f301bc2/m/a/mandarinenjoghurt_torte.jpg" },
  { id: "hello-weekend-cake-apple-crumble", cat: "torten", n: "Hello Weekend Cake Apple Crumble", p: 15.4, img: P + "mpiowebpcache/376550291f0b07c370a96cc20f301bc2/h/e/helloweekendcake_apple-crumble_v3.webp" },
  { id: "color-torte-rund-hero", cat: "torten", n: "Color-Torte rund Hero", p: 65.0, img: P + "cache/376550291f0b07c370a96cc20f301bc2/k/i/kids-torten_hero_t1459.jpg" },
  { id: "himbeertorte-fiore", cat: "torten", n: "Himbeertorte Fiore", p: 64.0, img: P + "cache/376550291f0b07c370a96cc20f301bc2/h/i/himbeertorte_rosen.jpg" },
  { id: "erdbeertorte-bondy", cat: "torten", n: "Erdbeertorte Bondy", p: 93.0, img: P + "cache/376550291f0b07c370a96cc20f301bc2/h/4/h4701-bondy.jpg" },

  { id: "bruschettas-karton-gross", cat: "apero", n: "Bruschette 20 Stück", p: 76.0, img: P + "mpiowebpcache/376550291f0b07c370a96cc20f301bc2/b/r/bruschette-20-stueck.webp", best: 1 },
  { id: "aperocanape-karton-klein", cat: "apero", n: "Apéro Canapé 20 Stück", p: 56.0, img: P + "mpiowebpcache/376550291f0b07c370a96cc20f301bc2/a/p/apero-canape-20-stueck.webp" },
  { id: "mini-patisseries-karton-klein", cat: "apero", n: "Mini Patisseries 20 Stück", p: 58.0, img: P + "mpiowebpcache/376550291f0b07c370a96cc20f301bc2/m/i/mini-patisserie-20-stueck.webp" },

  { id: "demeter-dinkelbrot", cat: "brot", n: "Demeter Dinkelbrot", p: 5.5, img: P + "cache/376550291f0b07c370a96cc20f301bc2/d/e/demeter_dinkel.jpg",
    d: { de: "Mit Dinkel, den die Familie Stalder für uns in Sempach Station nach Demeter-Richtlinien anbaut.", en: "Made with spelt grown for us by the Stalder family in Sempach Station to Demeter standards." } },
  { id: "pilatusbrot", cat: "brot", n: "Pilatusbrot® Urdinkelbrot", p: 4.7, img: P + "cache/376550291f0b07c370a96cc20f301bc2/p/i/pilatusbrot_2025_1.jpg" },
  { id: "hauszopf", cat: "brot", n: "Hauszopf", p: 4.9, img: P + "cache/376550291f0b07c370a96cc20f301bc2/h/a/hauszopf_4.jpg" },
  { id: "gourmet-sandwich-chicken-avocado", cat: "brot", n: "Gourmet Dinkel Chicken Avocado", p: 9.4, img: P + "cache/376550291f0b07c370a96cc20f301bc2/g/o/gourmet_dinkel_chicken_avocado.jpg" },
  { id: "rueebli-vegan", cat: "brot", n: "Rüebli Vegan", p: 6.2, img: P + "cache/376550291f0b07c370a96cc20f301bc2/b/i/bio-ruedigs-rueebli-sprossen_2.jpg" },

  { id: "pralines-carre-siebdruck-offen", cat: "b2b", n: "Logo-Praliné Siebdruck offen", p: 1.7, img: P + "cache/376550291f0b07c370a96cc20f301bc2/1/e/1er_pralin_carr_siebdruck_2_.jpg" },
  { id: "logo-praline-fotodruck-offen", cat: "b2b", n: "Logo-Praliné Fotodruck offen", p: 2.2, img: P + "cache/376550291f0b07c370a96cc20f301bc2/1/e/1er_pralin_carr_fotodruck_1_.jpg" }
];

/* Lokale Kopien (confiserie.ch blockiert Fremd-Einbindung, CORP same-origin).
   Platzhalter in niedriger Auflösung – Daniel liefert eigene Fotos nach.
   Eigenes Foto: Datei in img/products/ ablegen und hier `photo` setzen. */
window.PRODUCTS.forEach((p) => { p.src = p.img; p.img = p.photo || `img/products/${p.id}.${p.img.split(".").pop()}`; });

/* ---------- Categories (real shop structure) ---------- */
window.CATS = [
  { k: "schokolade", img: "schutzengeli", shop: SHOP + "schokolade-1",
    de: { t: "Schokolade", s: "Pralinés, Truffes und Frischschokolade – handgemacht in Luzern.", story: "Unsere Schokolade beziehen wir über die Max Felchlin AG direkt bei den Kakaobauern, ohne Zwischenhändler. Jährlich verarbeiten wir 85 Tonnen davon zu über 20 Pralinésorten, Schutzengeli® und The XXL." },
    en: { t: "Chocolate", s: "Pralines, truffles and fresh chocolate – handmade in Lucerne.", story: "We source our chocolate through Max Felchlin AG directly from cocoa farmers, with no middlemen. Every year we turn 85 tonnes of it into over 20 praline varieties, Schutzengeli® and The XXL." },
    subs: [["Schutzengeli®", "schokolade/truffe/schutzengeli"], ["Gemischte Pralinés", "schokolade-1/truffe/gemischte-pralines"], ["Luzerner WasserturmStein®", "schokolade/spezialitaten/luzerner-wasserturmstein"], ["Grüessli", "schokolade/spezialitaten/gruessli"], ["Napolitains Zürich + Luzern", "schokolade-1/spezialitaten/napolitains-luzern-zurich"], ["The XXL – Fresh Chocolate", "schokolade-1/tafeln/the-xxl-fresh-chocolate"], ["Schokoladen-Tafel", "schokolade/tafeln/schokoladen-tafel"], ["Riegel & Diverses", "schokolade-1/tafeln/diverses"]] },
  { k: "torten", img: "torten", shop: SHOP + "torten-5975",
    de: { t: "Torten", s: "Über 600 Torten – von der Ladentorte bis zur Hochzeitstorte.", story: "Jedes Wochenende fertigen wir über 200 Wunschtorten für 4 bis 1000 Personen. Eine persönliche Beratung bieten wir an der Werkhofstrasse 20 in Luzern nach telefonischer Vereinbarung an." },
    en: { t: "Cakes", s: "Over 600 cakes – from shop cakes to wedding cakes.", story: "Every weekend we make over 200 custom cakes for 4 to 1,000 people. We offer personal consultations at Werkhofstrasse 20 in Lucerne by appointment." },
    subs: [["Ladentorten", "torten/ladentorten"], ["Flip- & Sparkässeli-Torten", "torten/flip-sparkasselitorten"], ["Fototorten", "torten/fototorten"], ["Geburtstagstorten", "torten/geburtstagstorten"], ["Versandtorten", "torten/versandtorten"], ["Anlässe", "torten/anlass"], ["Cupcakes & Praliné-Präsente", "torten/cupcakes"], ["Hochzeitstorten", "torten/hochzeitstorten"], ["Zubehör", "torten/textdecor-figuren-kerzen-etc"]],
    quote: { de: "Eine Party ohne «Bachme»-Torte ist nur ein Meeting.", en: "A party without a Bachmann cake is just a meeting." } },
  { k: "apero", img: "apero", shop: SHOP + "apero-1",
    de: { t: "Apéro", s: "Die grosse Kunst der kleinen Verführung.", story: "Über 200 Häppchenideen für Anlässe im Familienkreis, grosse Geburtstagsfeste und Firmen-Events. Bis 15 Uhr bestellt, am nächsten Tag ab 10 Uhr bereit. Auf Wunsch liefern wir nach Hause und helfen bei der Mengenberechnung." },
    en: { t: "Apéro", s: "The great art of small temptation.", story: "Over 200 bite ideas for family gatherings, big birthday parties and company events. Order by 3 p.m., ready from 10 a.m. the next day. We can deliver to your door and help you work out quantities." },
    subs: [["Häppchen", "apero/happchen"], ["Brote & Brötli", "apero-1/brote"], ["Mini-Salate & Platten", "apero-1/mini-menus-salate"], ["Süsses", "apero/susses"], ["Getränke & Service", "apero/getranke-service"]] },
  { k: "brot", img: "brot", shop: SHOP + "lieferservice",
    de: { t: "Brot & Snacks", s: "Täglich frisch, schnörkellos und hausgemacht.", story: "40 Sorten Brot und Brötli entstehen jeden Tag, mit 14 bis 48 Stunden Teigruhe und hausgemachtem Natursauerteig. Dazu Sandwiches, Menüs, Bowls und Salate – mit Schweizer Fleisch und Poulet (Ausnahme: Trutenbrust)." },
    en: { t: "Bread & snacks", s: "Fresh every day, simple and homemade.", story: "We bake 40 kinds of bread and rolls every day, with 14 to 48 hours of dough rest and homemade sourdough. Plus sandwiches, menus, bowls and salads – with Swiss meat and chicken (except turkey breast)." },
    subs: [["Brot", "lieferservice/brot"], ["Sandwich", "lieferservice/sandwich"], ["Menü & Salat", "lieferservice/menu-salat"], ["Gebäck", "lieferservice/geback"], ["Dessert & Müesli", "lieferservice/dessert-snacks"], ["Getränke", "lieferservice/getranke"]] },
  { k: "saison", img: "gebaeck", shop: SHOP + "saison",
    de: { t: "Saison & Spezialitäten", s: "Weihnachten, Samichlaus und Luzerner Klassiker.", story: "Mit handwerklicher Sorgfalt entstehen in der Weihnachtszeit täglich frische Naschereien für Gross und Klein – dazu unsere Luzerner Spezialitäten, Macarons und Geschenkboxen." },
    en: { t: "Seasonal & specialities", s: "Christmas, St Nicholas and Lucerne classics.", story: "During the Christmas season we make fresh treats for young and old every day – plus our Lucerne specialities, macarons and gift boxes." },
    subs: [["Weihnachten", "saison/weihnachten"], ["Samichlaus-Geschenke", "saison/weihnachten/samichlaus-geschenke"], ["Adventskalender", "saison/weihnachten/adventskalender"], ["Macarons", "saison/spezialitaten/macarons"], ["Geschenkboxen", "saison/spezialitaten/geschenk-kollektion"], ["Luzerner Spezialitäten", "saison/spezialitaten/luzerner-spezialitaten"], ["Karten & Gutscheine", "saison/geschenkkarte"]] },
  { k: "b2b", img: "b2b", shop: SHOP + "kundengeschenke",
    de: { t: "Kundengeschenke", s: "Wertschätzung mit Ihrem Logo – ab 50 Stück.", story: "Logo-Pralinés, Logo-Torten, Logo-Gebäck und personalisierte Schutzengeli® für Kundschaft, Mitarbeitende und Geschäftspartner. Für Grossbestellungen B2B ist Jessica Franke für Sie da." },
    en: { t: "Corporate gifts", s: "Appreciation with your logo – from 50 pieces.", story: "Logo pralines, logo cakes, logo biscuits and personalised Schutzengeli® for customers, employees and business partners. For large B2B orders, Jessica Franke is your contact." },
    subs: [["Schokolade B2B", "kundengeschenke/schokolade"], ["Logo-Pralinés", "spezielles/logo-pralines"], ["Logo-Verpackungen", "spezielles/logo-pralines-schachtel"], ["Spezialitäten", "kundengeschenke/spezialitaten"], ["Kleinpakete", "kundengeschenke/kleinpakete"], ["Festtage B2B", "kundengeschenke/festtage-b2b"], ["Ostern B2B", "kundengeschenke/ostern-b2b"]],
    catalogue: "https://cms.confiserie.ch/wp-content/uploads/Prospekt_Kundengeschenke_web_low-2.pdf" }
];

/* ---------- Mega-Menüs (Struktur und Texte wie im Megamenü von confiserie.ch, Stand 4.12.2026) ----------
   Abschnitt: [Titel DE, Titel EN, Pfad, [[Eintrag, Pfad], …]]. Pfade ohne "#/" oder "http" führen in den echten Shop.
   Einträge bleiben deutsch, weil sie die Kategorien im (deutschen) Shop benennen.
   Feature: Foto + Titel + Text + Knopf, wie rechts im echten Menü. */
window.MENUS = {
  schokolade: {
    secs: [
      ["Pralinés & Truffes", "Pralines & truffles", "schokolade/truffe", [["Schutzengeli®", "schokolade/truffe/schutzengeli"], ["Gemischte Pralinés", "schokolade-1/truffe/gemischte-pralines"]]],
      ["Spezialitäten", "Specialities", "schokolade/spezialitaten", [["Luzerner WasserturmStein®", "schokolade/spezialitaten/luzerner-wasserturmstein"], ["Grüessli", "schokolade/spezialitaten/gruessli"], ["Napolitains Zürich + Luzern", "schokolade-1/spezialitaten/napolitains-luzern-zurich"]]],
      ["Tafeln & Frischschokolade", "Bars & fresh chocolate", "schokolade/tafeln", [["The XXL – Fresh Chocolate", "schokolade-1/tafeln/the-xxl-fresh-chocolate"], ["Schokoladen-Tafel", "schokolade/tafeln/schokoladen-tafel"], ["Riegel & Diverses", "schokolade-1/tafeln/diverses"]]]],
    feat: { img: "sSchutzengeli", href: "schokolade/truffe",
      de: ["Pralinés & Truffes", "Unsere Pralinés & Truffes werden täglich frisch von Hand gefertigt, aus erlesenen Zutaten und nach traditionellen Rezepturen.", "Produkte anzeigen"],
      en: ["Pralines & truffles", "Our pralines and truffles are handmade fresh every day from fine ingredients, following traditional recipes.", "View products"] } },
  torten: {
    secs: [
      ["Ladentorten", "Shop cakes", "torten/ladentorten", [["Ladentorten mit Textdecor", "torten-5975/ladentorten/ladentorte-mit-textdecor"], ["Crèmeschnitten", "torten/ladentorten/cremeschnitten"], ["Tortenschnitten", "torten/ladentorten/tortenschnitten"]]],
      ["Flip- & Sparkässeli-Torten", "Flip & piggy-bank cakes", "torten/flip-sparkasselitorten", [["Fliptorten", "torten/flip-sparkasselitorten/fliptorten"], ["Sparkässeli-Torten", "torten/flip-sparkasselitorten/sparkaesseli-torten"]]],
      ["Fototorten", "Photo cakes", "torten/fototorten", [["Fototorte Standard", "torten/fototorten/fototorten-standard"], ["Fototorte Maxi", "torten/fototorten/fototorten-maxi"], ["Fototorte mit Ihrem Text", "torten/fototorten/fototorten-mit-ihrem-text"]]],
      ["Geburtstagstorten", "Birthday cakes", "torten/geburtstagstorten", [["Kinder", "torten/geburtstagstorten/geburtstagstorten-kinder"], ["Erwachsene", "torten/geburtstagstorten/geburtstagstorten-erwachsene"], ["Design-Torten", "torten/geburtstagstorten/design-torten"], ["Erdbeer- & Himbeertorten", "torten-5975/geburtstagstorten/erdbeertorten"]]],
      ["Versandtorten", "Cakes by post", "torten/versandtorten", [["Versandtorte mit Ihrem Text", "torten/versandtorten/versandtorte-ihr-text"], ["Versandtorte mit Ihrem Foto", "torten/versandtorten/versandtorte-ihr-foto"]]],
      ["Anlässe", "Occasions", "torten/anlass", [["Geburt & Taufe", "torten/anlass/taufe"], ["Kommunion & Firmung", "torten/anlass/kommunion"], ["Weihnachten", "torten-5975/anlass/weihnachten"]]],
      ["Hochzeitstorten", "Wedding cakes", "torten/hochzeitstorten", [["Herztorten", "torten/hochzeitstorten/herztorten"], ["Einzelne Torten", "torten/hochzeitstorten/einzelne-torten"], ["Decoraufsätze", "torten/hochzeitstorten/decoraufsatze"]]],
      ["Cupcakes & Praliné-Präsente", "Cupcakes & praline gifts", "torten/cupcakes", [["Cupcakes", "torten/cupcakes/cupcakes"], ["Mini-Cupcakes", "torten/cupcakes/mini-cupcakes"]]],
      ["Zubehör", "Accessories", "torten/textdecor-figuren-kerzen-etc", [["Diverse Kerzen", "torten/textdecor-figuren-kerzen-etc/diverse-kerzen"], ["Textdecor und Caketopper", "torten/textdecor-figuren-kerzen-etc/caketopper"]]]],
    feat: { img: "torten", href: "#/k/torten",
      de: ["Tortenparadies", "Benötigen Sie eine ausgefallene und originelle Torte für ein besonderes Fest oder einfach ein feines Dessert für einen Abend unter Freunden?", "Zum Tortenparadies"],
      en: ["Cake paradise", "Looking for an original, out-of-the-ordinary cake for a special celebration – or simply a fine dessert for an evening with friends?", "To the cake paradise"] } },
  apero: {
    secs: [
      ["Häppchen", "Bites", "apero/happchen", [["Bruschette", "apero/happchen/bruschette"], ["Apéro-Canapés", "apero/happchen/apero-canapes"], ["Canapés gross", "apero/happchen/canapes-gross"]]],
      ["Brote & Brötli", "Breads & rolls", "apero-1/brote", [["Mini-Brötli & Pain Paillasse", "apero-1/brote/mini-brotli-und-pain-paillasse"], ["Apéro-Brötli & Paillassini", "apero-1/brote/apero-brotli-und-paillassini"]]],
      ["Mini-Salate & Platten", "Mini salads & platters", "apero-1/mini-menus-salate", [["Salate & Gebäcke", "apero-1/mini-menus-salate/salate-menus-gebacke"], ["Fleisch-, Käseplatten & Dips", "apero-1/mini-menus-salate/fleisch-kaseplatten"]]],
      ["Süsses", "Sweets", "apero/susses", [["Mini-Patisseries", "apero-1/susses/mini-patisseries"], ["Macaronsplatten", "apero-1/susses/macaronsplatten"], ["Pralinéplatten", "apero-1/susses/pralinesplatten"], ["Geschenkplatten", "apero-1/susses/geschenkplatten"]]],
      ["Getränke & Service", "Drinks & service", "apero/getranke-service", [["Getränke", "apero/getranke-service/getranke-und-service"], ["Einweggeschirr", "apero-1/getranke-service/einweggeschirr"]]]],
    feat: { img: "apero", href: "#/k/apero",
      de: ["Apéro-Time", "Herzlich willkommen in der kulinarischen Apérowelt. Ob Sie eine gluschtige Snackplatte, Canapés in diversen Variationen oder Dessert-Häppchen suchen – wir haben bestimmt das Richtige für Sie.", "Jetzt entdecken"],
      en: ["Apéro time", "Welcome to our culinary apéro world. Whether you're after a tempting snack platter, canapés in all kinds of variations or dessert bites – we're sure to have just the thing.", "Discover now"] } },
  brot: {
    secs: [
      ["Brot", "Bread", "lieferservice/brot", [["Grossbrot", "lieferservice/brot/grossbrot"], ["Kleinbrot", "lieferservice/brot/kleinbrot"]]],
      ["Sandwich", "Sandwiches", "lieferservice/sandwich", [["Sandwich Classics", "lieferservice/sandwich/sandwich-classics"], ["Hot-Panini", "lieferservice/sandwich/hot-panini"], ["Pinsa", "lieferservice/sandwich/pinsa"]]],
      ["Menü & Salat", "Menus & salads", "lieferservice/menu-salat", [["Menüs", "lieferservice/menu/menues"], ["Bowls", "lieferservice/menu/bowls"], ["Salate", "lieferservice/menu/salate"], ["Suppen", "lieferservice/menu/suppen"]]],
      ["Gebäck", "Pastries", "lieferservice/geback", [["Süssgebäcke", "lieferservice/geback/sussgebacke"], ["Snacks", "lieferservice/geback/salziges"]]],
      ["Dessert & Müesli", "Desserts & muesli", "lieferservice/dessert-snacks", [["Patisseries", "lieferservice/dessert-muesli/patisseries-und-torten"], ["Müesli & Joghurts", "lieferservice/dessert-snacks/muesli-und-joghurts"], ["Schoggiriegel", "lieferservice/dessert-snacks/schoggiriegel"]]],
      ["Getränke", "Drinks", "lieferservice/getranke", [["Hausgetränke", "lieferservice/getranke/hausgetranke"], ["Säfte & Smoothies", "lieferservice/getranke/saefte-smoothies"], ["Bachme'ccino", "lieferservice/getranke/kaffee-frappes"]]]],
    feat: { img: "brot", href: "#/k/brot",
      de: ["Lieferservice", "Bestellen Sie Ihren Mittagslunch! Ihre Online-Bestellung muss bis 16.00 Uhr bei uns eintreffen, damit wir sie am Folgetag zwischen 10.00 und 12.00 Uhr ausliefern können.", "Jetzt bestellen"],
      en: ["Delivery service", "Order your lunch! Online orders received by 4 p.m. are delivered the following day between 10 a.m. and 12 noon.", "Order now"] } },
  saison: {
    secs: [
      ["Weihnachten", "Christmas", "saison/weihnachten", [["Weihnachtsgeschenke", "saison/weihnachten/weihnachtsgeschenke"], ["Weihnachtsschokolade", "saison/weihnachten/weihnachtsschokolade"], ["Weihnachtsgebäcke", "saison/weihnachten/weihnachtsgebaecke"], ["Samichlaus-Geschenke", "saison/weihnachten/samichlaus-geschenke"]]],
      ["Saison", "Seasonal", "saison/fruhling-sommer", [["Königskuchen", "saison/fruhling-sommer/konigskuchen"], ["Silvester", "saison/fruhling-sommer/silvester"]]],
      ["Spezialitäten", "Specialities", "saison/spezialitaten", [["Macarons", "saison/spezialitaten/macarons"], ["Geschenkboxen", "saison/spezialitaten/geschenk-kollektion"], ["Luzerner Chatzestreckerli®", "saison/spezialitaten/luzerner-chatzestreckerli"], ["Luzerner Spezialitäten", "saison/spezialitaten/luzerner-spezialitaten"], ["Kuchen & Cakes", "saison/spezialitaten/kuchen"]]],
      ["Karten & Gutscheine", "Cards & vouchers", "saison/geschenkkarte", [["Gutscheine", "saison/geschenkkarte/geschenkkarte-gutscheine"], ["Kundenkarte", "saison/geschenkkarte/kundenkarte"], ["Grusskarten Schutzengeli", "saison/geschenkkarte/karten-schutzengeli"], ["Bachmann-Chronik", "saison/geschenkkarte/bachmann-chronik"]]]],
    feat: { img: "sMacaron", href: "saison/spezialitaten/macarons",
      de: ["Macarons", "Bunt und leicht – knusprig und cremig zugleich. Ein fein assortiertes Geschenk oder eine Versuchung, der man selber unbedingt nachgeben sollte.", "Produkte anzeigen"],
      en: ["Macarons", "Colourful and light – crisp and creamy at the same time. A finely assorted gift, or a temptation you really should give in to yourself.", "View products"] } },
  b2b: {
    secs: [
      ["Schokolade", "Chocolate", "kundengeschenke/schokolade", [["Schutzengeli® B2B", "kundengeschenke/schokolade/schutzengeli-r-b2b"], ["The XXL – Fresh Chocolate", "spezielles/schokolade/the-xxl-fresh-chocolate"], ["Schoggi-Grüessli", "kundengeschenke/schokolade/schoggi-gruessli"]]],
      ["Logo-Pralinés", "Logo pralines", "spezielles/logo-pralines", [["Logo-Pralinés offen & Säckli", "spezielles/logo-pralines/logo-pralines-offen"], ["Pralinés-Box mit Logo-Pralinés", "spezielles/logo-pralines/pralines-box-mit-logopralines"]]],
      ["Logo-Verpackungen", "Logo packaging", "spezielles/logo-pralines-schachtel", [["Praliné-Boxen transparent", "spezielles/logo-pralines-schachtel/praline-boxen-transparent"], ["Atelier- & Holzboxen", "spezielles/logo-pralines-schachtel/atelier-holzboxen"]]],
      ["Spezialitäten", "Specialities", "kundengeschenke/spezialitaten", [["Geschenkboxen", "kundengeschenke/spezialitaten/geschenkboxen"], ["Naschereien personalisiert", "kundengeschenke/spezialitaten/naschereien-personalisiert"], ["Logo-Torten", "kundengeschenke/spezialitaten/logo-torten"], ["Logo-Gebäck", "kundengeschenke/spezialitaten/logo-gebaeck-rechteck"]]],
      ["Kleinpakete", "Small parcels", "kundengeschenke/kleinpakete", [["Briefpost-Päckli", "kundengeschenke/kleinpakete/briefpostversand"], ["Midi-Brief", "kundengeschenke/kleinpakete/midi-brief"]]],
      ["Festtage B2B", "Holidays B2B", "kundengeschenke/festtage-b2b", [["Samichlaus-Geschenke B2B", "spezielles/festtage-b2b/samichlaus-geschenke-b2b"], ["Weihnachtsgeschenke B2B", "spezielles/festtage-b2b/weihnachten-bestseller"], ["Dreikönigskuchen B2B", "spezielles/festtage-b2b/dreikonigskuchen-b2b"]]],
      ["Ostern B2B", "Easter B2B", "kundengeschenke/ostern-b2b", [["Logohasen klein", "kundengeschenke/ostern-b2b/logohasen-klein"], ["Logohasen gross", "kundengeschenke/ostern-b2b/logohasen-gross"], ["Osterpralinés", "kundengeschenke/ostern-b2b/osterpralines"]]]],
    feat: { img: "b2b", href: "https://cms.confiserie.ch/wp-content/uploads/Prospekt_Kundengeschenke_web_low-2.pdf",
      de: ["Individuelle Kundengeschenke", "Sagen Sie Danke und überraschen Sie Ihre Mitarbeitenden und Kunden mit einem einzigartigen Feinschmecker-Geschenk.", "Zum Katalog"],
      en: ["Bespoke corporate gifts", "Say thank you and surprise your employees and customers with a unique gourmet gift.", "To the catalogue"] } },
  unternehmen: {
    secs: [
      ["Über uns", "About us", "#/ueber-uns", [["Geschichte", "#/geschichte"], ["Die Marke", "#/marke"], ["Einzigartigkeiten", "#/einzigartigkeiten"]]],
      ["Tasting & Events", "Tasting & events", "#/erlebnisse", []],
      ["Nachhaltigkeit", "Sustainability", "#/nachhaltigkeit", []],
      ["Bachmann-Stiftung", "Bachmann Foundation", "#/stiftung", []],
      ["Kundenkarte", "Customer card", "#/kundenkarte", []],
      ["Standorte", "Locations", "#/standorte", []],
      ["Kontakt", "Contact", "#/kontakt", []],
      ["Jobs", "Jobs", "https://www.bachmann-karriere.ch/", []]],
    feat: { img: "konditorei", href: "#/ueber-uns",
      de: ["Unsere Backstube im Herzen von Luzern", "Hier entstehen alle Produkte tagesfrisch und werden an unsere Fachgeschäfte ausgeliefert.", "Mehr über uns"],
      en: ["Our bakery in the heart of Lucerne", "This is where all our products are made fresh every day and delivered to our shops.", "More about us"] } }
};

window.STORES = [
  ["Bahnhofstrasse", "Zürich", "ZH", 1, 1, "zuerich-bahnhofstrasse"], ["Flughafen The Circle", "Zürich", "ZH", 1, 0, "flughafen-the-circle"], ["Glattzentrum", "Wallisellen", "ZH", 0, 0, "glattzentrum"],
  ["Stadelhofen", "Zürich", "ZH", 0, 0, "zuerich-stadelhofen"], ["Zürich HB", "Zürich", "ZH", 0, 0, "zuerich-hb"], ["Sihlcity", "Zürich", "ZH", 0, 0, "sihlcity"], ["Bleicherweg", "Zürich", "ZH", 0, 0, "bleicherweg"],
  ["Rennweg", "Zürich", "ZH", 0, 0, "rennweg"], ["Shoppi Tivoli", "Spreitenbach", "AG", 0, 0, "shoppi-tivoli"], ["Metalli", "Zug", "ZG", 0, 0, "metalli"], ["Zugerland", "Steinhausen", "ZG", 0, 1, "zugerland"],
  ["Länderpark", "Stans", "NW", 0, 1, "landerpark"], ["Surseepark", "Sursee", "LU", 0, 1, "surseepark"], ["Emmen Center", "Emmenbrücke", "LU", 0, 1, "emmen-center"], ["Mall of Switzerland", "Ebikon", "LU", 0, 1, "mall-of-switzerland"],
  ["Pilatusmarkt", "Kriens", "LU", 0, 1, "pilatusmarkt-eg"], ["Tribschenstadt", "Luzern", "LU", 0, 1, "tribschenstadt"], ["Bahnhof UG", "Luzern", "LU", 1, 0, "bahnhof-ug"], ["Schwanenplatz", "Luzern", "LU", 1, 1, "schwanenplatz"],
  ["Kantonalbank", "Luzern", "LU", 0, 0, "kantonalbank"], ["Alpenstrasse", "Luzern", "LU", 0, 0, "alpenstrasse"], ["Rössligasse", "Luzern", "LU", 0, 0, "rossligasse"], ["Gelateria am Quai", "Luzern", "LU", 0, 0, "gelateria-am-quai"],
  ["La vie en rose", "Luzern", "LU", 1, 1, "lavie"], ["Gleis 3", "Luzern", "LU", 1, 0, "gleis-3"], ["Italia", "Luzern", "LU", 0, 0, "italia"]
].map(([n, city, canton, sun, cafe, slug]) => ({ n, city, canton, sun: !!sun, cafe: !!cafe, url: SHOP + slug }));

/* ---------- UI strings ---------- */
window.UI = {
  de: {
    skip: "Zum Inhalt springen", menu: "Menü", close: "Schliessen", search: "Suchen", searchPh: "Produkte suchen, z. B. Schutzengeli",
    company: "Unternehmen", stores: "Standorte", contact: "Kontakt", jobs: "Jobs",
    cart: "Warenkorb", cartEmpty: "Ihr Warenkorb ist leer.", add: "In den Warenkorb", added: "Hinzugefügt", qty: "Anzahl",
    remove: "Entfernen", subtotal: "Zwischensumme", shipping: "Versand", shipFree: "gratis", shipFrom: "ab", total: "Total",
    toFree: (x) => `Noch CHF ${x} bis zum Gratisversand`, freeReached: "Sie erhalten Gratisversand.",
    checkout: "Zur Kasse im Onlineshop", checkoutNote: "Prototyp: Die Kasse öffnet den bestehenden Onlineshop von confiserie.ch.",
    vat: (v) => `inkl. ${v} % MwSt.`, allInShop: (n) => `Alle Produkte «${n}» im Onlineshop`, details: "Details",
    descr: "Beschreibung", nutrition: "Nährwerte pro 100 g", ingredients: "Zutaten", ship: "Versand & Abholung",
    shipText: (F) => `Postversand ab CHF ${F.shipFrom.toFixed(2)}, gratis ab CHF ${F.freeShip}. Abholung in allen ${F.shops} Fachgeschäften.`,
    shipMethods: "Post, Mond-Express, Lieferservice Schweiz, lokale Lieferung, Abholung",
    moreShop: "Mehr Informationen im Onlineshop", bestT: "Unsere Bestseller", allProducts: "Alle Kategorien",
    newsT: "Neues aus unserer Backstube", more: "Mehr erfahren", read: "Weiterlesen",
    newsletterT: "Newsletter", newsletterP: "Saisonale Neuheiten, Aktionen und Geschichten aus der Backstube.", subscribe: "Anmelden",
    emailLbl: "E-Mail-Adresse", nlNote: "Prototyp: Die Anmeldung führt zum bestehenden Newsletter-Formular.",
    perks: (F) => [["Versand", `ab CHF ${F.shipFrom.toFixed(2)} · gratis ab CHF ${F.freeShip}`], ["Abholung", `in ${F.shops} Fachgeschäften`], ["Apéro", "bis 15 Uhr bestellt, am nächsten Tag bereit"], ["Geschenkkarte", "gratis zu jeder Bestellung"]],
    footer: { products: "Produkte", shop: "Onlineshop", company: "Unternehmen", contact: "Kontakt", pay: "Zahlungsbedingungen", deliv: "Lieferbedingungen", account: "Mein Konto", wish: "Wunschliste", impressum: "Impressum", privacy: "Datenschutz", agb: "AGB", proposal: "Redesign-Vorschlag · Inhalte von confiserie.ch" },
    storesFilter: "Kanton", all: "Alle", sunday: "Sonntags offen", cafe: "Mit Café", storePage: "Öffnungszeiten & Anfahrt",
    found: (n) => `${n} Fachgeschäfte`, noResults: "Keine Treffer. Versuchen Sie einen anderen Begriff.",
    resultsFor: (q, n) => `${n} Treffer für «${q}»`, onlyHere: "Gezeigt werden ausgewählte Produkte. Das ganze Sortiment finden Sie im Onlineshop.",
    playVideo: "Video abspielen"
  },
  en: {
    skip: "Skip to content", menu: "Menu", close: "Close", search: "Search", searchPh: "Search products, e.g. Schutzengeli",
    company: "Company", stores: "Locations", contact: "Contact", jobs: "Jobs",
    cart: "Cart", cartEmpty: "Your cart is empty.", add: "Add to cart", added: "Added", qty: "Quantity",
    remove: "Remove", subtotal: "Subtotal", shipping: "Shipping", shipFree: "free", shipFrom: "from", total: "Total",
    toFree: (x) => `CHF ${x} more for free shipping`, freeReached: "You get free shipping.",
    checkout: "Checkout in the online shop", checkoutNote: "Prototype: checkout opens the existing confiserie.ch online shop.",
    vat: (v) => `incl. ${v}% VAT`, allInShop: (n) => `All “${n}” products in the online shop`, details: "Details",
    descr: "Description", nutrition: "Nutrition per 100 g", ingredients: "Ingredients", ship: "Shipping & pickup",
    shipText: (F) => `Postal delivery from CHF ${F.shipFrom.toFixed(2)}, free from CHF ${F.freeShip}. Pickup in all ${F.shops} shops.`,
    shipMethods: "Post, Mond-Express, delivery service Switzerland, local delivery, pickup",
    moreShop: "More information in the online shop", bestT: "Our bestsellers", allProducts: "All categories",
    newsT: "News from our bakery", more: "Find out more", read: "Read more",
    newsletterT: "Newsletter", newsletterP: "Seasonal news, offers and stories from the bakery.", subscribe: "Subscribe",
    emailLbl: "Email address", nlNote: "Prototype: subscribing leads to the existing newsletter form.",
    perks: (F) => [["Shipping", `from CHF ${F.shipFrom.toFixed(2)} · free from CHF ${F.freeShip}`], ["Pickup", `in ${F.shops} shops`], ["Apéro", "order by 3 p.m., ready the next day"], ["Gift card", "free with every order"]],
    footer: { products: "Products", shop: "Online shop", company: "Company", contact: "Contact", pay: "Payment terms", deliv: "Delivery terms", account: "My account", wish: "Wish list", impressum: "Legal notice", privacy: "Privacy", agb: "Terms", proposal: "Redesign proposal · content from confiserie.ch" },
    storesFilter: "Canton", all: "All", sunday: "Open on Sundays", cafe: "With café", storePage: "Opening hours & directions",
    found: (n) => `${n} shops`, noResults: "No results. Try another term.",
    resultsFor: (q, n) => `${n} results for “${q}”`, onlyHere: "A selection of products is shown. You'll find the full range in the online shop.",
    playVideo: "Play video"
  }
};

/* ---------- Company navigation ---------- */
window.CO_NAV = [
  ["ueber-uns", { de: "Über uns", en: "About us" }], ["geschichte", { de: "Geschichte", en: "History" }], ["marke", { de: "Die Marke", en: "The brand" }],
  ["einzigartigkeiten", { de: "Einzigartigkeiten", en: "Specialities" }], ["erlebnisse", { de: "Tasting & Events", en: "Tasting & events" }],
  ["nachhaltigkeit", { de: "Nachhaltigkeit", en: "Sustainability" }], ["stiftung", { de: "Bachmann-Stiftung", en: "Bachmann Foundation" }],
  ["kundenkarte", { de: "Kundenkarte", en: "Customer card" }], ["standorte", { de: "Standorte", en: "Locations" }], ["kontakt", { de: "Kontakt", en: "Contact" }]
];

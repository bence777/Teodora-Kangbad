export const SITE = {
  name: "Teodora Abel",
  claim: "Hangmeditáció és holisztikus relaxáció",
  city: "Mülheim an der Ruhr",
  phoneDisplay: "0174 7755331",
  phoneHref: "tel:+491747755331",
  phoneE164: "+491747755331",
  email: "teodora.abel1982@gmail.com",
  emailHref: "mailto:teodora.abel1982@gmail.com",
  address: ["Thomasstraße 25", "45473 Mülheim an der Ruhr"],
  street: "Thomasstraße 25",
  postalCode: "45473",
  hours: "Hangtálas alkalmak és időpont-egyeztetés · hétfő–szombat · 15:00–19:00",
  seoImage:
    "https://images.unsplash.com/photo-1738193225119-ff333c17ead7?auto=format&fit=crop&q=86&w=1600",
};

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1738193225119-ff333c17ead7?auto=format&fit=crop&q=86&w=1800",
  bowls: "https://images.unsplash.com/photo-1621789938983-a9543075f0bf?auto=format&fit=crop&q=86&w=1800",
  session: "https://images.unsplash.com/photo-1757066034484-3546c2d4c867?auto=format&fit=crop&q=86&w=1800",
  studio: "https://images.unsplash.com/photo-1761971975724-31001b4de0bf?auto=format&fit=crop&q=86&w=1800",
  certificate:
  "/cert.jpg"
  };

export const NAV = [
  { label: "Hangmeditáció", href: "/klangmeditation" },
  { label: "Szolgáltatások", href: "/angebote" },
  { label: "Kinek ajánlott?", href: "/fuer-wen" },
  { label: "Árak", href: "/preise" },
  { label: "Menete", href: "/ablauf" },
  { label: "Rólam", href: "/ueber-mich" },
];

export const SERVICES = [
  {
    id: "einzel",
    slug: "einzelsitzung-muelheim",
    title: "Hangmeditáció egyéni résztvevőknek",
    cardTitle: "Idő önmagadra",
    eyebrow: "Egyéni alkalom · 60 perc",
    tags: ["studio", "einzeln"],
    priceFrom: 70,
    duration: "60 perc",
    short: "Személyre szabott hangmeditáció a stúdióban – egy teljes óra csak neked, az aznapi állapotodhoz és ahhoz igazítva, ami most jólesik.",
    seoTitle: "Egyéni hangmeditáció Mülheimben",
    seoDescription: "Egyéni hangmeditáció Mülheim an der Ruhrban: 60 perc kristály- és tibeti hangtálakkal Teodora Abelnél. Ár: 70 €.",
    kicker: "Egyéni alkalom Mülheimben",
    heroTitle: "Egy óra, amikor senkinek nincs szüksége tőled semmire.",
    heroText: "Az egyéni alkalom teljesen rólad szól. Röviden átbeszéljük, hogyan érzed magad aznap, és mit szeretnél ettől az időtől. Utána kényelmesen elhelyezkedhetsz, hallgathatod a hangokat, és egyszerűen csak jelen lehetsz.",
    audience: "Neked szól, ha végre szeretnél egy kis időt csak magadra – különösen azokon a napokon, amikor a teendők, gondolatok vagy felelősségek alig hagynak teret egy nyugodt lélegzetvételre.",
    details: [
      ["Személyes előzetes beszélgetés", "Mielőtt elkezdjük, szánunk egy kis időt rád: hogyan érzed magad aznap, és mi esne most jól neked?"],
      ["Kristály és bronz", "A hangutazás a matt kristály hangtálakat hagyományos tibeti hangtálakkal kapcsolja össze."],
      ["Idő az utórezgésekre", "Az utolsó hangok után tudatosan hagyunk csendet, mielőtt lassan visszatérsz a hétköznapokba."],
    ],
    faq: [
      ["Tudnom kell meditálni?", "Nem. Semmilyen előzetes tapasztalat nem szükséges. Nem kell kikapcsolnod a gondolataidat, és semmilyen különleges technikát sem kell ismerned."],
      ["Mennyi ideig tart az egyéni alkalom?", "Az egyéni alkalomra 60 percet tervezünk."],
      ["Mennyibe kerül egy egyéni alkalom?", "Egy 60 perces egyéni alkalom 70 €. Emellett 3 és 5 alkalmas bérletek is elérhetők."],
    ],
  },
  {
    id: "paar",
    slug: "paarsitzung-muelheim",
    title: "Hangmeditáció pároknak",
    cardTitle: "Pároknak",
    eyebrow: "Páros alkalom · 60 perc",
    tags: ["studio", "gemeinsam"],
    priceFrom: 100,
    duration: "60 perc",
    short: "Közös kikapcsolódás a hétköznapokból – teendőlista, kötelező beszélgetés és teljesítési kényszer nélkül.",
    seoTitle: "Hangmeditáció pároknak Mülheimben",
    seoDescription: "Páros hangmeditáció Mülheim an der Ruhrban: 60 perc közös hangélmény kristály- és tibeti hangtálakkal. Ár: 100 €.",
    kicker: "Páros alkalom Mülheimben",
    heroTitle: "Együtt elcsendesedni anélkül, hogy bármit meg kellene oldanotok.",
    heroText: "A páros alkalom tudatosan ad időt nektek a teendőktől, szervezéstől és hétköznapi zajtól távol. Együtt élitek át a hangmeditációt, miközben mindketten megmaradhattok a saját belső teretekben.",
    audience: "Nektek szól, ha közösen szeretnétek szünetet tartani a szervezésben, a folyamatos működésben és a hétköznapi zajban. Semmit sem kell megbeszélnetek vagy megoldanotok – egyszerűen csak együtt lehettek. Ez az alkalom kikapcsolódás, nem párterápia.",
    details: [
      ["Közös keret", "Mindketten ugyanazt a hangutazást élitek át nyugodt, védett légkörben."],
      ["Nincs kötelező beszélgetés", "Semmit sem kell megbeszélnetek, megoldanotok vagy teljesítenetek. A közös kikapcsolódás áll a középpontban."],
      ["Személyre szabva", "A tempót, hangerőt és folyamatot a helyszínen úgy alakítjuk, hogy mindketten biztonságban és jól érezzétek magatokat."],
    ],
    faq: [
      ["A páros alkalom párterápia?", "Nem. Ez közös relaxációs idő, nem pszichoterápiás vagy tanácsadói kezelés."],
      ["Mennyi ideig tart egy páros alkalom?", "A páros alkalomra 60 percet tervezünk."],
      ["Mennyibe kerül egy páros alkalom?", "Egy 60 perces páros alkalom 100 €. Emellett 3 és 5 alkalmas bérletek is elérhetők."],
    ],
  },
  {
    id: "schwangerschaft",
    slug: "schwangerschaft-muelheim",
    title: "Prenatális hangmeditáció",
    cardTitle: "Várandósság",
    eyebrow: "A 2. trimesztertől · 45 perc",
    tags: ["studio", "vor-ort", "einzeln"],
    priceFrom: 70,
    duration: "45 perc",
    short: "Nyugodt, kíméletes keret várandós anyáknak a második trimesztertől – a stúdióban vagy személyes egyeztetés alapján.",
    seoTitle: "Hangmeditáció várandósság alatt Mülheimben",
    seoDescription: "Prenatális hangmeditáció Mülheim an der Ruhrban a 2. trimesztertől. 45 perc személyes hangélmény Teodora Abelnél, ár: 70 €.",
    kicker: "Prenatális hangmeditáció",
    heroTitle: "Nyugodt hangélmény neked – a második trimesztertől.",
    heroText: "A prenatális hangmeditáció a második trimesztertől különösen kíméletes kikapcsolódást kínál. A testhelyzetet, hangerőt és a menetet úgy igazítjuk, hogy kényelmesen és biztonságban érezhesd magad. Az első trimeszterben ezt a hangmeditációt nem kínálom.",
    audience: "Neked szól a második trimesztertől, ha a várandósság alatt szeretnél egy különösen kíméletes pillanatot csak magadnak és a babádnak. Egészségügyi sajátosságok vagy bizonytalanság esetén kérlek, előzetesen egyeztess orvossal.",
    details: [
      ["A 2. trimesztertől", "A hangmeditáció a második trimesztertől vehető igénybe; az első trimeszterben nem kínálom."],
      ["Kíméletes elhelyezkedés", "A testhelyzetet úgy választjuk meg, hogy kényelmesen feküdhess vagy pihenhess, és biztonságban érezd magad."],
      ["Akár nálad otthon", "Személyes egyeztetés után ehhez a szolgáltatáshoz házhoz is megyek. Az alkalom díján felül útiköltség merül fel, amelyet a távolságtól függően előre, átláthatóan egyeztetünk."],
    ],
    faq: [
      ["Mikortól vehető igénybe az alkalom?", "A prenatális hangmeditáció a 2. trimesztertől vehető igénybe."],
      ["Mennyi ideig tart az alkalom?", "A prenatális hangmeditációra 45 percet tervezünk."],
      ["Mennyibe kerül?", "Egy 45 perces alkalom 70 €. 3 és 5 alkalmas bérletek is elérhetők."],
    ],
  },
  {
    id: "mutter-kind",
    slug: "mutter-kind-muelheim",
    title: "Anya–gyermek hangmeditáció",
    cardTitle: "Anya és gyermek",
    eyebrow: "Anya–gyermek alkalom · 30–45 perc",
    tags: ["studio", "gemeinsam"],
    priceFrom: 80,
    duration: "30–45 perc",
    short: "Közös hangélmény teljesítési kényszer nélkül. A mozgás, nyugtalanság, szünet és közelség természetes része lehet az alkalomnak.",
    seoTitle: "Anya–gyermek hangmeditáció Mülheimben",
    seoDescription: "Anya–gyermek hangmeditáció Mülheimben: 30–45 perc közös hangélmény rugalmas, ítélkezésmentes keretben. Ár: 80 €.",
    kicker: "Anya és gyermek",
    heroTitle: "Együtt fellélegezni anélkül, hogy a gyermekednek „jól kellene viselkednie”.",
    heroText: "Az anya–gyermek alkalom lehet pontosan olyan mozgalmas, amilyenre szükségetek van. A gyermeked mozoghat, hangokat adhat ki, közelséget kereshet vagy szünetet tarthat. Nincs „helyes” viselkedés – együtt figyeljük meg, mi esik jól nektek.",
    audience: "Nektek szól, anyának és gyermeknek, ha együtt szeretnétek fellélegezni – akkor is, ha a nyugodt fekvés, a csend vagy a hosszabb koncentráció éppen egyáltalán nem illik a hétköznapjaitokhoz.",
    details: [
      ["Ítélkezésmentes keret", "A nyugtalanság vagy mozgás nem zavaró. Az alkalmat ahhoz igazítjuk, ami azon a napon számotokra jól működik."],
      ["Közös közelség", "A középpontban a nyugodt közös élmény áll, nem egy meghatározott állapot elérése."],
      ["30–45 perc", "Az időtartam tudatosan rövid marad, és ezen a kereten belül az aktuális helyzethez igazítható."],
    ],
    faq: [
      ["Felállhat közben a gyermekem?", "Igen. A mozgás, a szünetek és a hangok teljesen rendben vannak, és beépítjük őket az alkalom menetébe."],
      ["Mennyi ideig tart az alkalom?", "Az anya–gyermek alkalomra körülbelül 30–45 percet tervezünk."],
      ["Mennyibe kerül az alkalom?", "Egy anya–gyermek alkalom 80 €. 3 és 5 alkalmas bérletek is elérhetők."],
    ],
  },
  {
    id: "behinderung",
    slug: "menschen-mit-behinderung-muelheim",
    title: "Hangmeditáció gyermekeknek és fogyatékossággal élő embereknek",
    cardTitle: "Gyermekek és fogyatékossággal élők",
    eyebrow: "Egyéni alkalom · 30–45 perc",
    tags: ["studio", "vor-ort", "einzeln"],
    priceFrom: 40,
    duration: "30–45 perc",
    short: "Egyénileg igazított hangmeditáció különleges igényű gyermekeknek és felnőtteknek – a stúdióban vagy egyeztetés után otthon.",
    seoTitle: "Hangmeditáció fogyatékossággal élőknek Mülheimben",
    seoDescription: "Egyénileg igazított hangmeditáció fogyatékossággal élő gyermekeknek és felnőtteknek Mülheimben. 30–45 perc, egyeztetés után házhoz is. Ár: 40 €.",
    kicker: "Egyénileg igazítva",
    heroTitle: "Egy keret, amely az emberhez alkalmazkodik – nem fordítva.",
    heroText: "Gyógypedagógiai gondozóként szerzett sokéves tapasztalatom különösen meghatározza ezt a szolgáltatást. A tempó, hangerő, testhelyzet és folyamat mindig az előttem lévő emberhez igazodik. A mozgás, hangok vagy szünetek teljesen természetes részei lehetnek az alkalomnak.",
    audience: "Fogyatékossággal vagy különleges igényekkel élő gyermekeknek és felnőtteknek, többek között autizmus, ADHD, tanulási nehézségek vagy halmozott fogyatékosság esetén. Neked nem kell egy merev folyamathoz alkalmazkodnod – én igazítom a keretet az emberhez. A középpontban a nyugalom és jóllét áll, nem a terápia.",
    details: [
      ["Egyéni tempó", "Az alkalom lehet nyugodtabb, rövidebb, mozgalmasabb vagy több szünettel tagolt – attól függően, mi illik éppen hozzád."],
      ["Ismerős kísérő", "Előzetes egyeztetés alapján kísérő személy is bevonható az alkalomba."],
      ["Stúdió vagy házhoz látogatás", "Ha az ismerős környezetet részesíted előnyben, egyeztetés után nálad otthon is megtartható a hangmeditáció. A kiszállás útiköltséggel jár."],
    ],
    faq: [
      ["Kell mozdulatlanul feküdni?", "Nem. A mozgás vagy hangok nem jelentenek problémát. A folyamatot egyénileg igazítjuk."],
      ["Lehetséges házhoz látogatás?", "Igen. Személyes egyeztetés után házhoz is megyek. Az alkalom díján felül az utazás és üzemanyag költsége merül fel; a pontos összeget előre megbeszéljük."],
      ["Mennyibe kerül az alkalom?", "Egy 30–45 perces alkalom 40 €. Emellett 3 és 5 alkalmas bérletek is elérhetők."],
    ],
  },
  {
    id: "senioren",
    slug: "senioren-pflegeeinrichtungen-muelheim",
    title: "Hangokkal kísért relaxáció időseknek és gondozási intézményeknek",
    cardTitle: "Idősek és gondozási intézmények",
    eyebrow: "Egyéni kísérés · 30–45 perc",
    tags: ["vor-ort", "einzeln"],
    priceFrom: 50,
    duration: "30–45 perc",
    short: "Figyelmes, hangokkal kísért relaxáció időseknek és demenciával élőknek – igény szerint közvetlenül idősotthonokban és gondozási intézményekben.",
    seoTitle: "Hangmeditáció időseknek Mülheimben",
    seoDescription: "Hangokkal kísért relaxáció időseknek és demenciával élőknek Mülheimben és gondozási intézményekben: 30–45 perc egyéni kísérés, ár: 50 €.",
    kicker: "Idősek és gondozás",
    heroTitle: "Nyugodt kísérés ott, ahol az ismerős környezet különösen sokat számít.",
    heroText: "Idősek és demenciával élő emberek számára a hangokkal kísért alkalom közvetlenül a megszokott intézményi környezetben is megtartható. Az aznapi állapothoz, figyelemhez és jólléthez igazodunk – nyomás és elvárás nélkül.",
    audience: "Időseknek és demenciával élő embereknek, akiknek jót tesz az ismerős környezet, valamint hozzátartozóknak és gondozási intézményeknek, akik nyugodt, személyes helyszíni kísérést szeretnének. Csoportos alkalmakról szívesen egyeztetünk személyesen; a feltüntetett árak egyéni kísérésre vonatkoznak.",
    details: [
      ["Közvetlenül az intézményben", "Egyeztetés után az alkalom idősotthonokban és gondozási intézményekben is megtartható."],
      ["Az aznapi állapothoz igazítva", "Az időtartamot, a hangszerek közelségét és a hangerőt mindig az aktuális helyzethez igazítjuk."],
      ["Személyes egyéni kísérés", "Az egyéni kísérésre 30–45 percet tervezünk."],
    ],
    faq: [
      ["Intézménybe is kimész?", "Igen. Egyeztetés után közvetlenül idősotthonokba és gondozási intézményekbe is megyek."],
      ["Demencia esetén is lehetséges?", "Igen. A hangokkal kísért relaxáció demenciával élők számára is egyénileg és kíméletesen alakítható."],
      ["Mennyibe kerül az egyéni kísérés?", "Egy 30–45 perces egyéni kísérés 50 €. Emellett 3 és 5 alkalmas bérletek is elérhetők."],
    ],
  },
  {
    id: "hospiz",
    slug: "hospiz-palliativbegleitung-muelheim",
    title: "Hangokkal kísért relaxáció hospice- és palliatív ellátásban",
    cardTitle: "Hospice és palliatív ellátás",
    eyebrow: "Egyéni kísérés · 30–45 perc",
    tags: ["vor-ort", "einzeln"],
    priceFrom: 60,
    duration: "30–45 perc",
    short: "Nyugodt, méltóságteljes hangkísérés az élet utolsó szakaszában – mindig a hozzátartozókkal és az ápoló személyzettel egyeztetve.",
    seoTitle: "Hangokkal kísért hospice- és palliatív támogatás Mülheimben",
    seoDescription: "Figyelmes hangkísérés hospice- és palliatív ellátásban Mülheimben: 30–45 perc egyéni kísérés a hozzátartozókkal és ápoló személyzettel egyeztetve. Ár: 60 €.",
    kicker: "Hospice és palliatív ellátás",
    heroTitle: "Csendes kísérés, amikor nem a szavaknak kell a középpontban állniuk.",
    heroText: "Az élet utolsó szakaszában a kísérés lehet különösen halk és kíméletes. A hangkísérés a helyszínen történik, szoros egyeztetésben a hozzátartozókkal és az ápoló személyzettel.",
    audience: "Hospice- vagy palliatív ellátásban lévő embereknek, ha csendes, méltóságteljes kísérésre van igény. Mindent az aktuális helyzethez igazítunk – közösen a hozzátartozókkal és az ápoló személyzettel.",
    details: [
      ["Méltóságteljes keret", "A személy és az aktuális állapota határozza meg a kísérés tempóját, közelségét és időtartamát."],
      ["Helyszínen", "A hangkísérést közvetlenül az adott intézményben vagy a megfelelő helyszínen tartom."],
      ["Egyeztetve", "A hozzátartozókat és az ápoló személyzetet bevonjuk a szervezési egyeztetésbe."],
    ],
    faq: [
      ["Hol történik a kísérés?", "A hangkísérés helyben, a hospice- vagy palliatív ellátás területén történik."],
      ["Hogyan egyeztetjük az időpontot?", "Az időpontot nyugodtan, szoros egyeztetésben beszéljük meg a hozzátartozókkal és az ápoló személyzettel."],
      ["Mennyibe kerül a kísérés?", "Egy 30–45 perces egyéni kísérés 60 €. 3 és 5 alkalmas bérletek is elérhetők."],
    ],
  },
];

export const OFFERS = SERVICES;

export const PRICES = {
  einzel: [
    { label: "Egyéni alkalom", duration: "60 perc", price: 70 },
    { label: "3 alkalmas bérlet", duration: "60 perc / alkalom", price: 200, oldPrice: 210, discount: "5% kedvezmény" },
    { label: "5 alkalmas bérlet", duration: "60 perc / alkalom", price: 315, oldPrice: 350, discount: "10% kedvezmény" },
  ],
  paar: [
    { label: "Egy alkalom", duration: "60 perc", price: 100 },
    { label: "3 alkalmas bérlet", duration: "60 perc / alkalom", price: 285, oldPrice: 300, discount: "5% kedvezmény" },
    { label: "5 alkalmas bérlet", duration: "60 perc / alkalom", price: 450, oldPrice: 500, discount: "10% kedvezmény" },
  ],
  behinderung: [
    { label: "Egyéni alkalom", duration: "30–45 perc", price: 40 },
    { label: "3 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 115, oldPrice: 120, discount: "5% kedvezmény" },
    { label: "5 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 180, oldPrice: 200, discount: "10% kedvezmény" },
  ],
  "mutter-kind": [
    { label: "Egyéni alkalom", duration: "30–45 perc", price: 80 },
    { label: "3 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 230, oldPrice: 240, discount: "5% kedvezmény" },
    { label: "5 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 360, oldPrice: 400, discount: "10% kedvezmény" },
  ],
  schwangerschaft: [
    { label: "Egyéni alkalom", duration: "45 perc", price: 70 },
    { label: "3 alkalmas bérlet", duration: "45 perc / alkalom", price: 200, oldPrice: 210, discount: "5% kedvezmény" },
    { label: "5 alkalmas bérlet", duration: "45 perc / alkalom", price: 315, oldPrice: 350, discount: "10% kedvezmény" },
  ],
  senioren: [
    { label: "Egyéni kísérés", duration: "30–45 perc", price: 50 },
    { label: "3 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 140, oldPrice: 150, discount: "5% kedvezmény" },
    { label: "5 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 225, oldPrice: 250, discount: "10% kedvezmény" },
  ],
  hospiz: [
    { label: "Egyéni kísérés", duration: "30–45 perc", price: 60 },
    { label: "3 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 170, oldPrice: 180, discount: "5% kedvezmény" },
    { label: "5 alkalmas bérlet", duration: "30–45 perc / alkalom", price: 270, oldPrice: 300, discount: "10% kedvezmény" },
  ],
};

export function getServiceBySlug(slug) {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServiceById(id) {
  return SERVICES.find((service) => service.id === id);
}

export const PROCESS = [
  { no: "01", title: "Megérkezés és rövid beszélgetés", short: "Először egyszerűen megérkezel.", text: "Röviden egymásra hangolódunk: hogyan érzed magad ma, és mit szeretnél ettől az órától?" },
  { no: "02", title: "Finom ráhangolódás", short: "Légzőgyakorlat és meridiánok.", text: "Egy rövid légzőgyakorlat vagy a meridiánok – vagyis a hagyományos tanításokban leírt energetikai pályák – gyengéd kopogtatása segít, hogy a saját tempódban megérkezz a hétköznapokból ebbe a térbe." },
  { no: "03", title: "A hangfürdő", short: "Kristály találkozik a bronzzal.", text: "Melegen és kényelmesen fekszel. Kristály- és tibeti hangtálak töltik meg a teret; igény szerint pozitív megerősítések is kísérhetik a hangutazást." },
  { no: "04", title: "Utórezgések", short: "A csend is része az élménynek.", text: "Az utolsó hangok után tudatosan hagyunk időt arra, hogy az élmény csendben leülepedjen. Semmit sem kell tenned vagy megmagyaráznod." },
  { no: "05", title: "Lezárás és visszatérés", short: "Finoman visszaérkezel.", text: "Lágy Koshi-hangok és szavak kísérnek vissza. Utána vizet kapsz, és ha szeretnéd, röviden át is beszélhetjük az élményt." },
];

export const REVIEWS = [
  ["A stúdió szeretetteljesen és harmonikusan van berendezve. Az első beszélgetéstől a lezárásig végig nagyon jó kezekben éreztem magam. A hangok gyönyörűek, és sikerült magam mögött hagynom a hétköznapi stresszt.", "Melanie S."],
  ["A relaxáció még órákig velem maradt, és az alkalom utáni éjszakán végre újra igazán jól aludtam.", "Laura M."],
  ["Csodálatosan nyugodt légkör és gyönyörű hangok. Még órákkal az alkalom után is ellazultnak érzem magam.", "Katrin K."],
  ["A kedves hozzáállás miatt már az első perctől biztonságban éreztem magam. A pozitív megerősítések különösen jólestek.", "Stefan B."],
  ["Az édesanyámnál, az otthonban tartott alkalom csodálatos volt. Nagy empátiával és türelemmel igazodott az aznapi állapotához.", "Sarah B."],
  ["A gyermekünkkel együtt is biztonságban és jó kezekben éreztük magunkat. A professzionális, mégis barátságos hozzáállás bizalmat teremtett.", "Kristina & Elias"],
  ["A fiam otthoni kísérése során a ritmust teljesen egyénileg és figyelmesen igazította az igényeihez.", "Christina M."],
  ["Első alkalommal még nem tudtam igazán átadni magam neki. A második és harmadik alkalommal viszont teljesen el tudtam engedni magam.", "Verena T."],
  ["Természetesen nem old meg egyik pillanatról a másikra minden élethelyzetet. De a kellemes kísérés és a szép hangok után sokkal földeltebbnek éreztem magam.", "Michael P."],
  ["Kezdetben rendkívül szkeptikus voltam. Csodák nem történnek egyik napról a másikra, de az időpont után érezhetően alacsonyabb volt a stressz-szintem.", "Christian K."],
  ["Az alkalom közben hirtelen előjött néhány könny. Olyan finoman és érzékenyen kezelte a helyzetet, hogy utána megkönnyebbülést éreztem.", "Sandra M."],
  ["Van, amikor az alkalom után mélyen ellazulok, máskor egyszerűen tovább zakatol a fejem. Ami mindig megmarad, az az érzés, hogy ítélkezés nélkül jó kezekben vagyok.", "Jens B."],
  ["Az első pillanattól bizalommal teli, harmonikus légkör fogad. Teljesen egyénileg arra figyel, amire az embernek azon a napon szüksége van.", "Julia M."],
  ["Egyszerűen elképesztő hangok. Úgy éreztem magam, mintha egy kis kozmikus utazáson lennék, messze a hétköznapoktól.", "Patrick S."],
];

export const FAQS = [
  { category: "Időpont", q: "Mikor lehetséges hangtálas alkalom és időpont-egyeztetés?", a: "Hétfőtől szombatig 15:00 és 19:00 között. Napközben teljes munkaidőben gyógypedagógiai gondozóként dolgozom fogyatékossággal élő emberekkel, ezért a hangtálas alkalmakra és személyes időpont-egyeztetésre délután és kora este van lehetőség." },
  { category: "Felkészülés", q: "Mit kell magammal vinnem az alkalomra?", a: "Egy nagy törölköző elegendő alátétnek a matracra. Takaró, párna és nyugodt légkör már rendelkezésre áll." },
  { category: "Felkészülés", q: "Mit érdemes felvennem?", a: "A legjobb a kényelmes, otthonos és inkább meleg ruházat, amely sehol sem szorít. Meleg zokni is hasznos lehet." },
  { category: "Menet", q: "Hogyan zajlik egy hangtálas alkalom?", a: "Egy rövid előzetes beszélgetés és finom ráhangolódás után következik a hangfürdő. Ezután marad idő az utórezgésekre és a nyugodt lezárásra." },
  { category: "Menet", q: "Szükségem van meditációs tapasztalatra?", a: "Nem. Nem kell tudnod meditálni, és nem kell erőltetned a gondolati csendet sem. Egyszerűen feküdhetsz, hallgathatsz és megfigyelheted, amit érzel." },
  { category: "Menet", q: "Akkor is jöhetek, ha nehezen kapcsolok ki?", a: "Igen. Nem kell már eleve ellazultnak lenned ahhoz, hogy részt vegyél egy alkalmon. Nincs teljesítési kényszer és nincs előre meghatározott cél, amit el kell érned." },
  { category: "Különleges alkalmak", q: "Várandósság alatt mikortól ajánlott a hangmeditáció?", a: "A hangmeditáció a 2. trimesztertől vehető igénybe. Az első trimeszterben nem tartok hangfürdőt; ha bizonytalan vagy, kérlek előtte beszélj az orvosoddal." },
  { category: "Különleges alkalmak", q: "Hogyan zajlanak az alkalmak fogyatékossággal élő emberek számára?", a: "A tempót, hangerőt és a folyamatot egyénileg igazítom. A mozgás vagy hangadás az alkalom alatt teljesen rendben van." },
  { category: "Különleges alkalmak", q: "Lehet nyugtalan a gyermekem egy anya–gyermek alkalmon?", a: "Igen. Nincs rossz viselkedés. Ha a gyermeked fel szeretne állni, szünetre van szüksége vagy óvatosan megismerkedne a hangtálakkal, a folyamatot ennek megfelelően alakítjuk." },
  { category: "Helyszíni alkalmak", q: "Lehetséges házhoz látogatás?", a: "Igen. Személyes egyeztetés után bizonyos szolgáltatásokkal házhoz, illetve idősotthonokba, gondozási és hospice-intézményekbe is megyek. A kiszállásért külön útiköltséget számítok fel, mivel a távolságtól függően üzemanyag- és utazási költség merül fel. Az összeget mindig előre, átláthatóan egyeztetjük." },
  { category: "Helyszíni alkalmak", q: "Hogyan működik a hangkísérés intézményben vagy hospice-ban?", a: "A hangkísérés közvetlenül a helyszínen történik, és mindig az aktuális helyzethez igazodik. Hospice esetén mindent szorosan egyeztetünk a hozzátartozókkal és az ápoló személyzettel." },
  { category: "Biztonság", q: "Mire kell figyelni hallókészülék esetén?", a: "A hallókészülék az érzékenységtől és komfortérzettől függően viselhető vagy kivehető. A hangerőt egyénileg igazítom; fülzúgás vagy különösen érzékeny hallás esetén fokozott óvatosság indokolt." },
];

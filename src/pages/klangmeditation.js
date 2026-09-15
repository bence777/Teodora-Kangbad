import { useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice, Photo } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const instruments = {
  kristall: {
    label: "Kristálytálaim",
    title: "Hét rendkívül tiszta hangszín kvarckristályból.",
    intro: "A hét matt kristály hangtálam számomra egészen különleges: világosak, tiszták, szinte lebegőek, és lenyűgözően hosszú a lecsengésük. Mindegyik tálnak saját alaphangja van – együtt finom, sokrétegű hangvilágot alkotnak, amely különleges karaktert ad az alkalmaimnak.",
    paragraphs: [
      "A matt kristály hangtálak nagy tisztaságú kvarckristályból készülnek, amely természetesen előforduló ásványi nyersanyag. Ez a kristály hangtál-típus főként az 1980-as évektől terjedt el az Egyesült Államokban, és gépi eljárással készül.",
      "A hét tál a 4. oktávhoz tartozik, és 432 Hz-re van hangolva. A 432 Hz-et spirituális hangkoncepciókban gyakran különösen természetes vagy harmonikus hangolásként írják le; ezt nem tudományosan igazolt gyógyító frekvenciaként mutatom be. A hét alaphangot továbbá a hét fő csakrához társítják, és ebben a hagyományban az energiaáramlás egyensúlyának támogatásával hozzák kapcsolatba. Ezt a megfeleltetést a holisztikus keret részeként használom – nem orvosi diagnózisként vagy kezelésként.",
      "Megütéskor vagy finom körbedörzsöléskor csodálatosan tiszta, rezonáns és hosszan kitartó hangok születnek, jól érzékelhető rezgéssel. Szinte éteri hangzásuk betöltheti az egész teret, és sokáig tovább rezeghet a csendben. Pont ezt a tisztaságot és könnyedséget szeretem a kristálytálaimban – a hangmeditációim egyik központi elemei.",
    ],
    notes: ["7 darabos készlet", "Kvarckristály", "4. oktáv", "432 Hz", "Csakrákhoz rendelve", "tiszta és hosszan kitartó"],
  },
  tibet: {
    label: "Tibeti hangtálaim",
    title: "Kilenc kézzel készített hangtál, mindegyik saját karakterrel.",
    intro: "A kilenc hagyományos, Nepálból származó tibeti hangtálamat a mélységükért, melegségükért és gazdag felhangjaikért szeretem. Mindegyiken látszik a valódi kézi munka nyoma, és mind kissé másképp szól – együtt meleg, földközeli ellenpontot alkotnak a világos kristálytálaim mellett.",
    paragraphs: [
      "Egy 9 darabos, kézzel készített hangtálkészlettel dolgozom, amely a nepáli Katmandu-völgyből származik. A készletemhez tartozó adatok szerint a hagyományos ötvözet körülbelül 70%-ban bronzból áll; a fennmaradó nagyjából 30% cinkből, nikkelből, vasból, ezüstből és aranyból tevődik össze.",
      "A készítés során a fémeket körülbelül 1000 °C-ra hevítik és összeolvasztják. Lehűlés után először egy fémkorong jön létre. Ezt hagyományosan négy-öt kézműves kalapálja meghatározott ritmusban. A folyamat átlagosan körülbelül három órán át tart, mire a korongból lépésről lépésre tál formálódik.",
      "Hangzásuk mély, meleg, felhangokban gazdag és kivételesen hosszan kitartó. Éppen a kézzel készített tálak közötti apró különbségek teszik számomra ennyire élővé a karakterüket. Sokan földelőnek, testileg is érzékelhetőnek vagy akár „kozmikusnak” írják le a rezonanciát. Ezek személyes élmények lehetnek, de nem jelentenek orvosi hatásígéretet.",
    ],
    notes: ["9 darabos készlet", "Katmandu-völgy · Nepál", "kézzel készített", "bronzötvözet", "gazdag felhangok", "mély rezonancia"],
  },
};

const experiences = [
  {
    title: "Test és relaxáció",
    text: "Lehetséges élmény a mély testi nyugalom érzése, nyugodtabb légzés, lazább izomzat, valamint a feszülések vagy „blokkok” enyhébb érzékelése. Az eredeti holisztikus szemlélet említi továbbá a pulzust, vérnyomást, légzésszámot, keringést, a test saját gyógyulási folyamatait, a „méregtelenítést”, az immunrendszer stimulálását, valamint atomok, molekulák, sejtek, szövetek és szervek szintjén zajló folyamatokat is. Ezeket itt kifejezetten nem garantált, tudományosan bizonyított vagy általam orvosilag kezelt hatásként említem.",
  },
  {
    title: "Érzelmek és belső feszültség",
    text: "Vannak, akik a hangokat hasznosnak érzik abban, hogy tudatosabban észleljék az érzelmi feszültséget, stresszt vagy belső nyugtalanságot, és egy pillanatra elengedjék ezeket. A holisztikus megközelítésben gyakran szóba kerül az önbizalom, a hangulat és a saját érzésekhez való hozzáférés is. Az, hogy te mit élsz át, mindig egyéni.",
  },
  {
    title: "Gondolatok, fókusz és alvás",
    text: "A nyugodt hangkörnyezet megszakíthatja a visszatérő gondolatmeneteket, és szubjektíven több nyugalmat, kiegyensúlyozottságot, fókuszt, tisztább gondolatokat, jóllétet vagy kreatív nyitottságot adhat. Az emlékezetet, kreativitást és alvást is gyakran személyes tapasztalati területként említik. A depresszió, szorongásos zavarok és alvászavarok azonban orvosi, illetve pszichoterápiás témák, amelyeket a hangmeditációm nem kezel.",
  },
  {
    title: "Energetikai és spirituális",
    text: "Aki spirituális megközelítéssel érkezik, a hangokat az energiaáramlással, csakrákkal, tudatossággal, intuícióval vagy a saját tudatalattival végzett munkaként is értelmezheti. Az olyan fogalmak, mint a saját lényegünkhöz, a szellemhez vagy az univerzumhoz való kapcsolódás, személyes spirituális értelmezések – nem orvosi hatásállítások.",
  },
];

const brainWaves = [
  ["Gamma", "Nagyon gyors aktivitás; gyakran intenzív információfeldolgozással hozzák kapcsolatba."],
  ["Beta", "Jellemző az éber gondolkodásra, figyelemre és aktív hétköznapi információfeldolgozásra."],
  ["Alpha", "Gyakran a nyugodt éberséggel és kiegyensúlyozottabb állapottal hozzák összefüggésbe."],
  ["Theta", "Álmosság, mély relaxáció vagy meditatív állapotok során jelenhet meg."],
  ["Delta", "Elsősorban a mély, álom nélküli alváshoz kapcsolódik."],
];

export default function Klangmeditation() {
  const [active, setActive] = useState("kristall");
  const item = instruments[active];
  const schemas = [localBusinessSchema(), breadcrumbSchema([{ name: "Főoldal", path: "/" }, { name: "Hangmeditáció", path: "/klangmeditation" }])];
  return (
    <>
      <Seo title="Hangmeditáció Mülheimben kristály- és tibeti hangtálakkal" description="Hangmeditáció Mülheim an der Ruhrban 7 kristály hangtállal és 9 kézzel készített tibeti hangtállal. Ismerd meg a tálakat, a menetet, a lehetséges élményeket, szolgáltatásokat és árakat." path="/klangmeditation" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Hangmeditáció Mülheimben" title="Nem kell elcsendesedned. Először elég csak hallgatnod." text="Nem kell tudnod meditálni, és nem kell egy gombnyomásra kikapcsolnod a gondolataidat. Egyszerűen helyezkedj el kényelmesen, hallgasd a hangokat, és egy ideig ne kelljen semmit teljesítened." image={IMAGES.bowls} imageAlt="Kristály- és tibeti hangtálak mülheimi hangmeditációhoz" tone="dark">
          <Flex mt={6} gap={3} wrap="wrap"><Action href="/angebote" light>Szolgáltatások megtekintése</Action><Action href="/preise" light secondary>Árak</Action></Flex>
        </PageHero>

        <Section kicker="Mi a hangmeditáció?" title="A hangfürdő nem vízfürdő – hanem kikapcsolódás hangokkal, rezonanciával és csenddel." intro="Az alkalom a hangtálaimat, kényelmes elhelyezkedést, egy rövid légzőgyakorlatot vagy a meridiánok gyengéd kopogtatását, csendet és személyes kísérést kapcsolja össze.">
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={7} maxW="920px">
            <Text color="#6C5438" fontSize="16px" lineHeight="1.85">Kényelmesen fekszel egy meleg matracon, gondosan elhelyezlek és betakarlak, miközben hallgatod a tálak különböző hangszíneit. Kérésre finom pozitív megerősítések is részei lehetnek a hangutazásnak.</Text>
            <Text color={C.muted} fontSize="15px" lineHeight="1.85">Semmit sem kell elérni. A gondolatok jelen lehetnek, a nyugalom megszülethet – és ha egy adott napon kevésbé mély, az is teljesen rendben van. A hangfürdő után tudatosan hagyunk időt az utórezgésekre.</Text>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.paper} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }} border="1px solid" borderColor={C.line}>
            <Grid templateColumns={{ base: "1fr", lg: ".86fr 1.14fr" }} gap={{ base: 9, lg: 14 }} alignItems="start">
              <Box>
                <Kicker>A hangtálaim</Kicker>
                <Display mt={5}>A hangtálaim ennek a különleges hangvilágnak a szívét jelentik.</Display>
                <Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8">A matt kristály hangtálaim ragyogó tisztaságát a kézzel készített tibeti hangtálaim meleg mélységével kapcsolom össze. Mindkét készletnek teljesen saját karaktere van – számomra éppen ez a találkozás teszi különlegessé a hangteret.</Text>
                <Flex mt={7} gap={2} wrap="wrap">
                  {Object.entries(instruments).map(([key, value]) => (
                    <Button key={key} onClick={() => setActive(key)} h="42px" px={5} rounded="14px" bg={active === key ? C.mossDark : C.sand} color={active === key ? "white" : C.ink} border="1px solid" borderColor={active === key ? C.mossDark : C.goldSoft} fontSize="12px" fontWeight="760">{value.label}</Button>
                  ))}
                </Flex>
              </Box>
              <Box bg={active === "kristall" ? C.mist : C.sand} rounded="30px" p={{base:6,md:7}} border="1px solid" borderColor={active === "kristall" ? C.line : C.goldSoft}>
                <Kicker>{item.label}</Kicker>
                <Heading mt={4} fontSize={{ base: "27px", md: "34px" }} lineHeight="1.08" letterSpacing="-.035em" fontWeight="560">{item.title}</Heading>
                <Text mt={4} color={C.muted} fontSize="14px" lineHeight="1.8">{item.intro}</Text>
                <Box mt={6} display="grid" gap={4}>{item.paragraphs.map((paragraph, index)=><Box key={index} pt={index===0?0:4} borderTop={index===0?"0":"1px solid"} borderColor={C.line}><Text color={C.muted} fontSize="13px" lineHeight="1.8">{paragraph}</Text></Box>)}</Box>
                <Flex mt={6} gap={2} wrap="wrap">{item.notes.map((n) => <Box key={n} px={3.5} py={2} rounded="999px" bg={C.paper} color={C.ink} border="1px solid" borderColor={C.line} fontSize="11px" fontWeight="700">{n}</Box>)}</Flex>
              </Box>
            </Grid>
          </Box>
        </Container>

        <Section kicker="Miért mindkettő?" title="Világos tisztaság találkozik mély, meleg rezonanciával." intro="A kristály- és tibeti hangtálaim együtt sokrétegű, körülölelő hangszőnyeget alkotnak: felül tiszta, éteri és lebegő, alatta mélyebb, felhangokban gazdagabb és földközelibb – tudatos csendekkel közöttük. Közben a gondolatok lelassulhatnak, a testi feszültség pedig szubjektíven enyhébbnek érződhet, anélkül hogy meghatározott hatást ígérnék.">
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[ ["01","Kristály", "Tiszta, világos és hosszan lecsengő hangok finom, éteri réteget adnak a hangtérnek."], ["02","Tibeti tálak", "A mélyebb alaphangok és gazdag felhangok melegebb, testileg gyakran erősebben érzékelhető rezonanciával egészítik ki a hangképet."], ["03","Csend", "A szünetek is a hangmeditáció részei. Időt adnak arra, hogy érzékelj, és hagyd az utolsó hangokat nyugodtan tovább rezegni."] ].map(([no,title,text]) => <Box key={no} bg={no==="02"?C.sand:C.paper} rounded="24px" p={6} border="1px solid" borderColor={no==="02"?C.goldSoft:C.line}><Text color={C.gold} fontSize="10px" fontWeight="800">{no}</Text><Heading mt={5} fontSize="20px" letterSpacing="-.03em" fontWeight="650">{title}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{text}</Text></Box>)}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.slate} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }} border="1px solid" borderColor={C.goldSoft}>
            <Grid templateColumns={{ base: "1fr", lg: ".75fr 1.25fr" }} gap={{ base: 8, lg: 14 }}>
              <Box>
                <Kicker>Lehetséges élmények</Kicker>
                <Display mt={5}>Mit jelenthetnek számodra a hangok – gyógyulási ígéret nélkül.</Display>
                <Text mt={5} color={C.muted} fontSize="13px" lineHeight="1.85">A hangmeditációt mindenki másképp éli meg. Az alábbi pontok a holisztikus megközelítésem testi, érzelmi, mentális és spirituális témáit foglalják össze. Ezek nem garanciák és nem orvosilag igazolt hatások.</Text>
              </Box>
              <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={3}>
                {experiences.map((entry, index)=><Box key={entry.title} bg={index===3?C.mist:C.paper} rounded="22px" p={5} border="1px solid" borderColor={C.line}><Text fontSize="10px" fontWeight="800" letterSpacing=".1em" textTransform="uppercase" color={index===3?C.moss:C.gold}>{String(index+1).padStart(2,"0")}</Text><Heading mt={3} fontSize="17px" fontWeight="700">{entry.title}</Heading><Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.8">{entry.text}</Text></Box>)}
              </Grid>
            </Grid>
            <Notice mt={6}><strong>Fontos:</strong> A hangmeditációm relaxációs szolgáltatás, nem orvosi, pszichoterápiás vagy természetgyógyászati kezelés. Ha neked és a kezelő szakembereidnek is megfelelő, kiegészítőként használható kezelés mellett, de soha nem helyette. Nem állítok fel diagnózist, nem kezelek betegségeket, és nem teszek gyógyulásra vonatkozó ígéretet.</Notice>
          </Box>
        </Container>

        <Section kicker="Idegrendszer és agyhullámok" title="Mi áll a nyugalom és figyelem mögött – érthetően elmagyarázva." intro="A szimpatikus és paraszimpatikus idegrendszer, valamint a gamma-, béta-, alfa-, théta- és delta-hullámok fogalma gyakran felmerül meditáció kapcsán. Itt érthetően helyezem őket kontextusba – nem gyógyulási vagy hatásígéretként.">
          <Grid templateColumns={{ base: "1fr", lg: ".78fr 1.22fr" }} gap={4} alignItems="stretch">
            <Box bg={C.sand} rounded="24px" p={{ base: 5, md: 6 }} border="1px solid" borderColor={C.goldSoft}>
              <Kicker>Autonóm idegrendszer</Kicker>
              <Heading mt={4} fontSize={{ base: "20px", md: "22px" }} fontWeight="650">Az aktiváció és a pihenés egyaránt természetes része a működésünknek.</Heading>
              <Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.8">Leegyszerűsítve a szimpatikus idegrendszert az aktivációval és stresszreakcióval, a paraszimpatikust a nyugalommal és regenerációval szokás összekapcsolni. Védett környezet, lassú légzés és kevés külső elvárás támogathatja a relaxációt. Ugyanakkor nem ígérem, hogy a hangtálak célzottan csökkentik a pulzust vagy vérnyomást, illetve idegrendszeri betegségeket kezelnek.</Text>
            </Box>

            <Box>
              <Box className="wave-accordion" display={{ base: "none", lg: "flex" }}>
                {brainWaves.map(([name, text]) => (
                  <Flex
                    key={name}
                    className="brain-wave-card"
                    tabIndex={0}
                    bg={C.paper}
                    rounded="20px"
                    p={4}
                    border="1px solid"
                    borderColor={C.line}
                    direction="column"
                    justify="space-between"
                    cursor="default"
                    outline="none"
                    _focusVisible={{ borderColor: C.gold, boxShadow: `0 0 0 2px ${C.goldSoft}` }}
                  >
                    <Box>
                      <Flex align="center" justify="space-between" gap={3}>
                        <Text color={C.gold} fontSize="10px" fontWeight="800" letterSpacing=".09em">{name.toUpperCase()}</Text>
                        <Text className="brain-wave-plus" color={C.moss} fontSize="18px" lineHeight="1">+</Text>
                      </Flex>
                      <Text className="brain-wave-copy" mt={5} color={C.muted} fontSize="12px" lineHeight="1.75">{text}</Text>
                    </Box>
                    <Text color={C.muted} fontSize="10px" lineHeight="1.4">Fedezd fel egérrel</Text>
                  </Flex>
                ))}
              </Box>

              <Grid display={{ base: "grid", lg: "none" }} templateColumns={{ base: "1fr", sm: "1fr 1fr" }} gap={2}>
                {brainWaves.map(([name, text]) => (
                  <Box key={name} bg={C.paper} rounded="20px" p={4} border="1px solid" borderColor={C.line}>
                    <Text color={C.gold} fontSize="10px" fontWeight="800" letterSpacing=".08em">{name.toUpperCase()}</Text>
                    <Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.7">{text}</Text>
                  </Box>
                ))}
              </Grid>
            </Box>
          </Grid>
          <Notice mt={5}>Bár a hangmeditáció szubjektíven nagyon mélyen relaxálónak élhető meg, nem ígérem, hogy a hangtálak célzottan egyik agyhullám-tartományból a másikba „viszik” az agyat, mélyalvási állapotot hoznak létre vagy orvosi értelemben vett regenerációt idéznek elő. A hangmeditáció nem orvosi kezelés, és nem helyettesíti azt.</Notice>
        </Section>

        <Box py={{ base: 12, md: 16 }}><Container maxW="1400px" px={{ base: 3, md: 5 }}><Grid templateColumns={{ base: "1fr", lg: "1.15fr .85fr" }} gap={4}><Photo src={IMAGES.session} alt="Előkészített hangtálak egy személyes alkalomhoz" height={{ base: "390px", md: "540px" }} /><Flex bg={C.paper} rounded="32px" p={{ base: 6, md: 8 }} direction="column" justify="space-between" border="1px solid" borderColor={C.line}><Kicker>A te alkalmad</Kicker><Box><Heading fontSize={{ base: "29px", md: "38px" }} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Az egyéni alkalomtól a helyszíni kísérésig.</Heading><Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8">Egyéni résztvevőknek, pároknak, anya és gyermek számára, a második trimesztertől várandósoknak, valamint különleges élethelyzetekre külön-külön kialakított keret érhető el – saját részletes oldallal és átlátható árakkal.</Text><Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">Házhoz látogatás esetén az alkalom díján felül utazási és üzemanyagköltség merül fel. Ennek összege a távolságtól függ, és mindig egyértelműen, előre egyeztetjük.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href="/angebote">Összes szolgáltatás</Action><Action href="/preise" secondary>Árak megtekintése</Action></Flex></Box></Flex></Grid></Container></Box>

        <Section kicker="Biztonság" title="A relaxáció támogathat. Az orvosi kezelést nem helyettesíti." intro="Ha egészségügyi vagy pszichés témák is érintettek, a hangmeditáció legfeljebb kiegészítő szerepet tölthet be – szükséges szakellátás helyett soha." compact>
          <Flex gap={3} wrap="wrap"><Action href="/fuer-wen" secondary>Mikor fontos az óvatosság?</Action><Action href={SITE.phoneHref}>Személyes egyeztetés</Action></Flex>
        </Section>
      </SiteShell>
    </>
  );
}

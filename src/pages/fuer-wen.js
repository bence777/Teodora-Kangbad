import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const groups = [
  ["Idő önmagadra", "Ha egyszerűen túl sok minden van a mindennapokban", "Ha a teendők, az állandó elérhetőség és a gondolatok alig hagynak szünetet, ez az idő csak a tiéd lehet. Nem kell már nyugodtan érkezned – itt kezdhetsz lassan megpihenni."],
  ["Közösen", "Pároknak", "Néha jó együtt tartani egy olyan szünetet, amikor semmit sem kell megszervezni, tisztázni vagy teljesíteni. Együtt érkezhettek meg, miközben mindketten megmaradhattok önmagatoknál."],
  ["Közelség", "Anyának és gyermeknek", "Szeretetteljes, ítélkezésmentes tér mindkettőtöknek. Mozgás, nyugtalanság, közelség, hangok vagy egy szünet is része lehet, ha éppen erre van szükségetek."],
  ["Várandósság", "Várandós anyáknak a 2. trimesztertől", "A második trimesztertől különösen kíméletes keretet tudok biztosítani kényelmes elhelyezkedéssel, igazított hangerővel és sok idővel a fellélegzésre."],
  ["Egyénileg", "Gyermekeknek és fogyatékossággal élő felnőtteknek", "Nem az embernek kell az alkalomhoz alkalmazkodnia, hanem az alkalomnak az emberhez. A tempó, hangerő, testhelyzet és szünetek annyira egyéniek lehetnek, amennyire éppen jólesik."],
  ["Ismerős környezet", "Időseknek és demenciával élőknek", "Ha az ismerős hely biztonságot ad, egyeztetés után közvetlenül idősotthonokba és gondozási intézményekbe is megyek. Teljesen az aznapi állapothoz, figyelemhez és jólléthez igazodunk."],
  ["Nehéz időszakok", "Megterhelő élethelyzetben lévőknek", "Amikor sok minden nehéz, jóleshet egy védett pillanat elvárások nélkül. Semmit sem kell megmagyaráznod vagy megoldanod. Fontos: a hangmeditáció ilyenkor a relaxációt kíséri, nem terápia."],
  ["Csendes kísérés", "Hospice- és palliatív ellátásban", "Az élet utolsó szakaszában a kísérés lehet különösen csendes, méltóságteljes és kíméletes. Az időpontokat mindig az aktuális helyzethez igazítva, a hozzátartozókkal és az ápoló személyzettel közösen egyeztetjük."],
];

const cautions = [
  ["1. trimeszter", "Az első trimeszterben nem tartok hangfürdőt. A 2. trimesztertől szeretettel várlak; bizonytalanság esetén kérlek, előzetesen egyeztess orvossal."],
  ["Epilepszia", "Epilepszia vagy epilepsziás hajlam esetén az időpont előtt orvossal érdemes tisztázni, hogy a hang- és rezgéshatások megfelelőek-e számodra."],
  ["Akut pszichés krízis", "Akut pszichózis, kezeletlen skizofrénia, súlyos téveszmék vagy akut pszichés krízis esetén előzetes szakmai egyeztetés nélkül nem tartok hangmeditációt."],
  ["Friss műtét, nyílt seb vagy trombózis", "Nagyon friss beavatkozás vagy akut érrendszeri betegség esetén először hagyni kell a testet nyugodtan gyógyulni. Időpont előtt kérj orvosi tanácsot."],
  ["Szívritmus-szabályozó és elektronikus implantátumok", "Szívritmus-szabályozó vagy más elektronikus implantátum esetén elővigyázatosságból nem tartok hangmeditációt."],
  ["Hallókészülék, fülzúgás és érzékeny hallás", "A hallókészülék az érzékenységtől függően viselhető vagy kivehető. A hangerőt egyénileg igazítom. Fülzúgás vagy nagyon érzékeny hallás esetén előre, nyugodtan átbeszéljük, mi érezhető biztonságosnak és kellemesnek."],
];

export default function FuerWen() {
  const schemas = [localBusinessSchema(), breadcrumbSchema([{ name: "Főoldal", path: "/" }, { name: "Kinek ajánlott", path: "/fuer-wen" }])];
  return (
    <>
      <Seo title="Kinek ajánlott a hangmeditáció?" description="Elfoglalt embereknek, pároknak, anya és gyermek számára, fogyatékossággal élőknek, időseknek és más élethelyzetekben – jól látható tájékoztatással arról is, mikor nem ajánlott, vagy csak egyeztetés után javasolt a hangmeditáció." path="/fuer-wen" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Kinek ajánlott?" title="Nem kell semmilyen kategóriába beleférned ahhoz, hogy adj magadnak egy kis pihenőt." text="Lehet, hogy egyszerűen csak egy olyan pillanatra vágysz, amikor senki nem vár el tőled semmit. Lehet, hogy magadnak, párként, a gyermekednek vagy egy hozzád közel álló embernek keresel megfelelő keretet. Itt nyugodtan megnézheted, mi érződik igazán megfelelőnek." image={IMAGES.hero} imageAlt="Hangtál nyugodt, világos környezetben">
          <Flex mt={6} gap={3} wrap="wrap"><Action href="#orientierung">Kinek lehet megfelelő</Action><Action href="#vorsicht" secondary>Mikor érdemes előre egyeztetni?</Action></Flex>
        </PageHero>

        <Box id="orientierung" scrollMarginTop="110px">
          <Section kicker="Neked szól" title="Talán magadra ismersz valamelyik helyzetben." intro="Minden élethelyzet más. Ezért ezek a példák nem merev kategóriák, inkább szeretetteljes támpontok. Ha bizonytalan vagy, hívj bátran – együtt megnézzük, melyik keret illik hozzád.">
            <Grid templateColumns={{ base:"1fr",md:"1fr 1fr" }} gap={3}>{groups.map(([tag,title,text],i)=><Box key={title} bg={i===3||i===6?C.sand:i===4?C.mist:C.paper} rounded="24px" p={6} border="1px solid" borderColor={i===3||i===6?C.goldSoft:C.line}><Text fontSize="10px" fontWeight="800" textTransform="uppercase" letterSpacing=".12em" color={i===3||i===6?C.gold:C.moss}>{tag}</Text><Heading mt={4} fontSize="20px" letterSpacing="-.03em" fontWeight="650">{title}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.8">{text}</Text></Box>)}</Grid>
          </Section>
        </Box>

        <Box id="vorsicht" scrollMarginTop="110px" py={{base:4,md:6}}>
          <Container maxW="1400px" px={{base:3,md:5}}>
            <Box bg={C.sand} rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}} border="1px solid" borderColor={C.goldSoft}>
              <Grid templateColumns={{base:"1fr",lg:".72fr 1.28fr"}} gap={{base:8,lg:12}} alignItems="start">
                <Box>
                  <Kicker>Kérlek, ezt vedd figyelembe az időpont előtt</Kicker>
                  <Display mt={5}>Mikor nem megfelelő a hangmeditáció, vagy mikor szükséges előzetes egyeztetés.</Display>
                  <Text mt={5} color={C.muted} fontSize="13px" lineHeight="1.85" maxW="530px">Fontos számomra, hogy ne csak jól, hanem biztonságban is érezd magad. Ezért ezeket a tudnivalókat tudatosan nyíltan és jól láthatóan tüntetem fel, nem az apró betűs részben.</Text>
                  <Notice mt={6}>Ezek a tudnivalók nem helyettesítik az orvosi véleményt. Ha betegség, implantátum, várandósság vagy akut panasz érintett, a kezelőorvos vagy más megfelelő egészségügyi szakember tudja elvégezni a szükséges orvosi mérlegelést.</Notice>
                </Box>
                <Grid templateColumns={{base:"1fr",md:"1fr 1fr"}} gap={3}>{cautions.map(([title,text])=><Box key={title} p={5} rounded="20px" bg={C.paper} border="1px solid" borderColor={C.line}><Text fontSize="10px" fontWeight="800" textTransform="uppercase" letterSpacing=".1em" color={C.gold}>Jó tudni</Text><Heading mt={3} fontSize="16px" lineHeight="1.35" fontWeight="700">{title}</Heading><Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.75">{text}</Text></Box>)}</Grid>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section kicker="Egyértelmű határ" title="A hangmeditáció támogathatja a relaxációt – de nem orvosi kezelés." compact>
          <Grid templateColumns={{base:"1fr",md:"repeat(3,1fr)"}} gap={3}>{[["Nincs diagnózis","Nem állítok fel orvosi vagy pszichoterápiás diagnózist."],["Nincs gyógyulási ígéret","Nem ígérek gyógyulást, és nem garantálok meghatározott testi vagy pszichés hatást."],["Kiegészítő, nem helyettesítő","A hangmeditáció kiegészítheti a személyes relaxációs rutinodat, de soha nem helyettesíti az orvosi, pszichoterápiás, természetgyógyászati vagy gyógyszeres kezelést."]].map(([t,x])=><Box key={t} borderTop="1px solid" borderColor={C.line} pt={5}><Heading fontSize="17px" fontWeight="700">{t}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{x}</Text></Box>)}</Grid>
          <Flex mt={7} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>Személyes egyeztetés</Action><Action href="/faq" secondary>GYIK megtekintése</Action></Flex>
        </Section>
      </SiteShell>
    </>
  );
}

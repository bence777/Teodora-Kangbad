import { useMemo, useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SERVICES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const filters = [
  ["alle", "Összes"], ["studio", "A stúdióban"], ["vor-ort", "Helyszínen"], ["gemeinsam", "Közösen"], ["einzeln", "Egyénileg"],
];

export default function Szolgáltatások() {
  const [filter, setFilter] = useState("alle");
  const visible = useMemo(() => filter === "alle" ? SERVICES : SERVICES.filter((item) => item.tags.includes(filter)), [filter]);
  const schemas = [
    localBusinessSchema(),
    breadcrumbSchema([{ name: "Főoldal", path: "/" }, { name: "Szolgáltatások", path: "/angebote" }]),
  ];

  return (
    <>
      <Seo title="Hangmeditációs szolgáltatások Mülheimben" description="Hangmeditáció Mülheimben egyéni résztvevőknek, pároknak, anya és gyermek számára, várandósság alatt, fogyatékossággal élőknek, időseknek, valamint hospice- és palliatív kísérésként." path="/angebote" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Szolgáltatások" title="A keret alkalmazkodik az emberhez – nem fordítva." text="Akár egyedül, párban, a gyermekeddel vagy egyeztetés után helyszínen: megtaláljuk azt a keretet, amely illik a helyzetedhez. Az árakat és a menetet előre, nyugodtan át tudod nézni." image={IMAGES.session} imageAlt="Előkészített hangtálak egy mülheimi hangmeditációhoz" />

        <Box py={{ base: 12, md: 16 }}><Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.paper} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }}>
            <Grid templateColumns={{ base: "1fr", lg: "270px 1fr" }} gap={{ base: 8, lg: 12 }}>
              <Box><Kicker>Találd meg a hozzád illő keretet</Kicker><Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">A szolgáltatásokat helyszín vagy a kísérés típusa szerint szűrheted, és nyugodtan megnézheted, mi tűnik számodra megfelelőnek.</Text><Action href="/preise" secondary mt={6}>Teljes árlista</Action></Box>
              <Box>
                <Flex gap={2} wrap="wrap" mb={7}>{filters.map(([key,lettőlel]) => <Button key={key} onClick={() => setFilter(key)} h="42px" px={4.5} rounded="14px" bg={filter===key?C.ink:C.bg} color={filter===key?"white":C.ink} border="1px solid" borderColor={filter===key?C.ink:C.line} fontSize="12px" fontWeight="760">{lettőlel}</Button>)}</Flex>
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={3}>
                  {visible.map((item,index) => (
                    <Flex key={item.id} bg={index % 3 === 1 ? C.mist : C.bg} rounded="24px" p={6} direction="column" minH="290px" justify="space-between">
                      <Box>
                        <Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color={C.muted}>{item.eyebrow}</Text>
                        <Heading mt={4} fontSize="23px" letterSpacing="-.035em" fontWeight="620">{item.cardTitle}</Heading>
                        <Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">{item.short}</Text>
                      </Box>
                      <Flex mt={7} justify="space-between" align="end" gap={4}>
                        <Box><Text fontSize="10px" color={C.muted}>ettől</Text><Text mt={1} fontSize="24px" fontWeight="700" letterSpacing="-.04em">{item.priceFrom} €</Text></Box>
                        <Action href={`/klangmeditation/${item.slug}`} secondary minH="42px" px={4}>Részletek</Action>
                      </Flex>
                    </Flex>
                  ))}
                </Grid>
              </Box>
            </Grid>
          </Box>
        </Container></Box>

        <Section kicker="Személyes egyeztetés" title="Annyira egyéni, mint maga az ember." intro="A hangerő, a tempó és a folyamat az aznapi állapotodhoz és helyzetedhez igazodhat – különösen gyermekek, fogyatékossággal élők, idősek és palliatív kísérés esetén.">
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[ ["Aktuális állapot", "Ami ma jól működik, a következő alkalommal lehet más."], ["Igények", "Ami fontos neked, azt előre nyugodtan átbeszéljük, hogy biztonságban és jó kezekben érezd magad."], ["Helyszín", "Ha nehéz eljutnod a stúdióba, bizonyos szolgáltatásokkal egyeztetés után hozzád is elmegyek."] ].map(([t,x]) => <Box key={t} borderTop="1px solid" borderColor={C.line} pt={5}><Heading fontSize="17px" fontWeight="700">{t}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{x}</Text></Box>)}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base:3,md:5 }}><Box bg={C.mossDark} color="white" rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"1fr .8fr"}} gap={{base:8,lg:14}} alignItems="end"><Box><Kicker light>Időpont-egyeztetés</Kicker><Display light mt={5}>Legszívesebben személyesen, telefonon.</Display></Box><Box><Text color="rgba(255,255,255,.68)" fontSize="14px" lineHeight="1.8">Telefonon egyszerűen át tudjuk beszélni, mire vágysz, és melyik szolgáltatás illik hozzád. Hangtálas alkalmakra és személyes időpont-egyeztetésre hétfőtől szombatig 15:00 és 19:00 között van lehetőség. Napközben teljes munkaidőben gyógypedagógiai gondozóként dolgozom.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref} light>{SITE.phoneDisplay}</Action><Action href="/preise" light secondary>Árak megtekintése</Action></Flex></Box></Grid></Box></Container>

        <Section kicker="Fontos tudnivaló" title="Néha fontos egy rövid előzetes egyeztetés." compact>
          <Notice>Különösen epilepszia, akut pszichés krízis, friss műtét, nyílt seb, trombózis, szívritmus-szettőlályozó vagy más elektronikus implantátum, valamint nagyon érzékeny hallás vagy fülzúgás esetén indokolt az óvatosság vagy szakemberrel történő egyeztetés. Várandósság alatt a szolgáltatás csak a 2. trimesztertől vehető igénybe.</Notice>
          <Action href="/fuer-wen" secondary mt={6}>Részletes tudnivalók</Action>
        </Section>
      </SiteShell>
    </>
  );
}

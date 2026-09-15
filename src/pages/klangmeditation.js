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
    label: "Kristall",
    title: "Klare, lange und sphärische Töne.",
    text: "Die gefrosteten Kristallklangschalen werden aus Quarzkristall gefertigt. Teodora arbeitet mit einem Set aus sieben Schalen. Das verwendete Set ist laut ihrer Beschreibung auf 432 Hz gestimmt; daraus wird bewusst kein medizinischer oder naturwissenschaftlicher Wirkungsnachweis abgeleitet.",
    notes: ["7er-Set", "Quarzkristall", "432-Hz-Stimmung", "helle Resonanz"],
  },
  tibet: {
    label: "Tibetische Schalen",
    title: "Tiefere Resonanzen mit vielen Obertönen.",
    text: "Die traditionellen Metallschalen werden in der bereitgestellten Beschreibung als handgefertigt im Kathmandutal bezeichnet. Teodora nutzt ein 9er-Set. Ihr Klangbild ist tiefer und obertonreicher als das der Kristallschalen.",
    notes: ["9er-Set", "Kathmandutal", "handgefertigt", "tiefe Obertöne"],
  },
};

export default function Klangmeditation() {
  const [active, setActive] = useState("kristall");
  const item = instruments[active];
  const schemas = [localBusinessSchema(), breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Klangmeditation", path: "/klangmeditation" }])];
  return (
    <>
      <Seo title="Klangmeditation in Mülheim mit Kristall- & Klangschalen" description="Klangmeditation in Mülheim an der Ruhr mit Kristallklangschalen und tibetischen Klangschalen. Erfahre Ablauf, Instrumente, Angebote und Preise bei Teodora Abel." path="/klangmeditation" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Klangmeditation in Mülheim" title="Du musst nicht still werden. Du darfst erst einmal nur zuhören." text="Klang ist hier kein Test deiner Meditationsfähigkeit. Die Sitzung ist als geschützter Rahmen gedacht, in dem du liegen, wahrnehmen und für eine Weile nichts leisten musst." image={IMAGES.bowls} imageAlt="Kristall- und tibetische Klangschalen für Klangmeditation in Mülheim" tone="dark">
          <Flex mt={6} gap={3} wrap="wrap"><Action href="/angebote" light>Angebote ansehen</Action><Action href="/preise" light secondary>Preise</Action></Flex>
        </PageHero>

        <Section kicker="Was ist Klangmeditation?" title="Ein Klangbad ist kein Wasserbad – sondern eine Auszeit, die über Hören, Resonanz und Stille erlebt wird." intro="Die Sitzung verbindet Klangschalen, eine ruhige Lagerung, Atem, Stille und persönliche Begleitung.">
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={7} maxW="920px">
            <Text color="#303833" fontSize="16px" lineHeight="1.85">Du liegst bequem auf einer Matte, wirst warm zugedeckt und hörst die unterschiedlichen Klangfarben der Schalen. Auf Wunsch können positive Affirmationen Teil der Sitzung sein.</Text>
            <Text color={C.muted} fontSize="15px" lineHeight="1.85">Es gibt nichts zu erreichen. Gedanken dürfen da sein, Ruhe darf entstehen – und wenn sie an einem Tag weniger tief ist, ist das genauso in Ordnung.</Text>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.paper} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }} border="1px solid rgba(17,21,18,.06)">
            <Grid templateColumns={{ base: "1fr", lg: ".92fr 1.08fr" }} gap={{ base: 9, lg: 14 }} alignItems="center">
              <Box>
                <Kicker>Die Schalen im Vergleich</Kicker>
                <Display mt={5}>Zwei Klangwelten, die sich ergänzen.</Display>
                <Flex mt={7} gap={2} wrap="wrap">
                  {Object.entries(instruments).map(([key, value]) => (
                    <Button key={key} onClick={() => setActive(key)} h="42px" px={5} rounded="14px" bg={active === key ? C.ink : C.bg} color={active === key ? "white" : C.ink} border="1px solid" borderColor={active === key ? C.ink : C.line} fontSize="12px" fontWeight="760">{value.label}</Button>
                  ))}
                </Flex>
                <Heading mt={7} fontSize={{ base: "26px", md: "32px" }} lineHeight="1.08" letterSpacing="-.035em" fontWeight="560">{item.title}</Heading>
                <Text mt={4} color={C.muted} fontSize="14px" lineHeight="1.8" maxW="620px">{item.text}</Text>
                <Flex mt={6} gap={2} wrap="wrap">{item.notes.map((n) => <Box key={n} px={3.5} py={2} rounded="999px" bg={C.soft} color="#4F5A54" fontSize="11px" fontWeight="700">{n}</Box>)}</Flex>
              </Box>
              <Box bg={C.mist} rounded="30px" minH={{ base: "360px", md: "470px" }} display="grid" placeItems="center" overflow="hidden"><Box className="sound-rings"><span /><i /><b /></Box></Box>
            </Grid>
          </Box>
        </Container>

        <Section kicker="Warum beide?" title="Helle Klarheit, tiefe Resonanz und dazwischen bewusst viel Raum." intro="Die Kombination aus Kristall und Metall ist ein zentrales Merkmal von Teodoras Klangmeditation.">
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[ ["01","Kristall", "Helle, klare und länger ausklingende Töne bilden eine feine obere Ebene im Klangraum."], ["02","Bronze", "Tiefere Grundtöne und Obertöne ergänzen das Klangbild und werden oft körperlicher wahrgenommen."], ["03","Stille", "Die Pausen zwischen den Klängen gehören bewusst zur Sitzung. Sie geben Zeit, einfach nachzuspüren."] ].map(([no,title,text]) => <Box key={no} bg={C.paper} rounded="24px" p={6} border="1px solid rgba(17,21,18,.06)"><Text color="#9AA19D" fontSize="10px" fontWeight="800">{no}</Text><Heading mt={5} fontSize="20px" letterSpacing="-.03em" fontWeight="650">{title}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{text}</Text></Box>)}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.slate} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }}>
            <Grid templateColumns={{ base: "1fr", lg: ".8fr 1.2fr" }} gap={{ base: 8, lg: 14 }}>
              <Box><Kicker>Entspannung verständlich eingeordnet</Kicker><Display mt={5}>Kein Frequenzversprechen, sondern ein bewusst ruhiger Rahmen.</Display></Box>
              <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={3}>
                <Box bg="rgba(255,255,255,.55)" rounded="22px" p={5}><Heading fontSize="17px" fontWeight="700">Nervensystem & Ruhe</Heading><Text mt={3} color="#536166" fontSize="13px" lineHeight="1.75">Ruhige Umgebung, langsames Atmen und wenig äußere Anforderungen können Entspannung unterstützen. Die Website macht daraus keine garantierte körperliche Wirkung.</Text></Box>
                <Box bg="rgba(255,255,255,.55)" rounded="22px" p={5}><Heading fontSize="17px" fontWeight="700">Erleben statt Diagnose</Heading><Text mt={3} color="#536166" fontSize="13px" lineHeight="1.75">Menschen erleben Klang unterschiedlich: manche sehr ruhig, andere emotional oder schlicht angenehm. Keine dieser Reaktionen wird als medizinischer Befund interpretiert.</Text></Box>
              </Grid>
            </Grid>
          </Box>
        </Container>

        <Box py={{ base: 12, md: 16 }}><Container maxW="1400px" px={{ base: 3, md: 5 }}><Grid templateColumns={{ base: "1fr", lg: "1.15fr .85fr" }} gap={4}><Photo src={IMAGES.session} alt="Vorbereitete Klangschalen für eine persönliche Sitzung" height={{ base: "390px", md: "540px" }} /><Flex bg={C.paper} rounded="32px" p={{ base: 6, md: 8 }} direction="column" justify="space-between"><Kicker>Deine Sitzung</Kicker><Box><Heading fontSize={{ base: "29px", md: "38px" }} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Von der Einzelsitzung bis zur Begleitung vor Ort.</Heading><Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8">Für Einzelpersonen, Paare, Mutter und Kind, Schwangere ab dem zweiten Trimester sowie besondere Lebenssituationen gibt es jeweils einen eigenen Rahmen – mit eigener Detailseite und transparenten Preisen.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href="/angebote">Alle Angebote</Action><Action href="/preise" secondary>Preise ansehen</Action></Flex></Box></Flex></Grid></Container></Box>

        <Section kicker="Einordnung" title="Entspannung ja. Heilversprechen nein." intro="Gerade bei einem ganzheitlichen Angebot ist eine klare Grenze wichtig." compact>
          <Notice>Die Klangmeditation dient der Entspannung und Aktivierung eigener Ressourcen. Sie ersetzt keine medizinische, psychotherapeutische oder heilkundliche Behandlung; es werden keine Diagnosen gestellt oder Heilversprechen abgegeben. Bei gesundheitlichen Unsicherheiten sollte vorab fachlicher Rat eingeholt werden.</Notice>
          <Flex mt={6} gap={3} wrap="wrap"><Action href="/fuer-wen" secondary>Für wen geeignet?</Action><Action href={SITE.phoneHref}>Persönlich nachfragen</Action></Flex>
        </Section>
      </SiteShell>
    </>
  );
}

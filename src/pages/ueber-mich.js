import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Photo } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema, personSchema } from "../lib/seo";

const journey = [
  ["Präsenz", "15 Jahre Heilerziehungspflege", "Seit 15 Jahren begleite ich Menschen mit Behinderung. Diese Arbeit hat mir gezeigt, wie wichtig echtes Zuhören, Empathie und ein geschützter Raum sind."],
  ["Nepal", "Eine monatelange Reise, die geblieben ist", "Auf einer längeren Rundreise durch Nepal habe ich mich intensiv mit Meditation, Buddhismus und traditionellen Klangschalen beschäftigt. Dort habe ich tibetische Klangschalen und Gongs noch einmal ganz neu erlebt."],
  ["Meditation", "Eine tägliche Praxis", "Zurück in Deutschland habe ich meine Meditationspraxis weiter vertieft und Transzendentale Meditation bei Doris Heil kennengelernt."],
  ["Kristall", "Ausbildung mit Kristallklangschalen", "Später kamen Kristallklangschalen dazu. Weil ich sie nicht einfach nur schön finden, sondern fundiert damit arbeiten wollte, habe ich eine Ausbildung im Bereich der Kristallklangschalen absolviert."],
  ["Heute", "Ein eigener Raum in Mülheim", "Heute verbinde ich meine berufliche Erfahrung, Meditation und Klang in persönlichen Sitzungen. Mir ist wichtig, dass du dich dabei sicher, willkommen und frei von Leistungsdruck fühlst."],
];

export default function UeberMich() {
  const schemas = [localBusinessSchema(), personSchema(), breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Über mich", path: "/ueber-mich" }])];
  return (
    <>
      <Seo title="Über Teodora Abel – Klangmeditation Mülheim" description="Teodora Abel über ihren Weg von 15 Jahren Heilerziehungspflege über Nepal und Meditation bis zur Ausbildung mit Kristallklangschalen und ihrem Klangstudio in Mülheim." path="/ueber-mich" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Über Teodora Abel" title="Vom Suchen zum Ankommen. Meine Reise zu den Klängen." text="Ich begleite seit 15 Jahren als Heilerziehungspflegerin Menschen mit Behinderung. Präsenz, Empathie und ein geschützter Raum sind deshalb nicht nur Worte auf dieser Website, sondern etwas, das meine tägliche Arbeit seit vielen Jahren prägt." image={IMAGES.studio} imageAlt="Ruhiger Raum für Klangmeditation bei Teodora Abel in Mülheim" />

        <Section kicker="Meine Haltung" title="Präsenz vor Performance." intro="Was mir besonders wichtig ist: Achtsamkeit braucht Raum – und Entspannung darf ohne Leistungsdruck entstehen.">
          <Grid templateColumns={{ base:"1fr",md:"1fr 1fr" }} gap={4}>
            <Flex bg={C.mist} rounded="26px" p={{base:6,md:7}} minH="280px" direction="column" justify="space-between"><Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color={C.moss}>Achtsamkeit & Raum</Text><Text fontFamily="Georgia, serif" fontSize={{base:"22px",md:"26px"}} lineHeight="1.5" color="#2F3833">„Meine Klänge sollen dir nicht sagen, wie du dich fühlen musst. Sie geben dir Zeit, wieder bei dir selbst anzukommen.“</Text></Flex>
            <Flex bg={C.ink} color="white" rounded="26px" p={{base:6,md:7}} minH="280px" direction="column" justify="space-between"><Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color="rgba(255,255,255,.5)">Kein Leistungsdruck</Text><Text fontFamily="Georgia, serif" fontSize={{base:"22px",md:"26px"}} lineHeight="1.5" color="rgba(255,255,255,.9)">„Bei mir musst du nichts können, nichts leisten und nichts richtig machen.“</Text></Flex>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.paper} rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"290px 1fr"}} gap={{base:8,lg:14}}><Box><Kicker>Mein Weg</Kicker><Display mt={5}>Fünf Stationen, die heute zusammenkommen.</Display></Box><Box className="session-track">{journey.map(([tag,title,text],index)=><Grid key={title} templateColumns="38px 1fr" gap={4} pb={index===journey.length-1?0:7} position="relative"><Box width="37px" height="37px" rounded="50%" bg={index===journey.length-1?C.ink:C.bg} border="1px solid" borderColor={index===journey.length-1?C.ink:C.line} color={index===journey.length-1?"white":C.muted} display="grid" placeItems="center" fontSize="10px" fontWeight="800" zIndex="1">{String(index+1).padStart(2,"0")}</Box><Box><Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color={C.moss}>{tag}</Text><Heading mt={2} fontSize={{base:"20px",md:"23px"}} letterSpacing="-.03em" fontWeight="650">{title}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.8" maxW="690px">{text}</Text></Box></Grid>)}</Box></Grid></Box></Container>

        <Box py={{ base: 14, md: 20 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Grid templateColumns={{ base: "1fr", lg: ".9fr 1.1fr" }} gap={4}>
              <Box position="relative">
                <Photo src={IMAGES.certificate} alt="Ausbildungszertifikat von Teodora Abel für die Arbeit mit Kristallklangschalen" height={{ base: "520px", md: "700px" }} position="center" />
              </Box>
              <Flex bg={C.slate} rounded="32px" p={{base:6,md:8}} direction="column" justify="space-between">
                <Kicker>Ausbildung & Erfahrung</Kicker>
                <Box>
                  <Heading fontSize={{base:"29px",md:"38px"}} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Erfahrung, Ausbildung und ganz viel Arbeit mit Menschen.</Heading>
                  <Text mt={5} color="#536166" fontSize="14px" lineHeight="1.8">Für meine Arbeit mit Kristallklangschalen habe ich eine fundierte Ausbildung absolviert. Dazu kommen 15 Jahre Berufserfahrung als Heilerziehungspflegerin – Erfahrung, die meine ruhige und individuelle Begleitung bis heute prägt.</Text>
                  <Text mt={4} color="#536166" fontSize="14px" lineHeight="1.8">Mir ist wichtig, offen zu zeigen, welche Erfahrung und Ausbildung ich mitbringe. Gleichzeitig bleibt Klangmeditation für mich ein Entspannungsangebot und keine medizinische Behandlung.</Text>
                </Box>
              </Flex>
            </Grid>
          </Container>
        </Box>

        <Container maxW="1400px" px={{base:3,md:5}}><Grid templateColumns={{base:"1fr",lg:"1.15fr .85fr"}} gap={4}><Photo src={IMAGES.bowls} alt="Traditionelle Klangschalen" height={{base:"390px",md:"530px"}} /><Flex bg={C.paper} rounded="32px" p={{base:6,md:8}} direction="column" justify="space-between"><Kicker>Heute</Kicker><Box><Heading fontSize={{base:"29px",md:"38px"}} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Ein persönliches Angebot, kein festes Programm.</Heading><Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8">Jede Klangmeditation darf sich an deine Tagesform, deine Lebenssituation und deine Bedürfnisse anpassen. Mir ist wichtiger, dass es sich für dich stimmig anfühlt, als dass jeder Termin exakt gleich abläuft.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>Persönlich kennenlernen</Action><Action href="/angebote" secondary>Angebote ansehen</Action></Flex></Box></Flex></Grid></Container>
      </SiteShell>
    </>
  );
}

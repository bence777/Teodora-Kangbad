import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Display, Kicker, Notice, Photo } from "../components/ui";
import { colors } from "../styles/colors";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import {
  breadcrumbSchema,
  localBusinessSchema,
  personSchema,
} from "../lib/seo";

const journey = [
  [
    "Beruf & Menschlichkeit",
    "15 Jahre Heilerziehungspflege",
    "Seit 15 Jahren begleite ich als Heilerziehungspflegerin Menschen mit Behinderung. Ich arbeite bis heute in Vollzeit in diesem Beruf. Er hat mich gelehrt, genau hinzuhören, Menschen nicht in ein festes Schema zu pressen und einen Rahmen zu schaffen, in dem sich jemand sicher und angenommen fühlen darf.",
  ],
  [
    "Feinfühligkeit",
    "Schon früh auf der Suche nach mehr Tiefe",
    "Schon mit etwa 18 Jahren habe ich mich selbst als besonders feinfühlig erlebt – aufmerksam für Stimmungen, Energien und die leisen Zwischentöne zwischen Menschen. Daraus wuchs ganz natürlich mein Interesse an Spiritualität, Meditation und einem ganzheitlichen Blick auf Körper, Geist und Seele.",
  ],
  [
    "Nepal",
    "Eine monatelange Reise, die geblieben ist",
    "Auf einer monatelangen Rundreise durch Nepal tauchte ich intensiv in unterschiedliche Meditationsformen, den Buddhismus und traditionelle Klangwelten ein. Dort begegnete ich tibetischen Klangschalen und Gongs auf eine Weise, die mich tief beeindruckt hat. Ihre tiefen Frequenzen, Resonanzen und spürbaren Schwingungen wurden für mich zu einer ganz neuen Form des Innehaltens.",
  ],
  [
    "Meditation",
    "Eine Praxis, die Teil meines Alltags wurde",
    "Zurück in Deutschland wollte ich diese innere Arbeit weiter vertiefen. So lernte ich die Transzendentale Meditation bei Doris Heil kennen, die von Maharishi Mahesh Yogi ausgebildet wurde. Seitdem meditiere ich täglich zweimal – nicht als Leistung, sondern als festen stillen Raum in meinem eigenen Alltag.",
  ],
  [
    "Kristallklang",
    "Aus Faszination wurde fundierte Ausbildung",
    "Später entdeckte ich die Welt der Kristallklangschalen. Mich faszinierten ihre Klarheit, ihr langes Nachklingen und die ganz andere Klangfarbe gegenüber den tibetischen Schalen. Weil ich diese Instrumente nicht nur intuitiv, sondern verantwortungsvoll und fundiert einsetzen wollte, absolvierte ich eine Ausbildung im Bereich der Kristallklangschalen.",
  ],
  [
    "Heute",
    "Ein eigener Klangraum in Mülheim",
    "Heute verbinde ich meine berufliche Erfahrung mit Menschen, meine persönliche Meditationspraxis und meine Klangschalen in einem ruhigen, individuellen Angebot. Mir ist wichtig, dass du nicht funktionieren musst. Du darfst ankommen, zuhören und schauen, was sich für dich in diesem Moment stimmig anfühlt.",
  ],
];

export default function UeberMich() {
  const schemas = [
    localBusinessSchema(),
    personSchema(),
    breadcrumbSchema([
      { name: "Startseite", path: "/" },
      { name: "Über mich", path: "/ueber-mich" },
    ]),
  ];

  return (
    <>
      <Seo
        title="Über Teodora Abel – Klangmeditation Mülheim"
        description="Teodora Abel über 15 Jahre Heilerziehungspflege, ihre Nepal-Reise, tägliche Meditationspraxis und die Ausbildung mit Kristallklangschalen in Mülheim."
        path="/ueber-mich"
        schema={schemas}
      />
      <SiteShell>
        <PageHero
          kicker="Über Teodora Abel"
          title="Ich bin Teodora Abel."
          text="Ich bin Teodora Abel, 44 Jahre alt, und begleite seit 15 Jahren als Heilerziehungspflegerin Menschen mit Behinderung. Diese Arbeit, meine eigene Meditationspraxis und meine Liebe zu Klangschalen prägen heute die Art, wie ich Menschen in meinem Klangraum begegne."
          image={IMAGES.studio}
          imageAlt="Ruhiger Raum für Klangmeditation bei Teodora Abel in Mülheim"
        />

        <Section
          kicker="Meine Geschichte"
          title="Von der Heilerziehungspflege zur Klangmeditation."
          intro="Meine Arbeit mit Menschen, eine Reise nach Nepal und die eigene Meditationspraxis haben mich zu den Klangschalen geführt."
        >
          <Grid
            templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
            gap={{ base: 6, lg: 10 }}
            maxW="1120px"
          >
            <Box>
              <Text
                color="#6C5438"
                fontSize={{ base: "16px", md: "17px" }}
                lineHeight="1.9"
              >
                Schon als junge Erwachsene habe ich gemerkt, dass ich vieles
                sehr fein wahrnehme. Stimmungen, kleine Veränderungen und das,
                was Menschen manchmal nicht aussprechen, haben mich immer
                interessiert. Mit der Zeit führte mich diese Feinfühligkeit
                immer stärker zu Meditation, Spiritualität und der Frage, wie
                wir im oft lauten Alltag wieder einen ruhigeren Zugang zu uns
                selbst finden können.
              </Text>
              <Text
                mt={5}
                color={colors.muted}
                fontSize="15px"
                lineHeight="1.9"
              >
                Gleichzeitig war und ist meine Arbeit mit Menschen ein wichtiger
                Teil meines Lebens. Seit 15 Jahren arbeite ich als
                Heilerziehungspflegerin mit Menschen mit Behinderung. Dort
                erlebe ich jeden Tag, wie unterschiedlich Bedürfnisse sein
                können – und wie viel es ausmacht, wenn jemand ohne Bewertung,
                Zeitdruck oder starre Erwartung begleitet wird.
              </Text>
            </Box>
            <Box>
              <Text color={colors.muted} fontSize="15px" lineHeight="1.9">
                Eine monatelange Reise durch Nepal wurde später zu einem
                Wendepunkt. Ich beschäftigte mich dort intensiv mit Meditation
                und Buddhismus und lernte tibetische Klangschalen und Gongs
                näher kennen. Besonders die Mischung aus tiefen Tönen, langen
                Resonanzen und der spürbaren Schwingung hat mich nicht mehr
                losgelassen.
              </Text>
              <Text
                mt={5}
                color={colors.muted}
                fontSize="15px"
                lineHeight="1.9"
              >
                Wieder zu Hause vertiefte ich meine Meditationspraxis weiter.
                Über Doris Heil kam ich zur Transzendentalen Meditation; seitdem
                meditiere ich zweimal täglich. Später entdeckte ich
                Kristallklangschalen und absolvierte eine fundierte Ausbildung
                in diesem Bereich. Heute treffen all diese Wege in meinem
                Klangstudio zusammen.
              </Text>
            </Box>
          </Grid>
        </Section>

        <Section
          kicker="Meine Haltung"
          title="Zuhören und sich Zeit nehmen."
          intro="Achtsamkeit braucht Raum – und Entspannung darf entstehen, ohne dass du dafür etwas leisten musst."
        >
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
            <Flex
              bg={colors.beige}
              rounded="26px"
              p={{ base: 6, md: 7 }}
              minH="280px"
              direction="column"
              justify="space-between"
            >
              <Text
                fontSize="10px"
                fontWeight="800"
                letterSpacing=".12em"
                textTransform="uppercase"
                color={colors.accent}
              >
                Achtsamkeit & Raum
              </Text>
              <Text
                fontFamily="Georgia, serif"
                fontSize={{ base: "22px", md: "26px" }}
                lineHeight="1.5"
                color="#674F35"
              >
                „Meine Klänge sollen dir nicht sagen, wie du dich fühlen musst.
                Sie geben dir Zeit, wieder bei dir selbst anzukommen.“
              </Text>
            </Flex>
            <Flex
              bg={colors.accentDark}
              color="white"
              rounded="26px"
              p={{ base: 6, md: 7 }}
              minH="280px"
              direction="column"
              justify="space-between"
            >
              <Text
                fontSize="10px"
                fontWeight="800"
                letterSpacing=".12em"
                textTransform="uppercase"
                color="rgba(255,255,255,.55)"
              >
                Kein Leistungsdruck
              </Text>
              <Text
                fontFamily="Georgia, serif"
                fontSize={{ base: "22px", md: "26px" }}
                lineHeight="1.5"
                color="rgba(255,255,255,.92)"
              >
                „Bei mir musst du nichts können, nichts leisten und nichts
                richtig machen.“
              </Text>
            </Flex>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box
            bg={colors.paper}
            rounded={{ base: "26px", md: "36px" }}
            p={{ base: 6, md: 8 }}
            border="1px solid"
            borderColor={colors.line}
          >
            <Grid
              templateColumns={{ base: "1fr", lg: "290px 1fr" }}
              gap={{ base: 8, lg: 14 }}
            >
              <Box>
                <Kicker>Mein Weg</Kicker>
                <Display mt={5}>Was meine Arbeit geprägt hat.</Display>
              </Box>
              <Box className="session-track">
                {journey.map(([tag, title, text], index) => (
                  <Grid
                    key={title}
                    templateColumns="38px 1fr"
                    gap={4}
                    pb={index === journey.length - 1 ? 0 : 8}
                    position="relative"
                  >
                    <Box
                      width="37px"
                      height="37px"
                      rounded="50%"
                      bg={
                        index === journey.length - 1
                          ? colors.accentDark
                          : colors.bg
                      }
                      border="1px solid"
                      borderColor={
                        index === journey.length - 1
                          ? colors.accentDark
                          : colors.line
                      }
                      color={
                        index === journey.length - 1 ? "white" : colors.muted
                      }
                      display="grid"
                      placeItems="center"
                      fontSize="10px"
                      fontWeight="800"
                      zIndex="1"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Box>
                    <Box>
                      <Text
                        fontSize="10px"
                        fontWeight="800"
                        letterSpacing=".12em"
                        textTransform="uppercase"
                        color={colors.accent}
                      >
                        {tag}
                      </Text>
                      <Heading
                        mt={2}
                        fontSize={{ base: "20px", md: "23px" }}
                        letterSpacing="-.03em"
                        fontWeight="650"
                      >
                        {title}
                      </Heading>
                      <Text
                        mt={3}
                        color={colors.muted}
                        fontSize="13px"
                        lineHeight="1.85"
                        maxW="760px"
                      >
                        {text}
                      </Text>
                    </Box>
                  </Grid>
                ))}
              </Box>
            </Grid>
          </Box>
        </Container>

        <Box py={{ base: 14, md: 20 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Grid templateColumns={{ base: "1fr", lg: ".9fr 1.1fr" }} gap={4}>
              <Box position="relative">
                <Photo
                  src={IMAGES.certificate}
                  alt="Ausbildungszertifikat von Teodora Abel für die Arbeit mit Kristallklangschalen"
                  height={{ base: "520px", md: "700px" }}
                  position="center"
                />
              </Box>
              <Flex
                bg={colors.warmBeige}
                rounded="32px"
                p={{ base: 6, md: 8 }}
                direction="column"
                justify="space-between"
              >
                <Kicker>Ausbildung & Erfahrung</Kicker>
                <Box>
                  <Heading
                    fontSize={{ base: "29px", md: "38px" }}
                    lineHeight="1.04"
                    letterSpacing="-.045em"
                    fontWeight="560"
                  >
                    Meine Ausbildung mit Kristallklangschalen.
                  </Heading>
                  <Text mt={5} color="#776A5A" fontSize="14px" lineHeight="1.8">
                    Für meine Arbeit mit Kristallklangschalen habe ich eine
                    fundierte Ausbildung absolviert. Dazu kommen 15 Jahre
                    Berufserfahrung als Heilerziehungspflegerin – Erfahrung, die
                    meine ruhige und individuelle Begleitung bis heute prägt.
                  </Text>
                  <Text mt={4} color="#776A5A" fontSize="14px" lineHeight="1.8">
                    Ich arbeite weiterhin in Vollzeit mit Menschen mit
                    Behinderung. Deshalb finden meine Klangsitzungen und die
                    persönliche Terminvereinbarung montags bis samstags zwischen
                    15:00 und 19:00 Uhr statt.
                  </Text>
                  <Notice mt={5}>
                    <strong>Wichtig:</strong> Meine Klangmeditation ist ein
                    Angebot zur Entspannung und persönlichen Begleitung. Sie ist
                    keine medizinische, psychotherapeutische oder heilkundliche
                    Behandlung und ersetzt keine notwendige fachliche
                    Behandlung.
                  </Notice>
                </Box>
              </Flex>
            </Grid>
          </Container>
        </Box>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Grid templateColumns={{ base: "1fr", lg: "1.15fr .85fr" }} gap={4}>
            <Photo
              src={IMAGES.bowls}
              alt="Meine Kristall- und tibetischen Klangschalen"
              height={{ base: "390px", md: "530px" }}
            />
            <Flex
              bg={colors.paper}
              rounded="32px"
              p={{ base: 6, md: 8 }}
              direction="column"
              justify="space-between"
              border="1px solid"
              borderColor={colors.line}
            >
              <Kicker>Heute</Kicker>
              <Box>
                <Heading
                  fontSize={{ base: "29px", md: "38px" }}
                  lineHeight="1.04"
                  letterSpacing="-.045em"
                  fontWeight="560"
                >
                  Jede Sitzung stimmen wir gemeinsam ab.
                </Heading>
                <Text
                  mt={5}
                  color={colors.muted}
                  fontSize="14px"
                  lineHeight="1.8"
                >
                  Jede Klangmeditation darf sich an deine Tagesform, deine
                  Lebenssituation und deine Bedürfnisse anpassen. Mir ist
                  wichtiger, dass es sich für dich stimmig anfühlt, als dass
                  jeder Termin exakt gleich abläuft.
                </Text>
                <Flex mt={6} gap={3} wrap="wrap">
                  <Action href={SITE.phoneHref}>Persönlich kennenlernen</Action>
                  <Action href="/klangmeditation" secondary>
                    Meine Klangschalen
                  </Action>
                </Flex>
              </Box>
            </Flex>
          </Grid>
        </Container>
      </SiteShell>
    </>
  );
}

import { useState } from "react";
import {
  Box,
  Container,
  Flex,
  Grid,
  Heading,
  Text,
  Button,
} from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Display, Kicker, Notice, Photo } from "../components/ui";
import { colors } from "../styles/colors";
import Section from "../components/Section";
import { FAQS, IMAGES, SERVICES, PROCESS, REVIEWS, SITE } from "../data/site";
import { localBusinessSchema } from "../lib/seo";

const moments = {
  ruhe: {
    label: "Ruhe",
    title: "Mein Kopf läuft noch weiter.",
    text: "Wenn dir das Abschalten schwerfällt, kannst du trotzdem kommen. Mach es dir bequem und hör erst einmal zu.",
  },
  gemeinsam: {
    label: "Gemeinsam",
    title: "Wir brauchen Zeit ohne To-do-Liste.",
    text: "Für Paare und für Mutter und Kind biete ich gemeinsame Sitzungen an. Ihr hört die Klänge zusammen, jede Person auf ihre Weise.",
  },
  ort: {
    label: "Vor Ort",
    title: "Ich kann nicht gut ins Studio kommen.",
    text: "Nach persönlicher Absprache komme ich für ausgewählte Angebote auch zu dir nach Hause oder in Pflege- und Hospizeinrichtungen. Für die Anfahrt kommen Fahrtkosten hinzu, die wir je nach Entfernung vorab transparent besprechen.",
  },
};

const businessSchema = localBusinessSchema();

export default function Home() {
  const [moment, setMoment] = useState("ruhe");
  return (
    <>
      <Seo
        title="Klangmeditation in Mülheim an der Ruhr"
        description="Persönliche Klangmeditation mit Kristall- und tibetischen Klangschalen in Mülheim an der Ruhr. Ein ruhiger, geschützter Rahmen ohne Leistungsdruck."
        path="/"
        schema={businessSchema}
      />
      <SiteShell>
        <Box pt={{ base: 4, md: 6 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box
              position="relative"
              overflow="hidden"
              rounded={{ base: "26px", md: "36px" }}
              bg={colors.paper}
              border="1px solid"
              borderColor="rgba(182,147,86,.16)"
              px={{ base: 6, md: 9, lg: 12 }}
              py={{ base: 10, md: 12, lg: 14 }}
            >
              <Grid
                position="relative"
                zIndex="1"
                templateColumns={{ base: "1fr", md: "190px 1fr" }}
                gap={{ base: 8, md: 12 }}
                alignItems="center"
              >
                <Box>
                  <Flex align="center" gap={3}>
                    <Box w="28px" h="1px" bg={colors.gold} />
                    <Text
                      className="welcome-kicker"
                      color={colors.gold}
                      fontSize="10px"
                      fontWeight="800"
                      letterSpacing=".18em"
                      textTransform="uppercase"
                    >
                      Bei Teodora
                    </Text>
                  </Flex>
                  <Text
                    mt={4}
                    color={colors.muted}
                    fontSize="12px"
                    lineHeight="1.7"
                    maxW="170px"
                  >
                    Dein ruhiger Ort in Mülheim an der Ruhr.
                  </Text>
                </Box>

                <Box maxW="820px">
                  <Heading
                    className="welcome-word"
                    fontSize={{
                      base: "38px",
                      sm: "43px",
                      md: "48px",
                      lg: "54px",
                    }}
                    lineHeight="1"
                    letterSpacing="-.05em"
                    fontWeight="560"
                    color={colors.ink}
                  >
                    Willkommen.
                  </Heading>
                  <Text
                    className="welcome-copy"
                    mt={{ base: 4, md: 5 }}
                    color={colors.muted}
                    fontSize={{ base: "15px", md: "17px" }}
                    lineHeight="1.75"
                    maxW="660px"
                  >
                    Schön, dass du da bist. Ich bin Teodora und biete in meinem
                    Studio in Mülheim persönliche Klangmeditationen an. Hier
                    findest du meine Angebote und erfährst, wie eine Sitzung
                    abläuft.
                  </Text>
                </Box>
              </Grid>

              <Box
                position="absolute"
                right={{ base: "-75px", md: "-35px" }}
                top={{ base: "-95px", md: "-120px" }}
                width={{ base: "220px", md: "320px" }}
                height={{ base: "220px", md: "320px" }}
                rounded="50%"
                border="1px solid"
                borderColor="rgba(182,147,86,.14)"
                pointerEvents="none"
              />
              <Box
                position="absolute"
                right={{ base: "-25px", md: "35px" }}
                bottom={{ base: "-120px", md: "-165px" }}
                width={{ base: "190px", md: "280px" }}
                height={{ base: "190px", md: "280px" }}
                rounded="50%"
                border="1px solid"
                borderColor="rgba(154,122,73,.12)"
                pointerEvents="none"
              />
            </Box>
          </Container>
        </Box>

        <Box pt={{ base: 4, md: 6 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box
              bg={colors.ink}
              color="white"
              rounded={{ base: "26px", md: "38px" }}
              overflow="hidden"
            >
              <Grid
                templateColumns={{ base: "1fr", lg: "1.08fr .92fr" }}
                minH={{ lg: "650px" }}
              >
                <Flex
                  direction="column"
                  justify="space-between"
                  p={{ base: 6, md: 8, lg: 9 }}
                  gap={12}
                >
                  <Box>
                    <Kicker light>
                      Klangmeditation in Mülheim an der Ruhr
                    </Kicker>
                    <Heading
                      as="h1"
                      mt={6}
                      maxW="780px"
                      fontSize={{
                        base: "42px",
                        sm: "49px",
                        md: "59px",
                        xl: "68px",
                      }}
                      lineHeight={{ base: 1.01, md: 0.98 }}
                      letterSpacing="-.055em"
                      fontWeight="560"
                    >
                      Klangschalen hören. Zur Ruhe kommen.
                    </Heading>
                  </Box>
                  <Box>
                    <Text
                      color="rgba(255,255,255,.68)"
                      fontSize={{ base: "15px", md: "16px" }}
                      lineHeight="1.8"
                      maxW="610px"
                    >
                      Bei mir hörst du Kristall- und tibetische Klangschalen,
                      während du bequem auf einer Matte liegst. Vorerfahrung mit
                      Meditation brauchst du dafür nicht.
                    </Text>
                    <Flex mt={7} gap={3} wrap="wrap">
                      <Action href={SITE.phoneHref} light>
                        Termin vereinbaren
                      </Action>
                      <Action href="/klangmeditation" light secondary>
                        Klangmeditation kennenlernen
                      </Action>
                    </Flex>
                    <Grid
                      mt={9}
                      pt={6}
                      borderTop="1px solid rgba(255,255,255,.14)"
                      templateColumns={{ base: "1fr 1fr", md: "repeat(3,1fr)" }}
                      gap={6}
                    >
                      <Box>
                        <Kicker light>Studio</Kicker>
                        <Text mt={2} fontSize="13px" lineHeight="1.55">
                          {SITE.address[0]}
                          <br />
                          {SITE.address[1]}
                        </Text>
                      </Box>
                      <Box>
                        <Kicker light>Sitzungen & Termine</Kicker>
                        <Text mt={2} fontSize="13px" lineHeight="1.55">
                          Montag–Samstag
                          <br />
                          15:00–19:00 Uhr
                        </Text>
                      </Box>
                      <Box gridColumn={{ base: "1 / -1", md: "auto" }}>
                        <Kicker light>Termin</Kicker>
                        <Text mt={2} fontSize="13px" lineHeight="1.55">
                          Am liebsten persönlich
                          <br />
                          per Telefon
                        </Text>
                      </Box>
                    </Grid>
                  </Box>
                </Flex>
                <Box p={{ base: 3, lg: 4 }} pl={{ lg: 0 }}>
                  <Photo
                    src={IMAGES.hero}
                    alt="Klangschale in ruhiger, heller Umgebung"
                    height={{ base: "430px", md: "560px", lg: "100%" }}
                    rounded={{ base: "22px", md: "32px" }}
                    priority
                  />
                </Box>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section
          kicker="Die Idee dahinter"
          title="Du brauchst keine Meditationserfahrung."
          intro="Vor dem Klangbad sprechen wir kurz darüber, wie es dir geht und was du dir von der Sitzung wünschst."
        >
          <Grid
            templateColumns={{ base: "1fr", md: "1fr 1fr" }}
            gap={7}
            maxW="900px"
          >
            <Text color="#6C5438" fontSize="16px" lineHeight="1.8">
              Du machst es dir bequem und hörst den Schalen zu. Wenn du
              möchtest, schließt du die Augen. Dass dabei noch Gedanken
              auftauchen, ist ganz normal.
            </Text>
            <Text color={colors.muted} fontSize="15px" lineHeight="1.8">
              Lautstärke und Tempo stimme ich mit dir ab. Nach den letzten
              Klängen bleibt Zeit in Stille, bevor wir die Sitzung abschließen.
            </Text>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box
            bg={colors.paper}
            rounded={{ base: "26px", md: "34px" }}
            p={{ base: 6, md: 8 }}
            border="1px solid rgba(182,147,86,.15)"
          >
            <Grid
              templateColumns={{ base: "1fr", lg: "270px 1fr" }}
              gap={{ base: 7, lg: 12 }}
            >
              <Box>
                <Kicker>Was passt heute?</Kicker>
                <Text
                  mt={4}
                  color={colors.muted}
                  fontSize="13px"
                  lineHeight="1.75"
                >
                  Suchst du Zeit für dich, eine gemeinsame Sitzung oder einen
                  Hausbesuch?
                </Text>
              </Box>
              <Box>
                <Flex gap={2} wrap="wrap">
                  {Object.entries(moments).map(([key, item]) => (
                    <Button
                      key={key}
                      onClick={() => setMoment(key)}
                      aria-pressed={moment === key}
                      h="42px"
                      px={5}
                      rounded="14px"
                      border="1px solid"
                      borderColor={moment === key ? colors.ink : colors.line}
                      bg={moment === key ? colors.ink : colors.bg}
                      color={moment === key ? "white" : colors.ink}
                      fontSize="12px"
                      fontWeight="760"
                    >
                      {item.label}
                    </Button>
                  ))}
                </Flex>
                <Box mt={7} maxW="720px">
                  <Heading
                    fontSize={{ base: "25px", md: "32px" }}
                    lineHeight="1.08"
                    letterSpacing="-.035em"
                    fontWeight="560"
                  >
                    {moments[moment].title}
                  </Heading>
                  <Text
                    mt={4}
                    color={colors.muted}
                    fontSize="14px"
                    lineHeight="1.75"
                    maxW="650px"
                  >
                    {moments[moment].text}
                  </Text>
                </Box>
              </Box>
            </Grid>
          </Box>
        </Container>

        <Box py={{ base: 4, md: 6 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Grid templateColumns={{ base: "1fr", lg: "1.2fr .8fr" }} gap={4}>
              <Photo
                src={IMAGES.bowls}
                alt="Traditionelle Klangschalen"
                height={{ base: "390px", md: "530px" }}
              />
              <Flex
                bg={colors.beige}
                rounded="32px"
                p={{ base: 6, md: 8 }}
                direction="column"
                justify="space-between"
                minH={{ base: "350px", md: "530px" }}
              >
                <Kicker>Meine Klangschalen · Kristall & Bronze</Kicker>
                <Box>
                  <Heading
                    fontSize={{ base: "30px", md: "40px" }}
                    lineHeight="1.03"
                    letterSpacing="-.045em"
                    fontWeight="560"
                  >
                    Kristallklangschalen und tibetische Schalen.
                  </Heading>
                  <Text mt={5} color="#7B6952" fontSize="14px" lineHeight="1.8">
                    Die Kristallschalen klingen hell und lange nach. Meine
                    tibetischen Schalen haben einen wärmeren, obertonreichen
                    Klang. In den Sitzungen spiele ich beide Sets.
                  </Text>
                  <Text mt={4} color="#817362" fontSize="12px" lineHeight="1.7">
                    Wie du die Klänge erlebst, ist individuell. Klangmeditation
                    ist ein Entspannungsangebot und keine medizinische
                    Behandlung.
                  </Text>
                  <Action href="/klangmeditation" secondary mt={6}>
                    Meine Klangschalen kennenlernen
                  </Action>
                </Box>
              </Flex>
            </Grid>
          </Container>
        </Box>

        <Section
          kicker="Angebote"
          title="Allein, zu zweit oder mit deinem Kind."
          intro="Im Studio, gemeinsam oder nach Absprache vor Ort – die Form darf zur Situation passen."
        >
          <Box>
            {SERVICES.slice(0, 5).map((item, index) => (
              <Grid
                key={item.id}
                templateColumns={{
                  base: "46px 1fr",
                  md: "54px minmax(210px,.8fr) 1fr",
                }}
                gap={{ base: 3, md: 6 }}
                py={5}
                borderTop={index === 0 ? "1px solid" : "0"}
                borderBottom="1px solid"
                borderColor={colors.line}
                alignItems="start"
              >
                <Text pt="4px" color="#A48F6B" fontSize="11px" fontWeight="700">
                  0{index + 1}
                </Text>
                <Box>
                  <Heading
                    fontSize="19px"
                    letterSpacing="-.025em"
                    fontWeight="650"
                  >
                    {item.cardTitle}
                  </Heading>
                  <Text
                    mt={1}
                    color={colors.accent}
                    fontSize="11px"
                    fontWeight="760"
                  >
                    {item.eyebrow}
                  </Text>
                </Box>
                <Text
                  gridColumn={{ base: "2", md: "3" }}
                  color={colors.muted}
                  fontSize="14px"
                  lineHeight="1.7"
                  maxW="570px"
                >
                  {item.short}
                </Text>
                <Box gridColumn={{ base: "2", md: "3" }} mt={3}>
                  <Box
                    as="a"
                    href={`/klangmeditation/${item.slug}`}
                    fontSize="12px"
                    fontWeight="800"
                    _hover={{ textDecoration: "underline" }}
                  >
                    Details & Preise
                  </Box>
                </Box>
              </Grid>
            ))}
          </Box>
          <Flex mt={7} gap={3} wrap="wrap">
            <Action href="/angebote" secondary>
              Alle Angebote ansehen
            </Action>
            <Action href="/preise" secondary>
              Preise ansehen
            </Action>
          </Flex>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box
            bg={colors.accentDark}
            color="white"
            rounded={{ base: "26px", md: "36px" }}
            p={{ base: 6, md: 8 }}
          >
            <Grid
              templateColumns={{ base: "1fr", lg: "270px 1fr" }}
              gap={{ base: 7, lg: 12 }}
            >
              <Box>
                <Kicker light>So läuft es ab</Kicker>
                <Heading
                  mt={5}
                  fontSize={{ base: "31px", md: "39px" }}
                  lineHeight="1.02"
                  letterSpacing="-.045em"
                  fontWeight="560"
                >
                  Von Ankommen bis Nachspüren.
                </Heading>
              </Box>
              <Box>
                {PROCESS.map((step, index) => (
                  <Grid
                    key={step.no}
                    templateColumns={{ base: "44px 1fr", md: "52px 190px 1fr" }}
                    gap={{ base: 3, md: 6 }}
                    py={5}
                    borderTop={
                      index === 0 ? "1px solid rgba(255,255,255,.18)" : "0"
                    }
                    borderBottom="1px solid rgba(255,255,255,.18)"
                  >
                    <Text
                      color="rgba(255,255,255,.45)"
                      fontSize="11px"
                      fontWeight="700"
                    >
                      {step.no}
                    </Text>
                    <Text fontWeight="700" fontSize="15px">
                      {step.title}
                    </Text>
                    <Text
                      gridColumn={{ base: "2", md: "3" }}
                      color="rgba(255,255,255,.65)"
                      fontSize="13px"
                      lineHeight="1.7"
                    >
                      {step.short}
                    </Text>
                  </Grid>
                ))}
              </Box>
            </Grid>
          </Box>
        </Container>

        <Box py={{ base: 14, md: 20 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Grid templateColumns={{ base: "1fr", lg: ".9fr 1.1fr" }} gap={4}>
              <Photo
                src={IMAGES.studio}
                alt="Ruhige Studioatmosphäre"
                height={{ base: "390px", md: "560px" }}
              />
              <Flex
                bg={colors.warmBeige}
                rounded="32px"
                p={{ base: 6, md: 8 }}
                direction="column"
                justify="center"
              >
                <Kicker>Über mich</Kicker>
                <Display mt={5} maxW="640px">
                  Wie ich zur Klangmeditation kam.
                </Display>
                <Text
                  mt={6}
                  color="#77695A"
                  fontSize="15px"
                  lineHeight="1.8"
                  maxW="650px"
                >
                  Mein Name ist Teodora Abel. Seit 15 Jahren arbeite ich als
                  Heilerziehungspflegerin mit Menschen mit Behinderung – bis
                  heute in Vollzeit. Diese Arbeit hat mich gelehrt, wie wichtig
                  echtes Zuhören, Empathie und ein Rahmen ohne Bewertung sind.
                </Text>
                <Text
                  mt={4}
                  color="#817465"
                  fontSize="15px"
                  lineHeight="1.8"
                  maxW="650px"
                >
                  Eine monatelange Nepal-Reise, meine tägliche Meditationspraxis
                  und später die Ausbildung mit Kristallklangschalen haben
                  meinen persönlichen Weg ergänzt. Heute verbinde ich diese
                  Erfahrungen in meinem Klangstudio in Mülheim.
                </Text>
                <Action
                  href="/ueber-mich"
                  secondary
                  mt={6}
                  alignSelf="flex-start"
                >
                  Meine Geschichte
                </Action>
              </Flex>
            </Grid>
          </Container>
        </Box>

        <Section
          kicker="Erfahrungen"
          title="Eindrücke nach der Klangmeditation."
          intro="Manche finden schnell zur Ruhe, anderen fällt das Abschalten schwerer. Hier erzählen Kundinnen und Kunden von ihren Sitzungen."
        >
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {REVIEWS.slice(7, 10).map(([quote, author]) => (
              <Box
                key={author}
                bg={colors.paper}
                border="1px solid rgba(182,147,86,.15)"
                rounded="24px"
                p={6}
              >
                <Text
                  fontFamily='Georgia, "Times New Roman", serif'
                  fontSize="19px"
                  lineHeight="1.5"
                  color="#674F35"
                >
                  “{quote}”
                </Text>
                <Text
                  mt={5}
                  color={colors.muted}
                  fontSize="11px"
                  fontWeight="760"
                >
                  {author}
                </Text>
              </Box>
            ))}
          </Grid>
          <Action href="/erfahrungen" secondary mt={7}>
            Mehr Erfahrungen
          </Action>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box
            bg={colors.paper}
            rounded={{ base: "26px", md: "34px" }}
            p={{ base: 6, md: 8 }}
          >
            <Grid
              templateColumns={{ base: "1fr", lg: "280px 1fr" }}
              gap={{ base: 7, lg: 12 }}
            >
              <Box>
                <Kicker>FAQ</Kicker>
                <Heading
                  mt={5}
                  fontSize={{ base: "31px", md: "39px" }}
                  lineHeight="1.02"
                  letterSpacing="-.045em"
                  fontWeight="560"
                >
                  Gut zu wissen vor dem ersten Termin.
                </Heading>
              </Box>
              <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gapX={8}>
                {FAQS.slice(0, 6).map((item) => (
                  <Box
                    key={item.q}
                    py={5}
                    borderTop="1px solid"
                    borderColor={colors.line}
                  >
                    <Heading fontSize="15px" fontWeight="700" lineHeight="1.45">
                      {item.q}
                    </Heading>
                    <Text
                      mt={3}
                      color={colors.muted}
                      fontSize="13px"
                      lineHeight="1.7"
                    >
                      {item.a}
                    </Text>
                  </Box>
                ))}
              </Grid>
            </Grid>
          </Box>
        </Container>

        <Box py={{ base: 12, md: 16 }}>
          <Container maxW="1240px" px={{ base: 5, md: 7 }}>
            <Notice>
              <strong>Wichtiger Hinweis:</strong> Klangmeditation ist als
              Entspannungsangebot gedacht und ersetzt keine medizinische,
              psychotherapeutische oder heilkundliche Behandlung. Bei bestimmten
              Vorerkrankungen, akuten Beschwerden oder im ersten
              Schwangerschaftsdrittel ist vorab Rücksprache mit einer
              behandelnden Fachperson sinnvoll.
            </Notice>
          </Container>
        </Box>
      </SiteShell>
    </>
  );
}

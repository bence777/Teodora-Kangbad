import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Text,
} from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Display, Kicker, Photo } from "../components/ui";
import { colors } from "../styles/colors";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, PROCESS, SITE } from "../data/site";

export default function Ablauf() {
  const [step, setStep] = useState(0);
  const current = PROCESS[step];

  return (
    <>
      <Seo
        title="Ablauf einer Klangmeditation"
        description="So läuft eine Klangmeditation bei Teodora Abel ab: Ankommen, Einstimmen, Klangbad, Nachspüren und ein ruhiger Abschluss."
        path="/ablauf"
      />

      <SiteShell>
        <PageHero
          kicker="Ablauf"
          title="So läuft deine Klangmeditation ab."
          text="Wir beginnen mit einem kurzen Gespräch, dann folgen Einstimmung, Klangbad und eine Ruhephase. Tempo und Lautstärke passe ich an dich an."
          image={IMAGES.session}
          imageAlt="Vorbereitung einer Klangsession"
          tone="dark"
        />

        <Box py={{ base: 10, md: 16 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box
              bg={colors.paper}
              rounded={{ base: "24px", md: "36px" }}
              p={{ base: 4, sm: 5, md: 8 }}
              overflow="hidden"
            >
              <Grid
                templateColumns={{ base: "1fr", lg: "320px minmax(0, 1fr)" }}
                gap={{ base: 6, md: 8, lg: 14 }}
                alignItems="stretch"
              >
                <Box minW={0}>
                  <Kicker>Deine Sitzung</Kicker>

                  <Display
                    mt={4}
                    fontSize={{
                      base: "34px",
                      sm: "40px",
                      md: "48px",
                      lg: "inherit",
                    }}
                    lineHeight={{ base: "1.02", lg: "inherit" }}
                  >
                    Fünf ruhige Schritte.
                  </Display>

                  <Grid
                    mt={{ base: 6, md: 7 }}
                    templateColumns={{
                      base: "1fr",
                      sm: "repeat(2, minmax(0, 1fr))",
                      lg: "1fr",
                    }}
                    gap={2}
                    w="full"
                  >
                    {PROCESS.map((item, index) => (
                      <Button
                        key={item.no}
                        onClick={() => setStep(index)}
                        aria-pressed={step === index}
                        w="full"
                        minW={0}
                        minH={{ base: "48px", lg: "52px" }}
                        h="auto"
                        justifyContent="flex-start"
                        whiteSpace="normal"
                        textAlign="left"
                        lineHeight="1.3"
                        px={4}
                        py={3}
                        rounded="14px"
                        bg={step === index ? colors.ink : colors.bg}
                        color={step === index ? "white" : colors.ink}
                        border="1px solid"
                        borderColor={step === index ? colors.ink : colors.line}
                        fontSize={{ base: "12px", md: "13px" }}
                        fontWeight="760"
                      >
                        {item.no} · {item.title}
                      </Button>
                    ))}
                  </Grid>
                </Box>

                <Flex
                  minW={0}
                  minH={{ base: "360px", sm: "390px", lg: "520px" }}
                  bg={step % 2 === 0 ? colors.beige : colors.warmBeige}
                  rounded={{ base: "22px", md: "30px" }}
                  p={{ base: 5, sm: 6, md: 8 }}
                  direction="column"
                  justify="space-between"
                  gap={{ base: 8, md: 10 }}
                  overflow="hidden"
                >
                  <Text
                    color={colors.accent}
                    fontSize="11px"
                    fontWeight="800"
                    letterSpacing=".14em"
                  >
                    SCHRITT {current.no}
                  </Text>

                  <Box minW={0}>
                    <Heading
                      fontSize={{
                        base: "28px",
                        sm: "32px",
                        md: "40px",
                      }}
                      lineHeight="1.02"
                      letterSpacing="-.045em"
                      fontWeight="560"
                      overflowWrap="anywhere"
                    >
                      {current.title}
                    </Heading>

                    <Text
                      mt={5}
                      color="#776A5A"
                      fontSize={{ base: "14px", md: "15px" }}
                      lineHeight="1.85"
                      maxW="650px"
                    >
                      {current.text}
                    </Text>
                  </Box>

                  <Box pt={6} borderTop="1px solid rgba(154,122,73,.20)">
                    <Text
                      fontFamily="Georgia, serif"
                      fontSize={{ base: "18px", md: "22px" }}
                      lineHeight="1.5"
                      color="#6C5438"
                      overflowWrap="anywhere"
                    >
                      {current.short}
                    </Text>
                  </Box>
                </Flex>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section
          kicker="Was du mitbringst"
          title="Handtuch, bequeme Kleidung und warme Socken."
          intro="Du brauchst nicht viel mitzubringen. Hauptsache, du kannst es dir bequem machen."
        >
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[
              ["Ein großes Handtuch", "Als Unterlage für die Matte."],
              ["Bequeme Kleidung", "Nichts Enges; warme Socken sind sinnvoll."],
              ["Offenheit", "Du musst keine Meditationserfahrung mitbringen."],
            ].map(([title, text]) => (
              <Box key={title} bg={colors.paper} rounded="24px" p={6}>
                <Heading
                  fontSize="19px"
                  fontWeight="650"
                  letterSpacing="-.03em"
                >
                  {title}
                </Heading>
                <Text
                  mt={3}
                  color={colors.muted}
                  fontSize="13px"
                  lineHeight="1.7"
                >
                  {text}
                </Text>
              </Box>
            ))}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Grid templateColumns={{ base: "1fr", lg: ".9fr 1.1fr" }} gap={4}>
            <Flex
              bg={colors.accentDark}
              color="white"
              rounded="32px"
              p={{ base: 6, md: 8 }}
              direction="column"
              justify="space-between"
              minH={{ base: "380px", md: "520px" }}
            >
              <Kicker light>Nach dem Klang</Kicker>

              <Box>
                <Heading
                  fontSize={{ base: "30px", md: "39px" }}
                  lineHeight="1.04"
                  letterSpacing="-.045em"
                  fontWeight="560"
                >
                  Nach den Klängen bleibt Zeit in Stille.
                </Heading>

                <Text
                  mt={5}
                  color="rgba(255,255,255,.65)"
                  fontSize="14px"
                  lineHeight="1.8"
                >
                  Nach dem Klangbad bleiben etwa zehn Minuten zum Nachspüren.
                  Erst danach begleiten dich sanfte Koshi-Klänge und ein paar
                  ruhige Worte langsam wieder zurück in den Raum.
                </Text>
              </Box>
            </Flex>

            <Photo
              src={IMAGES.studio}
              alt="Ruhige Atmosphäre zum Nachspüren"
              height={{ base: "390px", md: "520px" }}
            />
          </Grid>
        </Container>

        <Section
          kicker="Erster Termin"
          title="Noch Fragen, bevor du zusagst?"
          compact
        >
          <Text
            color={colors.muted}
            fontSize="14px"
            lineHeight="1.8"
            maxW="720px"
          >
            Ruf mich gern an, wenn du vor deinem ersten Termin noch etwas wissen
            möchtest. So können wir Fragen oder Besonderheiten ganz
            unkompliziert besprechen.
          </Text>

          <Flex mt={6} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action>
            <Action href="/faq" secondary>
              Häufige Fragen
            </Action>
          </Flex>
        </Section>
      </SiteShell>
    </>
  );
}

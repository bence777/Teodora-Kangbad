import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Display, Kicker, Notice } from "../components/ui";
import { colors } from "../styles/colors";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const groups = [
  [
    "Zeit für dich",
    "Wenn dein Alltag einfach zu voll ist",
    "Wenn Termine, Erreichbarkeit und Gedanken kaum Pause machen, darf diese Zeit nur dir gehören. Du musst nicht schon entspannt ankommen – du darfst erst hier langsam zur Ruhe finden.",
  ],
  [
    "Gemeinsam",
    "Für Paare",
    "Manchmal tut es gut, gemeinsam eine Pause zu haben, in der nichts organisiert, geklärt oder geleistet werden muss. Ihr dürft zusammen ankommen und trotzdem jede Person ganz bei sich bleiben.",
  ],
  [
    "Nähe",
    "Für Mutter & Kind",
    "Ein liebevoller, bewertungsfreier Raum für euch beide. Bewegung, Unruhe, Nähe, Geräusche oder eine Pause gehören dazu, wenn ihr sie gerade braucht.",
  ],
  [
    "Schwangerschaft",
    "Für werdende Mütter ab dem 2. Trimester",
    "Ab dem zweiten Trimester kann ich dir einen besonders behutsamen Rahmen schenken – mit bequemer Lagerung, angepasster Lautstärke und viel Zeit zum Durchatmen.",
    "sand",
  ],
  [
    "Individuell",
    "Für Kinder & Erwachsene mit Behinderung",
    "Nicht der Mensch muss sich an die Sitzung anpassen, sondern die Sitzung an den Menschen. Tempo, Lautstärke, Position und Pausen dürfen so individuell sein, wie es gerade guttut.",
    "beige",
  ],
  [
    "Vertraute Umgebung",
    "Für Senioren & Menschen mit Demenz",
    "Wenn der vertraute Ort Sicherheit gibt, komme ich nach Absprache auch direkt in Senioren- und Pflegeeinrichtungen. Wir orientieren uns ganz an Tagesform, Aufmerksamkeit und Wohlbefinden.",
  ],
  [
    "Schwere Zeiten",
    "Für Menschen in belastenden Lebensphasen",
    "Wenn gerade vieles schwer ist, kann ein geschützter Moment ohne Erwartungen wohltuend sein. Du musst nichts erklären oder lösen. Wichtig: Klangmeditation ist dabei Begleitung zur Entspannung, keine Therapie.",
    "sand",
  ],
  [
    "Leise Begleitung",
    "Für Hospiz & Palliativbereich",
    "In der letzten Lebensphase darf Begleitung besonders still, würdevoll und behutsam sein. Termine werden immer passend zur Situation und gemeinsam mit Angehörigen und Pflegepersonal abgestimmt.",
  ],
];

const cautions = [
  [
    "1. Trimester",
    "Im ersten Schwangerschaftsdrittel biete ich keine Klangbäder an. Ab dem 2. Trimester bist du herzlich willkommen; bei Unsicherheiten kläre die Teilnahme bitte vorher ärztlich ab.",
  ],
  [
    "Epilepsie",
    "Bei Epilepsie oder epileptischer Neigung sollte vor einem Termin ärztlich geklärt werden, ob die Reize durch Klang und Schwingung für dich geeignet sind.",
  ],
  [
    "Akute psychische Krise",
    "Bei akuten Psychosen, unbehandelter Schizophrenie, schweren Wahnvorstellungen oder einer akuten psychischen Krise biete ich ohne vorherige fachliche Rücksprache keine Klangmeditation an.",
  ],
  [
    "Frische Operationen, offene Wunden oder Thrombosen",
    "Nach sehr frischen Eingriffen oder bei akuten Gefäßerkrankungen sollte dein Körper zuerst in Ruhe heilen. Bitte hole vor einem Termin medizinischen Rat ein.",
  ],
  [
    "Herzschrittmacher & elektronische Implantate",
    "Bei Herzschrittmachern oder anderen elektronischen Implantaten biete ich die Klangmeditation aus Vorsicht nicht an.",
  ],
  [
    "Hörgerät, Tinnitus & empfindliches Gehör",
    "Ein Hörgerät kann je nach Empfindlichkeit getragen oder herausgenommen werden. Die Lautstärke passe ich individuell an. Bei Tinnitus oder sehr empfindlichem Gehör klären wir vorher in Ruhe, was sich sicher und angenehm anfühlt.",
  ],
];

export default function FuerWen() {
  const schemas = [
    localBusinessSchema(),
    breadcrumbSchema([
      { name: "Startseite", path: "/" },
      { name: "Für wen", path: "/fuer-wen" },
    ]),
  ];
  return (
    <>
      <Seo
        title="Für wen ist Klangmeditation geeignet?"
        description="Für Vielbeschäftigte, Paare, Mutter & Kind, Menschen mit Behinderung, Senioren und weitere Lebenssituationen – mit Hinweisen zur Teilnahme und zur vorherigen Rücksprache."
        path="/fuer-wen"
        schema={schemas}
      />
      <SiteShell>
        <PageHero
          kicker="Für wen?"
          title="Für wen ich Klangmeditation anbiete."
          text="Meine Sitzungen richten sich an Einzelpersonen, Paare, Familien und Menschen in unterschiedlichen Lebenssituationen. Hier findest du auch die Hinweise, die vor einer Teilnahme wichtig sind."
          image={IMAGES.hero}
          imageAlt="Ruhige Klangschale in heller Umgebung"
        >
          <Flex mt={6} gap={3} wrap="wrap">
            <Action href="#orientierung">Für wen es passen kann</Action>
            <Action href="#vorsicht" secondary>
              Wann vorher abklären?
            </Action>
          </Flex>
        </PageHero>

        <Box id="orientierung" scrollMarginTop="110px">
          <Section
            kicker="Für dich da"
            title="Sitzungen für unterschiedliche Bedürfnisse."
            intro="Die Beispiele helfen dir bei der Auswahl. Wenn du Fragen zur Teilnahme hast, ruf mich gern an."
          >
            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={3}>
              {groups.map(([tag, title, text, tone = "paper"]) => (
                <Box
                  key={title}
                  bg={colors[tone]}
                  rounded="24px"
                  p={6}
                  border="1px solid"
                  borderColor={tone === "sand" ? colors.goldSoft : colors.line}
                >
                  <Text
                    fontSize="10px"
                    fontWeight="800"
                    textTransform="uppercase"
                    letterSpacing=".12em"
                    color={tone === "sand" ? colors.gold : colors.accent}
                  >
                    {tag}
                  </Text>
                  <Heading
                    mt={4}
                    fontSize="20px"
                    letterSpacing="-.03em"
                    fontWeight="650"
                  >
                    {title}
                  </Heading>
                  <Text
                    mt={3}
                    color={colors.muted}
                    fontSize="13px"
                    lineHeight="1.8"
                  >
                    {text}
                  </Text>
                </Box>
              ))}
            </Grid>
          </Section>
        </Box>

        <Box id="vorsicht" scrollMarginTop="110px" py={{ base: 4, md: 6 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box
              bg={colors.sand}
              rounded={{ base: "26px", md: "36px" }}
              p={{ base: 6, md: 8 }}
              border="1px solid"
              borderColor={colors.goldSoft}
            >
              <Grid
                templateColumns={{ base: "1fr", lg: ".72fr 1.28fr" }}
                gap={{ base: 8, lg: 12 }}
                alignItems="start"
              >
                <Box>
                  <Kicker>Bitte vor dem Termin beachten</Kicker>
                  <Display mt={5}>
                    Wann Klangmeditation nicht oder nur nach Rücksprache passend
                    ist.
                  </Display>
                  <Text
                    mt={5}
                    color={colors.muted}
                    fontSize="13px"
                    lineHeight="1.85"
                    maxW="530px"
                  >
                    Bitte lies diese Hinweise vor deinem ersten Termin. Bei
                    gesundheitlichen Fragen kläre die Teilnahme mit deiner
                    behandelnden Fachperson ab.
                  </Text>
                  <Notice mt={6}>
                    Diese Hinweise ersetzen keine medizinische Einschätzung.
                    Wenn eine Erkrankung, ein Implantat, eine Schwangerschaft
                    oder akute Beschwerden eine Rolle spielen, ist die
                    behandelnde Ärztin, der behandelnde Arzt oder eine andere
                    geeignete Fachperson die richtige Anlaufstelle für die
                    medizinische Abklärung.
                  </Notice>
                </Box>
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={3}>
                  {cautions.map(([title, text]) => (
                    <Box
                      key={title}
                      p={5}
                      rounded="20px"
                      bg={colors.paper}
                      border="1px solid"
                      borderColor={colors.line}
                    >
                      <Text
                        fontSize="10px"
                        fontWeight="800"
                        textTransform="uppercase"
                        letterSpacing=".1em"
                        color={colors.gold}
                      >
                        Gut zu wissen
                      </Text>
                      <Heading
                        mt={3}
                        fontSize="16px"
                        lineHeight="1.35"
                        fontWeight="700"
                      >
                        {title}
                      </Heading>
                      <Text
                        mt={3}
                        color={colors.muted}
                        fontSize="12px"
                        lineHeight="1.75"
                      >
                        {text}
                      </Text>
                    </Box>
                  ))}
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section
          kicker="Klare Grenze"
          title="Klangmeditation begleitet Entspannung – sie ist keine medizinische Behandlung."
          compact
        >
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[
              [
                "Keine Diagnose",
                "Ich stelle keine medizinischen oder psychotherapeutischen Diagnosen.",
              ],
              [
                "Kein Heilversprechen",
                "Ich verspreche keine Heilung und keine bestimmte körperliche oder psychische Wirkung.",
              ],
              [
                "Ergänzend, nicht ersetzend",
                "Klangmeditation kann eine persönliche Entspannungsroutine begleiten, ersetzt aber niemals ärztliche, psychotherapeutische, heilkundliche oder medikamentöse Behandlung.",
              ],
            ].map(([title, text]) => (
              <Box
                key={title}
                borderTop="1px solid"
                borderColor={colors.line}
                pt={5}
              >
                <Heading fontSize="17px" fontWeight="700">
                  {title}
                </Heading>
                <Text
                  mt={3}
                  color={colors.muted}
                  fontSize="13px"
                  lineHeight="1.75"
                >
                  {text}
                </Text>
              </Box>
            ))}
          </Grid>
          <Flex mt={7} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>Persönlich nachfragen</Action>
            <Action href="/faq" secondary>
              FAQ ansehen
            </Action>
          </Flex>
        </Section>
      </SiteShell>
    </>
  );
}

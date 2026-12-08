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
import { Action, Display, Kicker, Notice } from "../components/ui";
import { colors } from "../styles/colors";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SERVICES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const filters = [
  ["alle", "Alle"],
  ["studio", "Im Studio"],
  ["vor-ort", "Vor Ort"],
  ["gemeinsam", "Gemeinsam"],
  ["einzeln", "Individuell"],
];

export default function Angebote() {
  const [filter, setFilter] = useState("alle");
  const visibleServices =
    filter === "alle"
      ? SERVICES
      : SERVICES.filter((service) => service.tags.includes(filter));
  const schemas = [
    localBusinessSchema(),
    breadcrumbSchema([
      { name: "Startseite", path: "/" },
      { name: "Angebote", path: "/angebote" },
    ]),
  ];

  return (
    <>
      <Seo
        title="Klangmeditation Angebote in Mülheim"
        description="Klangmeditation in Mülheim für Einzelpersonen, Paare, Mutter & Kind, Schwangerschaft, Menschen mit Behinderung, Senioren sowie Hospiz- und Palliativbegleitung."
        path="/angebote"
        schema={schemas}
      />
      <SiteShell>
        <PageHero
          kicker="Angebote"
          title="Meine Angebote für Klangmeditation."
          text="Ich biete Sitzungen für Einzelpersonen, Paare, Mutter und Kind sowie Begleitungen in Einrichtungen an. Für ausgewählte Angebote sind auch Hausbesuche möglich."
          image={IMAGES.session}
          imageAlt="Vorbereitete Klangschalen für eine Klangmeditation in Mülheim"
        />

        <Box py={{ base: 12, md: 16 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box
              bg={colors.paper}
              rounded={{ base: "26px", md: "36px" }}
              p={{ base: 6, md: 8 }}
            >
              <Grid
                templateColumns={{ base: "1fr", lg: "270px 1fr" }}
                gap={{ base: 8, lg: 12 }}
              >
                <Box>
                  <Kicker>Angebote auswählen</Kicker>
                  <Text
                    mt={4}
                    color={colors.muted}
                    fontSize="13px"
                    lineHeight="1.75"
                  >
                    Wähle aus, ob du ins Studio kommen möchtest, eine gemeinsame
                    Sitzung suchst oder eine Begleitung vor Ort brauchst.
                  </Text>
                  <Action href="/preise" secondary mt={6}>
                    Gesamte Preisliste
                  </Action>
                </Box>
                <Box>
                  <Flex gap={2} wrap="wrap" mb={7}>
                    {filters.map(([key, label]) => (
                      <Button
                        key={key}
                        onClick={() => setFilter(key)}
                        aria-pressed={filter === key}
                        h="42px"
                        px={4.5}
                        rounded="14px"
                        bg={filter === key ? colors.ink : colors.bg}
                        color={filter === key ? "white" : colors.ink}
                        border="1px solid"
                        borderColor={filter === key ? colors.ink : colors.line}
                        fontSize="12px"
                        fontWeight="760"
                      >
                        {label}
                      </Button>
                    ))}
                  </Flex>
                  <Grid
                    templateColumns={{ base: "1fr", md: "1fr 1fr" }}
                    gap={3}
                  >
                    {visibleServices.map((item, index) => (
                      <Flex
                        key={item.id}
                        bg={index % 3 === 1 ? colors.beige : colors.bg}
                        rounded="24px"
                        p={6}
                        direction="column"
                        minH="290px"
                        justify="space-between"
                      >
                        <Box>
                          <Text
                            fontSize="10px"
                            fontWeight="800"
                            letterSpacing=".12em"
                            textTransform="uppercase"
                            color={colors.muted}
                          >
                            {item.eyebrow}
                          </Text>
                          <Heading
                            mt={4}
                            fontSize="23px"
                            letterSpacing="-.035em"
                            fontWeight="620"
                          >
                            {item.cardTitle}
                          </Heading>
                          <Text
                            mt={4}
                            color={colors.muted}
                            fontSize="13px"
                            lineHeight="1.75"
                          >
                            {item.short}
                          </Text>
                        </Box>
                        <Flex
                          mt={7}
                          justify="space-between"
                          align="end"
                          gap={4}
                        >
                          <Box>
                            <Text fontSize="10px" color={colors.muted}>
                              ab
                            </Text>
                            <Text
                              mt={1}
                              fontSize="24px"
                              fontWeight="700"
                              letterSpacing="-.04em"
                            >
                              {item.priceFrom} €
                            </Text>
                          </Box>
                          <Action
                            href={`/klangmeditation/${item.slug}`}
                            secondary
                            minH="42px"
                            px={4}
                          >
                            Details
                          </Action>
                        </Flex>
                      </Flex>
                    ))}
                  </Grid>
                </Box>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section
          kicker="Persönliche Abstimmung"
          title="Was wir vor der Sitzung besprechen."
          intro="Wir besprechen Lautstärke, Tempo und besondere Bedürfnisse vorab. Das gilt auch für Begleitungen von Kindern, Menschen mit Behinderung und in Einrichtungen."
        >
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[
              [
                "Tagesform",
                "Was heute gut passt, kann beim nächsten Termin anders sein.",
              ],
              [
                "Bedürfnisse",
                "Was dir wichtig ist, besprechen wir vorher in Ruhe, damit du dich gut aufgehoben fühlst.",
              ],
              [
                "Ort",
                "Wenn der Weg ins Studio nicht gut möglich ist, komme ich für ausgewählte Angebote nach Absprache auch zu dir.",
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
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box
            bg={colors.accentDark}
            color="white"
            rounded={{ base: "26px", md: "36px" }}
            p={{ base: 6, md: 8 }}
          >
            <Grid
              templateColumns={{ base: "1fr", lg: "1fr .8fr" }}
              gap={{ base: 8, lg: 14 }}
              alignItems="end"
            >
              <Box>
                <Kicker light>Terminvereinbarung</Kicker>
                <Display light mt={5}>
                  Am liebsten persönlich am Telefon.
                </Display>
              </Box>
              <Box>
                <Text
                  color="rgba(255,255,255,.68)"
                  fontSize="14px"
                  lineHeight="1.8"
                >
                  Ruf mich an, wenn du einen Termin vereinbaren möchtest oder
                  Fragen zu einem Angebot hast. Du erreichst mich montags bis
                  samstags von 15:00 bis 19:00 Uhr. Tagsüber arbeite ich als
                  Heilerziehungspflegerin.
                </Text>
                <Flex mt={6} gap={3} wrap="wrap">
                  <Action href={SITE.phoneHref} light>
                    {SITE.phoneDisplay}
                  </Action>
                  <Action href="/preise" light secondary>
                    Preise ansehen
                  </Action>
                </Flex>
              </Box>
            </Grid>
          </Box>
        </Container>

        <Section
          kicker="Wichtiger Hinweis"
          title="Manchmal ist eine kurze Rücksprache vorher wichtig."
          compact
        >
          <Notice>
            Besonders bei Epilepsie, akuten psychischen Krisen, frischen
            Operationen, offenen Wunden, Thrombosen, Herzschrittmachern bzw.
            elektronischen Implantaten sowie sehr empfindlichem Gehör oder
            Tinnitus ist Vorsicht oder fachliche Rücksprache sinnvoll. In der
            Schwangerschaft ist das Angebot erst ab dem 2. Trimester vorgesehen.
          </Notice>
          <Action href="/fuer-wen" secondary mt={6}>
            Hinweise im Detail
          </Action>
        </Section>
      </SiteShell>
    </>
  );
}

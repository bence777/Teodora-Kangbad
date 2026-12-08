import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Display, Kicker } from "../components/ui";
import { colors } from "../styles/colors";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { SITE } from "../data/site";

const weekdays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa"];

export default function Kontakt() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.join(", "))}`;
  return (
    <>
      <Seo
        title="Kontakt & Anfahrt"
        description="Teodora Abel in Mülheim kontaktieren: telefonisch oder per E-Mail. Klangsitzungen und persönliche Terminvereinbarung Montag bis Samstag von 15:00 bis 19:00 Uhr."
        path="/kontakt"
      />
      <SiteShell>
        <PageHero
          kicker="Kontakt & Termin"
          title="Ruf mich an oder schreib mir."
          text="Termine vereinbaren wir telefonisch oder per E-Mail. Sitzungen und persönliche Terminabsprachen sind montags bis samstags von 15:00 bis 19:00 Uhr möglich."
        >
          <Flex mt={6} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action>
            <Action href={SITE.emailHref} secondary>
              E-Mail schreiben
            </Action>
            <Action href={maps} secondary target="_blank" rel="noreferrer">
              Adresse in Maps öffnen
            </Action>
          </Flex>
        </PageHero>

        <Box py={{ base: 12, md: 16 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={4}>
              <Flex
                bg={colors.accentDark}
                color="white"
                rounded="32px"
                p={{ base: 6, md: 8 }}
                minH={{ base: "390px", md: "500px" }}
                direction="column"
                justify="space-between"
              >
                <Kicker light>Klangsitzungen & Terminvereinbarung</Kicker>
                <Box>
                  <Heading
                    fontSize={{ base: "31px", md: "42px" }}
                    lineHeight="1.02"
                    letterSpacing="-.05em"
                    fontWeight="560"
                  >
                    Montag bis Samstag
                    <br />
                    15:00–19:00 Uhr
                  </Heading>
                  <Text
                    mt={5}
                    color="rgba(255,255,255,.72)"
                    fontSize="13px"
                    lineHeight="1.8"
                    maxW="560px"
                  >
                    Tagsüber arbeite ich in Vollzeit als Heilerziehungspflegerin
                    mit Menschen mit Behinderung. Deshalb kann ich meine
                    Klangsitzungen und die persönliche Terminvereinbarung in
                    diesem Zeitfenster anbieten. Wenn ich gerade in einer
                    Sitzung bin und nicht ans Telefon gehen kann, hinterlasse
                    mir einfach deinen Namen und deine Telefonnummer auf der
                    Mailbox oder schreib mir an {SITE.email}.
                  </Text>
                </Box>
                <Grid templateColumns="repeat(6,1fr)" gap={2}>
                  {weekdays.map((day) => (
                    <Box
                      key={day}
                      textAlign="center"
                      py={3}
                      rounded="13px"
                      bg="rgba(255,255,255,.07)"
                      border="1px solid rgba(255,255,255,.14)"
                    >
                      <Text fontSize="10px" fontWeight="800">
                        {day}
                      </Text>
                      <Text mt={1} fontSize="9px" color="rgba(255,255,255,.58)">
                        15–19
                      </Text>
                    </Box>
                  ))}
                </Grid>
              </Flex>
              <Flex
                bg={colors.beige}
                rounded="32px"
                p={{ base: 6, md: 8 }}
                minH={{ base: "360px", md: "480px" }}
                direction="column"
                justify="space-between"
              >
                <Kicker>Studio</Kicker>
                <Box>
                  <Display maxW="560px">
                    {SITE.address[0]}
                    <br />
                    {SITE.address[1]}
                  </Display>
                  <Text
                    mt={5}
                    color="#776A5A"
                    fontSize="13px"
                    lineHeight="1.8"
                    maxW="560px"
                  >
                    Mein Studio liegt in einem ruhigen Wohngebiet. Wenn du mit
                    dem Auto kommst, findest du kostenfreie Parkmöglichkeiten an
                    der Straße und in einer nahegelegenen Sackgasse – je
                    nachdem, was gerade frei ist.
                  </Text>
                </Box>
                <Action
                  href={maps}
                  secondary
                  target="_blank"
                  rel="noreferrer"
                  alignSelf="flex-start"
                >
                  Route öffnen
                </Action>
              </Flex>
            </Grid>
          </Container>
        </Box>

        <Section
          kicker="Mit Bus & Straßenbahn"
          title="Vom Mülheimer Hauptbahnhof in wenigen Minuten Richtung Studio."
          intro="Auch mit Bus und Straßenbahn kommst du unkompliziert zu mir. Von der Haltestelle Von-Bock-Straße sind es nur etwa fünf Minuten zu Fuß."
        >
          <Grid templateColumns={{ base: "1fr", md: "repeat(4,1fr)" }} gap={3}>
            {[
              ["01", "Hauptbahnhof", "Start am Mülheimer Hauptbahnhof."],
              ["02", "104 / 112", "Straßenbahnlinie 104 oder 112."],
              ["03", "130 / 151", "Alternativ Buslinie 130 oder 151."],
              [
                "04",
                "Von-Bock-Straße",
                "Aussteigen und etwa fünf Minuten zu Fuß bis Thomasstraße 25.",
              ],
            ].map(([no, title, text]) => (
              <Box key={no} bg={colors.paper} rounded="22px" p={5}>
                <Text color="#A48F6B" fontSize="10px" fontWeight="800">
                  {no}
                </Text>
                <Heading mt={4} fontSize="17px" fontWeight="650">
                  {title}
                </Heading>
                <Text
                  mt={3}
                  color={colors.muted}
                  fontSize="12px"
                  lineHeight="1.7"
                >
                  {text}
                </Text>
              </Box>
            ))}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box
            bg={colors.warmBeige}
            rounded={{ base: "26px", md: "36px" }}
            p={{ base: 6, md: 8 }}
          >
            <Grid
              templateColumns={{ base: "1fr", lg: "1fr .8fr" }}
              gap={{ base: 8, lg: 12 }}
              alignItems="end"
            >
              <Box>
                <Kicker>Hausbesuche</Kicker>
                <Display mt={5}>
                  Ausgewählte Angebote auch bei dir zu Hause.
                </Display>
              </Box>
              <Box>
                <Text color="#776A5A" fontSize="14px" lineHeight="1.8">
                  Für ausgewählte Angebote komme ich nach persönlicher Absprache
                  auch zu dir nach Hause sowie in Senioren-, Pflege- und
                  Hospizeinrichtungen. Zum jeweiligen Sitzungspreis kommen
                  Fahrtkosten für Anfahrt und Benzin hinzu. Die Höhe richtet
                  sich nach der Entfernung und wird immer vor dem Termin
                  transparent mit dir abgesprochen.
                </Text>
                <Action href="/angebote" secondary mt={6}>
                  Angebote ansehen
                </Action>
              </Box>
            </Grid>
          </Box>
        </Container>
      </SiteShell>
    </>
  );
}

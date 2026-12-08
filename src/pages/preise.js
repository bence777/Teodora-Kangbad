import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Kicker, Notice } from "../components/ui";
import { colors } from "../styles/colors";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { PriceCards } from "../components/Pricing";
import { SERVICES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

export default function Preise() {
  const schemas = [
    localBusinessSchema(),
    breadcrumbSchema([
      { name: "Startseite", path: "/" },
      { name: "Preise", path: "/preise" },
    ]),
  ];

  return (
    <>
      <Seo
        title="Preise für Klangmeditation in Mülheim"
        description="Preise für Klangmeditation bei Teodora Abel in Mülheim: Einzelsitzung ab 70 €, Paarsitzung 100 €, Mutter-Kind 80 €, besondere Angebote ab 40 €."
        path="/preise"
        schema={schemas}
      />
      <SiteShell>
        <PageHero
          kicker="Preise"
          title="Sitzungen und Mehrfachkarten."
          text="Hier findest du die Preise für einzelne Termine sowie für 3er- und 5er-Karten. Fahrtkosten bei Hausbesuchen besprechen wir vor der Buchung."
        >
          <Flex mt={6} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>Termin vereinbaren</Action>
            <Action href="/angebote" secondary>
              Angebote vergleichen
            </Action>
          </Flex>
        </PageHero>

        <Section
          kicker="Preisliste"
          title="Alle Sitzungen auf einen Blick."
          intro="Die Mehrfachkarten gelten jeweils für das angegebene Angebot."
          side={false}
        >
          <Box display="grid" gap={{ base: 8, md: 10 }}>
            {SERVICES.map((service) => (
              <Box key={service.id} id={service.id} scrollMarginTop="110px">
                <Grid
                  templateColumns={{ base: "1fr", lg: "300px 1fr" }}
                  gap={{ base: 5, lg: 10 }}
                  alignItems="start"
                >
                  <Box>
                    <Kicker>{service.eyebrow}</Kicker>
                    <Heading
                      mt={4}
                      fontSize={{ base: "25px", md: "30px" }}
                      lineHeight="1.08"
                      letterSpacing="-.035em"
                      fontWeight="620"
                    >
                      {service.cardTitle}
                    </Heading>
                    <Text
                      mt={4}
                      color={colors.muted}
                      fontSize="13px"
                      lineHeight="1.75"
                    >
                      {service.short}
                    </Text>
                    <Action
                      href={`/klangmeditation/${service.slug}`}
                      secondary
                      mt={5}
                    >
                      Leistung im Detail
                    </Action>
                  </Box>
                  <PriceCards serviceId={service.id} compact />
                </Grid>
              </Box>
            ))}
          </Box>
        </Section>

        <Container
          maxW="1240px"
          px={{ base: 5, md: 7 }}
          pb={{ base: 10, md: 16 }}
        >
          <Notice>
            Gemäß § 19 UStG wird keine Umsatzsteuer berechnet und ausgewiesen.
            Bei Hausbesuchen und anderen Vor-Ort-Terminen kommen zum
            Sitzungspreis Fahrtkosten für Anfahrt und Benzin hinzu. Die Höhe
            richtet sich nach der Entfernung und wird immer vor dem Termin
            transparent mit dir abgesprochen. Individuelle Gruppenanfragen
            besprechen wir ebenfalls persönlich.
          </Notice>
          <Flex mt={6} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action>
            <Action href="/kontakt" secondary>
              Kontakt & Anfahrt
            </Action>
          </Flex>
        </Container>
      </SiteShell>
    </>
  );
}

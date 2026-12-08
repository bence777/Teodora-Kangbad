import { Box, Container, Flex, Grid, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Display, Kicker } from "../components/ui";
import { colors } from "../styles/colors";
import PageHero from "../components/PageHero";
import { IMAGES, REVIEWS, SITE } from "../data/site";

export default function Erfahrungen() {
  return (
    <>
      <Seo
        title="Erfahrungen mit der Klangmeditation"
        description="Kundenstimmen zur Klangmeditation bei Teodora Abel in Mülheim: persönliche Erfahrungen mit Ruhe, Entspannung, Skepsis und ganz unterschiedlichen Eindrücken."
        path="/erfahrungen"
      />
      <SiteShell>
        <PageHero
          kicker="Erfahrungen"
          title="Was Kundinnen und Kunden erzählen."
          text="Hier findest du persönliche Rückmeldungen zu meinen Sitzungen. Sie geben einen Einblick, wie unterschiedlich eine Klangmeditation erlebt werden kann."
          image={IMAGES.hero}
          imageAlt="Klangschale als Symbol für eine ruhige Auszeit"
          tone="dark"
        />

        <Box py={{ base: 12, md: 16 }}>
          <Container maxW="1240px" px={{ base: 5, md: 7 }}>
            <Grid
              templateColumns={{ base: "1fr", lg: "250px 1fr" }}
              gap={{ base: 8, lg: 13 }}
            >
              <Box>
                <Kicker>Stimmen von Kundinnen & Kunden</Kicker>
                <Text
                  mt={4}
                  color={colors.muted}
                  fontSize="13px"
                  lineHeight="1.75"
                >
                  Hier teilen Menschen ihre ganz persönlichen Eindrücke nach
                  einer Klangmeditation.
                </Text>
              </Box>
              <Box>
                {REVIEWS.map(([quote, author], index) => (
                  <Grid
                    key={`${author}-${index}`}
                    templateColumns={{ base: "1fr", md: "70px 1fr" }}
                    gap={{ base: 3, md: 6 }}
                    py={{ base: 6, md: 7 }}
                    borderTop={index === 0 ? "1px solid" : "0"}
                    borderBottom="1px solid"
                    borderColor={colors.line}
                  >
                    <Text
                      display={{ base: "none", md: "block" }}
                      color="#A48F6B"
                      fontSize="10px"
                      fontWeight="800"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Text>
                    <Box>
                      <Text
                        fontFamily='Georgia, "Times New Roman", serif'
                        fontSize={{ base: "19px", md: "23px" }}
                        lineHeight="1.55"
                        letterSpacing="-.015em"
                        color="#674F35"
                      >
                        “{quote}”
                      </Text>
                      <Text
                        mt={4}
                        color={colors.accent}
                        fontSize="11px"
                        fontWeight="800"
                      >
                        {author}
                      </Text>
                    </Box>
                  </Grid>
                ))}
              </Box>
            </Grid>
          </Container>
        </Box>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box
            bg={colors.beige}
            rounded={{ base: "26px", md: "36px" }}
            p={{ base: 6, md: 8 }}
          >
            <Grid
              templateColumns={{ base: "1fr", lg: "1fr .8fr" }}
              gap={{ base: 8, lg: 12 }}
              alignItems="end"
            >
              <Box>
                <Kicker>Vor deinem ersten Termin</Kicker>
                <Display mt={5}>Du möchtest es selbst ausprobieren?</Display>
              </Box>
              <Box>
                <Text color="#776A5A" fontSize="14px" lineHeight="1.8">
                  Wenn du Fragen hast oder einen Termin vereinbaren möchtest,
                  melde dich gern. Vorerfahrung mit Meditation brauchst du
                  nicht.
                </Text>
                <Flex mt={6} gap={3} wrap="wrap">
                  <Action href={SITE.phoneHref}>Termin besprechen</Action>
                  <Action href="/ablauf" secondary>
                    Ablauf ansehen
                  </Action>
                </Flex>
              </Box>
            </Grid>
          </Box>
        </Container>
      </SiteShell>
    </>
  );
}

import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { PriceCards } from "../components/Pricing";
import { SERVICES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

export default function Árak() {
  const schemas = [
    localBusinessSchema(),
    breadcrumbSchema([
      { name: "Főoldal", path: "/" },
      { name: "Árak", path: "/preise" },
    ]),
  ];

  return (
    <>
      <Seo
        title="Hangmeditáció árak Mülheimben"
        description="A Teodora Abel által kínált mülheimi hangmeditáció árai: egyéni alkalom 70 €-tól, páros alkalom 100 €, anya–gyermek alkalom 80 €, különleges szolgáltatások 40 €-tól."
        path="/preise"
        schema={schemas}
      />
      <SiteShell>
        <PageHero
          kicker="Árak"
          title="Hogy már előre, nyugodtan tudd, mire számíthatsz."
          text="Itt egy helyen megtalálod a hangmeditáció minden árát – egyéni, páros, anya–gyermek, várandósság alatti és helyszíni szolgáltatásokhoz. Ha többször szeretnél jönni, a 3 és 5 alkalmas bérletek árait is láthatod."
        >
          <Flex mt={6} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>Időpont egyeztetése</Action>
            <Action href="/angebote" secondary>Szolgáltatások összehasonlítása</Action>
          </Flex>
        </PageHero>

        <Section
          kicker="Árlista"
          title="Minden alkalom egy helyen."
          intro="Minden árat átláthatóan feltüntettem, hogy az időpont-egyeztetés előtt nyugodtan össze tudd hasonlítani a lehetőségeket."
          side={false}
        >
          <Box display="grid" gap={{ base: 8, md: 10 }}>
            {SERVICES.map((service) => (
              <Box key={service.id} id={service.id} scrollMarginTop="110px">
                <Grid templateColumns={{ base: "1fr", lg: "300px 1fr" }} gap={{ base: 5, lg: 10 }} alignItems="start">
                  <Box>
                    <Kicker>{service.eyebrow}</Kicker>
                    <Heading mt={4} fontSize={{ base: "25px", md: "30px" }} lineHeight="1.08" letterSpacing="-.035em" fontWeight="620">{service.cardTitle}</Heading>
                    <Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">{service.short}</Text>
                    <Action href={`/klangmeditation/${service.slug}`} secondary mt={5}>Részletek</Action>
                  </Box>
                  <PriceCards serviceId={service.id} compact />
                </Grid>
              </Box>
            ))}
          </Box>
        </Section>

        <Container maxW="1240px" px={{ base: 5, md: 7 }} pb={{ base: 10, md: 16 }}>
          <Notice>
            A német UStG 19. §-a alapján nem számítok fel és nem tüntetek fel áfát. Házhoz látogatás és más helyszíni alkalmak esetén az alkalom díján felül utazási és üzemanyagköltség merül fel. Ennek összege a távolságtól függ, és mindig előre, átláthatóan egyeztetjük. Egyedi csoportos megkereséseket szintén személyesen beszélünk át.
          </Notice>
          <Flex mt={6} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action>
            <Action href="/kontakt" secondary>Kapcsolat és megközelítés</Action>
          </Flex>
        </Container>
      </SiteShell>
    </>
  );
}

import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice, Photo } from "../../components/SiteShell";
import Section from "../../components/Section";
import Breadcrumbs from "../../components/Breadcrumbs";
import { PriceCards } from "../../components/Pricing";
import { IMAGES, SERVICES, SITE, getServiceBySlug } from "../../data/site";
import { breadcrumbSchema, faqSchema, localBusinessSchema, serviceSchema } from "../../lib/seo";

const IMAGE_BY_ID = {
  einzel: IMAGES.session,
  paar: IMAGES.bowls,
  schwangerschaft: IMAGES.studio,
  "mutter-kind": IMAGES.hero,
  behinderung: IMAGES.session,
  senioren: IMAGES.studio,
  hospiz: IMAGES.bowls,
};

export default function ServiceLanding({ service }) {
  const path = `/klangmeditation/${service.slug}`;
  const schemas = [
    localBusinessSchema(),
    serviceSchema(service),
    faqSchema(service.faq),
    breadcrumbSchema([
      { name: "Startseite", path: "/" },
      { name: "Angebote", path: "/angebote" },
      { name: service.cardTitle, path },
    ]),
  ];
  const related = SERVICES.filter((item) => item.id !== service.id).slice(0, 3);

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={path}
        schema={schemas}
        image={IMAGE_BY_ID[service.id] || IMAGES.hero}
        imageAlt={`${service.title} bei Teodora Abel in Mülheim an der Ruhr`}
      />
      <SiteShell>
        <Box pt={{ base: 4, md: 6 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box bg={C.paper} rounded={{ base: "26px", md: "36px" }} overflow="hidden" border="1px solid rgba(182,147,86,.15)">
              <Grid templateColumns={{ base: "1fr", lg: "1.02fr .98fr" }}>
                <Flex direction="column" justify="space-between" p={{ base: 6, md: 8, lg: 9 }} minH={{ lg: "610px" }}>
                  <Box>
                    <Breadcrumbs items={[
                      { label: "Startseite", href: "/" },
                      { label: "Angebote", href: "/angebote" },
                      { label: service.cardTitle },
                    ]} />
                    <Box mt={6}><Kicker>{service.kicker}</Kicker></Box>
                    <Heading as="h1" mt={5} fontSize={{ base: "38px", sm: "45px", md: "55px", xl: "62px" }} lineHeight={{ base: 1.03, md: .99 }} letterSpacing="-.055em" fontWeight="560" maxW="820px">{service.heroTitle}</Heading>
                  </Box>
                  <Box mt={{ base: 9, lg: 12 }}>
                    <Text color={C.muted} fontSize={{ base: "15px", md: "16px" }} lineHeight="1.8" maxW="670px">{service.heroText}</Text>
                    <Flex mt={6} gap={3} wrap="wrap">
                      <Action href={SITE.phoneHref}>Termin vereinbaren</Action>
                      <Action href="#preise" secondary>Preise ansehen</Action>
                    </Flex>
                    <Flex mt={8} gap={2} wrap="wrap">
                      <Box px={3.5} py={2} rounded="999px" bg={C.soft} fontSize="11px" fontWeight="760">ab {service.priceFrom} €</Box>
                      <Box px={3.5} py={2} rounded="999px" bg={C.soft} fontSize="11px" fontWeight="760">{service.duration}</Box>
                      <Box px={3.5} py={2} rounded="999px" bg={C.soft} fontSize="11px" fontWeight="760">Mülheim an der Ruhr</Box>
                    </Flex>
                  </Box>
                </Flex>
                <Box p={{ base: 3, lg: 4 }} pl={{ lg: 0 }}>
                  <Photo src={IMAGE_BY_ID[service.id] || IMAGES.hero} alt={`${service.title} in ruhiger Atmosphäre`} height={{ base: "360px", md: "500px", lg: "100%" }} rounded={{ base: "22px", md: "30px" }} priority />
                </Box>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section kicker="Für wen?" title="Damit du dich wirklich gut aufgehoben fühlst." intro={service.audience}>
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {service.details.map(([title, text], index) => (
              <Box key={title} bg={index === 1 ? C.mist : C.paper} rounded="24px" p={6} border="1px solid rgba(182,147,86,.15)">
                <Text color="#A48F6B" fontSize="10px" fontWeight="800">0{index + 1}</Text>
                <Heading mt={5} fontSize="19px" letterSpacing="-.03em" fontWeight="650">{title}</Heading>
                <Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{text}</Text>
              </Box>
            ))}
          </Grid>
        </Section>

        <Box id="preise" scrollMarginTop="110px" py={{ base: 6, md: 10 }}>
          <Container maxW="1240px" px={{ base: 5, md: 7 }}>
            <Grid templateColumns={{ base: "1fr", lg: "250px 1fr" }} gap={{ base: 7, lg: 13 }} alignItems="start">
              <Box>
                <Kicker>Preise</Kicker>
                <Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">Hier findest du die aktuellen Preise für dieses Angebot. Wenn du dir mehrere Auszeiten gönnen möchtest, sind auch 3er- und 5er-Karten möglich.</Text>
              </Box>
              <Box>
                <Display>Eine Auszeit für heute – oder gleich ein bisschen mehr Zeit für dich.</Display>
                <Box mt={{ base: 7, md: 9 }}><PriceCards serviceId={service.id} /></Box>
                {service.tags?.includes("vor-ort") && <Text mt={4} color={C.muted} fontSize="12px" lineHeight="1.7"><strong>Bei Hausbesuchen / Vor-Ort-Terminen:</strong> Zum Sitzungspreis kommen Fahrtkosten für Anfahrt und Benzin hinzu. Die genaue Höhe richtet sich nach der Entfernung und wird vorher transparent abgesprochen.</Text>}
                <Text mt={4} color={C.muted} fontSize="11px" lineHeight="1.7">Gemäß § 19 UStG wird keine Umsatzsteuer berechnet und ausgewiesen.</Text>
              </Box>
            </Grid>
          </Container>
        </Box>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.ink} color="white" rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }}>
            <Grid templateColumns={{ base: "1fr", lg: "1fr .8fr" }} gap={{ base: 8, lg: 14 }} alignItems="end">
              <Box><Kicker light>So läuft es ab</Kicker><Display light mt={5}>Persönlich, ruhig und ganz ohne komplizierten Ablauf.</Display></Box>
              <Box>
                <Text color="rgba(255,255,255,.67)" fontSize="14px" lineHeight="1.8">Vor dem Termin gibt es ein kurzes Vorgespräch. Danach folgt die eigentliche Klangzeit mit Kristall- und tibetischen Klangschalen, anschließend bewusstes Nachspüren und ein ruhiger Abschluss.</Text>
                <Action href="/ablauf" light secondary mt={6}>Ablauf im Detail</Action>
              </Box>
            </Grid>
          </Box>
        </Container>

        <Section kicker="Häufige Fragen" title={`Gut zu wissen über ${service.cardTitle}.`} compact>
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {service.faq.map(([question, answer]) => (
              <Box key={question} borderTop="1px solid" borderColor={C.line} pt={5}>
                <Heading fontSize="16px" lineHeight="1.45" fontWeight="700">{question}</Heading>
                <Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{answer}</Text>
              </Box>
            ))}
          </Grid>
        </Section>

        <Section kicker="Weitere Angebote" title="Vielleicht passt ein anderer Rahmen besser." intro="Vielleicht fühlt sich ein anderes Angebot für dich noch stimmiger an. Bei allen gilt: so wenig Druck wie möglich und so viel persönliche Abstimmung wie du brauchst." compact>
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {related.map((item) => (
              <Flex key={item.id} bg={C.paper} rounded="22px" p={5} direction="column" justify="space-between" minH="210px" border="1px solid rgba(182,147,86,.15)">
                <Box><Kicker>{item.eyebrow}</Kicker><Heading mt={4} fontSize="19px" fontWeight="650">{item.cardTitle}</Heading><Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.7">{item.short}</Text></Box>
                <Box as="a" href={`/klangmeditation/${item.slug}`} mt={5} fontSize="12px" fontWeight="800" _hover={{ textDecoration: "underline" }}>Mehr erfahren</Box>
              </Flex>
            ))}
          </Grid>
        </Section>

        <Container maxW="1240px" px={{ base: 5, md: 7 }} pb={{ base: 10, md: 14 }}>
          <Notice>
            Klangmeditation ist ein Entspannungsangebot und ersetzt keine medizinische, psychotherapeutische oder heilkundliche Behandlung. Es werden keine Diagnosen gestellt und keine Heilversprechen abgegeben. Bei gesundheitlichen Unsicherheiten bitte vorab fachlichen Rat einholen.
          </Notice>
        </Container>
      </SiteShell>
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: SERVICES.map((service) => ({ params: { slug: service.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return { notFound: true };
  return { props: { service } };
}

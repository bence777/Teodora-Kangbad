import { useMemo, useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SERVICES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const filters = [
  ["alle", "Alle"], ["studio", "Im Studio"], ["vor-ort", "Vor Ort"], ["gemeinsam", "Gemeinsam"], ["einzeln", "Individuell"],
];

export default function Angebote() {
  const [filter, setFilter] = useState("alle");
  const visible = useMemo(() => filter === "alle" ? SERVICES : SERVICES.filter((item) => item.tags.includes(filter)), [filter]);
  const schemas = [
    localBusinessSchema(),
    breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Angebote", path: "/angebote" }]),
  ];

  return (
    <>
      <Seo title="Klangmeditation Angebote in Mülheim" description="Klangmeditation in Mülheim für Einzelpersonen, Paare, Mutter & Kind, Schwangerschaft, Menschen mit Behinderung, Senioren sowie Hospiz- und Palliativbegleitung." path="/angebote" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Angebote" title="Der Rahmen passt sich dem Menschen an – nicht umgekehrt." text="Ob allein, zu zweit, mit deinem Kind oder nach Absprache vor Ort: Wir finden den Rahmen, der zu deiner Situation passt. Preise und Ablauf kannst du vorher ganz in Ruhe ansehen." image={IMAGES.session} imageAlt="Vorbereitete Klangschalen für eine Klangmeditation in Mülheim" />

        <Box py={{ base: 12, md: 16 }}><Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.paper} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }}>
            <Grid templateColumns={{ base: "1fr", lg: "270px 1fr" }} gap={{ base: 8, lg: 12 }}>
              <Box><Kicker>Finde den passenden Rahmen</Kicker><Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">Du kannst die Angebote nach Ort oder Art der Begleitung filtern und in Ruhe schauen, was sich für dich passend anfühlt.</Text><Action href="/preise" secondary mt={6}>Gesamte Preisliste</Action></Box>
              <Box>
                <Flex gap={2} wrap="wrap" mb={7}>{filters.map(([key,label]) => <Button key={key} onClick={() => setFilter(key)} h="42px" px={4.5} rounded="14px" bg={filter===key?C.ink:C.bg} color={filter===key?"white":C.ink} border="1px solid" borderColor={filter===key?C.ink:C.line} fontSize="12px" fontWeight="760">{label}</Button>)}</Flex>
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={3}>
                  {visible.map((item,index) => (
                    <Flex key={item.id} bg={index % 3 === 1 ? C.mist : C.bg} rounded="24px" p={6} direction="column" minH="290px" justify="space-between">
                      <Box>
                        <Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color={C.muted}>{item.eyebrow}</Text>
                        <Heading mt={4} fontSize="23px" letterSpacing="-.035em" fontWeight="620">{item.cardTitle}</Heading>
                        <Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">{item.short}</Text>
                      </Box>
                      <Flex mt={7} justify="space-between" align="end" gap={4}>
                        <Box><Text fontSize="10px" color={C.muted}>ab</Text><Text mt={1} fontSize="24px" fontWeight="700" letterSpacing="-.04em">{item.priceFrom} €</Text></Box>
                        <Action href={`/klangmeditation/${item.slug}`} secondary minH="42px" px={4}>Details</Action>
                      </Flex>
                    </Flex>
                  ))}
                </Grid>
              </Box>
            </Grid>
          </Box>
        </Container></Box>

        <Section kicker="Persönliche Abstimmung" title="So individuell wie der Mensch vor mir." intro="Lautstärke, Tempo und Ablauf dürfen sich an deiner Tagesform und Situation orientieren – besonders bei Kindern, Menschen mit Behinderung, Senioren und in der Palliativbegleitung.">
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[ ["Tagesform", "Was heute gut passt, kann beim nächsten Termin anders sein."], ["Bedürfnisse", "Was dir wichtig ist, besprechen wir vorher in Ruhe, damit du dich gut aufgehoben fühlst."], ["Ort", "Wenn der Weg ins Studio nicht gut möglich ist, komme ich für ausgewählte Angebote nach Absprache auch zu dir."] ].map(([t,x]) => <Box key={t} borderTop="1px solid" borderColor={C.line} pt={5}><Heading fontSize="17px" fontWeight="700">{t}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{x}</Text></Box>)}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base:3,md:5 }}><Box bg={C.mossDark} color="white" rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"1fr .8fr"}} gap={{base:8,lg:14}} alignItems="end"><Box><Kicker light>Terminvereinbarung</Kicker><Display light mt={5}>Am liebsten persönlich am Telefon.</Display></Box><Box><Text color="rgba(255,255,255,.68)" fontSize="14px" lineHeight="1.8">Am Telefon können wir ganz unkompliziert klären, was du dir wünschst und welches Angebot zu dir passt. Klangsitzungen und persönliche Terminvereinbarungen sind montags bis samstags von 15:00 bis 19:00 Uhr möglich. Tagsüber arbeite ich in Vollzeit als Heilerziehungspflegerin.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref} light>{SITE.phoneDisplay}</Action><Action href="/preise" light secondary>Preise ansehen</Action></Flex></Box></Grid></Box></Container>

        <Section kicker="Wichtiger Hinweis" title="Manchmal ist eine kurze Rücksprache vorher wichtig." compact>
          <Notice>Besonders bei Epilepsie, akuten psychischen Krisen, frischen Operationen, offenen Wunden, Thrombosen, Herzschrittmachern bzw. elektronischen Implantaten sowie sehr empfindlichem Gehör oder Tinnitus ist Vorsicht oder fachliche Rücksprache sinnvoll. In der Schwangerschaft ist das Angebot erst ab dem 2. Trimester vorgesehen.</Notice>
          <Action href="/fuer-wen" secondary mt={6}>Hinweise im Detail</Action>
        </Section>
      </SiteShell>
    </>
  );
}

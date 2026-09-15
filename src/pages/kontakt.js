import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { SITE } from "../data/site";

const weekdays = ["Mo","Di","Mi","Do","Fr","Sa"];

export default function Kontakt() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.join(", "))}`;
  return (
    <>
      <Seo title="Kontakt & Anfahrt" description="Terminvereinbarung, Adresse, Erreichbarkeit und Anfahrt zum Klangstudio von Teodora Abel in der Thomasstraße 25, 45473 Mülheim an der Ruhr." path="/kontakt" />
      <SiteShell>
        <PageHero kicker="Kontakt & Termin" title="Deine Entspannung beginnt nicht mit einem Formular." text="Ruf mich gern persönlich an. So können wir ganz unkompliziert besprechen, was du dir wünschst, welches Angebot passt und ob noch Fragen offen sind.">
          <Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action><Action href={maps} secondary target="_blank" rel="noreferrer">Adresse in Maps öffnen</Action></Flex>
        </PageHero>

        <Box py={{base:12,md:16}}><Container maxW="1400px" px={{base:3,md:5}}><Grid templateColumns={{base:"1fr",lg:"1fr 1fr"}} gap={4}><Flex bg={C.ink} color="white" rounded="32px" p={{base:6,md:8}} minH={{base:"360px",md:"480px"}} direction="column" justify="space-between"><Kicker light>Erreichbarkeit</Kicker><Box><Heading fontSize={{base:"31px",md:"42px"}} lineHeight="1.02" letterSpacing="-.05em" fontWeight="560">Montag bis Samstag<br/>15:00–19:00 Uhr</Heading><Text mt={5} color="rgba(255,255,255,.62)" fontSize="13px" lineHeight="1.75" maxW="520px">Wenn ich gerade nicht ans Telefon gehen kann, hinterlasse mir einfach deinen Namen und deine Telefonnummer auf der Mailbox. Ich rufe dich persönlich zurück.</Text></Box><Grid templateColumns="repeat(6,1fr)" gap={2}>{weekdays.map((d)=><Box key={d} textAlign="center" py={3} rounded="13px" bg="rgba(255,255,255,.07)" border="1px solid rgba(255,255,255,.12)"><Text fontSize="10px" fontWeight="800">{d}</Text><Text mt={1} fontSize="9px" color="rgba(255,255,255,.46)">15–19</Text></Box>)}</Grid></Flex><Flex bg={C.mist} rounded="32px" p={{base:6,md:8}} minH={{base:"360px",md:"480px"}} direction="column" justify="space-between"><Kicker>Studio</Kicker><Box><Display maxW="560px">Thomasstraße 25<br/>45473 Mülheim an der Ruhr</Display><Text mt={5} color="#53605A" fontSize="13px" lineHeight="1.8" maxW="560px">Mein Studio liegt in einem ruhigen Wohngebiet. Wenn du mit dem Auto kommst, findest du kostenfreie Parkmöglichkeiten an der Straße und in einer nahegelegenen Sackgasse – je nachdem, was gerade frei ist.</Text></Box><Action href={maps} secondary target="_blank" rel="noreferrer" alignSelf="flex-start">Route öffnen</Action></Flex></Grid></Container></Box>

        <Section kicker="Mit Bus & Straßenbahn" title="Vom Mülheimer Hauptbahnhof in wenigen Minuten Richtung Studio." intro="Auch mit Bus und Straßenbahn kommst du unkompliziert zu mir. Von der Haltestelle Von-Bock-Straße sind es nur etwa fünf Minuten zu Fuß.">
          <Grid templateColumns={{base:"1fr",md:"repeat(4,1fr)"}} gap={3}>{[["01","Hauptbahnhof","Start am Mülheimer Hauptbahnhof."],["02","104 / 112","Straßenbahnlinie 104 oder 112."],["03","130 / 151","Alternativ Buslinie 130 oder 151."],["04","Von-Bock-Straße","Aussteigen und etwa fünf Minuten zu Fuß bis Thomasstraße 25."]].map(([no,t,x])=><Box key={no} bg={C.paper} rounded="22px" p={5}><Text color="#9AA19D" fontSize="10px" fontWeight="800">{no}</Text><Heading mt={4} fontSize="17px" fontWeight="650">{t}</Heading><Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.7">{x}</Text></Box>)}</Grid>
        </Section>

        <Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.slate} rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"1fr .8fr"}} gap={{base:8,lg:12}} alignItems="end"><Box><Kicker>Hausbesuche</Kicker><Display mt={5}>Wenn der Weg ins Studio nicht möglich ist, können die Klänge nach Absprache zu dir kommen.</Display></Box><Box><Text color="#536166" fontSize="14px" lineHeight="1.8">Für werdende Mütter, Menschen mit Schwer- oder Mehrfachbehinderung sowie für Senioren-, Pflege- und Hospizeinrichtungen sind nach persönlicher Absprache auch Termine vor Ort möglich.</Text><Action href="/angebote" secondary mt={6}>Angebote ansehen</Action></Box></Grid></Box></Container>
      </SiteShell>
    </>
  );
}

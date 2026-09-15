import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import { IMAGES, REVIEWS, SITE } from "../data/site";

export default function Erfahrungen() {
  return (
    <>
      <Seo title="Erfahrungen mit der Klangmeditation" description="Kundenstimmen zur Klangmeditation bei Teodora Abel in Mülheim: persönliche Erfahrungen mit Ruhe, Entspannung, Skepsis und ganz unterschiedlichen Eindrücken." path="/erfahrungen" />
      <SiteShell>
        <PageHero kicker="Erfahrungen" title="Echte Stimmen. Ganz unterschiedliche Erfahrungen." text="Jede Klangmeditation kann sich anders anfühlen. Manche Menschen finden schnell in tiefe Ruhe, andere brauchen ein wenig Zeit – und manchmal bleibt der Kopf einfach noch aktiv. Auch das ist völlig in Ordnung." image={IMAGES.hero} imageAlt="Klangschale als Symbol für eine ruhige Auszeit" tone="dark" />

        <Box py={{base:12,md:16}}><Container maxW="1240px" px={{base:5,md:7}}><Grid templateColumns={{base:"1fr",lg:"250px 1fr"}} gap={{base:8,lg:13}}><Box><Kicker>Stimmen von Kundinnen & Kunden</Kicker><Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">Hier teilen Menschen ihre ganz persönlichen Eindrücke nach einer Klangmeditation.</Text></Box><Box>{REVIEWS.map(([quote,author],index)=><Grid key={`${author}-${index}`} templateColumns={{base:"1fr",md:"70px 1fr"}} gap={{base:3,md:6}} py={{base:6,md:7}} borderTop={index===0?"1px solid":"0"} borderBottom="1px solid" borderColor={C.line}><Text display={{base:"none",md:"block"}} color="#A48F6B" fontSize="10px" fontWeight="800">{String(index+1).padStart(2,"0")}</Text><Box><Text fontFamily='Georgia, "Times New Roman", serif' fontSize={{base:"19px",md:"23px"}} lineHeight="1.55" letterSpacing="-.015em" color="#3C5546">“{quote}”</Text><Text mt={4} color={C.moss} fontSize="11px" fontWeight="800">{author}</Text></Box></Grid>)}</Box></Grid></Container></Box>

        <Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.mist} rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"1fr .8fr"}} gap={{base:8,lg:12}} alignItems="end"><Box><Kicker>Deine Erfahrung darf anders sein</Kicker><Display mt={5}>Es gibt keinen Zustand, den du erreichen musst.</Display></Box><Box><Text color="#5D6D62" fontSize="14px" lineHeight="1.8">Manche beschreiben tiefe Entspannung, andere erzählen von einem Kopf, der noch eine Weile weiterläuft. Beides darf sein – deine Erfahrung muss niemandem gleichen.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>Termin besprechen</Action><Action href="/ablauf" secondary>Ablauf ansehen</Action></Flex></Box></Grid></Box></Container>
      </SiteShell>
    </>
  );
}

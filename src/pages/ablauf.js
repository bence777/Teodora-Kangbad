import { useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Photo } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, PROCESS, SITE } from "../data/site";

export default function Ablauf() {
  const [step, setStep] = useState(0);
  const current = PROCESS[step];
  return (
    <>
      <Seo title="Ablauf einer Klangmeditation" description="So läuft eine Klangmeditation bei Teodora Abel ab: Ankommen, Einstimmen, Klangbad, Nachspüren und ein ruhiger Abschluss." path="/ablauf" />
      <SiteShell>
        <PageHero kicker="Ablauf" title="Du darfst vorher wissen, was dich erwartet – und danach einfach loslassen." text="Vom ersten Gespräch bis zum ruhigen Abschluss begleite ich dich Schritt für Schritt. Der Ablauf gibt Orientierung und bleibt trotzdem flexibel genug für das, was du an diesem Tag brauchst." image={IMAGES.session} imageAlt="Vorbereitung einer Klangsession" tone="dark" />

        <Box py={{base:12,md:16}}><Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.paper} rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"320px 1fr"}} gap={{base:8,lg:14}}><Box><Kicker>Deine Sitzung</Kicker><Display mt={5}>Fünf ruhige Schritte.</Display><Flex mt={7} direction={{base:"row",lg:"column"}} gap={2} overflowX={{base:"auto",lg:"visible"}} pb={{base:2,lg:0}}>{PROCESS.map((item,index)=><Button key={item.no} onClick={()=>setStep(index)} minW={{base:"150px",lg:"100%"}} h={{base:"44px",lg:"52px"}} justifyContent="flex-start" px={4} rounded="14px" bg={step===index?C.ink:C.bg} color={step===index?"white":C.ink} border="1px solid" borderColor={step===index?C.ink:C.line} fontSize="12px" fontWeight="760">{item.no} · {item.title}</Button>)}</Flex></Box><Flex minH={{base:"360px",lg:"520px"}} bg={step%2===0?C.mist:C.slate} rounded="30px" p={{base:6,md:8}} direction="column" justify="space-between"><Text color={C.moss} fontSize="11px" fontWeight="800" letterSpacing=".14em">SCHRITT {current.no}</Text><Box><Heading fontSize={{base:"30px",md:"40px"}} lineHeight="1.02" letterSpacing="-.045em" fontWeight="560">{current.title}</Heading><Text mt={5} color="#5D6D62" fontSize="15px" lineHeight="1.85" maxW="650px">{current.text}</Text></Box><Box pt={6} borderTop="1px solid rgba(97,121,104,.20)"><Text fontFamily="Georgia, serif" fontSize={{base:"18px",md:"22px"}} lineHeight="1.5" color="#3E5848">{current.short}</Text></Box></Flex></Grid></Box></Container></Box>

        <Section kicker="Was du mitbringst" title="Fast nichts – und genau das ist der Punkt." intro="Du brauchst nicht viel mitzubringen. Hauptsache, du kannst es dir bequem machen.">
          <Grid templateColumns={{base:"1fr",md:"repeat(3,1fr)"}} gap={3}>{[["Ein großes Handtuch","Als Unterlage für die Matte."],["Bequeme Kleidung","Nichts Enges; warme Socken sind sinnvoll."],["Offenheit","Du musst keine Meditationserfahrung mitbringen."]].map(([t,x])=><Box key={t} bg={C.paper} rounded="24px" p={6}><Heading fontSize="19px" fontWeight="650" letterSpacing="-.03em">{t}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.7">{x}</Text></Box>)}</Grid>
        </Section>

        <Container maxW="1400px" px={{base:3,md:5}}><Grid templateColumns={{base:"1fr",lg:".9fr 1.1fr"}} gap={4}><Flex bg={C.mossDark} color="white" rounded="32px" p={{base:6,md:8}} direction="column" justify="space-between" minH={{base:"380px",md:"520px"}}><Kicker light>Nach dem Klang</Kicker><Box><Heading fontSize={{base:"30px",md:"39px"}} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Auch das Zurückkommen bekommt Zeit.</Heading><Text mt={5} color="rgba(255,255,255,.65)" fontSize="14px" lineHeight="1.8">Nach dem Klangbad bleiben etwa zehn Minuten zum Nachspüren. Erst danach begleiten dich sanfte Koshi-Klänge und ein paar ruhige Worte langsam wieder zurück in den Raum.</Text></Box></Flex><Photo src={IMAGES.studio} alt="Ruhige Atmosphäre zum Nachspüren" height={{base:"390px",md:"520px"}} /></Grid></Container>

        <Section kicker="Erster Termin" title="Noch Fragen, bevor du zusagst?" compact><Text color={C.muted} fontSize="14px" lineHeight="1.8" maxW="720px">Ruf mich gern an, wenn du vor deinem ersten Termin noch etwas wissen möchtest. So können wir Fragen oder Besonderheiten ganz unkompliziert besprechen.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action><Action href="/faq" secondary>Häufige Fragen</Action></Flex></Section>
      </SiteShell>
    </>
  );
}

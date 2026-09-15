import { useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const groups = [
  ["Alltag", "Vielbeschäftigte & Menschen unter Strom", "Für Menschen, deren Alltag von Erreichbarkeit, Termindruck oder einem vollen Kopf geprägt ist."],
  ["Gemeinsam", "Paare", "Eine gemeinsame Auszeit, in der nicht organisiert oder geleistet werden muss."],
  ["Familie", "Mutter & Kind", "Ein bewertungsfreier Rahmen, in dem auch Bewegung, Unruhe oder Pausen Platz haben dürfen."],
  ["Schwangerschaft", "Werdende Mütter ab dem 2. Trimester", "Die Vorlage sieht Klangmeditation in der Schwangerschaft ab dem 2. Trimester vor."],
  ["Individuell", "Menschen mit Behinderung", "Tempo, Lautstärke und Ablauf können an individuelle Bedürfnisse angepasst werden – im Studio oder nach Absprache zu Hause."],
  ["Vor Ort", "Senioren & Menschen mit Demenz", "Klangbegleitung ist nach Absprache auch direkt in Senioren- und Pflegeeinrichtungen vorgesehen."],
  ["Lebensphase", "Menschen in schwierigen Lebensphasen", "Die Vorlage nennt belastende Lebenssituationen als möglichen Anlass für einen geschützten Entspannungsraum – ohne therapeutischen Anspruch."],
  ["Hospiz", "Individuelle Sterbebegleitung", "Ein achtsamer Rahmen in Abstimmung mit Angehörigen und Pflegepersonal vor Ort."],
];

const cautions = [
  ["1. Trimester", "In den ersten drei Monaten der Schwangerschaft sollte laut Vorlage auf Klangbäder verzichtet werden."],
  ["Epilepsie", "Die Vorlage nennt epileptische Neigung als Situation, in der vorherige ärztliche Rücksprache erforderlich ist."],
  ["Akute psychische Krise", "Bei akuten Psychosen oder schweren mentalen Krisen wird von einer Teilnahme ohne vorherige fachliche Abklärung abgeraten."],
  ["Frische Eingriffe", "Nach frischen Operationen, bei offenen Wunden oder Thrombosen soll der Körper zunächst in Ruhe abheilen."],
  ["Implantate", "Bei Herzschrittmachern oder elektronischen Implantaten rät die Vorlage von Klangmeditation ab."],
  ["Hörgerät / empfindliches Gehör", "Ein Hörgerät kann je nach Empfindlichkeit getragen oder herausgenommen werden. Die Lautstärke wird individuell angepasst; bei Tinnitus oder sehr empfindlichem Gehör ist besondere Vorsicht sinnvoll."],
];

export default function FuerWen() {
  const [showCaution, setShowCaution] = useState(false);
  const schemas = [localBusinessSchema(), breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Für wen", path: "/fuer-wen" }])];
  return (
    <>
      <Seo title="Für wen ist Klangmeditation geeignet?" description="Für Vielbeschäftigte, Paare, Mutter & Kind, Menschen mit Behinderung, Senioren und weitere Lebenssituationen – inklusive klarer Hinweise, wann Vorsicht geboten ist." path="/fuer-wen" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Für wen?" title="Für Menschen, nicht für Schubladen." text="Die Dokumentation nennt sehr unterschiedliche Zielgruppen. Gemeinsam ist ihnen nicht eine Diagnose, sondern der Wunsch nach einem ruhigen, bewertungsfreien Rahmen." image={IMAGES.hero} imageAlt="Ruhige Klangschale in heller Umgebung" />

        <Section kicker="Orientierung" title="Vielleicht findest du dich in einer Situation wieder. Vielleicht auch nicht – beides ist in Ordnung." intro="Diese Übersicht beschreibt die in der Vorlage genannten Gruppen, ohne daraus eine medizinische Empfehlung abzuleiten.">
          <Grid templateColumns={{ base:"1fr",md:"1fr 1fr" }} gap={3}>{groups.map(([tag,title,text],i)=><Box key={title} bg={i===4?C.mist:C.paper} rounded="24px" p={6} border="1px solid rgba(17,21,18,.06)"><Text fontSize="10px" fontWeight="800" textTransform="uppercase" letterSpacing=".12em" color={C.moss}>{tag}</Text><Heading mt={4} fontSize="20px" letterSpacing="-.03em" fontWeight="650">{title}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{text}</Text></Box>)}</Grid>
        </Section>

        <Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.ink} color="white" rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:".85fr 1.15fr"}} gap={{base:8,lg:14}} alignItems="start"><Box><Kicker light>Selbstcheck vor dem Termin</Kicker><Display light mt={5}>Es gibt Situationen, in denen Ruhe allein nicht das richtige Angebot ist.</Display><Text mt={5} color="rgba(255,255,255,.64)" fontSize="13px" lineHeight="1.8" maxW="530px">Die folgende Liste stammt aus der gelieferten Dokumentation. Sie ersetzt keine individuelle medizinische Einschätzung.</Text><Button mt={6} onClick={()=>setShowCaution(v=>!v)} h="44px" px={5} rounded="14px" bg="white" color={C.ink} fontSize="12px" fontWeight="800">{showCaution?"Hinweise schließen":"Hinweise anzeigen"}</Button></Box><Box>{showCaution ? <Grid templateColumns={{base:"1fr",md:"1fr 1fr"}} gap={3}>{cautions.map(([title,text])=><Box key={title} p={5} rounded="20px" bg="rgba(255,255,255,.06)" border="1px solid rgba(255,255,255,.14)"><Heading fontSize="15px" fontWeight="700">{title}</Heading><Text mt={3} color="rgba(255,255,255,.65)" fontSize="12px" lineHeight="1.7">{text}</Text></Box>)}</Grid> : <Box minH={{base:"160px",lg:"320px"}} display="grid" placeItems="center" rounded="28px" border="1px solid rgba(255,255,255,.14)"><Box textAlign="center" maxW="360px"><Text fontFamily="Georgia, serif" fontSize={{base:"22px",md:"28px"}} lineHeight="1.45" color="rgba(255,255,255,.88)">„Im Zweifel lieber einmal zu viel nachfragen als zu wenig.“</Text><Text mt={4} color="rgba(255,255,255,.42)" fontSize="11px">Sicherheit vor Termin</Text></Box></Box>}</Box></Grid></Box></Container>

        <Section kicker="Keine Heilbehandlung" title="Was Klangmeditation hier ausdrücklich nicht ist." compact>
          <Grid templateColumns={{base:"1fr",md:"repeat(3,1fr)"}} gap={3}>{[["Keine Diagnose","Es werden keine medizinischen oder psychotherapeutischen Diagnosen gestellt."],["Kein Heilversprechen","Die Website verspricht keine Heilung oder garantierte Wirkung."],["Kein Ersatz","Klangmeditation ersetzt weder Ärzt:innen noch Psychotherapie, Heilpraktik oder verordnete Medikamente."]].map(([t,x])=><Box key={t} borderTop="1px solid" borderColor={C.line} pt={5}><Heading fontSize="17px" fontWeight="700">{t}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{x}</Text></Box>)}</Grid>
          <Flex mt={7} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>Persönlich nachfragen</Action><Action href="/faq" secondary>FAQ ansehen</Action></Flex>
        </Section>
      </SiteShell>
    </>
  );
}

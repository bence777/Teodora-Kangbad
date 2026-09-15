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
  ["Schwangerschaft", "Werdende Mütter ab dem 2. Trimester", "Ab dem 2. Trimester kann Klangmeditation eine ruhige Auszeit in der Schwangerschaft sein."],
  ["Individuell", "Menschen mit Behinderung", "Tempo, Lautstärke und Ablauf können an individuelle Bedürfnisse angepasst werden – im Studio oder nach Absprache zu Hause."],
  ["Vor Ort", "Senioren & Menschen mit Demenz", "Nach Absprache komme ich für die Klangbegleitung auch direkt in Senioren- und Pflegeeinrichtungen."],
  ["Lebensphase", "Menschen in schwierigen Lebensphasen", "Auch in anstrengenden Lebensphasen kann ein ruhiger, geschützter Moment guttun – ohne dass daraus eine Therapie werden soll."],
  ["Hospiz", "Individuelle Sterbebegleitung", "Eine ruhige, achtsame Begleitung vor Ort – gemeinsam abgestimmt mit Angehörigen und Pflegepersonal."],
];

const cautions = [
  ["1. Trimester", "Im ersten Trimester biete ich keine Klangbäder an. Ab dem 2. Trimester ist eine Sitzung möglich."],
  ["Epilepsie", "Bei Epilepsie oder epileptischer Neigung bitte ich dich, vorher ärztlich abzuklären, ob eine Klangmeditation für dich passend ist."],
  ["Akute psychische Krise", "Bei akuten Psychosen oder schweren psychischen Krisen ist eine vorherige fachliche Abklärung wichtig. In dieser Situation biete ich ohne Rücksprache keine Klangmeditation an."],
  ["Frische Eingriffe", "Nach frischen Operationen, bei offenen Wunden oder Thrombosen sollte dein Körper erst einmal in Ruhe heilen. Bitte kläre einen Termin vorher fachlich ab."],
  ["Implantate", "Bei Herzschrittmachern oder elektronischen Implantaten biete ich die Klangmeditation aus Vorsicht nicht an."],
  ["Hörgerät / empfindliches Gehör", "Ein Hörgerät kann je nach Empfindlichkeit getragen oder herausgenommen werden. Die Lautstärke wird individuell angepasst; bei Tinnitus oder sehr empfindlichem Gehör ist besondere Vorsicht sinnvoll."],
];

export default function FuerWen() {
  const [showCaution, setShowCaution] = useState(false);
  const schemas = [localBusinessSchema(), breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Für wen", path: "/fuer-wen" }])];
  return (
    <>
      <Seo title="Für wen ist Klangmeditation geeignet?" description="Für Vielbeschäftigte, Paare, Mutter & Kind, Menschen mit Behinderung, Senioren und weitere Lebenssituationen – inklusive klarer Hinweise, wann Vorsicht geboten ist." path="/fuer-wen" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Für wen?" title="Für Menschen, nicht für Schubladen." text="Klangmeditation ist für ganz unterschiedliche Menschen da. Entscheidend ist nicht, in welche Schublade du passt, sondern ob du dir einen ruhigen, wertfreien Moment für dich wünschst." image={IMAGES.hero} imageAlt="Ruhige Klangschale in heller Umgebung" />

        <Section kicker="Orientierung" title="Vielleicht findest du dich in einer Situation wieder. Vielleicht auch nicht – beides ist in Ordnung." intro="Hier findest du ein paar Situationen, in denen mein Angebot gut passen kann. Wenn du unsicher bist, können wir gern vorher persönlich sprechen.">
          <Grid templateColumns={{ base:"1fr",md:"1fr 1fr" }} gap={3}>{groups.map(([tag,title,text],i)=><Box key={title} bg={i===4?C.mist:C.paper} rounded="24px" p={6} border="1px solid rgba(17,21,18,.06)"><Text fontSize="10px" fontWeight="800" textTransform="uppercase" letterSpacing=".12em" color={C.moss}>{tag}</Text><Heading mt={4} fontSize="20px" letterSpacing="-.03em" fontWeight="650">{title}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{text}</Text></Box>)}</Grid>
        </Section>

        <Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.ink} color="white" rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:".85fr 1.15fr"}} gap={{base:8,lg:14}} alignItems="start"><Box><Kicker light>Selbstcheck vor dem Termin</Kicker><Display light mt={5}>Es gibt Situationen, in denen Ruhe allein nicht das richtige Angebot ist.</Display><Text mt={5} color="rgba(255,255,255,.64)" fontSize="13px" lineHeight="1.8" maxW="530px">Deine Sicherheit geht vor. Die Hinweise helfen dir bei der ersten Orientierung, ersetzen aber keine persönliche medizinische Einschätzung.</Text><Button mt={6} onClick={()=>setShowCaution(v=>!v)} h="44px" px={5} rounded="14px" bg="white" color={C.ink} fontSize="12px" fontWeight="800">{showCaution?"Hinweise schließen":"Hinweise anzeigen"}</Button></Box><Box>{showCaution ? <Grid templateColumns={{base:"1fr",md:"1fr 1fr"}} gap={3}>{cautions.map(([title,text])=><Box key={title} p={5} rounded="20px" bg="rgba(255,255,255,.06)" border="1px solid rgba(255,255,255,.14)"><Heading fontSize="15px" fontWeight="700">{title}</Heading><Text mt={3} color="rgba(255,255,255,.65)" fontSize="12px" lineHeight="1.7">{text}</Text></Box>)}</Grid> : <Box minH={{base:"160px",lg:"320px"}} display="grid" placeItems="center" rounded="28px" border="1px solid rgba(255,255,255,.14)"><Box textAlign="center" maxW="360px"><Text fontFamily="Georgia, serif" fontSize={{base:"22px",md:"28px"}} lineHeight="1.45" color="rgba(255,255,255,.88)">„Im Zweifel lieber einmal zu viel nachfragen als zu wenig.“</Text><Text mt={4} color="rgba(255,255,255,.42)" fontSize="11px">Gut aufgehoben von Anfang an</Text></Box></Box>}</Box></Grid></Box></Container>

        <Section kicker="Keine Heilbehandlung" title="Was Klangmeditation hier ausdrücklich nicht ist." compact>
          <Grid templateColumns={{base:"1fr",md:"repeat(3,1fr)"}} gap={3}>{[["Keine Diagnose","Es werden keine medizinischen oder psychotherapeutischen Diagnosen gestellt."],["Kein Heilversprechen","Ich verspreche keine Heilung oder garantierte Wirkung."],["Kein Ersatz","Klangmeditation ersetzt weder Ärzt:innen noch Psychotherapie, Heilpraktik oder verordnete Medikamente."]].map(([t,x])=><Box key={t} borderTop="1px solid" borderColor={C.line} pt={5}><Heading fontSize="17px" fontWeight="700">{t}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{x}</Text></Box>)}</Grid>
          <Flex mt={7} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>Persönlich nachfragen</Action><Action href="/faq" secondary>FAQ ansehen</Action></Flex>
        </Section>
      </SiteShell>
    </>
  );
}

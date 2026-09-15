import { useMemo, useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Input, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import { FAQS, SITE } from "../data/site";

const categories = ["Alle", ...Array.from(new Set(FAQS.map((x) => x.category)))];

export default function FAQ() {
  const [category, setCategory] = useState("Alle");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(0);
  const items = useMemo(() => FAQS.filter((item) => (category === "Alle" || item.category === category) && `${item.q} ${item.a}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const faqSchema = { "@context":"https://schema.org", "@type":"FAQPage", mainEntity: FAQS.map((item)=>({"@type":"Question",name:item.q,acceptedAnswer:{"@type":"Answer",text:item.a}})) };
  return (
    <>
      <Seo title="FAQ zur Klangmeditation" description="Antworten zu Vorbereitung, Ablauf, Schwangerschaft, Mutter-Kind-Sitzungen, Menschen mit Behinderung, Hausbesuchen und Klangbegleitung in Einrichtungen." path="/faq" schema={faqSchema} />
      <SiteShell>
        <PageHero kicker="FAQ" title="Fragen dürfen vor dem ersten Termin ruhig noch laut sein." text="Hier findest du die wichtigsten Antworten aus der gelieferten Dokumentation – sortierbar und durchsuchbar, damit du nicht durch eine endlose Textwand musst." />

        <Box py={{base:10,md:14}}><Container maxW="1240px" px={{base:5,md:7}}><Grid templateColumns={{base:"1fr",lg:"280px 1fr"}} gap={{base:8,lg:12}}><Box><Kicker>Finde deine Frage</Kicker><Input mt={4} value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Frage durchsuchen …" h="46px" bg={C.paper} borderColor={C.line} rounded="14px" fontSize="13px" /><Flex mt={3} gap={2} wrap="wrap">{categories.map((cat)=><Button key={cat} onClick={()=>setCategory(cat)} h="36px" px={3.5} rounded="12px" bg={category===cat?C.ink:C.paper} color={category===cat?"white":C.ink} border="1px solid" borderColor={category===cat?C.ink:C.line} fontSize="10px" fontWeight="760">{cat}</Button>)}</Flex></Box><Box>{items.length===0 ? <Box bg={C.paper} rounded="22px" p={6}><Heading fontSize="18px">Keine passende Frage gefunden.</Heading><Text mt={3} color={C.muted} fontSize="13px">Ruf gern an und kläre dein Anliegen persönlich.</Text></Box> : items.map((item,index)=><Box key={item.q} borderTop={index===0?"1px solid":"0"} borderBottom="1px solid" borderColor={C.line}><Button onClick={()=>setOpen(open===index?-1:index)} width="100%" minH="64px" height="auto" py={4} px={0} bg="transparent" color={C.ink} justifyContent="space-between" textAlign="left" fontSize={{base:"15px",md:"16px"}} fontWeight="700" whiteSpace="normal"><Text pr={6}>{item.q}</Text><Text fontSize="16px" fontWeight="400" aria-hidden="true">{open===index?"–":"+"}</Text></Button>{open===index && <Text pb={5} color={C.muted} fontSize="13px" lineHeight="1.8" maxW="760px">{item.a}</Text>}</Box>)}</Box></Grid></Container></Box>

        <Container maxW="1240px" px={{base:5,md:7}} pb={{base:10,md:14}}><Notice>Bei medizinischen oder psychischen Vorerkrankungen kann eine Website keine individuelle Einschätzung ersetzen. Für die in der Vorlage genannten Vorsichtssituationen findest du eine kompakte Übersicht auf der Seite „Für wen?“.</Notice><Flex mt={6} gap={3} wrap="wrap"><Action href="/fuer-wen" secondary>Sicherheitshinweise</Action><Action href={SITE.phoneHref}>Persönlich fragen</Action></Flex></Container>
      </SiteShell>
    </>
  );
}

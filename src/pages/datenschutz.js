import { Box, Container, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { C, Kicker } from "../components/SiteShell";
import { SITE } from "../data/site";

function Block({ title, children }) { return <Box py={6} borderTop="1px solid" borderColor={C.line}><Heading fontSize="17px" fontWeight="700">{title}</Heading><Box mt={3} color={C.muted} fontSize="13px" lineHeight="1.85">{children}</Box></Box>; }

export default function Datenschutz() {
  return (
    <>
      <Seo title="Datenschutz" description="Datenschutzhinweise von Teodora Abel – Klangmeditation & ganzheitliche Entspannung." path="/datenschutz" />
      <SiteShell hideMobileCta>
        <Box pt={{base:6,md:10}} pb={{base:12,md:18}}><Container maxW="980px" px={{base:5,md:7}}><Kicker>Rechtliches</Kicker><Heading as="h1" mt={5} fontSize={{base:"38px",md:"50px"}} lineHeight="1" letterSpacing="-.05em" fontWeight="560">Datenschutzerklärung</Heading><Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8" maxW="760px">Die folgenden Angaben verbinden die bereitgestellten Datenschutzinformationen mit den technischen Besonderheiten dieser Website. Vor Veröffentlichung sollten Hosting, endgültige Domain, E-Mail-Adresse und alle tatsächlich eingesetzten Drittanbieter noch einmal rechtlich geprüft und ergänzt werden.</Text><Box mt={10} bg={C.paper} rounded="28px" p={{base:6,md:8}}>
          <Block title="Datenschutz auf einen Blick"><Text>Der Schutz deiner persönlichen Daten ist ein wichtiges Anliegen. Wenn du die Webseite besuchst oder telefonisch Kontakt aufnimmst, werden personenbezogene Daten im Rahmen der Kontaktaufnahme und Terminabwicklung verarbeitet.</Text></Block>
          <Block title="Verantwortliche Stelle"><Text>Teodora Abel<br/>{SITE.address[0]}<br/>{SITE.address[1]}</Text></Block>
          <Block title="Kontaktaufnahme per Telefon"><Text>Wenn du telefonisch Kontakt aufnimmst, werden die dabei mitgeteilten Angaben – insbesondere Name, Telefonnummer und Anliegen – zur Bearbeitung der Anfrage und für mögliche Anschlussfragen verarbeitet. Laut Vorlage werden diese Daten nicht ohne Einwilligung weitergegeben.</Text></Block>
          <Block title="Deine Rechte"><Text>Du hast laut Vorlage das Recht auf unentgeltliche Auskunft über Herkunft, Empfänger und Zweck gespeicherter personenbezogener Daten sowie das Recht, deren Berichtigung oder Löschung zu verlangen.</Text></Block>
          <Block title="Externe Bildinhalte / Unsplash"><Text>In der aktuellen Entwicklungsfassung werden einzelne Stockfotos von images.unsplash.com geladen. Beim Abruf solcher externen Bilder können technisch bedingt insbesondere IP-Adresse, Browserinformationen und Zeitpunkt des Abrufs an den Bildanbieter übertragen werden. Für die finale Veröffentlichung ist es datenschutzfreundlicher, die verwendeten Bilder lokal auf dem eigenen Hosting bereitzustellen. Das gilt besonders für das derzeitige Platzhalterfoto des Ausbildungszertifikats.</Text></Block>
          <Block title="Hosting & technische Bereitstellung"><Text>Der konkrete Hosting-Anbieter und die damit verbundenen technischen Verarbeitungen sind in den gelieferten Unterlagen nicht genannt. Dieser Abschnitt muss vor dem Livegang anhand des tatsächlich verwendeten Hostings ergänzt werden.</Text></Block>
        </Box></Container></Box>
      </SiteShell>
    </>
  );
}

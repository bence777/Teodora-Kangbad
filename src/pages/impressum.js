import { Box, Container, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { C, Kicker } from "../components/SiteShell";
import { SITE } from "../data/site";

function LegalBlock({ title, children }) {
  return <Box py={6} borderTop="1px solid" borderColor={C.line}><Heading fontSize="16px" fontWeight="700">{title}</Heading><Box mt={3} color={C.muted} fontSize="13px" lineHeight="1.8">{children}</Box></Box>;
}

export default function Impresszum() {
  return (
    <>
      <Seo title="Impresszum" description="Teodora Abel impresszuma – hangmeditáció és holisztikus relaxáció Mülheim an der Ruhrban." path="/impressum" />
      <SiteShell hideMobileCta>
        <Box pt={{base:6,md:10}} pb={{base:12,md:18}}><Container maxW="980px" px={{base:5,md:7}}><Kicker>Jogi információk</Kicker><Heading as="h1" mt={5} fontSize={{base:"38px",md:"50px"}} lineHeight="1" letterSpacing="-.05em" fontWeight="560">Impresszum</Heading><Text mt={5} color={C.muted} fontSize="14px">Adatok a német DDG 5. §-a szerint</Text><Box mt={10} bg={C.paper} rounded="28px" p={{base:6,md:8}}>
          <LegalBlock title="Szolgáltató"><Text>Teodora Abel<br/>Hangmeditáció és holisztikus relaxáció<br/>{SITE.address[0]}<br/>{SITE.address[1]}</Text></LegalBlock>
          <LegalBlock title="Kapcsolat"><Text>Telefon: {SITE.phoneDisplay}<br/>E-mail: <Box as="a" href={SITE.emailHref} display="inline" textDecoration="underline" textUnderlineOffset="3px">{SITE.email}</Box></Text></LegalBlock>
          <LegalBlock title="Szakmai megnevezés / tevékenységi kör"><Text>Gyógypedagógiai gondozó (a képesítés kiadásának országa: Németország)<br/>Szabad hangmeditációs és relaxációs szolgáltató</Text></LegalBlock>
          <LegalBlock title="Áfával kapcsolatos tájékoztatás"><Text>A német UStG 19. §-a alapján nem számítok fel és nem tüntetek fel áfát (kisvállalkozói szabályozás).</Text></LegalBlock>
          <LegalBlock title="A tartalomért felelős személy a német MStV 18. § (2) bekezdése szerint"><Text>Teodora Abel<br/>{SITE.address[0]}<br/>{SITE.address[1]}</Text></LegalBlock>
        </Box></Container></Box>
      </SiteShell>
    </>
  );
}

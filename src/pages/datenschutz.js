import { Box, Container, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { C, Kicker } from "../components/SiteShell";
import { SITE } from "../data/site";

function Block({ title, children }) { return <Box py={6} borderTop="1px solid" borderColor={C.line}><Heading fontSize="17px" fontWeight="700">{title}</Heading><Box mt={3} color={C.muted} fontSize="13px" lineHeight="1.85">{children}</Box></Box>; }

export default function Adatvédelem() {
  return (
    <>
      <Seo title="Adatvédelem" description="Teodora Abel adatvédelmi tájékoztatója – hangmeditáció és holisztikus relaxáció." path="/datenschutz" />
      <SiteShell hideMobileCta>
        <Box pt={{base:6,md:10}} pb={{base:12,md:18}}><Container maxW="980px" px={{base:5,md:7}}><Kicker>Jogi információk</Kicker><Heading as="h1" mt={5} fontSize={{base:"38px",md:"50px"}} lineHeight="1" letterSpacing="-.05em" fontWeight="560">Adatvédelmi tájékoztató</Heading><Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8" maxW="760px">Itt megtudhatod, milyen személyes adatok kezelhetők a weboldal meglátogatásakor vagy kapcsolatfelvételkor, és milyen jogaid vannak. A tájékoztatásnak mindig meg kell felelnie a weboldal tényleges technikai beállításainak.</Text><Box mt={10} bg={C.paper} rounded="28px" p={{base:6,md:8}}>
          <Block title="Adatvédelem röviden"><Text>Személyes adataid védelme fontos számomra. Ha meglátogatod a weboldalt, vagy telefonon, illetve e-mailben kapcsolatba lépsz velem, a kapcsolatfelvétel és az időpont-egyeztetés során személyes adatok kezelése történhet.</Text></Block>
          <Block title="Adatkezelő"><Text>Teodora Abel<br/>{SITE.address[0]}<br/>{SITE.address[1]}<br/>E-mail: <Box as="a" href={SITE.emailHref} display="inline" textDecoration="underline" textUnderlineOffset="3px">{SITE.email}</Box></Text></Block>
          <Block title="Kapcsolatfelvétel telefonon vagy e-mailben"><Text>Ha telefonon vagy e-mailben felveszed velem a kapcsolatot, az általad megadott adatokat – például nevet, telefonszámot, e-mail-címet és az üzeneted tartalmát – a megkeresésed kezelésére, kérdések megválaszolására és időpont-egyeztetésre használom.</Text></Block>
          <Block title="A jogaid"><Text>A jogszabályi feltételek keretein belül többek között jogod van tájékoztatást kérni a tárolt személyes adatokról, valamint kérni azok helyesbítését vagy törlését.</Text></Block>
          <Block title="Külső képtartalmak / Unsplash"><Text>Jelenleg egyes képek az images.unsplash.com szolgáltatásról töltődnek be. A külső képek lekérésekor technikai okokból többek között az IP-cím, böngészőadatok és a lekérés időpontja továbbításra kerülhet a képszolgáltatónak. Adatvédelmi szempontból kedvezőbb a használt képek saját tárhelyen történő tárolása.</Text></Block>
          <Block title="Tárhely és technikai kiszolgálás"><Text>A tárhelyről szóló részt a ténylegesen használt tárhelyszolgáltatóval és az ott történő technikai adatkezelésekkel kell kiegészíteni.</Text></Block>
        </Box></Container></Box>
      </SiteShell>
    </>
  );
}

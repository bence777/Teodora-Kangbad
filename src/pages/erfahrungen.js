import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import { IMAGES, REVIEWS, SITE } from "../data/site";

export default function Tapasztalatok() {
  return (
    <>
      <Seo title="Tapasztalatok a hangmeditációról" description="Vendégvélemények Teodora Abel mülheimi hangmeditációjáról: személyes tapasztalatok nyugalomról, relaxációról, kezdeti szkepszisről és különböző benyomásokról." path="/erfahrungen" />
      <SiteShell>
        <PageHero kicker="Tapasztalatok" title="Valódi vélemények. Egészen különböző tapasztalatok." text="Minden hangmeditáció más élmény lehet. Van, aki gyorsan mély nyugalomba kerül, másnak több időre van szüksége – és néha a gondolatok továbbra is aktívak maradnak. Ez is teljesen rendben van." image={IMAGES.hero} imageAlt="Hangtál a nyugodt kikapcsolódás jelképeként" tone="dark" />

        <Box py={{base:12,md:16}}><Container maxW="1240px" px={{base:5,md:7}}><Grid templateColumns={{base:"1fr",lg:"250px 1fr"}} gap={{base:8,lg:13}}><Box><Kicker>Vendégeim véleményei</Kicker><Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">Itt vendégeim osztják meg személyes benyomásaikat a hangmeditáció után.</Text></Box><Box>{REVIEWS.map(([quote,author],index)=><Grid key={`${author}-${index}`} templateColumns={{base:"1fr",md:"70px 1fr"}} gap={{base:3,md:6}} py={{base:6,md:7}} borderTop={index===0?"1px solid":"0"} borderBottom="1px solid" borderColor={C.line}><Text display={{base:"none",md:"block"}} color="#A48F6B" fontSize="10px" fontWeight="800">{String(index+1).padStart(2,"0")}</Text><Box><Text fontFamily='Georgia, "Times New Roman", serif' fontSize={{base:"19px",md:"23px"}} lineHeight="1.55" letterSpacing="-.015em" color="#674F35">“{quote}”</Text><Text mt={4} color={C.moss} fontSize="11px" fontWeight="800">{author}</Text></Box></Grid>)}</Box></Grid></Container></Box>

        <Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.mist} rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"1fr .8fr"}} gap={{base:8,lg:12}} alignItems="end"><Box><Kicker>A te élményed lehet más</Kicker><Display mt={5}>Nincs olyan állapot, amit kötelező elérned.</Display></Box><Box><Text color="#776A5A" fontSize="14px" lineHeight="1.8">Van, aki mély relaxációról számol be, másnak még egy ideig tovább zakatolnak a gondolatai. Mindkettő rendben van – a te élményednek nem kell senki máséhoz hasonlítania.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>Időpont egyeztetése</Action><Action href="/ablauf" secondary>A menet megtekintése</Action></Flex></Box></Grid></Box></Container>
      </SiteShell>
    </>
  );
}

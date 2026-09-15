import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { SITE } from "../data/site";

const weekdays = ["H", "K", "Sze", "Cs", "P", "Szo"];

export default function Kontakt() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address.join(", "))}`;
  return (
    <>
      <Seo title="Kapcsolat és megközelítés" description="Kapcsolatfelvétel Teodora Abellel Mülheimben telefonon vagy e-mailben. Hangtálas alkalmak és személyes időpont-egyeztetés hétfőtől szombatig 15:00 és 19:00 között." path="/kontakt" />
      <SiteShell>
        <PageHero kicker="Kapcsolat és időpont" title="A kikapcsolódásod nem egy űrlappal kezdődik." text="Hívj bátran személyesen, vagy írj e-mailt. Hangtálas alkalmakra és személyes időpont-egyeztetésre hétfőtől szombatig 15:00 és 19:00 között van lehetőség. Így nyugodtan át tudjuk beszélni, mire vágysz, és melyik szolgáltatás illik hozzád.">
          <Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action><Action href={SITE.emailHref} secondary>E-mail írása</Action><Action href={maps} secondary target="_blank" rel="noreferrer">Cím megnyitása a Térképen</Action></Flex>
        </PageHero>

        <Box py={{base:12,md:16}}><Container maxW="1400px" px={{base:3,md:5}}><Grid templateColumns={{base:"1fr",lg:"1fr 1fr"}} gap={4}><Flex bg={C.mossDark} color="white" rounded="32px" p={{base:6,md:8}} minH={{base:"390px",md:"500px"}} direction="column" justify="space-between"><Kicker light>Hangtálas alkalmak és időpont-egyeztetés</Kicker><Box><Heading fontSize={{base:"31px",md:"42px"}} lineHeight="1.02" letterSpacing="-.05em" fontWeight="560">Hétfőtől szombatig<br/>15:00–19:00</Heading><Text mt={5} color="rgba(255,255,255,.72)" fontSize="13px" lineHeight="1.8" maxW="560px">Napközben teljes munkaidőben gyógypedagógiai gondozóként dolgozom fogyatékossággal élő emberekkel. Ezért a hangtálas alkalmakat és a személyes időpont-egyeztetést ebben az idősávban tudom vállalni. Ha éppen egy alkalmat tartok és nem tudom felvenni a telefont, hagyd meg a neved és telefonszámod a hangpostán, vagy írj nekem erre a címre: {SITE.email}.</Text></Box><Grid templateColumns="repeat(6,1fr)" gap={2}>{weekdays.map((d)=><Box key={d} textAlign="center" py={3} rounded="13px" bg="rgba(255,255,255,.07)" border="1px solid rgba(255,255,255,.14)"><Text fontSize="10px" fontWeight="800">{d}</Text><Text mt={1} fontSize="9px" color="rgba(255,255,255,.58)">15–19</Text></Box>)}</Grid></Flex><Flex bg={C.mist} rounded="32px" p={{base:6,md:8}} minH={{base:"360px",md:"480px"}} direction="column" justify="space-between"><Kicker>Stúdió</Kicker><Box><Display maxW="560px">Thomasstraße 25<br/>45473 Mülheim an der Ruhr</Display><Text mt={5} color="#776A5A" fontSize="13px" lineHeight="1.8" maxW="560px">A stúdióm egy nyugodt lakóövezetben található. Ha autóval érkezel, az utcán és egy közeli zsákutcában is találsz ingyenes parkolási lehetőséget, attól függően, hol van éppen szabad hely.</Text></Box><Action href={maps} secondary target="_blank" rel="noreferrer" alignSelf="flex-start">Útvonal megnyitása</Action></Flex></Grid></Container></Box>

        <Section kicker="Busszal és villamossal" title="A mülheimi főpályaudvartól néhány perc alatt a stúdió felé." intro="Busszal és villamossal is egyszerűen eljuthatsz hozzám. A Von-Bock-Straße megállótól körülbelül öt perc séta a stúdió.">
          <Grid templateColumns={{base:"1fr",md:"repeat(4,1fr)"}} gap={3}>{[["01","Főpályaudvar","Indulás a mülheimi főpályaudvartól."],["02","104 / 112","A 104-es vagy 112-es villamos."],["03","130 / 151","Alternatívaként a 130-as vagy 151-es busz."],["04","Von-Bock-Straße","Leszállás után körülbelül öt perc séta a Thomasstraße 25-ig."]].map(([no,t,x])=><Box key={no} bg={C.paper} rounded="22px" p={5}><Text color="#A48F6B" fontSize="10px" fontWeight="800">{no}</Text><Heading mt={4} fontSize="17px" fontWeight="650">{t}</Heading><Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.7">{x}</Text></Box>)}</Grid>
        </Section>

        <Container maxW="1400px" px={{base:3,md:5}}><Box bg={C.slate} rounded={{base:"26px",md:"36px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"1fr .8fr"}} gap={{base:8,lg:12}} alignItems="end"><Box><Kicker>Házhoz látogatás</Kicker><Display mt={5}>Ha a hangélményt inkább ismerős környezetben szeretnéd átélni, egyeztetés után hozzád is elmegyek.</Display></Box><Box><Text color="#776A5A" fontSize="14px" lineHeight="1.8">Bizonyos szolgáltatások esetén személyes egyeztetés után házhoz, valamint idősotthonokba, gondozási és hospice-intézményekbe is megyek. Az alkalom díján felül utazási és üzemanyagköltség merül fel. Ennek összege a távolságtól függ, és mindig előre, átláthatóan egyeztetjük.</Text><Action href="/angebote" secondary mt={6}>Szolgáltatások megtekintése</Action></Box></Grid></Box></Container>
      </SiteShell>
    </>
  );
}

import { useState } from "react";
import { Box, Container, Flex, Grid, Heading, Text, Button } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice, Photo } from "../components/SiteShell";
import Section from "../components/Section";
import { FAQS, IMAGES, OFFERS, PROCESS, REVIEWS, SITE } from "../data/site";
import { localBusinessSchema } from "../lib/seo";

const moments = {
  ruhe: { label: "Nyugalom", title: "Még mindig zakatol a fejem.", text: "Nem kell kikapcsolnod. Először egyszerűen csak feküdhetsz, hallgathatsz, és észreveheted, hogy most éppen senki nem vár el tőled semmit." },
  gemeinsam: { label: "Közösen", title: "Szükségünk van időre teendőlista nélkül.", text: "Párok vagy anya és gyermek számára a közös hangélmény lehet egy tudatosan szabadon hagyott pillanat – program és teljesítési kényszer nélkül." },
  ort: { label: "Helyszínen", title: "Nehezen tudok eljutni a stúdióba.", text: "Személyes egyeztetés után bizonyos szolgáltatásokkal házhoz, illetve gondozási és hospice-intézményekbe is megyek. A kiszállás útiköltséggel jár, amelyet a távolságtól függően előre, átláthatóan egyeztetünk." },
};

const businessSchema = localBusinessSchema();

export default function Home() {
  const [moment, setMoment] = useState("ruhe");
  return (
    <>
      <Seo title="Hangmeditáció Mülheim an der Ruhrban" description="Személyre szabott hangmeditáció kristály- és tibeti hangtálakkal Mülheim an der Ruhrban. Nyugodt, védett keret teljesítési kényszer nélkül." path="/" schema={businessSchema} />
      <SiteShell>
        <Box pt={{ base: 4, md: 6 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box
              className="welcome-stage"
              position="relative"
              overflow="hidden"
              rounded={{ base: "26px", md: "36px" }}
              bg={C.paper}
              border="1px solid"
              borderColor="rgba(182,147,86,.16)"
              px={{ base: 6, md: 9, lg: 12 }}
              py={{ base: 10, md: 12, lg: 14 }}
            >
              <Grid
                position="relative"
                zIndex="1"
                templateColumns={{ base: "1fr", md: "190px 1fr" }}
                gap={{ base: 8, md: 12 }}
                alignItems="center"
              >
                <Box>
                  <Flex align="center" gap={3}>
                    <Box w="28px" h="1px" bg={C.gold} />
                    <Text
                      className="welcome-kicker"
                      color={C.gold}
                      fontSize="10px"
                      fontWeight="800"
                      letterSpacing=".18em"
                      textTransform="uppercase"
                    >
                      Teodoránál
                    </Text>
                  </Flex>
                  <Text mt={4} color={C.muted} fontSize="12px" lineHeight="1.7" maxW="170px">
                    A nyugodt helyed Mülheim an der Ruhrban.
                  </Text>
                </Box>

                <Box maxW="820px">
                  <Heading
                    className="welcome-word"
                    fontSize={{ base: "38px", sm: "43px", md: "48px", lg: "54px" }}
                    lineHeight="1"
                    letterSpacing="-.05em"
                    fontWeight="560"
                    color={C.ink}
                  >
                    Üdvözöllek.
                  </Heading>
                  <Text
                    className="welcome-copy"
                    mt={{ base: 4, md: 5 }}
                    color={C.muted}
                    fontSize={{ base: "15px", md: "17px" }}
                    lineHeight="1.75"
                    maxW="660px"
                  >
                    Örülök, hogy itt vagy. Ez egy olyan hely, ahol egy pillanatra semmit sem kell teljesítened – csak megérkezni, fellélegezni, és hagyni, hogy a hétköznapok egy kicsit elcsendesedjenek.
                  </Text>
                </Box>
              </Grid>

              <Box
                position="absolute"
                right={{ base: "-75px", md: "-35px" }}
                top={{ base: "-95px", md: "-120px" }}
                width={{ base: "220px", md: "320px" }}
                height={{ base: "220px", md: "320px" }}
                rounded="50%"
                border="1px solid"
                borderColor="rgba(182,147,86,.14)"
                pointerEvents="none"
              />
              <Box
                position="absolute"
                right={{ base: "-25px", md: "35px" }}
                bottom={{ base: "-120px", md: "-165px" }}
                width={{ base: "190px", md: "280px" }}
                height={{ base: "190px", md: "280px" }}
                rounded="50%"
                border="1px solid"
                borderColor="rgba(154,122,73,.12)"
                pointerEvents="none"
              />
            </Box>
          </Container>
        </Box>

        <Box pt={{ base: 4, md: 6 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box bg={C.ink} color="white" rounded={{ base: "26px", md: "38px" }} overflow="hidden">
              <Grid templateColumns={{ base: "1fr", lg: "1.08fr .92fr" }} minH={{ lg: "650px" }}>
                <Flex direction="column" justify="space-between" p={{ base: 6, md: 8, lg: 9 }} gap={12}>
                  <Box>
                    <Kicker light>Hangmeditáció Mülheim an der Ruhrban</Kicker>
                    <Heading as="h1" mt={6} maxW="780px" fontSize={{ base: "42px", sm: "49px", md: "59px", xl: "68px" }} lineHeight={{ base: 1.01, md: .98 }} letterSpacing="-.055em" fontWeight="560">
                      Egy nyugodt hely azokra a napokra, amikor egyszerre túl sok minden történik.
                    </Heading>
                  </Box>
                  <Box>
                    <Text color="rgba(255,255,255,.68)" fontSize={{ base: "15px", md: "16px" }} lineHeight="1.8" maxW="610px">Kristály- és tibeti hangtálak kísérnek egy személyes kikapcsolódás során. Nincs jó vagy rossz, nincs cél, amit el kell érned – csak idő a megérkezésre.</Text>
                    <Flex mt={7} gap={3} wrap="wrap"><Action href={SITE.phoneHref} light>Időpont egyeztetése</Action><Action href="/klangmeditation" light secondary>Ismerd meg a hangmeditációt</Action></Flex>
                    <Grid mt={9} pt={6} borderTop="1px solid rgba(255,255,255,.14)" templateColumns={{ base: "1fr 1fr", md: "repeat(3,1fr)" }} gap={6}>
                      <Box><Kicker light>Stúdió</Kicker><Text mt={2} fontSize="13px" lineHeight="1.55">Thomasstraße 25<br/>45473 Mülheim</Text></Box>
                      <Box><Kicker light>Alkalmak és időpontok</Kicker><Text mt={2} fontSize="13px" lineHeight="1.55">Hétfő–szombat<br/>15:00–19:00</Text></Box>
                      <Box gridColumn={{ base: "1 / -1", md: "auto" }}><Kicker light>Időpont</Kicker><Text mt={2} fontSize="13px" lineHeight="1.55">Legszívesebben személyesen<br/>telefonon</Text></Box>
                    </Grid>
                  </Box>
                </Flex>
                <Box p={{ base: 3, lg: 4 }} pl={{ lg: 0 }}><Photo src={IMAGES.hero} alt="Hangtál nyugodt, világos környezetben" height={{ base: "430px", md: "560px", lg: "100%" }} rounded={{ base: "22px", md: "32px" }} priority /></Box>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section kicker="A mögöttes gondolat" title="A nyugalom itt nem egy újabb feladat, amit még teljesítened kell." intro="A hangmeditáció lehet könnyed élmény: nem kell bizonyítanod semmit, nem kell semmit tökéletesen csinálnod, és nem kell már eleve ellazultan érkezned.">
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={7} maxW="900px">
            <Text color="#6C5438" fontSize="16px" lineHeight="1.8">Kényelmesen elhelyezkedsz, becsukod a szemed, és egyszerűen csak figyelhetsz. Nem kell tudnod meditálni, és nem kell semmilyen meghatározott állapotot erőltetned.</Text>
            <Text color={C.muted} fontSize="15px" lineHeight="1.8">Minden alkalom az aznapi állapotodhoz igazodik. A kristály- és tibeti hangtálak nyugodt keretet teremtenek, amelyet légzés, csend és kíméletes lezárás egészít ki.</Text>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.paper} rounded={{ base: "26px", md: "34px" }} p={{ base: 6, md: 8 }} border="1px solid rgba(182,147,86,.15)">
            <Grid templateColumns={{ base: "1fr", lg: "270px 1fr" }} gap={{ base: 7, lg: 12 }}>
              <Box><Kicker>Mi illik hozzád ma?</Kicker><Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">Ez nem teszt és nem diagnosztikai eszköz. Csak egy kis kiindulópont, amely megmutatja, melyik szolgáltatási forma lehet most közelebb hozzád.</Text></Box>
              <Box>
                <Flex gap={2} wrap="wrap">
                  {Object.entries(moments).map(([key, item]) => <Button key={key} onClick={() => setMoment(key)} h="42px" px={5} rounded="14px" border="1px solid" borderColor={moment === key ? C.ink : C.line} bg={moment === key ? C.ink : C.bg} color={moment === key ? "white" : C.ink} fontSize="12px" fontWeight="760">{item.label}</Button>)}
                </Flex>
                <Box mt={7} maxW="720px"><Heading fontSize={{ base: "25px", md: "32px" }} lineHeight="1.08" letterSpacing="-.035em" fontWeight="560">{moments[moment].title}</Heading><Text mt={4} color={C.muted} fontSize="14px" lineHeight="1.75" maxW="650px">{moments[moment].text}</Text></Box>
              </Box>
            </Grid>
          </Box>
        </Container>

        <Box py={{ base: 4, md: 6 }}><Container maxW="1400px" px={{ base: 3, md: 5 }}><Grid templateColumns={{ base: "1fr", lg: "1.2fr .8fr" }} gap={4}>
          <Photo src={IMAGES.bowls} alt="Hagyományos hangtálak" height={{ base: "390px", md: "530px" }} />
          <Flex bg={C.mist} rounded="32px" p={{ base: 6, md: 8 }} direction="column" justify="space-between" minH={{ base: "350px", md: "530px" }}><Kicker>A hangtálaim · kristály és bronz</Kicker><Box><Heading fontSize={{ base: "30px", md: "40px" }} lineHeight="1.03" letterSpacing="-.045em" fontWeight="560">Két gyönyörű hangvilág, mindkettő saját karakterrel.</Heading><Text mt={5} color="#7B6952" fontSize="14px" lineHeight="1.8">Ugyanúgy szeretem a kristály hangtálak világos, szinte lebegő tisztaságát, mint a kézzel készített tibeti hangtálak meleg mélységét és gazdag felhangjait. Együtt számomra minden hangmeditáció szívét jelentik.</Text><Text mt={4} color="#817362" fontSize="12px" lineHeight="1.7">Ez a leírás a hangzás karakterére és a személyes élményre vonatkozik. A hangmeditációm nem orvosi kezelés, és nem is helyettesíti azt.</Text><Action href="/klangmeditation" secondary mt={6}>Ismerd meg a hangtálaimat</Action></Box></Flex>
        </Grid></Container></Box>

        <Section kicker="Szolgáltatások" title="Nem mindenkinek ugyanarra a keretre van szüksége." intro="A stúdióban, közösen vagy egyeztetés után helyszínen – a forma igazodhat a helyzethez.">
          <Box>{OFFERS.slice(0,5).map((item, index) => <Grid key={item.id} templateColumns={{ base: "46px 1fr", md: "54px minmax(210px,.8fr) 1fr" }} gap={{ base: 3, md: 6 }} py={5} borderTop={index === 0 ? "1px solid" : "0"} borderBottom="1px solid" borderColor={C.line} alignItems="start"><Text pt="4px" color="#A48F6B" fontSize="11px" fontWeight="700">0{index+1}</Text><Box><Heading fontSize="19px" letterSpacing="-.025em" fontWeight="650">{item.cardTitle}</Heading><Text mt={1} color={C.moss} fontSize="11px" fontWeight="760">{item.eyebrow}</Text></Box><Text gridColumn={{ base: "2", md: "3" }} color={C.muted} fontSize="14px" lineHeight="1.7" maxW="570px">{item.short}</Text><Box gridColumn={{ base: "2", md: "3" }} mt={3}><Box as="a" href={`/klangmeditation/${item.slug}`} fontSize="12px" fontWeight="800" _hover={{ textDecoration: "underline" }}>Részletek és árak</Box></Box></Grid>)}</Box>
          <Flex mt={7} gap={3} wrap="wrap"><Action href="/angebote" secondary>Összes szolgáltatás</Action><Action href="/preise" secondary>Árak megtekintése</Action></Flex>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}><Box bg={C.mossDark} color="white" rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }}><Grid templateColumns={{ base: "1fr", lg: "270px 1fr" }} gap={{ base: 7, lg: 12 }}><Box><Kicker light>Így zajlik</Kicker><Heading mt={5} fontSize={{ base: "31px", md: "39px" }} lineHeight="1.02" letterSpacing="-.045em" fontWeight="560">A megérkezéstől az utórezgésekig.</Heading></Box><Box>{PROCESS.map((step,index)=><Grid key={step.no} templateColumns={{ base: "44px 1fr", md: "52px 190px 1fr" }} gap={{ base:3, md:6 }} py={5} borderTop={index===0?"1px solid rgba(255,255,255,.18)":"0"} borderBottom="1px solid rgba(255,255,255,.18)"><Text color="rgba(255,255,255,.45)" fontSize="11px" fontWeight="700">{step.no}</Text><Text fontWeight="700" fontSize="15px">{step.title}</Text><Text gridColumn={{base:"2",md:"3"}} color="rgba(255,255,255,.65)" fontSize="13px" lineHeight="1.7">{step.short}</Text></Grid>)}</Box></Grid></Box></Container>

        <Box py={{ base: 14, md: 20 }}><Container maxW="1400px" px={{ base: 3, md: 5 }}><Grid templateColumns={{ base: "1fr", lg: ".9fr 1.1fr" }} gap={4}><Photo src={IMAGES.studio} alt="Nyugodt stúdióhangulat" height={{ base:"390px",md:"560px" }} /><Flex bg={C.slate} rounded="32px" p={{ base:6,md:8 }} direction="column" justify="center"><Kicker>Rólam</Kicker><Display mt={5} maxW="640px">A kereséstől a megérkezésig.</Display><Text mt={6} color="#77695A" fontSize="15px" lineHeight="1.8" maxW="650px">Teodora Abel vagyok. Tizenöt éve dolgozom teljes munkaidőben gyógypedagógiai gondozóként fogyatékossággal élő emberekkel. Ez a munka megtanított arra, milyen fontos az őszinte odafigyelés, az empátia és az ítélkezésmentes közeg.</Text><Text mt={4} color="#817465" fontSize="15px" lineHeight="1.8" maxW="650px">Egy több hónapos nepáli utazás, a mindennapi meditációs gyakorlatom, majd később a kristály hangtálas képzés tovább formálta a személyes utamat. Ma ezeket a tapasztalatokat kapcsolom össze mülheimi hangstúdiómban.</Text><Action href="/ueber-mich" secondary mt={6} alignSelf="flex-start">A történetem</Action></Flex></Grid></Container></Box>

        <Section kicker="Tapasztalatok" title="Nem minden alkalom ugyanolyan érzés – és ez pontosan így van rendben." intro="Van, aki gyorsan mély nyugalomba kerül, másnak több idő kell. Az élmények különbözőek – és ez teljesen rendben van.">
          <Grid templateColumns={{ base:"1fr", md:"repeat(3,1fr)" }} gap={3}>{REVIEWS.slice(7,10).map(([quote,author])=><Box key={author} bg={C.paper} border="1px solid rgba(182,147,86,.15)" rounded="24px" p={6}><Text fontFamily='Georgia, "Times New Roman", serif' fontSize="19px" lineHeight="1.5" color="#674F35">“{quote}”</Text><Text mt={5} color={C.muted} fontSize="11px" fontWeight="760">{author}</Text></Box>)}</Grid>
          <Action href="/erfahrungen" secondary mt={7}>További tapasztalatok</Action>
        </Section>

        <Container maxW="1400px" px={{ base:3,md:5 }}><Box bg={C.paper} rounded={{base:"26px",md:"34px"}} p={{base:6,md:8}}><Grid templateColumns={{base:"1fr",lg:"280px 1fr"}} gap={{base:7,lg:12}}><Box><Kicker>GYIK</Kicker><Heading mt={5} fontSize={{base:"31px",md:"39px"}} lineHeight="1.02" letterSpacing="-.045em" fontWeight="560">Jó tudni az első alkalom előtt.</Heading></Box><Grid templateColumns={{base:"1fr",md:"1fr 1fr"}} gapX={8}>{FAQS.slice(0,6).map((item)=><Box key={item.q} py={5} borderTop="1px solid" borderColor={C.line}><Heading fontSize="15px" fontWeight="700" lineHeight="1.45">{item.q}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.7">{item.a}</Text></Box>)}</Grid></Grid></Box></Container>

        <Box py={{base:12,md:16}}><Container maxW="1240px" px={{base:5,md:7}}><Notice><strong>Fontos tudnivaló:</strong> A hangmeditáció relaxációs szolgáltatás, és nem helyettesít orvosi, pszichoterápiás vagy természetgyógyászati kezelést. Bizonyos meglévő betegségek, akut panaszok vagy a várandósság első trimesztere esetén előzetesen érdemes kezelő szakemberrel egyeztetni.</Notice></Container></Box>
      </SiteShell>
    </>
  );
}

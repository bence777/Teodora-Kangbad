import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice, Photo } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema, personSchema } from "../lib/seo";

const journey = [
  [
    "Hivatás és emberség",
    "15 év gyógypedagógiai gondozás",
    "Tizenöt éve dolgozom gyógypedagógiai gondozóként fogyatékossággal élő emberekkel, ma is teljes munkaidőben. Ez a hivatás megtanított figyelmesen meghallgatni másokat, nem merev sémákba kényszeríteni őket, és olyan közeget teremteni, ahol valaki biztonságban és elfogadva érezheti magát.",
  ],
  [
    "Érzékenység",
    "Már fiatalon is mélyebb dolgokat kerestem",
    "Már körülbelül 18 évesen is különösen érzékenynek éltem meg magam – figyeltem a hangulatokra, energiákra és az emberek közötti finom jelzésekre. Ebből természetesen nőtt ki az érdeklődésem a spiritualitás, a meditáció és a test, elme és lélek holisztikus szemlélete iránt.",
  ],
  [
    "Nepal",
    "Egy hónapokon át tartó utazás, amely velem maradt",
    "Egy több hónapos nepáli körutazás során mélyen elmerültem különböző meditációs formákban, a buddhizmusban és a hagyományos hangvilágokban. Ott találkoztam olyan módon a tibeti hangtálakkal és gongokkal, amely mély benyomást tett rám. Mély frekvenciáik, rezonanciáik és érezhető rezgéseik számomra a megállás egészen új formájává váltak.",
  ],
  [
    "Meditation",
    "Egy gyakorlat, amely a mindennapjaim részévé vált",
    "Németországba visszatérve tovább szerettem volna mélyíteni ezt a belső munkát. Így ismertem meg a transzcendentális meditációt Doris Heil segítségével, akit Maharishi Mahesh Yogi képzett. Azóta naponta kétszer meditálok – nem teljesítményként, hanem a saját mindennapjaim állandó csendes tereként.",
  ],
  [
    "Kristályhangzás",
    "A rajongásból megalapozott képzés lett",
    "Később felfedeztem a kristály hangtálak világát. Lenyűgözött a tisztaságuk, hosszú lecsengésük és a tibeti tálaktól teljesen eltérő hangszínük. Mivel ezeket a hangszereket nemcsak ösztönösen, hanem felelősen és megalapozott tudással szerettem volna használni, kristály hangtálas képzést végeztem.",
  ],
  [
    "Ma",
    "Saját hangtér Mülheimben",
    "Ma az emberekkel végzett szakmai tapasztalatomat, saját meditációs gyakorlatomat és a hangtálaimat kapcsolom össze egy nyugodt, személyre szabott szolgáltatásban. Fontos számomra, hogy nálam ne kelljen „működnöd”. Megérkezhetsz, hallgathatsz, és megfigyelheted, mi esik jól neked abban a pillanatban.",
  ],
];

export default function UeberMich() {
  const schemas = [
    localBusinessSchema(),
    personSchema(),
    breadcrumbSchema([
      { name: "Főoldal", path: "/" },
      { name: "Rólam", path: "/ueber-mich" },
    ]),
  ];

  return (
    <>
      <Seo
        title="Teodora Abel – hangmeditáció Mülheimben"
        description="Teodora Abel 15 év gyógypedagógiai gondozásról, nepáli utazásáról, mindennapi meditációs gyakorlatáról és mülheimi kristály hangtálas képzéséről."
        path="/ueber-mich"
        schema={schemas}
      />
      <SiteShell>
        <PageHero
          kicker="Teodora Abelről"
          title="A kereséstől a megérkezésig. Az én utam a hangokhoz."
          text="Teodora Abel vagyok, 44 éves, és 15 éve dolgozom gyógypedagógiai gondozóként fogyatékossággal élő emberekkel. Ez a munka, a saját meditációs gyakorlatom és a hangtálak iránti szeretetem határozza meg azt, ahogyan ma az emberekhez fordulok a hangtérben."
          image={IMAGES.studio}
          imageAlt="Nyugodt tér hangmeditációhoz Teodora Abelnél Mülheimben"
        />

        <Section
          kicker="A történetem"
          title="A hangok nem hirtelen jelentek meg az életemben – egy hosszú személyes út részei."
          intro="Nemcsak azt szeretném elmondani, mit kínálok ma, hanem azt is, miért jelent számomra személyesen ennyit ez a munka."
        >
          <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={{ base: 6, lg: 10 }} maxW="1120px">
            <Box>
              <Text color="#6C5438" fontSize={{ base: "16px", md: "17px" }} lineHeight="1.9">
                Már fiatal felnőttként észrevettem, hogy sok mindent különösen finoman érzékelek. Mindig érdekeltek a hangulatok, apró változások és azok a dolgok, amelyeket az emberek néha nem mondanak ki. Idővel ez az érzékenység egyre inkább a meditáció, a spiritualitás és annak kérdése felé vezetett, hogyan találhatunk vissza önmagunkhoz a gyakran zajos hétköznapokban.
              </Text>
              <Text mt={5} color={C.muted} fontSize="15px" lineHeight="1.9">
                Ugyanakkor az emberekkel végzett munkám mindig is fontos része volt az életemnek. Tizenöt éve dolgozom gyógypedagógiai gondozóként fogyatékossággal élő emberekkel. Nap mint nap megtapasztalom, mennyire különbözőek lehetnek az igények – és mennyit számít, ha valakit ítélkezés, időnyomás és merev elvárások nélkül kísérnek.
              </Text>
            </Box>
            <Box>
              <Text color={C.muted} fontSize="15px" lineHeight="1.9">
                Egy több hónapos nepáli utazás később fordulóponttá vált. Intenzíven foglalkoztam meditációval és buddhizmussal, és közelebbről megismertem a tibeti hangtálakat és gongokat. Különösen a mély hangok, hosszú rezonanciák és az érezhető rezgések kombinációja ragadott magával.
              </Text>
              <Text mt={5} color={C.muted} fontSize="15px" lineHeight="1.9">
                Hazatérve tovább mélyítettem a meditációs gyakorlatomat. Doris Heil révén megismertem a transzcendentális meditációt; azóta naponta kétszer meditálok. Később felfedeztem a kristály hangtálakat, és ezen a területen megalapozott képzést végeztem. Ma mindezek az utak a hangstúdiómban találkoznak.
              </Text>
            </Box>
          </Grid>
        </Section>

        <Section
          kicker="A szemléletem"
          title="Jelenlét a teljesítmény előtt."
          intro="A tudatos jelenlétnek tér kell – a relaxáció pedig úgy is megszülethet, hogy nem kell érte teljesítened."
        >
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
            <Flex bg={C.mist} rounded="26px" p={{ base: 6, md: 7 }} minH="280px" direction="column" justify="space-between">
              <Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color={C.moss}>Tudatos jelenlét és tér</Text>
              <Text fontFamily="Georgia, serif" fontSize={{ base: "22px", md: "26px" }} lineHeight="1.5" color="#674F35">„A hangjaim nem azt akarják megmondani, hogyan kellene érezned magad. Időt adnak arra, hogy újra megérkezz önmagadhoz.”</Text>
            </Flex>
            <Flex bg={C.mossDark} color="white" rounded="26px" p={{ base: 6, md: 7 }} minH="280px" direction="column" justify="space-between">
              <Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color="rgba(255,255,255,.55)">Nincs teljesítési kényszer</Text>
              <Text fontFamily="Georgia, serif" fontSize={{ base: "22px", md: "26px" }} lineHeight="1.5" color="rgba(255,255,255,.92)">„Nálam nem kell tudnod semmit, teljesítened semmit, és semmit sem kell tökéletesen csinálnod.”</Text>
            </Flex>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.paper} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }} border="1px solid" borderColor={C.line}>
            <Grid templateColumns={{ base: "1fr", lg: "290px 1fr" }} gap={{ base: 8, lg: 14 }}>
              <Box>
                <Kicker>Az utam</Kicker>
                <Display mt={5}>Hat állomás, amelyek ma összeérnek.</Display>
              </Box>
              <Box className="session-track">
                {journey.map(([tag, title, text], index) => (
                  <Grid key={title} templateColumns="38px 1fr" gap={4} pb={index === journey.length - 1 ? 0 : 8} position="relative">
                    <Box width="37px" height="37px" rounded="50%" bg={index === journey.length - 1 ? C.mossDark : C.bg} border="1px solid" borderColor={index === journey.length - 1 ? C.mossDark : C.line} color={index === journey.length - 1 ? "white" : C.muted} display="grid" placeItems="center" fontSize="10px" fontWeight="800" zIndex="1">
                      {String(index + 1).padStart(2, "0")}
                    </Box>
                    <Box>
                      <Text fontSize="10px" fontWeight="800" letterSpacing=".12em" textTransform="uppercase" color={C.moss}>{tag}</Text>
                      <Heading mt={2} fontSize={{ base: "20px", md: "23px" }} letterSpacing="-.03em" fontWeight="650">{title}</Heading>
                      <Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.85" maxW="760px">{text}</Text>
                    </Box>
                  </Grid>
                ))}
              </Box>
            </Grid>
          </Box>
        </Container>

        <Box py={{ base: 14, md: 20 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Grid templateColumns={{ base: "1fr", lg: ".9fr 1.1fr" }} gap={4}>
              <Box position="relative">
                <Photo src={IMAGES.certificate} alt="Teodora Abel kristály hangtálas munkához kapcsolódó képzési tanúsítványa" height={{ base: "520px", md: "700px" }} position="center" />
              </Box>
              <Flex bg={C.slate} rounded="32px" p={{ base: 6, md: 8 }} direction="column" justify="space-between">
                <Kicker>Képzés és tapasztalat</Kicker>
                <Box>
                  <Heading fontSize={{ base: "29px", md: "38px" }} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Tapasztalat, képzés és rengeteg mindennapi munka emberekkel.</Heading>
                  <Text mt={5} color="#776A5A" fontSize="14px" lineHeight="1.8">A kristály hangtálakkal végzett munkámhoz megalapozott képzést végeztem. Ehhez társul 15 év gyógypedagógiai gondozói szakmai tapasztalat – ez a háttér ma is meghatározza nyugodt, egyéni kísérésemet.</Text>
                  <Text mt={4} color="#776A5A" fontSize="14px" lineHeight="1.8">Továbbra is teljes munkaidőben dolgozom fogyatékossággal élő emberekkel. Ezért a hangtálas alkalmakat és a személyes időpont-egyeztetést hétfőtől szombatig 15:00 és 19:00 között tartom.</Text>
                  <Notice mt={5}><strong>Fontos:</strong> A hangmeditációm relaxációs és személyes kísérő szolgáltatás. Nem orvosi, pszichoterápiás vagy természetgyógyászati kezelés, és nem helyettesít szükséges szakellátást.</Notice>
                </Box>
              </Flex>
            </Grid>
          </Container>
        </Box>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Grid templateColumns={{ base: "1fr", lg: "1.15fr .85fr" }} gap={4}>
            <Photo src={IMAGES.bowls} alt="Kristály- és tibeti hangtálaim" height={{ base: "390px", md: "530px" }} />
            <Flex bg={C.paper} rounded="32px" p={{ base: 6, md: 8 }} direction="column" justify="space-between" border="1px solid" borderColor={C.line}>
              <Kicker>Ma</Kicker>
              <Box>
                <Heading fontSize={{ base: "29px", md: "38px" }} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Személyes szolgáltatás, nem merev program.</Heading>
                <Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8">Minden hangmeditáció igazodhat az aznapi állapotodhoz, élethelyzetedhez és igényeidhez. Fontosabb számomra, hogy számodra megfelelőnek érződjön, mint hogy minden alkalom pontosan ugyanúgy történjen.</Text>
                <Flex mt={6} gap={3} wrap="wrap"><Action href={SITE.phoneHref}>Személyes kapcsolatfelvétel</Action><Action href="/klangmeditation" secondary>A hangtálaim</Action></Flex>
              </Box>
            </Flex>
          </Grid>
        </Container>
      </SiteShell>
    </>
  );
}

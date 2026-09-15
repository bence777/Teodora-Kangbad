import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Text,
} from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, {
  Action,
  C,
  Display,
  Kicker,
  Photo,
} from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, PROCESS, SITE } from "../data/site";

export default function Menete() {
  const [step, setStep] = useState(0);
  const current = PROCESS[step];

  const extraStepText =
    step === 1
      ? "Miután becsukod a szemed, lágy szavakkal segítelek ráhangolódni a relaxációra."
      : null;

  return (
    <>
      <Seo
        title="A hangmeditáció menete"
        description="Így zajlik egy hangmeditáció Teodora Abelnél: megérkezés, ráhangolódás, hangfürdő, utórezgések és nyugodt lezárás."
        path="/ablauf"
      />

      <SiteShell>
        <PageHero
          kicker="Menete"
          title="Előre tudhatod, mire számíthatsz – utána pedig egyszerűen elengedheted magad."
          text="Az első beszélgetéstől a nyugodt lezárásig lépésről lépésre kísérlek. A folyamat kapaszkodót ad, mégis elég rugalmas ahhoz, hogy ahhoz igazodjon, amire azon a napon szükséged van."
          image={IMAGES.session}
          imageAlt="Hangmeditációs alkalom előkészítése"
          tone="dark"
        />

        <Box py={{ base: 10, md: 16 }}>
          <Container maxW="1400px" px={{ base: 3, md: 5 }}>
            <Box
              bg={C.paper}
              rounded={{ base: "24px", md: "36px" }}
              p={{ base: 4, sm: 5, md: 8 }}
              overflow="hidden"
            >
              <Grid
                templateColumns={{ base: "1fr", lg: "320px minmax(0, 1fr)" }}
                gap={{ base: 6, md: 8, lg: 14 }}
                alignItems="stretch"
              >
                <Box minW={0}>
                  <Kicker>A te alkalmad</Kicker>

                  <Display
                    mt={4}
                    fontSize={{
                      base: "34px",
                      sm: "40px",
                      md: "48px",
                      lg: "inherit",
                    }}
                    lineHeight={{ base: "1.02", lg: "inherit" }}
                  >
                    Öt nyugodt lépés.
                  </Display>

                  <Grid
                    mt={{ base: 6, md: 7 }}
                    templateColumns={{
                      base: "1fr",
                      sm: "repeat(2, minmax(0, 1fr))",
                      lg: "1fr",
                    }}
                    gap={2}
                    w="full"
                  >
                    {PROCESS.map((item, index) => (
                      <Button
                        key={item.no}
                        onClick={() => setStep(index)}
                        w="full"
                        minW={0}
                        minH={{ base: "48px", lg: "52px" }}
                        h="auto"
                        justifyContent="flex-start"
                        whiteSpace="normal"
                        textAlign="left"
                        lineHeight="1.3"
                        px={4}
                        py={3}
                        rounded="14px"
                        bg={step === index ? C.ink : C.bg}
                        color={step === index ? "white" : C.ink}
                        border="1px solid"
                        borderColor={step === index ? C.ink : C.line}
                        fontSize={{ base: "12px", md: "13px" }}
                        fontWeight="760"
                      >
                        {item.no} · {item.title}
                      </Button>
                    ))}
                  </Grid>
                </Box>

                <Flex
                  minW={0}
                  minH={{ base: "360px", sm: "390px", lg: "520px" }}
                  bg={step % 2 === 0 ? C.mist : C.slate}
                  rounded={{ base: "22px", md: "30px" }}
                  p={{ base: 5, sm: 6, md: 8 }}
                  direction="column"
                  justify="space-between"
                  gap={{ base: 8, md: 10 }}
                  overflow="hidden"
                >
                  <Text
                    color={C.moss}
                    fontSize="11px"
                    fontWeight="800"
                    letterSpacing=".14em"
                  >
                    LÉPÉS {current.no}
                  </Text>

                  <Box minW={0}>
                    <Heading
                      fontSize={{
                        base: "28px",
                        sm: "32px",
                        md: "40px",
                      }}
                      lineHeight="1.02"
                      letterSpacing="-.045em"
                      fontWeight="560"
                      overflowWrap="anywhere"
                    >
                      {current.title}
                    </Heading>

                    <Text
                      mt={5}
                      color="#776A5A"
                      fontSize={{ base: "14px", md: "15px" }}
                      lineHeight="1.85"
                      maxW="650px"
                    >
                      {current.text}
                    </Text>

                    {extraStepText && (
                      <Text
                        mt={4}
                        color="#776A5A"
                        fontSize={{ base: "14px", md: "15px" }}
                        lineHeight="1.85"
                        maxW="650px"
                      >
                        {extraStepText}
                      </Text>
                    )}
                  </Box>

                  <Box
                    pt={6}
                    borderTop="1px solid rgba(154,122,73,.20)"
                  >
                    <Text
                      fontFamily="Georgia, serif"
                      fontSize={{ base: "18px", md: "22px" }}
                      lineHeight="1.5"
                      color="#6C5438"
                      overflowWrap="anywhere"
                    >
                      {current.short}
                    </Text>
                  </Box>
                </Flex>
              </Grid>
            </Box>
          </Container>
        </Box>

        <Section
          kicker="Amit hozz magaddal"
          title="Szinte semmit – és éppen ez a lényeg."
          intro="Nem kell sok mindent hoznod. A lényeg, hogy kényelmesen el tudj helyezkedni."
        >
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }}
            gap={3}
          >
            {[
              ["Egy nagy törölköző", "Alátétként a matracra."],
              [
                "Kényelmes ruházat",
                "Semmi szoros; a meleg zokni hasznos lehet.",
              ],
              [
                "Nyitottság",
                "Nincs szükséged meditációs tapasztalatra.",
              ],
            ].map(([t, x]) => (
              <Box key={t} bg={C.paper} rounded="24px" p={6}>
                <Heading
                  fontSize="19px"
                  fontWeight="650"
                  letterSpacing="-.03em"
                >
                  {t}
                </Heading>
                <Text
                  mt={3}
                  color={C.muted}
                  fontSize="13px"
                  lineHeight="1.7"
                >
                  {x}
                </Text>
              </Box>
            ))}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Grid
            templateColumns={{ base: "1fr", lg: ".9fr 1.1fr" }}
            gap={4}
          >
            <Flex
              bg={C.mossDark}
              color="white"
              rounded="32px"
              p={{ base: 6, md: 8 }}
              direction="column"
              justify="space-between"
              minH={{ base: "380px", md: "520px" }}
            >
              <Kicker light>A hangok után</Kicker>

              <Box>
                <Heading
                  fontSize={{ base: "30px", md: "39px" }}
                  lineHeight="1.04"
                  letterSpacing="-.045em"
                  fontWeight="560"
                >
                  A visszatérésre is hagyunk időt.
                </Heading>

                <Text
                  mt={5}
                  color="rgba(255,255,255,.65)"
                  fontSize="14px"
                  lineHeight="1.8"
                >
                  A hangfürdő után körülbelül tíz perc marad az utórezgések megfigyelésére.
                  Csak ezután kísérnek vissza lágy Koshi-hangok és néhány
                  nyugodt szó lassan újra a jelenbe.
                </Text>
              </Box>
            </Flex>

            <Photo
              src={IMAGES.studio}
              alt="Nyugodt légkör az utórezgésekhez"
              height={{ base: "390px", md: "520px" }}
            />
          </Grid>
        </Container>

        <Section
          kicker="Első alkalom"
          title="Van még kérdésed, mielőtt időpontot kérsz?"
          compact
        >
          <Text
            color={C.muted}
            fontSize="14px"
            lineHeight="1.8"
            maxW="720px"
          >
            Hívj bátran, ha az első alkalom előtt még szeretnél valamit
            megkérdezni. Így a kérdéseket vagy különleges szempontokat teljesen
            egyszerűen át tudjuk beszélni.
          </Text>

          <Flex mt={6} gap={3} wrap="wrap">
            <Action href={SITE.phoneHref}>{SITE.phoneDisplay}</Action>
            <Action href="/faq" secondary>
              Gyakori kérdések
            </Action>
          </Flex>
        </Section>
      </SiteShell>
    </>
  );
}

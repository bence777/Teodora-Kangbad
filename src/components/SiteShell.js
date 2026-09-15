import { useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Stack, Text } from "@chakra-ui/react";
import { NAV, SERVICES, SITE } from "../data/site";

export const C = {
  bg: "#F7F2E8",
  paper: "#FFFDF8",
  ink: "#493B2B",
  muted: "#756A5C",
  line: "#DED2BF",
  moss: "#9A7A49",
  mossDark: "#695237",
  mist: "#EFE2CC",
  slate: "#EFE5D4",
  soft: "#F2EBDD",
  gold: "#B68D4F",
  goldSoft: "#E8D2AE",
  sand: "#F4EBDD",
};

export function Kicker({ children, light = false, ...props }) {
  return (
    <Text
      fontSize="11px"
      fontWeight="760"
      letterSpacing=".14em"
      textTransform="uppercase"
      color={light ? "rgba(255,255,255,.58)" : C.muted}
      {...props}
    >
      {children}
    </Text>
  );
}

export function Display({ children, as = "h2", light = false, maxW = "900px", ...props }) {
  return (
    <Heading
      as={as}
      maxW={maxW}
      color={light ? "white" : C.ink}
      fontSize={{ base: "34px", md: "44px", lg: "50px" }}
      lineHeight={{ base: 1.06, md: 1.01 }}
      letterSpacing="-.045em"
      fontWeight="560"
      {...props}
    >
      {children}
    </Heading>
  );
}

export function Action({ href, children, light = false, secondary = false, ...props }) {
  return (
    <Box
      as="a"
      href={href}
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      minH="48px"
      px={5}
      rounded="16px"
      bg={secondary ? "transparent" : light ? C.paper : C.ink}
      color={secondary ? (light ? "white" : C.ink) : light ? C.ink : "white"}
      border="1px solid"
      borderColor={secondary ? (light ? "rgba(255,255,255,.28)" : C.line) : "transparent"}
      fontSize="13px"
      fontWeight="760"
      transition="transform .18s ease, background .18s ease, border-color .18s ease"
      _hover={{
        textDecoration: "none",
        transform: "translateY(-1px)",
        bg: secondary ? (light ? "rgba(255,255,255,.08)" : C.paper) : light ? C.sand : C.mossDark,
        borderColor: secondary ? (light ? "rgba(255,255,255,.5)" : C.ink) : "transparent",
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export function Photo({ src, alt, height = { base: "360px", md: "520px" }, position = "center", rounded = "32px", priority = false }) {
  return (
    <Box
      as="img"
      src={src}
      alt={alt}
      width="100%"
      height={height}
      objectFit="cover"
      objectPosition={position}
      rounded={rounded}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      display="block"
    />
  );
}

export function Notice({ children, light = false, ...props }) {
  return (
    <Box
      border="1px solid"
      borderColor={light ? "rgba(255,255,255,.18)" : C.line}
      bg={light ? "rgba(255,255,255,.05)" : C.soft}
      rounded="20px"
      p={{ base: 4, md: 5 }}
      color={light ? "rgba(255,255,255,.72)" : C.muted}
      fontSize="13px"
      lineHeight="1.7"
      {...props}
    >
      {children}
    </Box>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <Box as="header" position="sticky" top="0" zIndex="50" pt={{ base: 3, md: 4 }} pointerEvents="none">
      <Container maxW="1400px" px={{ base: 3, md: 5 }}>
        <Box
          pointerEvents="auto"
          bg="rgba(255,255,255,.90)"
          backdropFilter="blur(20px)"
          border="1px solid rgba(182,147,86,.22)"
          boxShadow="0 12px 40px rgba(73,59,43,.08)"
          rounded={{ base: "20px", md: "24px" }}
          px={{ base: 4, md: 5 }}
        >
          <Flex minH={{ base: "60px", md: "66px" }} align="center" justify="space-between" gap={5}>
            <Box as="a" href="/" aria-label="Teodora Abel főoldal" _hover={{ textDecoration: "none" }}>
              <Text fontWeight="820" fontSize="16px" letterSpacing="-.035em">Teodora Abel</Text>
              <Text mt="1px" color={C.muted} fontSize="9px" letterSpacing=".1em" textTransform="uppercase">Hangmeditáció · Mülheim</Text>
            </Box>

            <Flex display={{ base: "none", xl: "flex" }} gap={6} align="center">
              {NAV.map((item) => (
                <Box key={item.href} as="a" href={item.href} fontSize="12px" fontWeight="700" color="#75624B" _hover={{ color: C.ink, textDecoration: "none" }}>
                  {item.label}
                </Box>
              ))}
            </Flex>

            <Flex align="center" gap={2}>
              <Box as="a" href={SITE.phoneHref} display={{ base: "none", sm: "inline-flex" }} minH="42px" px={4} rounded="14px" alignItems="center" bg={C.ink} color="white" fontSize="12px" fontWeight="760" _hover={{ textDecoration: "none", bg: C.mossDark }}>
                Időpont egyeztetése
              </Box>
              <Button
                display={{ base: "inline-flex", xl: "none" }}
                h="42px"
                minW="74px"
                px={4}
                rounded="14px"
                bg={C.bg}
                color={C.ink}
                fontSize="12px"
                fontWeight="760"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-navigation"
              >
                {open ? "Bezárás" : "Menü"}
              </Button>
            </Flex>
          </Flex>

          {open && (
            <Stack id="mobile-navigation" display={{ base: "flex", xl: "none" }} gap={0} pb={4} pt={1}>
              {NAV.map((item) => (
                <Box key={item.href} as="a" href={item.href} py={3.5} borderTop="1px solid" borderColor={C.line} fontSize="17px" fontWeight="650" onClick={() => setOpen(false)} _hover={{ textDecoration: "none" }}>
                  {item.label}
                </Box>
              ))}
              <Grid templateColumns="1fr 1fr" gap={2} pt={3} borderTop="1px solid" borderColor={C.line}>
                <Box as="a" href="/faq" minH="44px" display="flex" alignItems="center" justifyContent="center" rounded="14px" bg={C.bg} fontSize="12px" fontWeight="720">GYIK</Box>
                <Box as="a" href="/kontakt" minH="44px" display="flex" alignItems="center" justifyContent="center" rounded="14px" bg={C.bg} fontSize="12px" fontWeight="720">Kapcsolat</Box>
              </Grid>
            </Stack>
          )}
        </Box>
      </Container>
    </Box>
  );
}

function Footer() {
  const navigationLinks = [
    ["Hangmeditáció", "/klangmeditation"],
    ["Szolgáltatások", "/angebote"],
    ["Árak", "/preise"],
    ["Kinek ajánlott", "/fuer-wen"],
    ["Menete", "/ablauf"],
    ["Rólam", "/ueber-mich"],
    ["Tapasztalatok", "/erfahrungen"],
    ["GYIK", "/faq"],
    ["Kapcsolat", "/kontakt"],
  ];

  return (
    <Box
      as="footer"
      mt={{ base: 4, md: 6 }}
      pb={{ base: 20, md: 0 }}
      bg={C.ink}
      color="white"
      width="100%"
    >
      <Container maxW="1400px" px={{ base: 5, md: 7 }} py={{ base: 9, md: 12 }}>
        <Grid templateColumns={{ base: "1fr", lg: "1.05fr 1.35fr" }} gap={{ base: 12, lg: 16 }}>
          <Box>
            <Kicker light>Egy nyugodt első lépés</Kicker>
            <Heading
              mt={5}
              fontSize={{ base: "31px", md: "40px" }}
              lineHeight="1.04"
              letterSpacing="-.045em"
              fontWeight="560"
              maxW="610px"
            >
              Nem kell még pontosan tudnod, mi illik hozzád. Keress bátran személyesen.
            </Heading>
            <Text mt={5} maxW="560px" color="rgba(255,255,255,.62)" fontSize="13px" lineHeight="1.75">
              Hangmeditáció Mülheim an der Ruhrban – személyesen, nyugodtan, időt hagyva arra, amire éppen szükséged van.
            </Text>
            <Flex mt={7} gap={3} wrap="wrap">
              <Action href={SITE.phoneHref} light>{SITE.phoneDisplay}</Action>
              <Action href={SITE.emailHref} light secondary>E-mail írása</Action>
              <Action href="/kontakt" light secondary>Megközelítés és kapcsolat</Action>
            </Flex>
          </Box>

          <Grid templateColumns={{ base: "1fr", sm: "1.35fr .65fr" }} gap={{ base: 10, md: 12 }}>
            <Box>
              <Kicker light>Szolgáltatások</Kicker>
              <Grid mt={5} templateColumns={{ base: "1fr", md: "1fr 1fr" }} gapX={8} gapY={3}>
                {SERVICES.map((service) => (
                  <Box
                    key={service.slug}
                    as="a"
                    href={`/klangmeditation/${service.slug}`}
                    fontSize="12px"
                    lineHeight="1.5"
                    color="rgba(255,255,255,.70)"
                    _hover={{ color: "white", textDecoration: "none" }}
                  >
                    {service.cardTitle}
                  </Box>
                ))}
              </Grid>
            </Box>

            <Box>
              <Kicker light>Navigáció</Kicker>
              <Stack mt={5} gap={3}>
                {navigationLinks.map(([label, href]) => (
                  <Box
                    key={href}
                    as="a"
                    href={href}
                    fontSize="12px"
                    color="rgba(255,255,255,.70)"
                    _hover={{ color: "white", textDecoration: "none" }}
                  >
                    {label}
                  </Box>
                ))}
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Grid
          mt={{ base: 10, md: 12 }}
          pt={7}
          borderTop="1px solid rgba(255,255,255,.12)"
          templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr" }}
          gap={6}
        >
          <Box>
            <Kicker light>Stúdió</Kicker>
            <Text mt={2} fontSize="13px" lineHeight="1.65">
              {SITE.address[0]}<br />{SITE.address[1]}
            </Text>
          </Box>
          <Box>
            <Kicker light>Alkalmak és időpontok</Kicker>
            <Text mt={2} fontSize="13px" lineHeight="1.65">{SITE.hours}</Text>
          </Box>
          <Box>
            <Kicker light>Kapcsolat</Kicker>
            <Text mt={2} fontSize="13px" lineHeight="1.65">
              <Box as="a" href={SITE.phoneHref} display="block" _hover={{ color: "white" }}>{SITE.phoneDisplay}</Box>
              <Box as="a" href={SITE.emailHref} display="block" _hover={{ color: "white" }}>{SITE.email}</Box>
            </Text>
          </Box>
        </Grid>

        <Flex
          mt={8}
          pt={6}
          borderTop="1px solid rgba(255,255,255,.12)"
          direction={{ base: "column", md: "row" }}
          gap={5}
          justify="space-between"
          color="rgba(255,255,255,.48)"
          fontSize="11px"
          lineHeight="1.6"
        >
          <Text maxW="800px">
            A hangmeditáció relaxációs célt szolgál, és nem minősül orvosi, pszichoterápiás vagy természetgyógyászati kezelésnek. Nem állítok fel diagnózist, és nem teszek gyógyulásra vonatkozó ígéretet.
          </Text>
          <Flex gap={5} flexShrink="0">
            <Box as="a" href="/impressum" _hover={{ color: "white", textDecoration: "none" }}>Impresszum</Box>
            <Box as="a" href="/datenschutz" _hover={{ color: "white", textDecoration: "none" }}>Adatvédelem</Box>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}

export default function SiteShell({ children, hideMobileCta = false }) {
  return (
    <Box bg={C.bg} color={C.ink} minH="100vh">
      <Box as="a" href="#main" className="skip-link">Ugrás a tartalomhoz</Box>
      <Header />
      <Box as="main" id="main">{children}</Box>
      <Footer />
      {!hideMobileCta && (
        <Box display={{ base: "block", md: "none" }} position="fixed" left={3} right={3} bottom={3} zIndex="60">
          <Box as="a" href={SITE.phoneHref} display="flex" alignItems="center" justifyContent="center" minH="52px" rounded="17px" bg={C.ink} color="white" fontSize="13px" fontWeight="800" boxShadow="0 14px 36px rgba(73,59,43,.24)">Időpont egyeztetése</Box>
        </Box>
      )}
    </Box>
  );
}

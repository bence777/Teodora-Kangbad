import {
  Box,
  Container,
  Flex,
  Grid,
  Heading,
  Stack,
  Text,
} from "@chakra-ui/react";
import { NAV, SERVICES, SITE } from "../data/site";
import { colors } from "../styles/colors";
import { Action, Kicker } from "./ui";

const footerLinks = [
  ...NAV,
  { label: "Erfahrungen", href: "/erfahrungen" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function Footer() {
  return (
    <Box
      as="footer"
      mt={{ base: 4, md: 6 }}
      pb={{ base: 20, md: 0 }}
      bg={colors.ink}
      color="white"
      width="100%"
    >
      <Container maxW="1400px" px={{ base: 5, md: 7 }} py={{ base: 9, md: 12 }}>
        <Grid
          templateColumns={{ base: "1fr", lg: "1.05fr 1.35fr" }}
          gap={{ base: 12, lg: 16 }}
        >
          <Box>
            <Kicker light>Termin und Fragen</Kicker>
            <Heading
              mt={5}
              fontSize={{ base: "31px", md: "40px" }}
              lineHeight="1.04"
              letterSpacing="-.045em"
              fontWeight="560"
              maxW="610px"
            >
              Ich freue mich, von dir zu hören.
            </Heading>
            <Text
              mt={5}
              maxW="560px"
              color="rgba(255,255,255,.62)"
              fontSize="13px"
              lineHeight="1.75"
            >
              Du hast Fragen zu einer Sitzung oder möchtest einen Termin
              vereinbaren? Ruf mich an oder schreib mir eine E-Mail.
            </Text>
            <Flex mt={7} gap={3} wrap="wrap">
              <Action href={SITE.phoneHref} light>
                {SITE.phoneDisplay}
              </Action>
              <Action href={SITE.emailHref} light secondary>
                E-Mail schreiben
              </Action>
              <Action href="/kontakt" light secondary>
                Anfahrt & Kontakt
              </Action>
            </Flex>
          </Box>

          <Grid
            templateColumns={{ base: "1fr", sm: "1.35fr .65fr" }}
            gap={{ base: 10, md: 12 }}
          >
            <Box>
              <Kicker light>Leistungen</Kicker>
              <Grid
                mt={5}
                templateColumns={{ base: "1fr", md: "1fr 1fr" }}
                gapX={8}
                gapY={3}
              >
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
              <Kicker light>Navigation</Kicker>
              <Stack mt={5} gap={3}>
                {footerLinks.map(({ label, href }) => (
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
            <Kicker light>Studio</Kicker>
            <Text mt={2} fontSize="13px" lineHeight="1.65">
              {SITE.address[0]}
              <br />
              {SITE.address[1]}
            </Text>
          </Box>
          <Box>
            <Kicker light>Sitzungen & Termine</Kicker>
            <Text mt={2} fontSize="13px" lineHeight="1.65">
              {SITE.hours}
            </Text>
          </Box>
          <Box>
            <Kicker light>Kontakt</Kicker>
            <Text mt={2} fontSize="13px" lineHeight="1.65">
              <Box
                as="a"
                href={SITE.phoneHref}
                display="block"
                _hover={{ color: "white" }}
              >
                {SITE.phoneDisplay}
              </Box>
              <Box
                as="a"
                href={SITE.emailHref}
                display="block"
                _hover={{ color: "white" }}
              >
                {SITE.email}
              </Box>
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
            Klangmeditation dient der Entspannung und stellt keine medizinische,
            psychotherapeutische oder heilkundliche Behandlung dar. Es werden
            keine Diagnosen oder Heilversprechen abgegeben.
          </Text>
          <Flex gap={5} flexShrink="0">
            <Box
              as="a"
              href="/impressum"
              _hover={{ color: "white", textDecoration: "none" }}
            >
              Impressum
            </Box>
            <Box
              as="a"
              href="/datenschutz"
              _hover={{ color: "white", textDecoration: "none" }}
            >
              Datenschutz
            </Box>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}

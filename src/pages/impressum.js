import { Box, Container, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Kicker } from "../components/ui";
import { colors } from "../styles/colors";
import { SITE } from "../data/site";

function LegalBlock({ title, children }) {
  return (
    <Box py={6} borderTop="1px solid" borderColor={colors.line}>
      <Heading fontSize="16px" fontWeight="700">
        {title}
      </Heading>
      <Box mt={3} color={colors.muted} fontSize="13px" lineHeight="1.8">
        {children}
      </Box>
    </Box>
  );
}

export default function Impressum() {
  return (
    <>
      <Seo
        title="Impressum"
        description="Impressum von Teodora Abel – Klangmeditation & ganzheitliche Entspannung in Mülheim an der Ruhr."
        path="/impressum"
      />
      <SiteShell hideMobileCta>
        <Box pt={{ base: 6, md: 10 }} pb={{ base: 12, md: 18 }}>
          <Container maxW="980px" px={{ base: 5, md: 7 }}>
            <Kicker>Rechtliches</Kicker>
            <Heading
              as="h1"
              mt={5}
              fontSize={{ base: "38px", md: "50px" }}
              lineHeight="1"
              letterSpacing="-.05em"
              fontWeight="560"
            >
              Impressum
            </Heading>
            <Text mt={5} color={colors.muted} fontSize="14px">
              Angaben gemäß § 5 DDG
            </Text>
            <Box
              mt={10}
              bg={colors.paper}
              rounded="28px"
              p={{ base: 6, md: 8 }}
            >
              <LegalBlock title="Anbieterin">
                <Text>
                  Teodora Abel
                  <br />
                  Klangmeditation & ganzheitliche Entspannung
                  <br />
                  {SITE.address[0]}
                  <br />
                  {SITE.address[1]}
                </Text>
              </LegalBlock>
              <LegalBlock title="Kontakt">
                <Text>
                  Telefon: {SITE.phoneDisplay}
                  <br />
                  E-Mail:{" "}
                  <Box
                    as="a"
                    href={SITE.emailHref}
                    display="inline"
                    textDecoration="underline"
                    textUnderlineOffset="3px"
                  >
                    {SITE.email}
                  </Box>
                </Text>
              </LegalBlock>
              <LegalBlock title="Berufsbezeichnung / Tätigkeitsfeld">
                <Text>
                  Heilerziehungspflegerin (Verleihungsstaat: Deutschland)
                  <br />
                  Anbieterin für freie Klangmeditation & Entspannungspädagogik
                </Text>
              </LegalBlock>
              <LegalBlock title="Umsatzsteuer-Hinweis">
                <Text>
                  Gemäß § 19 UStG wird keine Umsatzsteuer berechnet und
                  ausgewiesen (Kleinunternehmerregelung).
                </Text>
              </LegalBlock>
              <LegalBlock title="Inhaltlich Verantwortliche gemäß § 18 Abs. 2 MStV">
                <Text>
                  Teodora Abel
                  <br />
                  {SITE.address[0]}
                  <br />
                  {SITE.address[1]}
                </Text>
              </LegalBlock>
            </Box>
          </Container>
        </Box>
      </SiteShell>
    </>
  );
}

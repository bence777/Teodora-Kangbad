import { Box, Container, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Kicker } from "../components/ui";
import { colors } from "../styles/colors";
import { SITE } from "../data/site";

function Block({ title, children }) {
  return (
    <Box py={6} borderTop="1px solid" borderColor={colors.line}>
      <Heading fontSize="17px" fontWeight="700">
        {title}
      </Heading>
      <Box mt={3} color={colors.muted} fontSize="13px" lineHeight="1.85">
        {children}
      </Box>
    </Box>
  );
}

export default function Datenschutz() {
  return (
    <>
      <Seo
        title="Datenschutz"
        description="Datenschutzhinweise von Teodora Abel – Klangmeditation & ganzheitliche Entspannung."
        path="/datenschutz"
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
              Datenschutzerklärung
            </Heading>
            <Text
              mt={5}
              color={colors.muted}
              fontSize="14px"
              lineHeight="1.8"
              maxW="760px"
            >
              Hier erfährst du, welche personenbezogenen Daten beim Besuch
              dieser Website oder bei einer Kontaktaufnahme verarbeitet werden
              können und welche Rechte du dabei hast.
            </Text>
            <Box
              mt={10}
              bg={colors.paper}
              rounded="28px"
              p={{ base: 6, md: 8 }}
            >
              <Block title="Datenschutz auf einen Blick">
                <Text>
                  Der Schutz deiner persönlichen Daten ist ein wichtiges
                  Anliegen. Wenn du die Webseite besuchst oder telefonisch
                  beziehungsweise per E-Mail Kontakt aufnimmst, werden
                  personenbezogene Daten im Rahmen der Kontaktaufnahme und
                  Terminabwicklung verarbeitet.
                </Text>
              </Block>
              <Block title="Verantwortliche Stelle">
                <Text>
                  Teodora Abel
                  <br />
                  {SITE.address[0]}
                  <br />
                  {SITE.address[1]}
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
              </Block>
              <Block title="Kontaktaufnahme per Telefon oder E-Mail">
                <Text>
                  Wenn du telefonisch oder per E-Mail Kontakt aufnimmst, werden
                  die Angaben, die du dabei mitteilst – zum Beispiel Name,
                  Telefonnummer, E-Mail-Adresse und dein Anliegen – genutzt, um
                  deine Anfrage zu bearbeiten, Rückfragen zu beantworten und
                  Termine abzustimmen.
                </Text>
              </Block>
              <Block title="Deine Rechte">
                <Text>
                  Du hast im Rahmen der gesetzlichen Voraussetzungen unter
                  anderem das Recht auf Auskunft über gespeicherte
                  personenbezogene Daten sowie auf Berichtigung oder Löschung
                  dieser Daten.
                </Text>
              </Block>
              <Block title="Externe Bildinhalte / Unsplash">
                <Text>
                  Einzelne Bilder werden derzeit über images.unsplash.com
                  eingebunden. Beim Abruf dieser externen Bilder können
                  technisch bedingt insbesondere IP-Adresse,
                  Browserinformationen und Zeitpunkt des Abrufs an den
                  Bildanbieter übertragen werden.
                </Text>
              </Block>
              <Block title="Hosting & technische Bereitstellung">
                <Text>
                  Die Angaben zum Hosting-Anbieter und zur technischen
                  Datenverarbeitung werden noch ergänzt.
                </Text>
              </Block>
            </Box>
          </Container>
        </Box>
      </SiteShell>
    </>
  );
}

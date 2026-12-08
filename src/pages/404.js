import { Box, Container, Flex, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Kicker } from "../components/ui";
import { colors } from "../styles/colors";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Seite nicht gefunden"
        description="Die angeforderte Seite wurde nicht gefunden."
        path="/404"
        noindex
      />
      <SiteShell hideMobileCta>
        <Box py={{ base: 10, md: 16 }}>
          <Container maxW="1000px" px={{ base: 4, md: 6 }}>
            <Flex
              minH="520px"
              bg={colors.paper}
              rounded={{ base: "28px", md: "36px" }}
              p={{ base: 7, md: 10 }}
              direction="column"
              justify="space-between"
            >
              <Kicker>404</Kicker>
              <Box>
                <Heading
                  fontSize={{ base: "42px", md: "58px" }}
                  lineHeight="1"
                  letterSpacing="-.055em"
                  fontWeight="560"
                >
                  Hier ist gerade nur Stille.
                </Heading>
                <Text
                  mt={5}
                  color={colors.muted}
                  fontSize="14px"
                  lineHeight="1.8"
                  maxW="560px"
                >
                  Die Seite existiert nicht oder wurde verschoben. Auf der
                  Startseite findest du alle aktuellen Bereiche.
                </Text>
                <Action href="/" mt={7}>
                  Zur Startseite
                </Action>
              </Box>
            </Flex>
          </Container>
        </Box>
      </SiteShell>
    </>
  );
}

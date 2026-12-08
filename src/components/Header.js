import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { NAV, SITE } from "../data/site";
import { colors } from "../styles/colors";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="50"
      pt={{ base: 3, md: 4 }}
      pointerEvents="none"
    >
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
          <Flex
            minH={{ base: "60px", md: "66px" }}
            align="center"
            justify="space-between"
            gap={5}
          >
            <Box
              as="a"
              href="/"
              aria-label="Teodora Abel Startseite"
              _hover={{ textDecoration: "none" }}
            >
              <Text fontWeight="820" fontSize="16px" letterSpacing="-.035em">
                Teodora Abel
              </Text>
              <Text
                mt="1px"
                color={colors.muted}
                fontSize="9px"
                letterSpacing=".1em"
                textTransform="uppercase"
              >
                Klangmeditation · Mülheim
              </Text>
            </Box>

            <Flex
              as="nav"
              aria-label="Hauptnavigation"
              display={{ base: "none", xl: "flex" }}
              gap={6}
              align="center"
            >
              {NAV.map((item) => (
                <Box
                  key={item.href}
                  as="a"
                  href={item.href}
                  fontSize="12px"
                  fontWeight="700"
                  color="#75624B"
                  _hover={{ color: colors.ink, textDecoration: "none" }}
                >
                  {item.label}
                </Box>
              ))}
            </Flex>

            <Flex align="center" gap={2}>
              <Box
                as="a"
                href={SITE.phoneHref}
                display={{ base: "none", sm: "inline-flex" }}
                minH="42px"
                px={4}
                rounded="14px"
                alignItems="center"
                bg={colors.ink}
                color="white"
                fontSize="12px"
                fontWeight="760"
                _hover={{ textDecoration: "none", bg: colors.accentDark }}
              >
                Termin vereinbaren
              </Box>
              <Button
                display={{ base: "inline-flex", xl: "none" }}
                h="42px"
                minW="74px"
                px={4}
                rounded="14px"
                bg={colors.bg}
                color={colors.ink}
                fontSize="12px"
                fontWeight="760"
                onClick={() => setOpen((isOpen) => !isOpen)}
                aria-expanded={open}
                aria-controls="mobile-navigation"
              >
                {open ? "Schließen" : "Menü"}
              </Button>
            </Flex>
          </Flex>

          {open && (
            <Stack
              as="nav"
              aria-label="Hauptnavigation"
              id="mobile-navigation"
              display={{ base: "flex", xl: "none" }}
              gap={0}
              pb={4}
              pt={1}
            >
              {NAV.map((item) => (
                <Box
                  key={item.href}
                  as="a"
                  href={item.href}
                  py={3.5}
                  borderTop="1px solid"
                  borderColor={colors.line}
                  fontSize="17px"
                  fontWeight="650"
                  onClick={() => setOpen(false)}
                  _hover={{ textDecoration: "none" }}
                >
                  {item.label}
                </Box>
              ))}
              <Grid
                templateColumns="1fr 1fr"
                gap={2}
                pt={3}
                borderTop="1px solid"
                borderColor={colors.line}
              >
                <Box
                  as="a"
                  href="/faq"
                  minH="44px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  rounded="14px"
                  bg={colors.bg}
                  fontSize="12px"
                  fontWeight="720"
                >
                  FAQ
                </Box>
                <Box
                  as="a"
                  href="/kontakt"
                  minH="44px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  rounded="14px"
                  bg={colors.bg}
                  fontSize="12px"
                  fontWeight="720"
                >
                  Kontakt
                </Box>
              </Grid>
            </Stack>
          )}
        </Box>
      </Container>
    </Box>
  );
}

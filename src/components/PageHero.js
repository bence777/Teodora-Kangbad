import { Box, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { Action, Kicker, Photo } from "./ui";
import { colors } from "../styles/colors";
import { SITE } from "../data/site";

export default function PageHero({
  kicker,
  title,
  text,
  image,
  imageAlt,
  tone = "light",
  children,
}) {
  const dark = tone === "dark";
  return (
    <Box pt={{ base: 4, md: 6 }}>
      <Container maxW="1400px" px={{ base: 3, md: 5 }}>
        <Box
          bg={dark ? colors.ink : colors.paper}
          color={dark ? "white" : colors.ink}
          rounded={{ base: "26px", md: "36px" }}
          overflow="hidden"
          border={dark ? "0" : "1px solid rgba(182,147,86,.15)"}
        >
          <Grid
            templateColumns={{
              base: "1fr",
              lg: image ? "1.02fr .98fr" : "1fr",
            }}
          >
            <Flex
              direction="column"
              justify="space-between"
              p={{ base: 6, md: 8, lg: 9 }}
              minH={{ lg: image ? "560px" : "400px" }}
            >
              <Box>
                <Kicker light={dark}>{kicker}</Kicker>
                <Heading
                  as="h1"
                  mt={{ base: 5, md: 7 }}
                  fontSize={{
                    base: "39px",
                    sm: "46px",
                    md: "56px",
                    xl: "64px",
                  }}
                  lineHeight={{ base: 1.02, md: 0.98 }}
                  letterSpacing="-.055em"
                  fontWeight="560"
                  maxW="840px"
                >
                  {title}
                </Heading>
              </Box>
              <Box mt={{ base: 9, lg: 12 }}>
                <Text
                  color={dark ? "rgba(255,255,255,.67)" : colors.muted}
                  fontSize={{ base: "15px", md: "16px" }}
                  lineHeight="1.8"
                  maxW="650px"
                >
                  {text}
                </Text>
                {children || (
                  <Flex mt={6} gap={3} wrap="wrap">
                    <Action href={SITE.phoneHref} light={dark}>
                      Termin vereinbaren
                    </Action>
                    <Action href="/ablauf" light={dark} secondary>
                      Ablauf ansehen
                    </Action>
                  </Flex>
                )}
              </Box>
            </Flex>
            {image && (
              <Box p={{ base: 3, lg: 4 }} pl={{ lg: 0 }}>
                <Photo
                  src={image}
                  alt={imageAlt}
                  height={{ base: "360px", md: "500px", lg: "100%" }}
                  rounded={{ base: "22px", md: "30px" }}
                  priority
                />
              </Box>
            )}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

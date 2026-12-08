import { Box, Container, Grid, Text } from "@chakra-ui/react";
import { Display, Kicker } from "./ui";
import { colors } from "../styles/colors";

export default function Section({
  kicker,
  title,
  intro,
  children,
  compact = false,
  id,
  side = true,
}) {
  return (
    <Box
      as="section"
      id={id}
      py={compact ? { base: 10, md: 14 } : { base: 14, md: 20 }}
      scrollMarginTop="100px"
    >
      <Container maxW="1240px" px={{ base: 5, md: 7 }}>
        {side ? (
          <Grid
            templateColumns={{ base: "1fr", lg: "250px 1fr" }}
            gap={{ base: 7, lg: 13 }}
            alignItems="start"
          >
            <Box>
              <Kicker>{kicker}</Kicker>
              {intro && (
                <Text
                  mt={4}
                  color={colors.muted}
                  fontSize="13px"
                  lineHeight="1.75"
                  maxW="280px"
                >
                  {intro}
                </Text>
              )}
            </Box>
            <Box>
              <Display>{title}</Display>
              {children && <Box mt={{ base: 7, md: 9 }}>{children}</Box>}
            </Box>
          </Grid>
        ) : (
          <Box>
            <Kicker>{kicker}</Kicker>
            <Display mt={5}>{title}</Display>
            {intro && (
              <Text
                mt={5}
                color={colors.muted}
                fontSize="15px"
                lineHeight="1.8"
                maxW="760px"
              >
                {intro}
              </Text>
            )}
            {children && <Box mt={{ base: 7, md: 9 }}>{children}</Box>}
          </Box>
        )}
      </Container>
    </Box>
  );
}

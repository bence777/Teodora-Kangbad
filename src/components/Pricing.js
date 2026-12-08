import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { colors } from "../styles/colors";
import { PRICES } from "../data/site";

export function PriceCards({ serviceId, compact = false }) {
  const prices = PRICES[serviceId] || [];
  return (
    <Grid
      templateColumns={{
        base: "1fr",
        md: `repeat(${Math.min(prices.length, 3)},1fr)`,
      }}
      gap={3}
    >
      {prices.map((item, index) => (
        <Flex
          key={`${serviceId}-${item.label}`}
          direction="column"
          justify="space-between"
          minH={compact ? "190px" : "230px"}
          p={compact ? 5 : 6}
          rounded="24px"
          bg={index === 0 ? colors.ink : colors.paper}
          color={index === 0 ? "white" : colors.ink}
          border="1px solid"
          borderColor={index === 0 ? colors.ink : "rgba(182,147,86,.16)"}
        >
          <Box>
            <Text
              fontSize="10px"
              fontWeight="800"
              letterSpacing=".12em"
              textTransform="uppercase"
              color={index === 0 ? "rgba(255,255,255,.55)" : colors.muted}
            >
              {item.label}
            </Text>
            <Text
              mt={2}
              fontSize="12px"
              color={index === 0 ? "rgba(255,255,255,.66)" : colors.muted}
            >
              {item.duration}
            </Text>
          </Box>
          <Box mt={7}>
            <Heading
              fontSize={compact ? "30px" : "38px"}
              letterSpacing="-.04em"
              fontWeight="620"
            >
              {item.price} €
            </Heading>
            {item.oldPrice && (
              <Flex mt={2} gap={2} align="center" wrap="wrap">
                <Text
                  as="span"
                  textDecoration="line-through"
                  fontSize="12px"
                  color={index === 0 ? "rgba(255,255,255,.48)" : "#9B8D75"}
                >
                  {item.oldPrice} €
                </Text>
                <Box
                  px={2.5}
                  py={1}
                  rounded="999px"
                  bg={index === 0 ? "rgba(255,255,255,.1)" : colors.softBg}
                  fontSize="9px"
                  fontWeight="800"
                >
                  {item.discount}
                </Box>
              </Flex>
            )}
          </Box>
        </Flex>
      ))}
    </Grid>
  );
}

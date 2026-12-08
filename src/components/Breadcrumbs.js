import { Box, Flex, Text } from "@chakra-ui/react";
import { colors } from "../styles/colors";

export default function Breadcrumbs({ items = [] }) {
  return (
    <Flex
      as="nav"
      aria-label="Brotkrumennavigation"
      gap={2}
      align="center"
      wrap="wrap"
      color={colors.muted}
      fontSize="11px"
      lineHeight="1.5"
    >
      {items.map((item, index) => (
        <Flex
          key={`${item.href || "current"}-${item.label}`}
          gap={2}
          align="center"
        >
          {index > 0 && (
            <Text aria-hidden="true" color="#B5A487">
              /
            </Text>
          )}
          {item.href ? (
            <Box
              as="a"
              href={item.href}
              _hover={{ color: colors.ink, textDecoration: "none" }}
            >
              {item.label}
            </Box>
          ) : (
            <Text aria-current="page" color={colors.ink} fontWeight="700">
              {item.label}
            </Text>
          )}
        </Flex>
      ))}
    </Flex>
  );
}

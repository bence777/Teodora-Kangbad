import { Box, Flex, Text } from "@chakra-ui/react";
import { C } from "./SiteShell";

export default function Breadcrumbs({ items = [] }) {
  return (
    <Flex as="nav" aria-label="Breadcrumb" gap={2} align="center" wrap="wrap" color={C.muted} fontSize="11px" lineHeight="1.5">
      {items.map((item, index) => (
        <Flex key={`${item.href || "current"}-${item.label}`} gap={2} align="center">
          {index > 0 && <Text aria-hidden="true" color="#A8B0AB">/</Text>}
          {item.href ? (
            <Box as="a" href={item.href} _hover={{ color: C.ink, textDecoration: "none" }}>{item.label}</Box>
          ) : (
            <Text color={C.ink} fontWeight="700">{item.label}</Text>
          )}
        </Flex>
      ))}
    </Flex>
  );
}

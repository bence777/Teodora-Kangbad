import { Box, Heading, Text } from "@chakra-ui/react";
import { colors } from "../styles/colors";

export function Kicker({ children, light = false, ...props }) {
  return (
    <Text
      fontSize="11px"
      fontWeight="760"
      letterSpacing=".14em"
      textTransform="uppercase"
      color={light ? "rgba(255,255,255,.58)" : colors.muted}
      {...props}
    >
      {children}
    </Text>
  );
}

export function Display({
  children,
  as = "h2",
  light = false,
  maxW = "900px",
  ...props
}) {
  return (
    <Heading
      as={as}
      maxW={maxW}
      color={light ? "white" : colors.ink}
      fontSize={{ base: "34px", md: "44px", lg: "50px" }}
      lineHeight={{ base: 1.06, md: 1.01 }}
      letterSpacing="-.045em"
      fontWeight="560"
      {...props}
    >
      {children}
    </Heading>
  );
}

export function Action({
  href,
  children,
  light = false,
  secondary = false,
  ...props
}) {
  const appearance = secondary
    ? {
        bg: "transparent",
        color: light ? "white" : colors.ink,
        borderColor: light ? "rgba(255,255,255,.28)" : colors.line,
        hoverBg: light ? "rgba(255,255,255,.08)" : colors.paper,
        hoverBorder: light ? "rgba(255,255,255,.5)" : colors.ink,
      }
    : {
        bg: light ? colors.paper : colors.ink,
        color: light ? colors.ink : "white",
        borderColor: "transparent",
        hoverBg: light ? colors.sand : colors.accentDark,
        hoverBorder: "transparent",
      };

  return (
    <Box
      as="a"
      href={href}
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      minH="48px"
      px={5}
      rounded="16px"
      bg={appearance.bg}
      color={appearance.color}
      border="1px solid"
      borderColor={appearance.borderColor}
      fontSize="13px"
      fontWeight="760"
      transition="transform .18s ease, background .18s ease, border-color .18s ease"
      _hover={{
        textDecoration: "none",
        transform: "translateY(-1px)",
        bg: appearance.hoverBg,
        borderColor: appearance.hoverBorder,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export function Photo({
  src,
  alt,
  height = { base: "360px", md: "520px" },
  position = "center",
  rounded = "32px",
  priority = false,
}) {
  return (
    <Box
      as="img"
      src={src}
      alt={alt}
      width="100%"
      height={height}
      objectFit="cover"
      objectPosition={position}
      rounded={rounded}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      display="block"
    />
  );
}

export function Notice({ children, light = false, ...props }) {
  return (
    <Box
      border="1px solid"
      borderColor={light ? "rgba(255,255,255,.18)" : colors.line}
      bg={light ? "rgba(255,255,255,.05)" : colors.softBg}
      rounded="20px"
      p={{ base: 4, md: 5 }}
      color={light ? "rgba(255,255,255,.72)" : colors.muted}
      fontSize="13px"
      lineHeight="1.7"
      {...props}
    >
      {children}
    </Box>
  );
}

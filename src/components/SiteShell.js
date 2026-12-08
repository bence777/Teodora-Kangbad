import { Box } from "@chakra-ui/react";
import { SITE } from "../data/site";
import { colors } from "../styles/colors";
import Header from "./Header";
import Footer from "./Footer";

export default function SiteShell({ children, hideMobileCta = false }) {
  return (
    <Box bg={colors.bg} color={colors.ink} minH="100vh">
      <Box as="a" href="#main" className="skip-link">
        Zum Inhalt springen
      </Box>
      <Header />
      <Box as="main" id="main">
        {children}
      </Box>
      <Footer />
      {!hideMobileCta && (
        <Box
          display={{ base: "block", md: "none" }}
          position="fixed"
          left={3}
          right={3}
          bottom={3}
          zIndex="60"
        >
          <Box
            as="a"
            href={SITE.phoneHref}
            display="flex"
            alignItems="center"
            justifyContent="center"
            minH="52px"
            rounded="17px"
            bg={colors.ink}
            color="white"
            fontSize="13px"
            fontWeight="800"
            boxShadow="0 14px 36px rgba(73,59,43,.24)"
          >
            Termin vereinbaren
          </Box>
        </Box>
      )}
    </Box>
  );
}

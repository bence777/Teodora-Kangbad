import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell from "../components/SiteShell";
import { Action, Kicker, Notice } from "../components/ui";
import PageHero from "../components/PageHero";
import { colors } from "../styles/colors";
import { FAQS, SITE } from "../data/site";
import { faqSchema } from "../lib/seo";

const categories = ["Alle", ...new Set(FAQS.map((item) => item.category))];
const schema = faqSchema(FAQS.map((item) => [item.q, item.a]));

export default function FAQ() {
  const [category, setCategory] = useState("Alle");
  const [query, setQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState(FAQS[0].q);
  const search = query.trim().toLocaleLowerCase("de");
  const questions = FAQS.filter((item) => {
    const matchesCategory = category === "Alle" || item.category === category;
    const matchesSearch = `${item.q} ${item.a}`
      .toLocaleLowerCase("de")
      .includes(search);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Seo
        title="FAQ zur Klangmeditation"
        description="Antworten zu Vorbereitung, Ablauf, Schwangerschaft, Mutter-Kind-Sitzungen, Menschen mit Behinderung, Hausbesuchen und Klangbegleitung in Einrichtungen."
        path="/faq"
        schema={schema}
      />
      <SiteShell>
        <PageHero
          kicker="FAQ"
          title="Häufige Fragen zur Klangmeditation."
          text="Was du mitbringen solltest, wie eine Sitzung abläuft und welche Angebote es gibt: Hier findest du die Antworten. Du kannst nach einem Stichwort suchen oder eine Kategorie auswählen."
        />

        <Box py={{ base: 10, md: 14 }}>
          <Container maxW="1240px" px={{ base: 5, md: 7 }}>
            <Grid
              templateColumns={{ base: "1fr", lg: "280px 1fr" }}
              gap={{ base: 8, lg: 12 }}
            >
              <Box>
                <Kicker as="label" htmlFor="faq-search">
                  Fragen durchsuchen
                </Kicker>
                <Input
                  id="faq-search"
                  type="search"
                  mt={4}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Suchbegriff eingeben …"
                  h="46px"
                  bg={colors.paper}
                  borderColor={colors.line}
                  rounded="14px"
                  fontSize="13px"
                />
                <Flex mt={3} gap={2} wrap="wrap">
                  {categories.map((name) => (
                    <Button
                      key={name}
                      onClick={() => setCategory(name)}
                      aria-pressed={category === name}
                      h="36px"
                      px={3.5}
                      rounded="12px"
                      bg={category === name ? colors.ink : colors.paper}
                      color={category === name ? "white" : colors.ink}
                      border="1px solid"
                      borderColor={category === name ? colors.ink : colors.line}
                      fontSize="10px"
                      fontWeight="760"
                    >
                      {name}
                    </Button>
                  ))}
                </Flex>
              </Box>
              <Box>
                {questions.length === 0 && (
                  <Box bg={colors.paper} rounded="22px" p={6} role="status">
                    <Heading fontSize="18px">
                      Keine passende Frage gefunden.
                    </Heading>
                    <Text mt={3} color={colors.muted} fontSize="13px">
                      Versuch einen anderen Suchbegriff oder ruf mich an.
                    </Text>
                  </Box>
                )}
                {questions.map((item, index) => {
                  const isOpen = openQuestion === item.q;
                  const answerId = `faq-answer-${index}`;
                  const questionId = `faq-question-${index}`;

                  return (
                    <Box
                      key={item.q}
                      borderTop={index === 0 ? "1px solid" : "0"}
                      borderBottom="1px solid"
                      borderColor={colors.line}
                    >
                      <Heading as="h2">
                        <Button
                          id={questionId}
                          onClick={() =>
                            setOpenQuestion(isOpen ? null : item.q)
                          }
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          width="100%"
                          minH="64px"
                          height="auto"
                          py={4}
                          px={0}
                          bg="transparent"
                          color={colors.ink}
                          justifyContent="space-between"
                          textAlign="left"
                          fontSize={{ base: "15px", md: "16px" }}
                          fontWeight="700"
                          whiteSpace="normal"
                        >
                          <Text as="span" pr={6}>
                            {item.q}
                          </Text>
                          <Text
                            as="span"
                            fontSize="16px"
                            fontWeight="400"
                            aria-hidden="true"
                          >
                            {isOpen ? "–" : "+"}
                          </Text>
                        </Button>
                      </Heading>
                      <Box
                        id={answerId}
                        hidden={!isOpen}
                        aria-labelledby={questionId}
                      >
                        <Text
                          pb={5}
                          color={colors.muted}
                          fontSize="13px"
                          lineHeight="1.8"
                          maxW="760px"
                        >
                          {item.a}
                        </Text>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Grid>
          </Container>
        </Box>

        <Container
          maxW="1240px"
          px={{ base: 5, md: 7 }}
          pb={{ base: 10, md: 14 }}
        >
          <Notice>
            Bei gesundheitlichen oder psychischen Vorerkrankungen kläre die
            Teilnahme bitte fachlich ab. Weitere Hinweise findest du auf der
            Seite „Für wen?“.
          </Notice>
          <Flex mt={6} gap={3} wrap="wrap">
            <Action href="/fuer-wen" secondary>
              Sicherheitshinweise
            </Action>
            <Action href={SITE.phoneHref}>Persönlich fragen</Action>
          </Flex>
        </Container>
      </SiteShell>
    </>
  );
}

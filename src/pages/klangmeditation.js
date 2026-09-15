import { useState } from "react";
import { Box, Button, Container, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Display, Kicker, Notice, Photo } from "../components/SiteShell";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { IMAGES, SITE } from "../data/site";
import { breadcrumbSchema, localBusinessSchema } from "../lib/seo";

const instruments = {
  kristall: {
    label: "Meine Kristallschalen",
    title: "Sieben außergewöhnlich klare Klangfarben aus Quarzkristall.",
    intro: "Meine sieben gefrosteten Kristallklangschalen sind für mich etwas ganz Besonderes: hell, klar, fast schwebend und mit einem beeindruckend langen Nachklang. Jede Schale hat ihren eigenen Grundton – zusammen entsteht eine feine, vielschichtige Klangwelt, die meinen Sitzungen ihren unverwechselbaren Charakter gibt.",
    paragraphs: [
      "Gefrostete Kristallklangschalen werden aus hochreinem Quarzkristall hergestellt, einem natürlich vorkommenden mineralischen Rohstoff. Diese Form der Kristallklangschale verbreitete sich vor allem seit den 1980er-Jahren in den USA und wird maschinell gefertigt.",
      "Meine sieben Schalen sind der 4. Oktave zugeordnet und auf 432 Hz gestimmt. 432 Hz wird in spirituellen Klangkonzepten häufig als besonders natürliche oder harmonische Stimmung beschrieben; ich stelle das nicht als wissenschaftlich belegte Heilfrequenz dar. Die sieben Grundtöne werden außerdem den sieben Hauptchakren zugeordnet und in dieser Tradition mit der Vorstellung verbunden, den Energiefluss ins Gleichgewicht zu begleiten. Ich verwende diese Zuordnung als Teil des ganzheitlichen Rahmens – nicht als medizinische Diagnose oder Behandlung.",
      "Beim Anschlagen oder sanften Anreiben entstehen wunderbar klare, resonante und langanhaltende Töne mit deutlich wahrnehmbarer Schwingung. Ihr fast sphärischer Klang kann den ganzen Raum füllen und noch lange in der Stille nachschwingen. Genau diese Reinheit und Leichtigkeit liebe ich an meinen Kristallschalen – sie sind ein Herzstück meiner Klangmeditationen.",
    ],
    notes: ["7er-Set", "Quarzkristall", "4. Oktave", "432 Hz", "Chakren-Zuordnung", "klar & lang anhaltend"],
  },
  tibet: {
    label: "Meine tibetischen Schalen",
    title: "Neun handgefertigte Klangschalen mit ganz eigenem Charakter.",
    intro: "Meine neun traditionellen tibetischen Klangschalen aus Nepal liebe ich für ihre Tiefe, Wärme und reichen Obertöne. Jede einzelne trägt Spuren echter Handarbeit und klingt ein wenig anders – gemeinsam bilden sie den warmen, erdigen Gegenpol zu meinen hellen Kristallschalen.",
    paragraphs: [
      "Ich arbeite mit einem 9er-Set handgefertigter Klangschalen aus dem Kathmandutal in Nepal. Die traditionelle Legierung besteht nach Angaben zu meinem Set zu etwa 70 % aus Bronze; die übrigen rund 30 % setzen sich aus Zink, Nickel, Eisen, Silber und Gold zusammen.",
      "Bei der Herstellung werden die Metalle auf etwa 1.000 °C erhitzt und miteinander verschmolzen. Nach dem Abkühlen entsteht zunächst eine Metallscheibe. Anschließend wird sie traditionell von einer Gruppe aus etwa vier bis fünf Handwerkern in einem bestimmten Rhythmus gehämmert. Dieser Prozess dauert durchschnittlich rund drei Stunden, bis aus der Scheibe Schritt für Schritt eine Schale entsteht.",
      "Klanglich sind meine tibetischen Schalen tief, warm, obertonreich und außergewöhnlich lang tragend. Gerade die kleinen Unterschiede zwischen den handgefertigten Schalen machen ihren Charakter für mich so lebendig. Viele Menschen beschreiben die Resonanz als erdend, körperlich spürbar oder sogar „kosmisch“. Solche Beschreibungen dürfen Teil des persönlichen Erlebens sein – sie sind jedoch keine medizinischen Wirkversprechen.",
    ],
    notes: ["9er-Set", "Kathmandutal · Nepal", "handgefertigt", "Bronze-Legierung", "reiche Obertöne", "tiefe Resonanz"],
  },
};

const experiences = [
  {
    title: "Körper & Entspannung",
    text: "Möglich sind ein Gefühl von tiefer körperlicher Ruhe, eine ruhigere Atmung, weichere Muskulatur sowie weniger wahrgenommene Verspannungen oder „Blockaden“. Im ursprünglichen ganzheitlichen Konzept werden außerdem Puls, Blutdruck, Atemfrequenz, Durchblutung, körpereigene Heilungsprozesse, „Entgiftung“, die Stimulation des Immunsystems sowie Vorgänge auf Ebene von Atomen, Molekülen, Zellen, Gewebe und Organen genannt. Diese Punkte sind hier ausdrücklich keine zugesicherten, wissenschaftlich garantierten oder von mir medizinisch behandelten Wirkungen.",
  },
  {
    title: "Gefühle & innere Spannung",
    text: "Manche Menschen erleben Klang als hilfreich, um emotionale Anspannung, Stress oder innere Unruhe bewusster wahrzunehmen und für einen Moment loszulassen. Auch Selbstvertrauen, Stimmung und der Zugang zu eigenen Gefühlen werden im ganzheitlichen Kontext häufig genannt. Wie du dich fühlst, bleibt immer individuell.",
  },
  {
    title: "Gedanken, Fokus & Schlaf",
    text: "Eine ruhige Klangumgebung kann als Pause von Gedankenschleifen erlebt werden und subjektiv mehr Ruhe, Gelassenheit, Fokus, klare Gedanken, Wohlbefinden oder kreative Offenheit schenken. Auch Erinnerungsvermögen, Kreativität und Schlaf werden häufig als persönliche Erfahrungsbereiche beschrieben. Depressionen, Angststörungen und Schlafstörungen sind jedoch medizinische beziehungsweise psychotherapeutische Themen und werden durch meine Klangmeditation nicht behandelt.",
  },
  {
    title: "Energetisch & spirituell",
    text: "Wer mit einem spirituellen Zugang kommt, kann die Klänge auch als Arbeit mit Energiefluss, Chakren, Bewusstsein, Intuition oder dem eigenen Unterbewusstsein verstehen. Begriffe wie Verbindung zur eigenen Essenz, zum Spirit oder zum Universum gehören zu dieser persönlichen spirituellen Deutung – nicht zu einer medizinischen Wirkbehauptung.",
  },
];

const brainWaves = [
  ["Gamma", "Sehr schnelle Aktivität; häufig mit intensiver Informationsverarbeitung verbunden."],
  ["Beta", "Typisch für waches Denken, Aufmerksamkeit und aktive Alltagsverarbeitung."],
  ["Alpha", "Wird häufig mit entspannter Wachheit und einem ruhigeren Zustand in Verbindung gebracht."],
  ["Theta", "Kann bei Schläfrigkeit, tiefer Entspannung oder meditativen Zuständen auftreten."],
  ["Delta", "Ist vor allem mit tiefem, traumlosem Schlaf verbunden."],
];

export default function Klangmeditation() {
  const [active, setActive] = useState("kristall");
  const item = instruments[active];
  const schemas = [localBusinessSchema(), breadcrumbSchema([{ name: "Startseite", path: "/" }, { name: "Klangmeditation", path: "/klangmeditation" }])];
  return (
    <>
      <Seo title="Klangmeditation in Mülheim mit Kristall- & Klangschalen" description="Klangmeditation in Mülheim an der Ruhr mit 7 Kristallklangschalen und 9 handgefertigten tibetischen Klangschalen. Erfahre mehr über meine Schalen, Ablauf, mögliche Erfahrungen, Angebote und Preise." path="/klangmeditation" schema={schemas} />
      <SiteShell>
        <PageHero kicker="Klangmeditation in Mülheim" title="Du musst nicht still werden. Du darfst erst einmal nur zuhören." text="Du musst weder meditieren können noch deinen Kopf auf Knopfdruck ausschalten. Du darfst es dir einfach bequem machen, zuhören und für eine Weile nichts leisten müssen." image={IMAGES.bowls} imageAlt="Kristall- und tibetische Klangschalen für Klangmeditation in Mülheim" tone="dark">
          <Flex mt={6} gap={3} wrap="wrap"><Action href="/angebote" light>Angebote ansehen</Action><Action href="/preise" light secondary>Preise</Action></Flex>
        </PageHero>

        <Section kicker="Was ist Klangmeditation?" title="Ein Klangbad ist kein Wasserbad – sondern eine Auszeit aus Klang, Resonanz und Stille." intro="Die Sitzung verbindet meine Klangschalen, eine bequeme Lagerung, eine kurze Atemübung oder das sanfte Abklopfen der Meridiane, Stille und persönliche Begleitung.">
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={7} maxW="920px">
            <Text color="#3E5848" fontSize="16px" lineHeight="1.85">Du liegst bequem auf einer warmen Matte, wirst liebevoll gelagert und zugedeckt und hörst die unterschiedlichen Klangfarben meiner Schalen. Auf Wunsch können sanfte positive Affirmationen Teil deiner Klangreise sein.</Text>
            <Text color={C.muted} fontSize="15px" lineHeight="1.85">Es gibt nichts zu erreichen. Gedanken dürfen da sein, Ruhe darf entstehen – und wenn sie an einem Tag weniger tief ist, ist das genauso in Ordnung. Nach dem Klangbad bleibt bewusst Zeit zum Nachspüren.</Text>
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.paper} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }} border="1px solid" borderColor={C.line}>
            <Grid templateColumns={{ base: "1fr", lg: ".86fr 1.14fr" }} gap={{ base: 9, lg: 14 }} alignItems="start">
              <Box>
                <Kicker>Meine Klangschalen</Kicker>
                <Display mt={5}>Meine Klangschalen sind das Herzstück dieser besonderen Klangwelt.</Display>
                <Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8">Ich verbinde die leuchtende Klarheit meiner gefrosteten Kristallklangschalen mit der warmen Tiefe meiner handgefertigten tibetischen Klangschalen. Beide Sets haben ihren ganz eigenen Charakter – und genau dieses Zusammenspiel macht meinen Klangraum für mich so besonders.</Text>
                <Flex mt={7} gap={2} wrap="wrap">
                  {Object.entries(instruments).map(([key, value]) => (
                    <Button key={key} onClick={() => setActive(key)} h="42px" px={5} rounded="14px" bg={active === key ? C.mossDark : C.sand} color={active === key ? "white" : C.ink} border="1px solid" borderColor={active === key ? C.mossDark : C.goldSoft} fontSize="12px" fontWeight="760">{value.label}</Button>
                  ))}
                </Flex>
              </Box>
              <Box bg={active === "kristall" ? C.mist : C.sand} rounded="30px" p={{base:6,md:7}} border="1px solid" borderColor={active === "kristall" ? C.line : C.goldSoft}>
                <Kicker>{item.label}</Kicker>
                <Heading mt={4} fontSize={{ base: "27px", md: "34px" }} lineHeight="1.08" letterSpacing="-.035em" fontWeight="560">{item.title}</Heading>
                <Text mt={4} color={C.muted} fontSize="14px" lineHeight="1.8">{item.intro}</Text>
                <Box mt={6} display="grid" gap={4}>{item.paragraphs.map((paragraph, index)=><Box key={index} pt={index===0?0:4} borderTop={index===0?"0":"1px solid"} borderColor={C.line}><Text color={C.muted} fontSize="13px" lineHeight="1.8">{paragraph}</Text></Box>)}</Box>
                <Flex mt={6} gap={2} wrap="wrap">{item.notes.map((n) => <Box key={n} px={3.5} py={2} rounded="999px" bg={C.paper} color={C.ink} border="1px solid" borderColor={C.line} fontSize="11px" fontWeight="700">{n}</Box>)}</Flex>
              </Box>
            </Grid>
          </Box>
        </Container>

        <Section kicker="Warum beide?" title="Helle Klarheit trifft auf tiefe, warme Resonanz." intro="Das Zusammenspiel meiner Kristall- und tibetischen Klangschalen schafft einen vielschichtigen, schützenden Klangteppich: oben klar, sphärisch und schwebend, darunter tiefer, obertonreich und erdiger – mit bewusster Stille dazwischen. Dabei darf der Verstand ruhiger werden und körperliche Anspannung sich subjektiv weicher anfühlen, ohne dass ich eine bestimmte Wirkung verspreche.">
          <Grid templateColumns={{ base: "1fr", md: "repeat(3,1fr)" }} gap={3}>
            {[ ["01","Kristall", "Klare, helle und lang ausklingende Töne geben dem Klangraum eine feine, sphärische Ebene."], ["02","Tibetische Schalen", "Tiefere Grundtöne und reichhaltige Obertöne ergänzen das Klangbild mit einer wärmeren, körperlich oft deutlicher wahrgenommenen Resonanz."], ["03","Stille", "Auch die Pausen gehören zu meiner Klangmeditation. Sie geben dir Zeit, wahrzunehmen und die letzten Töne in Ruhe nachklingen zu lassen."] ].map(([no,title,text]) => <Box key={no} bg={no==="02"?C.sand:C.paper} rounded="24px" p={6} border="1px solid" borderColor={no==="02"?C.goldSoft:C.line}><Text color={C.gold} fontSize="10px" fontWeight="800">{no}</Text><Heading mt={5} fontSize="20px" letterSpacing="-.03em" fontWeight="650">{title}</Heading><Text mt={3} color={C.muted} fontSize="13px" lineHeight="1.75">{text}</Text></Box>)}
          </Grid>
        </Section>

        <Container maxW="1400px" px={{ base: 3, md: 5 }}>
          <Box bg={C.slate} rounded={{ base: "26px", md: "36px" }} p={{ base: 6, md: 8 }} border="1px solid" borderColor={C.goldSoft}>
            <Grid templateColumns={{ base: "1fr", lg: ".75fr 1.25fr" }} gap={{ base: 8, lg: 14 }}>
              <Box>
                <Kicker>Mögliche Erfahrungen</Kicker>
                <Display mt={5}>Was Klänge für dich bedeuten können – ohne Heilversprechen.</Display>
                <Text mt={5} color={C.muted} fontSize="13px" lineHeight="1.85">Klangmeditation wird sehr unterschiedlich erlebt. Die folgenden Punkte sammeln körperliche, emotionale, mentale und spirituelle Themen aus meinem ganzheitlichen Ansatz. Sie sind keine Garantie und keine medizinisch zugesicherte Wirkung.</Text>
              </Box>
              <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={3}>
                {experiences.map((entry, index)=><Box key={entry.title} bg={index===3?C.mist:C.paper} rounded="22px" p={5} border="1px solid" borderColor={C.line}><Text fontSize="10px" fontWeight="800" letterSpacing=".1em" textTransform="uppercase" color={index===3?C.moss:C.gold}>{String(index+1).padStart(2,"0")}</Text><Heading mt={3} fontSize="17px" fontWeight="700">{entry.title}</Heading><Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.8">{entry.text}</Text></Box>)}
              </Grid>
            </Grid>
            <Notice mt={6}><strong>Wichtig:</strong> Meine Klangmeditation ist ein Entspannungsangebot und keine medizinische, psychotherapeutische oder heilkundliche Behandlung. Sie kann – wenn es für dich und deine behandelnden Fachpersonen passt – ergänzend neben einer Behandlung genutzt werden, aber niemals anstelle davon. Ich stelle keine Diagnosen, behandle keine Erkrankungen und gebe kein Heilversprechen.</Notice>
          </Box>
        </Container>

        <Section kicker="Nervensystem & Gehirnwellen" title="Was hinter Ruhe und Aufmerksamkeit steckt – verständlich erklärt." intro="Begriffe wie Sympathikus, Parasympathikus oder Gamma-, Beta-, Alpha-, Theta- und Delta-Wellen tauchen im Zusammenhang mit Meditation häufig auf. Hier ordne ich sie verständlich ein – nicht als Heil- oder Wirkversprechen.">
          <Grid templateColumns={{ base: "1fr", lg: ".78fr 1.22fr" }} gap={4} alignItems="stretch">
            <Box bg={C.sand} rounded="24px" p={{ base: 5, md: 6 }} border="1px solid" borderColor={C.goldSoft}>
              <Kicker>Autonomes Nervensystem</Kicker>
              <Heading mt={4} fontSize={{ base: "20px", md: "22px" }} fontWeight="650">Aktivierung und Erholung gehören beide zu uns.</Heading>
              <Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.8">Der Sympathikus wird vereinfacht mit Aktivierung und Stressreaktion verbunden, der Parasympathikus mit Ruhe und Erholung. Eine geschützte Umgebung, langsames Atmen und wenig äußere Anforderungen können Entspannung unterstützen. Ich verspreche jedoch nicht, dass meine Klangschalen Puls oder Blutdruck gezielt senken oder Erkrankungen des Nervensystems behandeln.</Text>
            </Box>

            <Box>
              <Box className="wave-accordion" display={{ base: "none", lg: "flex" }}>
                {brainWaves.map(([name, text]) => (
                  <Flex
                    key={name}
                    className="brain-wave-card"
                    tabIndex={0}
                    bg={C.paper}
                    rounded="20px"
                    p={4}
                    border="1px solid"
                    borderColor={C.line}
                    direction="column"
                    justify="space-between"
                    cursor="default"
                    outline="none"
                    _focusVisible={{ borderColor: C.gold, boxShadow: `0 0 0 2px ${C.goldSoft}` }}
                  >
                    <Box>
                      <Flex align="center" justify="space-between" gap={3}>
                        <Text color={C.gold} fontSize="10px" fontWeight="800" letterSpacing=".09em">{name.toUpperCase()}</Text>
                        <Text className="brain-wave-plus" color={C.moss} fontSize="18px" lineHeight="1">+</Text>
                      </Flex>
                      <Text className="brain-wave-copy" mt={5} color={C.muted} fontSize="12px" lineHeight="1.75">{text}</Text>
                    </Box>
                    <Text color={C.muted} fontSize="10px" lineHeight="1.4">Mit der Maus entdecken</Text>
                  </Flex>
                ))}
              </Box>

              <Grid display={{ base: "grid", lg: "none" }} templateColumns={{ base: "1fr", sm: "1fr 1fr" }} gap={2}>
                {brainWaves.map(([name, text]) => (
                  <Box key={name} bg={C.paper} rounded="20px" p={4} border="1px solid" borderColor={C.line}>
                    <Text color={C.gold} fontSize="10px" fontWeight="800" letterSpacing=".08em">{name.toUpperCase()}</Text>
                    <Text mt={3} color={C.muted} fontSize="12px" lineHeight="1.7">{text}</Text>
                  </Box>
                ))}
              </Grid>
            </Box>
          </Grid>
          <Notice mt={5}>Auch wenn Klangmeditation subjektiv sehr tief entspannend erlebt werden kann, verspreche ich nicht, dass meine Klangschalen dein Gehirn gezielt von einer Wellenform in eine andere „bringen“, einen Tiefschlafzustand erzeugen oder medizinische Regeneration auslösen. Klangmeditation ist keine medizinische Behandlung und ersetzt sie nicht.</Notice>
        </Section>

        <Box py={{ base: 12, md: 16 }}><Container maxW="1400px" px={{ base: 3, md: 5 }}><Grid templateColumns={{ base: "1fr", lg: "1.15fr .85fr" }} gap={4}><Photo src={IMAGES.session} alt="Vorbereitete Klangschalen für eine persönliche Sitzung" height={{ base: "390px", md: "540px" }} /><Flex bg={C.paper} rounded="32px" p={{ base: 6, md: 8 }} direction="column" justify="space-between" border="1px solid" borderColor={C.line}><Kicker>Deine Sitzung</Kicker><Box><Heading fontSize={{ base: "29px", md: "38px" }} lineHeight="1.04" letterSpacing="-.045em" fontWeight="560">Von der Einzelsitzung bis zur Begleitung bei dir vor Ort.</Heading><Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8">Für Einzelpersonen, Paare, Mutter und Kind, Schwangere ab dem zweiten Trimester sowie besondere Lebenssituationen gibt es jeweils einen eigenen Rahmen – mit eigener Detailseite und transparenten Preisen.</Text><Text mt={4} color={C.muted} fontSize="13px" lineHeight="1.75">Wenn ein Hausbesuch vereinbart wird, kommen zum Sitzungspreis Fahrtkosten für Anfahrt und Benzin hinzu. Wie hoch sie sind, hängt von der Entfernung ab und wird immer vor dem Termin klar mit dir abgesprochen.</Text><Flex mt={6} gap={3} wrap="wrap"><Action href="/angebote">Alle Angebote</Action><Action href="/preise" secondary>Preise ansehen</Action></Flex></Box></Flex></Grid></Container></Box>

        <Section kicker="Sicherheit" title="Entspannung darf begleiten. Medizinische Behandlung ersetzt sie nicht." intro="Wenn gesundheitliche oder psychische Themen eine Rolle spielen, soll die Klangmeditation höchstens ergänzend stattfinden – niemals anstelle notwendiger fachlicher Behandlung." compact>
          <Flex gap={3} wrap="wrap"><Action href="/fuer-wen" secondary>Wann ist Vorsicht wichtig?</Action><Action href={SITE.phoneHref}>Persönlich nachfragen</Action></Flex>
        </Section>
      </SiteShell>
    </>
  );
}

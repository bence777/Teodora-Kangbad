import { Box, Container, Flex, Heading, Text } from "@chakra-ui/react";
import Seo from "../components/Seo";
import SiteShell, { Action, C, Kicker } from "../components/SiteShell";

export default function NotFound() {
  return <><Seo title="Az oldal nem található" description="A kért oldal nem található." path="/404" noindex /><SiteShell hideMobileCta><Box py={{base:10,md:16}}><Container maxW="1000px" px={{base:4,md:6}}><Flex minH="520px" bg={C.paper} rounded={{base:"28px",md:"36px"}} p={{base:7,md:10}} direction="column" justify="space-between"><Kicker>404</Kicker><Box><Heading fontSize={{base:"42px",md:"58px"}} lineHeight="1" letterSpacing="-.055em" fontWeight="560">Itt most csak csend van.</Heading><Text mt={5} color={C.muted} fontSize="14px" lineHeight="1.8" maxW="560px">Az oldal nem létezik, vagy áthelyezték. A főoldalon megtalálod az összes aktuális tartalmat.</Text><Action href="/" mt={7}>Vissza a főoldalra</Action></Box></Flex></Container></Box></SiteShell></>;
}

import { Box, Button, Container, Flex, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import { PAGE_MAX_W, PAGE_PX, Reveal } from "./Section";
import SocialLinks from "./SocialLinks";
import { profile } from "../content/profile";
import { experience } from "../content/experience";

export default function Hero() {
  const current = experience[0];
  const currentRole = current?.roles[0]?.title;

  return (
    <Box as="section" id="top" position="relative" overflow="hidden">
      {/* Faint engineering-grid backdrop, faded out toward the edges */}
      <Box
        aria-hidden
        position="absolute"
        inset={0}
        bgImage="linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)"
        bgSize="56px 56px"
        sx={{
          maskImage: "radial-gradient(ellipse 70% 60% at 30% 40%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 30% 40%, black 30%, transparent 75%)",
        }}
      />

      <Container maxW={PAGE_MAX_W} px={PAGE_PX} position="relative">
        <Stack spacing={{ base: 7, md: 8 }} pt={{ base: 32, md: 44 }} pb={{ base: 20, md: 28 }} maxW="3xl">
          <Reveal>
            <HStack
              spacing={2.5}
              display="inline-flex"
              px={3}
              py={1.5}
              border="1px solid"
              borderColor="ink.800"
              borderRadius="full"
              bg="ink.900"
              fontSize="sm"
              color="ink.400"
              minH="34px"
            >
              <Box position="relative" w={2} h={2}>
                <Box position="absolute" inset={0} borderRadius="full" bg="brand.400" />
                <Box
                  position="absolute"
                  inset={0}
                  borderRadius="full"
                  bg="brand.400"
                  sx={{
                    animation: "pulse-ring 2.4s cubic-bezier(0.2, 0.6, 0.4, 1) infinite",
                    "@keyframes pulse-ring": {
                      "0%": { transform: "scale(1)", opacity: 0.6 },
                      "80%, 100%": { transform: "scale(2.6)", opacity: 0 },
                    },
                    "@media (prefers-reduced-motion: reduce)": { animation: "none" },
                  }}
                />
              </Box>
              {currentRole ? (
                <Text>
                  {currentRole} <Text as="span" color="ink.500">at</Text>{" "}
                  <Text as="span" color="ink.50">{current.name}</Text>
                </Text>
              ) : (
                <Text>{profile.location}</Text>
              )}
            </HStack>
          </Reveal>

          <Reveal delay={0.05}>
            <Heading
              as="h1"
              fontSize={{ base: "4xl", sm: "5xl", md: "6xl" }}
              lineHeight={1.05}
              letterSpacing="-0.035em"
            >
              Howdy! I'm Ian.
              <Text as="span" display="block" color="ink.400">
                {profile.tagline}
              </Text>
            </Heading>
          </Reveal>

          {/* This feels a little duplicative so I'm cutting it */}
          {/* <Reveal delay={0.1}>
            <Text fontSize={{ base: "md", md: "lg" }} color="ink.400" maxW="xl">
              {profile.intro}
            </Text>
          </Reveal> */}

          <Reveal delay={0.15}>
            <Flex gap={3} wrap="wrap" align="center">
              <Button as="a" href="#contact" variant="primary" rightIcon={<ArrowForwardIcon />}>
                Get in touch
              </Button>
              <Button as="a" href="#projects" variant="outline">
                See my work
              </Button>
              <SocialLinks ml={{ base: 0, sm: 2 }} />
            </Flex>
          </Reveal>
        </Stack>
      </Container>
    </Box>
  );
}

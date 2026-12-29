import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import Section, { Reveal } from "./Section";
import ContactForm from "./ContactForm";
// import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <Section
      id="contact"
      index="05"
      title="Contact"
      wide={
        // Centered on the page, below the section label.
        <Stack spacing={{ base: 8, md: 10 }} maxW="2xl" mx="auto">
          <Reveal>
            <Stack spacing={4} textAlign="center" align="center">
              <Heading
                as="h3"
                fontSize={{ base: "2xl", md: "3xl" }}
                letterSpacing="-0.03em"
              >
                Hit my inbox.
              </Heading>
              <Text color="ink.400" maxW="lg">
                Want to talk about Google Cloud services? Film photography?
                Knicks basketball? Drop me a line and let's chat.
              </Text>
              {/* Don't totally get this */}
              {/* <Box pt={2}>
              <Text fontFamily="mono" fontSize="xs" color="ink.500" letterSpacing="0.08em" mb={2} textTransform="uppercase">
                Elsewhere
              </Text>
              <SocialLinks ml={-2} />
            </Box> */}
            </Stack>
          </Reveal>
          <Reveal delay={0.05}>
            <Box
              bg="ink.900"
              border="1px solid"
              borderColor="ink.800"
              borderRadius="xl"
              p={{ base: 5, md: 7 }}
            >
              <ContactForm />
            </Box>
          </Reveal>
        </Stack>
      }
    />
  );
}

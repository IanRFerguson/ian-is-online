import { Stack, Text } from "@chakra-ui/react";
import Section, { Reveal } from "./Section";
import { profile } from "../content/profile";

export default function About() {
  return (
    <Section id="about" index="01" title="About">
      <Reveal>
        <Stack spacing={5} maxW="2xl">
          {profile.about.map((paragraph, idx) => (
            <Text
              key={idx}
              fontSize={{ base: "lg", md: "xl" }}
              color={idx === 0 ? "ink.50" : "ink.200"}
              letterSpacing="-0.01em"
              lineHeight={1.6}
            >
              {paragraph}
            </Text>
          ))}
        </Stack>
      </Reveal>
    </Section>
  );
}

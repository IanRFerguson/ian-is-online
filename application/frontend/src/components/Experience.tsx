import { Box, HStack, Image, Stack, Text } from "@chakra-ui/react";
import Section, { Reveal } from "./Section";
import ExperienceItem from "./ExperienceItem";
import { experience } from "../content/experience";

export default function Experience() {
  return (
    <Section id="experience" index="02" title="Experience">
      <Stack spacing={{ base: 12, md: 14 }}>
        {experience.map((company, companyIdx) => (
          <Reveal key={company.name}>
            <HStack spacing={4} mb={6}>
              <Image
                src={company.logo}
                alt=""
                boxSize="44px"
                objectFit="cover"
                borderRadius="lg"
                border="1px solid"
                borderColor="ink.800"
                bg="ink.900"
              />
              <Box>
                <Text color="ink.50" fontWeight={600} fontSize="lg" lineHeight={1.3}>
                  {company.name}
                </Text>
                <Text color="ink.500" fontSize="sm">
                  {company.location}
                </Text>
              </Box>
            </HStack>

            {/* Vertical rail connecting each role at this company */}
            <Box position="relative" pl={{ base: 6, md: 7 }} ml="21px">
              <Box position="absolute" left={0} top={2} bottom={2} w="1px" bg="ink.800" />
              <Stack spacing={8}>
                {company.roles.map((role, idx) => {
                  const isCurrent = companyIdx === 0 && idx === 0 && !role.end;
                  return (
                    <ExperienceItem
                      key={`${role.title}-${role.start}`}
                      role={role}
                      isCurrent={isCurrent}
                      defaultOpen={companyIdx === 0 && idx === 0}
                    />
                  );
                })}
              </Stack>
            </Box>
          </Reveal>
        ))}
      </Stack>
    </Section>
  );
}

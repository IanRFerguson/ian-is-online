import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Image,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  SimpleGrid,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { ExternalLinkIcon } from "@chakra-ui/icons";
import { useState } from "react";
import Section, { Reveal } from "./Section";
import { featuredProjects, otherProjects } from "../content/projects";
import type { FeaturedProject, Project } from "../content/types";

const pad = (n: number) => String(n).padStart(2, "0");

const GRID_BG =
  "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)";

interface FeaturedProps {
  project: FeaturedProject;
  index: number;
  total: number;
  onExpand: (project: FeaturedProject) => void;
}

function Featured({ project, index, total, onExpand }: FeaturedProps) {
  return (
    <Box as="article">
      {/* Screenshot shown whole (never cropped) inside a framed stage */}
      <Box
        as="button"
        type="button"
        onClick={() => onExpand(project)}
        aria-label={`Enlarge screenshot of ${project.name}`}
        display="block"
        w="100%"
        cursor="zoom-in"
        data-group
        bg="ink.900"
        bgImage={GRID_BG}
        bgSize="40px 40px"
        border="1px solid"
        borderColor="ink.800"
        borderRadius="2xl"
        overflow="hidden"
        transition="border-color 0.2s"
        _hover={{ borderColor: "ink.700" }}
        _focusVisible={{ outline: "2px solid", outlineColor: "brand.400", outlineOffset: "3px" }}
      >
        {/* Phones: screenshot fills the width. Tablet and up: a fixed 16:9 stage. */}
        <Flex
          align="center"
          justify="center"
          aspectRatio={{ base: "auto", md: "16 / 9" }}
          p={{ base: 3, sm: 5, md: 8, lg: 10 }}
        >
          <Image
            src={project.image}
            alt={`Screenshot of ${project.name}`}
            maxW="100%"
            maxH="100%"
            w={{ base: "100%", md: "auto" }}
            h="auto"
            objectFit="contain"
            borderRadius={{ base: "md", md: "lg" }}
            border="1px solid"
            borderColor="ink.700"
            boxShadow="0 30px 60px -24px rgba(0,0,0,0.9), 0 0 0 1px rgba(0,0,0,0.4)"
            transition="transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)"
            _groupHover={{ transform: "translateY(-4px) scale(1.01)" }}
          />
        </Flex>
      </Box>

      <Grid
        templateColumns={{ base: "1fr", md: "minmax(0, 2fr) minmax(0, 3fr)" }}
        gap={{ base: 4, md: 12 }}
        mt={{ base: 6, md: 8 }}
      >
        <Stack spacing={3}>
          <Text fontFamily="mono" fontSize="xs" color="ink.500" letterSpacing="0.08em">
            <Text as="span" color="brand.400">
              {pad(index)}
            </Text>{" "}
            / {pad(total)}
          </Text>
          <Heading as="h3" fontSize={{ base: "2xl", md: "3xl" }} letterSpacing="-0.03em" lineHeight={1.15}>
            {project.name}
          </Heading>
          <Wrap spacing={2} pt={1}>
            {project.stack.map((tech) => (
              <WrapItem key={tech}>
                <Text
                  fontFamily="mono"
                  fontSize="xs"
                  color="ink.400"
                  border="1px solid"
                  borderColor="ink.800"
                  borderRadius="md"
                  px={2}
                  py={0.5}
                >
                  {tech}
                </Text>
              </WrapItem>
            ))}
          </Wrap>
        </Stack>
        <Stack spacing={5}>
          <Text color="ink.200" fontSize={{ base: "md", md: "lg" }} lineHeight={1.65}>
            {project.description}
          </Text>
          <HStack spacing={3} flexWrap="wrap">
            {project.links.map((link) => (
              <Button
                key={link.href}
                as="a"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
                rightIcon={<ExternalLinkIcon boxSize={3} />}
              >
                {link.label}
              </Button>
            ))}
          </HStack>
        </Stack>
      </Grid>
    </Box>
  );
}

function OtherProjectCard({ project }: { project: Project }) {
  return (
    <Flex
      direction="column"
      h="100%"
      p={6}
      bg="ink.900"
      border="1px solid"
      borderColor="ink.800"
      borderRadius="xl"
    >
      <Heading as="h4" fontSize="md" mb={2}>
        {project.name}
      </Heading>
      <Text fontSize="sm" color="ink.400" flex={1}>
        {project.description}
      </Text>
      <HStack spacing={5} pt={5} flexWrap="wrap">
        {project.links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            isExternal
            fontSize="sm"
            fontWeight={500}
            display="inline-flex"
            alignItems="center"
            gap={1}
          >
            {link.label}
            <ExternalLinkIcon boxSize={3} />
          </Link>
        ))}
      </HStack>
    </Flex>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState<FeaturedProject | null>(null);

  return (
    <Section
      id="projects"
      index="03"
      title="Projects"
      wide={
        <>
          <Stack spacing={{ base: 20, md: 28 }}>
            {featuredProjects.map((project, i) => (
              <Reveal key={project.name}>
                <Featured
                  project={project}
                  index={i + 1}
                  total={featuredProjects.length}
                  onExpand={setExpanded}
                />
              </Reveal>
            ))}
          </Stack>

          {otherProjects.length > 0 && (
            <Box mt={{ base: 20, md: 28 }}>
              <Text
                fontFamily="mono"
                fontSize="xs"
                color="ink.500"
                letterSpacing="0.08em"
                mb={5}
                textTransform="uppercase"
              >
                Open source &amp; other work
              </Text>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                {otherProjects.map((project, i) => (
                  <Reveal key={project.name} delay={i * 0.05} h="100%">
                    <OtherProjectCard project={project} />
                  </Reveal>
                ))}
              </SimpleGrid>
            </Box>
          )}
        </>
      }
    >
      <Text fontSize={{ base: "lg", md: "xl" }} color="ink.200" maxW="2xl" letterSpacing="-0.01em">
        A few things I've built recently, mostly data pipelines and the tools around them.{" "}
        <Text as="span" color="ink.500">
          Click any screenshot to see it full size.
        </Text>
      </Text>

      <Modal isOpen={!!expanded} onClose={() => setExpanded(null)} size="6xl" isCentered>
        <ModalOverlay bg="blackAlpha.800" backdropFilter="blur(6px)" />
        <ModalContent bg="transparent" boxShadow="none" mx={4}>
          <ModalCloseButton color="white" top={-10} right={0} />
          <ModalBody p={0}>
            {expanded && (
              <Image
                src={expanded.image}
                alt={`Screenshot of ${expanded.name}`}
                borderRadius="lg"
                border="1px solid"
                borderColor="ink.700"
                w="100%"
                maxH="85vh"
                objectFit="contain"
              />
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Section>
  );
}

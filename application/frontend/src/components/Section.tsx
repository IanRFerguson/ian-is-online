import type { ReactNode } from "react";
import { Box, BoxProps, Container, Grid, GridItem, Heading, Text } from "@chakra-ui/react";
import { motion, useReducedMotion } from "framer-motion";

export const PAGE_MAX_W = "5xl";
export const PAGE_PX = { base: 5, md: 8 };

interface RevealProps extends BoxProps {
  delay?: number;
}

// Fades content up once as it scrolls into view. No-op for reduced motion.
export function Reveal({ children, delay = 0, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <Box {...rest}>{children}</Box>;
  return (
    <Box
      as={motion.div}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      // framer-motion's transition prop collides with Chakra's CSS `transition` type.
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay } as unknown as string}
      {...rest}
    >
      {children}
    </Box>
  );
}

interface SectionProps {
  id: string;
  index: string;
  title: string;
  children?: ReactNode;
  /** Rendered across the full page width, below the label row. */
  wide?: ReactNode;
}

// Shared section shell: a sticky label column on desktop, stacked on mobile.
export default function Section({ id, index, title, children, wide }: SectionProps) {
  return (
    <Box as="section" id={id} borderTop="1px solid" borderColor="ink.800" py={{ base: 16, md: 24 }}>
      <Container maxW={PAGE_MAX_W} px={PAGE_PX}>
        <Grid templateColumns={{ base: "1fr", md: "200px 1fr" }} gap={{ base: 8, md: 12 }}>
          <GridItem>
            <Box position={{ md: wide ? "static" : "sticky" }} top={{ md: 28 }}>
              <Text fontFamily="mono" fontSize="xs" color="brand.400" letterSpacing="0.08em" mb={2}>
                {index}
              </Text>
              <Heading as="h2" fontSize={{ base: "2xl", md: "xl" }}>
                {title}
              </Heading>
            </Box>
          </GridItem>
          <GridItem minW={0}>{children}</GridItem>
        </Grid>
        {wide && <Box mt={{ base: 10, md: 14 }}>{wide}</Box>}
      </Container>
    </Box>
  );
}

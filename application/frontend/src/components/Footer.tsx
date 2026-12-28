import { Box, Container, Text } from "@chakra-ui/react";
import { PAGE_MAX_W, PAGE_PX } from "./Section";

export default function Footer() {
  return (
    <Box as="footer" borderTop="1px solid" borderColor="ink.800">
      <Container maxW={PAGE_MAX_W} px={PAGE_PX} py={8}>
        <Text fontSize="sm" color="ink.500" textAlign="center">
          Made with ❤️ in San Francisco
        </Text>
      </Container>
    </Box>
  );
}

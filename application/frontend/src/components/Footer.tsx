import { Box, Container, Flex, Text } from "@chakra-ui/react";
import { PAGE_MAX_W, PAGE_PX } from "./Section";
import { profile } from "../content/profile";

export default function Footer() {
  return (
    <Box as="footer" borderTop="1px solid" borderColor="ink.800">
      <Container maxW={PAGE_MAX_W} px={PAGE_PX} py={8}>
        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          gap={2}
          fontSize="sm"
          color="ink.500"
        >
          <Text>
            © {new Date().getFullYear()} {profile.name}
          </Text>
          <Text>Made with ❤️ in San Francisco</Text>
        </Flex>
      </Container>
    </Box>
  );
}

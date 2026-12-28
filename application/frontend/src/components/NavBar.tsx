import {
  Box,
  Button,
  Container,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  IconButton,
  Link,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { useEffect, useState } from "react";
import { PAGE_MAX_W, PAGE_PX } from "./Section";
import { profile } from "../content/profile";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = NAV_ITEMS.map((n) => n.id);

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Tracks which section is currently in the reading area of the viewport.
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    onClose();
    // Let the drawer close before scrolling so the page isn't scroll-locked.
    setTimeout(() => scrollTo(id), isOpen ? 150 : 0);
  };

  return (
    <Box
      as="header"
      position="fixed"
      top={0}
      w="100%"
      zIndex="sticky"
      bg={scrolled ? "rgba(10, 11, 13, 0.78)" : "transparent"}
      backdropFilter={scrolled ? "saturate(180%) blur(12px)" : "none"}
      borderBottom="1px solid"
      borderColor={scrolled ? "ink.800" : "transparent"}
      transition="background-color 0.2s, border-color 0.2s"
    >
      <Container maxW={PAGE_MAX_W} px={PAGE_PX}>
        <Flex h={16} align="center" justify="space-between">
          <Link
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            color="ink.50"
            _hover={{ color: "ink.50" }}
            fontWeight={600}
            letterSpacing="-0.01em"
          >
            <HStack spacing={2.5}>
              <Box w={2} h={2} borderRadius="full" bg="brand.400" />
              <Text>{profile.name}</Text>
            </HStack>
          </Link>

          <HStack as="nav" aria-label="Primary" spacing={1} display={{ base: "none", md: "flex" }}>
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.id}
                as="a"
                href={`#${item.id}`}
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                color={active === item.id ? "ink.50" : "ink.400"}
                bg={active === item.id ? "ink.850" : "transparent"}
                aria-current={active === item.id ? "true" : undefined}
              >
                {item.label}
              </Button>
            ))}
          </HStack>

          <IconButton
            display={{ base: "inline-flex", md: "none" }}
            aria-label="Open menu"
            icon={<HamburgerIcon />}
            variant="ghost"
            onClick={onOpen}
          />
        </Flex>
      </Container>

      <Drawer placement="top" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay bg="blackAlpha.700" backdropFilter="blur(4px)" />
        <DrawerContent bg="ink.900" borderBottom="1px solid" borderColor="ink.800">
          <DrawerCloseButton top={4} />
          <DrawerBody pt={16} pb={6}>
            <Stack as="nav" aria-label="Primary" spacing={1}>
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  justifyContent="flex-start"
                  size="lg"
                  color={active === item.id ? "ink.50" : "ink.400"}
                  onClick={() => go(item.id)}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}

import { Box, Button, Collapse, Flex, Text, useDisclosure } from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { useId } from "react";
import type { Role } from "../content/types";

interface ExperienceItemProps {
  role: Role;
  isCurrent?: boolean;
  defaultOpen?: boolean;
}

const ExperienceItem = ({ role, isCurrent = false, defaultOpen = false }: ExperienceItemProps) => {
  const { isOpen, onToggle } = useDisclosure({ defaultIsOpen: defaultOpen });
  const bullets = role.highlights;
  const contentId = useId();

  return (
    <Box position="relative">
      {/* Node on the timeline rail */}
      <Box
        position="absolute"
        left={{ base: "-28px", md: "-32px" }}
        top="7px"
        w="9px"
        h="9px"
        borderRadius="full"
        bg={isCurrent ? "brand.400" : "ink.950"}
        border="1px solid"
        borderColor={isCurrent ? "brand.400" : "ink.500"}
        boxShadow={isCurrent ? "0 0 0 4px rgba(96, 165, 250, 0.18)" : "none"}
      />

      <Flex
        justify="space-between"
        align={{ base: "flex-start", sm: "baseline" }}
        direction={{ base: "column", sm: "row" }}
        gap={{ base: 0.5, sm: 4 }}
      >
        <Text color="ink.50" fontWeight={500}>
          {role.title}
        </Text>
        <Text fontFamily="mono" fontSize="xs" color="ink.500" whiteSpace="nowrap" letterSpacing="0.02em">
          {role.start} – {role.end ?? "Present"}
        </Text>
      </Flex>

      {bullets.length > 0 && (
        <>
          <Button
            variant="unstyled"
            size="sm"
            h="auto"
            mt={2}
            display="inline-flex"
            alignItems="center"
            fontWeight={500}
            fontSize="sm"
            color="ink.400"
            _hover={{ color: "brand.300" }}
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={contentId}
            rightIcon={
              <ChevronDownIcon
                transition="transform 0.2s"
                transform={isOpen ? "rotate(180deg)" : "none"}
              />
            }
            iconSpacing={1}
          >
            {isOpen ? "Hide highlights" : `Show highlights (${bullets.length})`}
          </Button>
          <Collapse in={isOpen} animateOpacity>
            <Box as="ul" id={contentId} listStyleType="none" mt={3} pl={0}>
              {bullets.map((val, i) => (
                <Box
                  as="li"
                  key={i}
                  position="relative"
                  pl={5}
                  mb={2.5}
                  color="ink.200"
                  fontSize={{ base: "sm", md: "md" }}
                  _before={{
                    content: '""',
                    position: "absolute",
                    left: 0,
                    top: "0.75em",
                    w: "8px",
                    h: "1px",
                    bg: "ink.500",
                  }}
                >
                  {val}
                </Box>
              ))}
            </Box>
          </Collapse>
        </>
      )}
    </Box>
  );
};

export default ExperienceItem;

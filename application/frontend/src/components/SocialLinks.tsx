import { HStack, IconButton, StackProps, Tooltip } from "@chakra-ui/react";
import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { profile } from "../content/profile";

const LINKS: { label: string; href: string; icon: IconType }[] = [
  { label: "GitHub", href: profile.social.github, icon: FaGithub },
  { label: "LinkedIn", href: profile.social.linkedin, icon: FaLinkedin },
  { label: "Instagram", href: profile.social.instagram, icon: FaInstagram },
];

export default function SocialLinks(props: StackProps) {
  return (
    <HStack spacing={1} {...props}>
      {LINKS.map(({ label, href, icon: Icon }) => (
        <Tooltip key={label} label={label} openDelay={300} hasArrow>
          <IconButton
            as="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            icon={<Icon size={18} />}
            variant="ghost"
          />
        </Tooltip>
      ))}
    </HStack>
  );
}

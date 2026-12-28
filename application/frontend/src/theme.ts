import { extendTheme } from "@chakra-ui/react";

// Palette: near-black + cool greys with a blue accent.
// Change `brand` to re-tint the whole site.
const colors = {
  ink: {
    950: "#0a0b0d", // page background
    900: "#0f1114", // raised surface
    850: "#14171b", // card hover
    800: "#1c2026", // borders
    700: "#2a2f37", // strong borders
    500: "#6b737e", // faint text
    400: "#8b939e", // muted text
    200: "#c9ced5", // body text
    50: "#eef0f3", // headings
  },
  brand: {
    50: "#eff6ff",
    100: "#dbeafe",
    200: "#bfdbfe",
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6",
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a",
  },
  link: {
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6",
  },
};

const fonts = {
  heading: `'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
  body: `'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
  mono: `'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace`,
};

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  colors,
  fonts,
  styles: {
    global: {
      html: { scrollBehavior: "smooth", scrollPaddingTop: "80px" },
      body: {
        bg: "ink.950",
        color: "ink.200",
        lineHeight: 1.65,
        fontFeatureSettings: "'ss01', 'cv11'",
      },
      "::selection": { bg: "brand.400", color: "ink.950" },
      "@media (prefers-reduced-motion: reduce)": {
        html: { scrollBehavior: "auto" },
      },
    },
  },
  components: {
    Heading: {
      baseStyle: { color: "ink.50", fontWeight: 600, letterSpacing: "-0.02em" },
    },
    Button: {
      baseStyle: { fontWeight: 500, borderRadius: "md" },
      variants: {
        primary: {
          bg: "brand.400",
          color: "ink.950",
          _hover: { bg: "brand.300", _disabled: { bg: "brand.400" } },
          _active: { bg: "brand.500" },
        },
        outline: {
          borderColor: "ink.700",
          color: "ink.50",
          _hover: { bg: "ink.850", borderColor: "ink.500" },
          _active: { bg: "ink.800" },
        },
        ghost: {
          color: "ink.400",
          _hover: { bg: "ink.850", color: "ink.50" },
          _active: { bg: "ink.800" },
        },
      },
    },
    Link: {
      baseStyle: {
        color: "link.400",
        _hover: { color: "link.300", textDecoration: "none" },
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            bg: "ink.950",
            borderColor: "ink.800",
            color: "ink.50",
            _placeholder: { color: "ink.500" },
            _hover: { borderColor: "ink.700" },
            _focusVisible: {
              borderColor: "brand.400",
              boxShadow: "0 0 0 1px var(--chakra-colors-brand-400)",
            },
          },
        },
      },
    },
    Textarea: {
      variants: {
        outline: {
          bg: "ink.950",
          borderColor: "ink.800",
          color: "ink.50",
          _placeholder: { color: "ink.500" },
          _hover: { borderColor: "ink.700" },
          _focusVisible: {
            borderColor: "brand.400",
            boxShadow: "0 0 0 1px var(--chakra-colors-brand-400)",
          },
        },
      },
    },
    FormLabel: {
      baseStyle: { color: "ink.400", fontSize: "sm", fontWeight: 500, mb: 1.5 },
    },
  },
});

export default theme;

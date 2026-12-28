import type { SystemStyleObject } from "@chakra-ui/react";

// Fine film-grain noise, rendered from an inline SVG so it costs no extra request.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Layer behind the hero copy: grain plus a very soft blue light from the top-left. */
export const heroBackdrop: SystemStyleObject = {
  bgImage: `${GRAIN}, radial-gradient(ellipse 55% 45% at 18% 8%, rgba(96,165,250,0.08), transparent 70%)`,
  bgSize: "200px 200px, auto",
};

/** Fill for the framed stage behind each featured-project screenshot. */
export const frameBackdrop: SystemStyleObject = {
  bg: "ink.900",
  bgImage: GRAIN,
  bgSize: "200px 200px",
};

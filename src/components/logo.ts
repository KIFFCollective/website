/**
 * The site's logo, drawn once for every place it appears: the header and the
 * docs layout (Logo.astro) and the social cards (src/pages/og/_card.ts).
 * Replace the drawing here to rebrand them all. Keep it a single-colour
 * mark; each place fills it with its own text colour.
 *
 * For now it is a plain "KIFF" wordmark made of blocks, until branding is decided.
 */
export const logo = {
  /** The drawing's box; callers size it by height and keep the ratio. */
  width: 244,
  height: 100,
  paths: [
    // K
    "M0 0H16V100H0Z",
    "M16 44L50 0H70L28 54Z",
    "M28 44L72 100H52L16 58Z",
    // I
    "M84 0H100V100H84Z",
    // F
    "M116 0H172V16H132V42H160V58H132V100H116Z",
    // F
    "M188 0H244V16H204V42H232V58H204V100H188Z",
  ],
};

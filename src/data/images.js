/**
 * ---------------------------------------------------------------------------
 * IMAGERY
 * ---------------------------------------------------------------------------
 * All files live in /public/images/ and ship with the site — nothing is
 * hotlinked, so nothing can break at runtime.
 *
 * These are freely-licensed photographs of Italian university architecture
 * (CC BY-SA — see /public/images/CREDITS.md for author and licence per file).
 * They are placeholders: the brief asks for at least one real photo per page
 * (the office, a counsellor, students). Swapping a file in keeps the same
 * filename and needs no code change.
 *
 * `SmartImage` falls back to a branded panel if a file is ever missing.
 *
 * GUIDE_IMAGES below gives each guide page its own photograph, so the same
 * picture does not appear on page after page.
 * ---------------------------------------------------------------------------
 */

export const IMAGES = {
  heroPrimary: {
    src: '/images/hero-courtyard.jpg',
    alt: 'The colonnaded Renaissance courtyard of a historic Italian university',
  },
  heroSecondary: {
    src: '/images/hero-detail.jpg',
    alt: 'Arched loggia and clock tower of a historic university building in Bologna, Italy',
  },
  about: {
    src: '/images/about-portal.jpg',
    alt: 'A student walking past the stone entrance portal of a historic university in Padua, Italy',
  },
  services: {
    src: '/images/services-portico.jpg',
    alt: 'Vaulted stone portico in a university district in Bologna, Italy, lit at dusk',
  },
  scholarships: {
    src: '/images/scholarships-detail.jpg',
    alt: 'Street lamp and an anniversary banner on a university building facade in Padua, Italy',
  },
  visualBreak: {
    src: '/images/italy-campus-wide.jpg',
    alt: 'Arcaded inner courtyard of a historic Italian university seen through a stone archway',
  },
  finalCta: {
    src: '/images/italy-final.jpg',
    alt: 'Canal bridge beside a historic university entrance in Venice, Italy',
  },

  /* ---- Added so each guide page can have its own photograph ---- */
  bolognaEntrance: {
    src: '/images/bologna-entrance.jpg',
    alt: 'Stone archway marking the entrance to a university building in Bologna, Italy',
  },
  romeSapienza: {
    src: '/images/rome-sapienza.jpg',
    alt: 'The rectorate building of a university campus in Rome, Italy, at golden hour',
  },
  sienaPalazzo: {
    src: '/images/siena-palazzo.jpg',
    alt: 'Symmetrical facade of a Tuscan university palazzo flying the Italian and EU flags',
  },
};

/**
 * One image per guide page (brief section 4, rule 8).
 *
 * Keyed by the CONTENT_PAGES id so a page file just asks for its own id and
 * cannot accidentally share a photograph with its neighbour.
 *
 * NOTE: there are currently 10 photographs for 13 pages, so three pages share
 * an image with a topically distant page (marked below). Wikimedia
 * rate-limited further downloads during the build. Replacing these with the
 * business's own photography — which the brief requires anyway — resolves it;
 * see PLACEHOLDERS_TODO.md.
 */
export const GUIDE_IMAGES = {
  P1: IMAGES.about, // Padua portal — admissions
  P2: IMAGES.heroPrimary, // Padua courtyard — costs
  P3: IMAGES.visualBreak, // Archiginnasio courtyard — visa
  P4: IMAGES.heroSecondary, // Archiginnasio loggia — Declaration of Value
  P5: IMAGES.services, // Bologna portico at dusk — without IELTS
  P6: IMAGES.scholarships, // Padua anniversary banner — DSU
  P7: IMAGES.finalCta, // Venice canal — education loan
  P8: IMAGES.bolognaEntrance, // Bologna entrance arch — after 12th
  P9: IMAGES.romeSapienza, // Rome rectorate — master's
  P10: IMAGES.sienaPalazzo, // Siena palazzo — Universitaly
  P11: IMAGES.heroSecondary, // shared with P4 (different section of the site)
  P12: IMAGES.romeSapienza, // shared with P9
  P13: IMAGES.sienaPalazzo, // shared with P10
};

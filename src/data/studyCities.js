/**
 * "Six cities. One Italy-focused team." — the horizontal card track on the
 * homepage. Edit this array to change the cards; nothing else needs touching.
 *
 * `image` points at /public/images/. Where the business has no photograph of
 * that city yet, the file is simply absent and SmartImage renders the branded
 * fallback panel instead of a broken image. Dropping a real photo in at the
 * same filename upgrades the card with no code change.
 *
 * All six cards now have a photograph. Every file is a Creative Commons
 * ShareAlike photograph from Wikimedia Commons, credited in
 * public/images/CREDITS.md and on /image-credits.html — if you swap one for the
 * business's own photography, remove its row from both.
 */
export const STUDY_CITIES = [
  {
    id: 'milan',
    city: 'Milan',
    tagline: 'Design, business and engineering at Italy’s commercial centre.',
    chips: ['Fashion & design', 'Management', 'Engineering'],
    badge: 'English-taught programmes',
    href: '/masters-in-italy/',
    image: { src: '/images/city-milan.jpg', alt: "Arcaded courtyard of the Ca' Granda, Universita degli Studi di Milano" },
  },
  {
    id: 'rome',
    city: 'Rome',
    tagline: 'Europe’s largest university sits in a city of 2,000 years of record.',
    chips: ['Sapienza', 'Architecture', 'Humanities'],
    badge: 'Public university fees',
    href: '/italy-university-admissions/',
    image: {
      src: '/images/rome-sapienza.jpg',
      alt: 'The rectorate building of a university campus in Rome, Italy, at golden hour',
    },
  },
  {
    id: 'bologna',
    city: 'Bologna',
    tagline: 'The oldest university in the world, and a true student city.',
    chips: ['Engineering', 'Economics', 'Medicine'],
    badge: 'Strong DSU scholarships',
    href: '/dsu-scholarship-italy/',
    image: {
      src: '/images/bologna-entrance.jpg',
      alt: 'Stone archway marking the entrance to a university building in Bologna, Italy',
    },
  },
  {
    id: 'florence',
    city: 'Florence',
    tagline: 'Architecture, art and conservation where the Renaissance began.',
    chips: ['Architecture', 'Design', 'Art history'],
    badge: 'Portfolio pathways',
    href: '/study-in-italy-after-12th/',
    image: { src: '/images/city-florence.jpg', alt: 'Facade of the Basilica di Santa Croce in central Florence, Italy' },
  },
  {
    id: 'turin',
    city: 'Turin',
    tagline: 'Automotive and mechanical engineering, with lower living costs.',
    chips: ['Automotive', 'Mechanical', 'Computer science'],
    badge: 'Affordable living',
    href: '/cost-of-studying-in-italy/',
    image: { src: '/images/city-turin.jpg', alt: "Porticoed courtyard of the Palazzo dell'Universita in Turin, Italy" },
  },
  {
    id: 'padua',
    city: 'Padua',
    tagline: 'A historic research university with a large international intake.',
    chips: ['Sciences', 'Psychology', 'Data science'],
    badge: 'Since 1222',
    href: '/universitaly-pre-enrolment/',
    image: {
      src: '/images/about-portal.jpg',
      alt: 'A student walking past the stone entrance portal of a historic university in Padua, Italy',
    },
  },
];

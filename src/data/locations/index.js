/**
 * Long-format location pages. Only Delhi uses this now — every other city
 * uses the short SimpleLocationPage format driven by src/data/branches.js.
 *
 * Kanpur, Faizabad, Agra, Varanasi and Prayagraj were removed, and Lucknow,
 * Meerut, Noida and Ghaziabad were converted to the short format at the same
 * URLs. See deploy/vercel.json for the 301s on the removed URLs.
 */
import delhi from './delhi.js';

export const LOCATIONS = [delhi];

export const locationById = (id) => LOCATIONS.find((l) => l.id === id);

/** ROUTES entries for the long-format pages (Delhi only). */
export const LOCATION_ROUTES = LOCATIONS.map((l) => ({
  id: l.id,
  path: l.path,
  label: l.city,
  group: 'Locations',
  publish: '2026-11-21',
  published: true,
  priority: '0.9',
}));

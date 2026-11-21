// Location landing pages — one file per city. Order = display order in "Areas we serve".
import delhi from "./delhi.js";
import kanpur from "./kanpur.js";
import faizabad from "./faizabad.js";
import lucknow from "./lucknow.js";
import meerut from "./meerut.js";
import noida from "./noida.js";
import ghaziabad from "./ghaziabad.js";
import agra from "./agra.js";
import varanasi from "./varanasi.js";
import prayagraj from "./prayagraj.js";

export const LOCATIONS = [delhi, kanpur, faizabad, lucknow, meerut, noida, ghaziabad, agra, varanasi, prayagraj];

export const locationById = (id) => LOCATIONS.find((l) => l.id === id);

// Entries to append to ROUTES in src/data/site.js (group "Locations" keeps them out of
// the Services / Guides menus; they are surfaced via the footer and the homepage block).
export const LOCATION_ROUTES = LOCATIONS.map((l) => ({
  id: l.id,
  path: l.path,
  label: l.city,
  group: "Locations",
  publish: "2026-11-21",
  published: true,
  priority: l.id === "L1" ? "0.9" : "0.7",
}));

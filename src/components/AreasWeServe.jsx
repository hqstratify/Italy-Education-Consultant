/**
 * "Students we guide from" — links to the 10 city landing pages.
 * Use <AreasWeServe /> on the homepage (end of #contact) and
 * <AreasWeServe variant="footer" /> as an extra footer column.
 * Classes follow the existing Tailwind tokens (forest / terracotta / ivory / sage / charcoal).
 */
import { LOCATIONS } from "../data/locations/index.js";

export default function AreasWeServe({ variant = "section" }) {
  if (variant === "footer") {
    return (
      <div>
        <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-sage/60">Students we guide from</h3>
        <ul className="mt-5 space-y-2.5">
          {LOCATIONS.map((l) => (
            <li key={l.id}>
              <a href={l.path} className="text-[14.5px] text-sage/85 transition-colors hover:text-ivory">
                {l.city === "Delhi" ? "Delhi (our office)" : l.city}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="mt-16 border-t border-forest/10 pt-12">
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terracotta">Areas we serve</p>
      <h2 className="max-w-[24ch] text-display-md text-balance text-forest">
        One Delhi office, students from across North India
      </h2>
      <p className="mt-5 max-w-prose text-[16px] leading-relaxed text-charcoal/70">
        Our only office is in Rajouri Garden, New Delhi. We guide students from these cities online and in person at
        that office.
      </p>
      <ul className="mt-8 flex flex-wrap gap-2.5">
        {LOCATIONS.map((l) => (
          <li key={l.id}>
            <a
              href={l.path}
              className="inline-flex rounded-full border border-forest/15 px-4 py-2 text-[14px] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
            >
              Study in Italy from {l.city}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

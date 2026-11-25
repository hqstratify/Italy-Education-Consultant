/**
 * Brand lockup: the Italy Education Consultants emblem beside the name.
 *
 * WHY THE NAME IS LIVE TEXT AND NOT PART OF THE IMAGE
 * The supplied logo is a single flat lockup with dark navy lettering. The
 * header sits over photography and the footer is dark forest green, so baked
 * navy text would disappear on the footer and would resample badly at the
 * ~40px the header gives it. Keeping the emblem as artwork and the name as
 * type means it recolours for either background, stays crisp at every size,
 * and is readable to search engines.
 *
 * The emblem PNG is produced by `node scripts/prepare-logo.mjs`, which keys
 * the white background out to real transparency. That script also explains
 * why the "IMMIGRATION | STUDY ABROAD | PTE | IELTS | FOREX" strip from the
 * source file is not used.
 */
export default function Wordmark({ tone = 'dark', className = '' }) {
  const light = tone === 'light';
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/images/logo-iec-mark.png"
        alt=""
        aria-hidden="true"
        width={320}
        height={134}
        className="h-9 w-auto shrink-0 sm:h-10"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] tracking-tight sm:text-[18px] ${
            light ? 'text-ivory' : 'text-forest'
          }`}
        >
          Italy Education
        </span>
        <span
          className={`mt-1 text-[9.5px] font-semibold uppercase tracking-[0.3em] ${
            light ? 'text-sage/70' : 'text-charcoal/45'
          }`}
        >
          Consultants
        </span>
      </span>
    </span>
  );
}

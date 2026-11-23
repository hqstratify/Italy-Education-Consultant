/**
 * LocationPage — renders one city landing page from src/data/locations/<city>.js
 * on top of the existing GuidePage template, so it inherits the site's header,
 * footer, breadcrumb + FAQPage schema, "Read next", final CTA and enquiry form.
 *
 * Imports map onto the real GuidePage exports (see src/guides/GuidePage.jsx),
 * which the P1–P13 guide pages use:
 *   GuidePage is the default export · H2 · H3 · P
 *   Points (was BulletList) · Steps (was StepList) · Checklist (was CheckList)
 *   Table (head, rows, caption) · CtaBox (was Cta) · Note (title, children)
 *   GuideLink (was RouteLink) — renders a link only if the target page is
 *   published, otherwise plain text, so a city page never ships a dead link.
 */
import GuidePage, {
  H2,
  H3,
  P,
  Points as BulletList,
  Steps as StepList,
  Checklist as CheckList,
  Table,
  CtaBox as Cta,
  Note,
  GuideLink as RouteLink,
} from "../guides/GuidePage";
import { IMAGES } from "../data/images";
import { PHONE_HREF, SITE_ORIGIN as SITE_URL } from "../data/site";
import { locationById } from "../data/locations/index.js";
import { branchById, branchPath } from "../data/branches";

/* ---------- inline link syntax ----------------------------------------------
   [[P6|DSU scholarship guide]]  → RouteLink to ROUTES id P6
   [[L4|Lucknow]]                → RouteLink to location page L4
   [[tel|+91 8796371248]]        → tel: link
   [[contact|contact page]]      → /contact/
   [[home|homepage]]             → /
--------------------------------------------------------------------------- */
const TOKEN = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;
const linkCls = "font-semibold text-forest underline decoration-terracotta/40 underline-offset-4 hover:decoration-terracotta";

function Rich({ text }) {
  const out = [];
  let last = 0;
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, key, label] = m;
    const k = `${key}-${m.index}`;
    if (key === "tel") out.push(<a key={k} href={PHONE_HREF} className={linkCls}>{label}</a>);
    else if (key === "contact") out.push(<a key={k} href="/contact/" className={linkCls}>{label}</a>);
    else if (key === "home") out.push(<a key={k} href="/" className={linkCls}>{label}</a>);
    else out.push(<RouteLink key={k} id={key}>{label}</RouteLink>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

const richItems = (items) => items.map((t, i) => <Rich key={i} text={t} />);

function Block({ block }) {
  if (block.p) return <P><Rich text={block.p} /></P>;
  if (block.h3) return <H3>{block.h3}</H3>;
  if (block.list) return <BulletList items={richItems(block.list)} />;
  if (block.steps) return <StepList items={richItems(block.steps)} />;
  if (block.check) return <CheckList items={richItems(block.check)} />;
  if (block.table)
    return (
      <Table
        head={block.table.head}
        rows={block.table.rows.map((r) => r.map((c, i) => <Rich key={i} text={c} />))}
        caption={block.table.caption}
      />
    );
  if (block.cta) return <Cta label={block.cta.label}><Rich text={block.cta.text} /></Cta>;
  if (block.note) return <Note title={block.note.title}><Rich text={block.note.text} /></Note>;
  return null;
}

function NearbyCities({ ids }) {
  // Resolves against branches.js: the short location pages are the only other
  // city pages now. "Study in Italy from {city}" wording removed.
  const items = ids.map(branchById).filter(Boolean);
  if (!items.length) return null;
  return (
    <>
      <H2 id="other-cities">Students we also guide nearby</H2>
      <P>
        {items.map((b, i) => (
          <span key={b.id}>
            {i > 0 && " · "}
            <a href={branchPath(b)} className={linkCls}>
              Italy Education Consultants in {b.city}
            </a>
          </span>
        ))}
        {" "}— or see <a href="/locations/" className={linkCls}>all our locations</a>.
      </P>
    </>
  );
}

export default function LocationPage({ id }) {
  const loc = locationById(id);
  if (!loc) throw new Error(`Unknown location id ${id}`);

  // Service schema: the consultancy (one Delhi office) serving students from this city.
  // Deliberately NOT a LocalBusiness with an address in the city.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Italy education consultancy for students from ${loc.city}`,
    serviceType: "Study in Italy consultancy: admissions, scholarships and student visa guidance",
    url: `${SITE_URL}${loc.path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: loc.city === "Faizabad" ? "Ayodhya (Faizabad)" : loc.city },
    availableChannel: [
      { "@type": "ServiceChannel", serviceType: "Online consultation" },
      { "@type": "ServiceChannel", serviceType: "In person", serviceLocation: { "@id": `${SITE_URL}/#organization` } },
    ],
  };

  return (
    <GuidePage
      meta={{ path: loc.path, breadcrumb: loc.breadcrumb, h1: loc.h1, subheading: loc.subheading, lastUpdated: loc.lastUpdated }}
      hero={IMAGES[loc.heroImage]}
      ctaLabel={loc.ctaLabel}
      faqs={loc.faqs}
      relatedIds={loc.relatedIds}
      formId={loc.formId}
      finalCta={loc.finalCta}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {loc.intro.map((t, i) => (
        <P key={i}><Rich text={t} /></P>
      ))}
      {loc.sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id}>
          <H2 id={s.id}>{s.h2}</H2>
          {s.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </section>
      ))}
      <NearbyCities ids={loc.nearby} />
    </GuidePage>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import Wordmark from './ui/Wordmark';
import { NAV_LINKS, PHONE_HREF, PHONE_DISPLAY, COUNSELLING_ANCHOR } from '../data/site';

/**
 * Header menu — structure from brief section 2.2.
 *
 * `linkPrefix` is '' on the home page and '/' on the standalone pages, so
 * section anchors resolve back to the home page from anywhere. Links flagged
 * `external` are real routes and are never prefixed.
 */
const resolve = (link, linkPrefix) => {
  // Only '#anchor' hrefs get the page prefix. Anything already starting with
  // '/' is a real route — prefixing it produced '//path', which a browser
  // reads as a protocol-relative URL pointing at another HOST.
  if (link.external || link.href?.startsWith('/')) return link.href;
  return `${linkPrefix}${link.href}`;
};

/**
 * One desktop dropdown. Opens on hover for mouse users and on focus for
 * keyboard users; Escape closes it and returns focus to the trigger. The
 * trigger is a real button with aria-expanded so screen readers announce it.
 */
function Dropdown({ item, linkPrefix }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onClickAway = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickAway);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickAway);
    };
  }, [open]);

  return (
    <li
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      // Closes when focus leaves the group entirely (tabbing past the last item).
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
        className="group relative flex items-center gap-1 whitespace-nowrap rounded py-2 text-[13.5px] font-medium text-charcoal/75 transition-colors hover:text-forest"
      >
        {item.label}
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={`transition-transform duration-300 ease-premium ${open ? 'rotate-180' : ''}`}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-terracotta transition-transform duration-300 ease-premium group-hover:scale-x-100"
        />
      </button>

      <div
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition-all duration-300 ease-premium ${
          open ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        {item.mega ? (
          <div className="w-[min(92vw,620px)] rounded-2xl border border-forest/10 bg-ivory/95 p-5 shadow-lift backdrop-blur-xl">
            <div className="grid gap-6 sm:grid-cols-2">
              {item.groups.map((g) => (
                <div key={g.label}>
                  <p className="px-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-charcoal/40">
                    {g.label}
                  </p>
                  <ul className="mt-2">
                    {g.items.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-[14px] text-charcoal/80 transition-colors hover:bg-forest hover:text-ivory"
                        >
                          {child.label}
                          {child.office && (
                            <span className="rounded-full bg-terracotta/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-terracotta">
                              Office
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a
              href={item.footerHref}
              onClick={() => setOpen(false)}
              className="mt-4 block border-t border-forest/10 px-2 pt-3 text-[13.5px] font-semibold text-terracotta transition-colors hover:text-terracotta-700"
            >
              View all locations →
            </a>
          </div>
        ) : (
          <ul className="min-w-[250px] rounded-2xl border border-forest/10 bg-ivory/95 p-2 shadow-lift backdrop-blur-xl">
            {item.children.map((child) => (
              <li key={child.label}>
                <a
                  href={resolve(child, linkPrefix)}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-[14px] text-charcoal/80 transition-colors hover:bg-forest hover:text-ivory"
                >
                  {child.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function Navbar({ linkPrefix = '' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll and allow Escape to close the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium ${
        solid
          ? 'border-b border-forest/10 bg-ivory/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ivory/70'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="container flex h-[76px] items-center justify-between gap-6"
      >
        <a
          href={`${linkPrefix}#top`}
          className="rounded-lg py-1"
          aria-label="Italy Education Consultants — back to top"
        >
          <Wordmark />
        </a>

        {/* gap tightens at lg so every item fits on one line; the original
            spacing returns from xl up, where there is room for it. */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) =>
            (link.children || link.mega) ? (
              <Dropdown key={link.label} item={link} linkPrefix={linkPrefix} />
            ) : (
              <li key={link.label}>
                <a
                  href={resolve(link, linkPrefix)}
                  className="group relative whitespace-nowrap rounded py-2 text-[13.5px] font-medium text-charcoal/75 transition-colors hover:text-forest"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-terracotta transition-transform duration-300 ease-premium group-hover:scale-x-100"
                  />
                </a>
              </li>
            )
          )}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PHONE_HREF}
            aria-label={`Call us on ${PHONE_DISPLAY}`}
            className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-ivory"
          >
            <Phone size={18} aria-hidden="true" />
          </a>
          <a
            href={`${linkPrefix}${COUNSELLING_ANCHOR}`}
            className="btn-accent px-5 py-3 text-[13px]"
          >
            Book free profile check
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 text-forest lg:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu — dropdowns flatten into labelled groups so everything
          is reachable with one tap and no nested menus. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-forest/10 bg-ivory lg:hidden"
      >
        <ul className="container flex flex-col py-3">
          {NAV_LINKS.map((link) =>
            (link.children || link.mega) ? (
              <li key={link.label} className="border-b border-forest/5 py-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal/40">
                  {link.label}
                </p>
                <ul className="mt-2">
                  {(link.mega
                    ? link.groups.flatMap((g) => [{ label: g.label, heading: true }, ...g.items])
                    : link.children
                  ).map((child) =>
                    child.heading ? (
                      <li
                        key={child.label}
                        className="mt-3 px-0 text-[10.5px] font-bold uppercase tracking-[0.2em] text-charcoal/35"
                      >
                        {child.label}
                      </li>
                    ) : (
                    <li key={child.label}>
                      <a
                        href={resolve(child, linkPrefix)}
                        onClick={() => setOpen(false)}
                        className="block py-2.5 font-display text-xl text-forest"
                      >
                        {child.label}
                      </a>
                    </li>
                    )
                  )}
                </ul>
              </li>
            ) : (
              <li key={link.label}>
                <a
                  href={resolve(link, linkPrefix)}
                  onClick={() => setOpen(false)}
                  className="block border-b border-forest/5 py-4 font-display text-2xl text-forest"
                >
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>
        <div className="container flex flex-col gap-3 pb-8 pt-2">
          <a
            href={`${linkPrefix}${COUNSELLING_ANCHOR}`}
            onClick={() => setOpen(false)}
            className="btn-accent w-full"
          >
            Book free profile check
          </a>
          <a href={PHONE_HREF} className="btn-secondary w-full">
            <Phone size={17} aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </header>
  );
}

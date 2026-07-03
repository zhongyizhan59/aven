import { PillButton } from "@/components/ui/pill-button";
import { siteContent } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="page-shell flex items-center justify-between py-6">
      <a
        href="#top"
        className="text-lg uppercase tracking-[0.18em] text-[var(--color-ink-black)]"
      >
        {siteContent.nav.brand}
      </a>
      <nav
        aria-label="Primary"
        className="hidden gap-8 text-sm text-[var(--color-slate-gray)] md:flex"
      >
        {siteContent.nav.links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </nav>
      <PillButton href="#advisory">{siteContent.nav.cta}</PillButton>
    </header>
  );
}

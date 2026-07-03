import { PillButton } from "@/components/ui/pill-button";
import { siteContent } from "@/lib/site-content";

export function SiteFooterCta() {
  return (
    <section id="advisory" className="page-shell py-24">
      <div className="rounded-[32px] bg-[var(--color-blush-peach)] px-8 py-12 text-[var(--color-sienna-brown)] md:px-12">
        <p className="mb-5 text-sm uppercase tracking-[0.22em]">Advisory</p>
        <h2 className="font-editorial mb-6 max-w-3xl text-4xl leading-tight md:text-6xl">
          {siteContent.closing.title}
        </h2>
        <p className="mb-8 max-w-2xl text-lg leading-8">
          {siteContent.closing.body}
        </p>
        <div id="contact" className="flex flex-wrap gap-4">
          <PillButton href="#contact">{siteContent.closing.primaryAction}</PillButton>
          <PillButton href="#contact" variant="ghost">
            {siteContent.closing.secondaryAction}
          </PillButton>
        </div>
      </div>
    </section>
  );
}

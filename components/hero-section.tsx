import { FloatingCard } from "@/components/ui/floating-card";
import { PillButton } from "@/components/ui/pill-button";
import { siteContent } from "@/lib/site-content";

export function HeroSection() {
  return (
    <section
      id="top"
      className="page-shell grid gap-10 py-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20 lg:py-24"
    >
      <div className="flex flex-col justify-center gap-7">
        <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-ash-gray)]">
          Quiet order for refined living
        </p>
        <h1 className="font-editorial text-6xl leading-none text-[var(--color-ink-black)] md:text-8xl">
          {siteContent.hero.brand}
        </h1>
        <h2 className="font-editorial max-w-3xl text-4xl leading-tight text-[var(--color-ink-black)] md:text-6xl">
          {siteContent.hero.title}
        </h2>
        <p className="max-w-2xl text-lg leading-8 text-[var(--color-slate-gray)]">
          {siteContent.hero.body}
        </p>
        <div className="flex flex-wrap gap-4">
          <PillButton href="#product">{siteContent.hero.primaryAction}</PillButton>
          <PillButton href="#advisory" variant="ghost">
            {siteContent.hero.secondaryAction}
          </PillButton>
        </div>
      </div>
      <div
        aria-label="Aven robotic cleaner in a quiet residence"
        className="relative min-h-[430px] overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#f7f4f1_0%,#ffffff_58%,#f4eee9_100%)] p-6"
      >
        <div className="absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0))]" />
        <div className="absolute left-6 top-6 max-w-[220px]">
          <FloatingCard title={siteContent.hero.cards[0]} eyebrow="Presence" />
        </div>
        <div className="absolute right-4 top-24 max-w-[220px]">
          <FloatingCard title={siteContent.hero.cards[1]} eyebrow="Precision" />
        </div>
        <div className="absolute bottom-6 left-10 max-w-[220px]">
          <FloatingCard title={siteContent.hero.cards[2]} eyebrow="Care" />
        </div>
        <div className="absolute bottom-0 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full border border-white/60 bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#dbd6d0_70%,#c7c0b8_100%)] shadow-[0_30px_80px_rgba(23,25,28,0.12)]" />
        <div className="absolute bottom-12 left-1/2 h-20 w-44 -translate-x-1/2 rounded-full bg-[rgba(23,25,28,0.08)] blur-2xl" />
      </div>
    </section>
  );
}

import { siteContent } from "@/lib/site-content";

export function ValueGrid() {
  return (
    <section className="bg-[var(--color-fog-white)] py-20">
      <div className="page-shell">
        <h2 className="font-editorial mb-10 max-w-3xl text-4xl leading-tight md:text-5xl">
          {siteContent.valuesTitle}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {siteContent.values.map((value) => (
            <article
              key={value.title}
              className="rounded-[24px] bg-[var(--color-mist-gray)] p-8"
            >
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-[var(--color-ash-gray)]">
                Value
              </p>
              <h3 className="mb-4 text-2xl text-[var(--color-ink-black)]">
                {value.title}
              </h3>
              <p className="leading-7 text-[var(--color-slate-gray)]">
                {value.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

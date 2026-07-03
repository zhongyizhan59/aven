import { siteContent } from "@/lib/site-content";

export function ProductDetailSection() {
  return (
    <section id="product" className="bg-[var(--color-fog-white)] py-24">
      <div className="page-shell grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.24em] text-[var(--color-ash-gray)]">
            Craft
          </p>
          <h2 className="font-editorial mb-6 text-4xl leading-tight md:text-6xl">
            {siteContent.productDetail.title}
          </h2>
          <p className="max-w-lg text-lg leading-8 text-[var(--color-slate-gray)]">
            {siteContent.productDetail.body}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] bg-white p-6 shadow-[var(--shadow-floating)]">
            <div className="mb-6 aspect-square rounded-[24px] bg-[radial-gradient(circle_at_30%_30%,#ffffff_0%,#d8d1ca_72%,#c4beb7_100%)]" />
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ash-gray)]">
              Signature form
            </p>
          </div>
          <div className="grid gap-4">
            {siteContent.productDetail.callouts.map((callout) => (
              <div
                key={callout}
                className="rounded-[24px] bg-[var(--color-mist-gray)] p-6"
              >
                <p className="text-lg text-[var(--color-ink-black)]">{callout}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

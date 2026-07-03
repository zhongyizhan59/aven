type EditorialSectionProps = {
  id: string;
  title: string;
  body: string;
  details: readonly string[];
  reverse?: boolean;
};

export function EditorialSection({
  id,
  title,
  body,
  details,
  reverse = false,
}: EditorialSectionProps) {
  return (
    <section id={id} className="page-shell grid gap-10 py-24 md:grid-cols-2">
      <div className={reverse ? "md:order-2" : ""}>
        <p className="mb-5 text-sm uppercase tracking-[0.24em] text-[var(--color-ash-gray)]">
          Residence
        </p>
        <h2 className="font-editorial mb-6 text-4xl leading-tight md:text-6xl">
          {title}
        </h2>
        <p className="max-w-xl text-lg leading-8 text-[var(--color-slate-gray)]">
          {body}
        </p>
      </div>
      <div className={reverse ? "md:order-1" : ""}>
        <div className="rounded-[28px] bg-[var(--color-mist-gray)] p-6">
          <div className="mb-10 aspect-[4/5] rounded-[24px] bg-[linear-gradient(180deg,#f6f2ee_0%,#dfd7cf_100%)]" />
          <div className="grid gap-3">
            {details.map((detail) => (
              <div
                key={detail}
                className="rounded-[20px] bg-white px-4 py-4 text-sm text-[var(--color-ink-black)] shadow-[var(--shadow-floating)]"
              >
                {detail}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

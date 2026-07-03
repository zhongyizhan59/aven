type FloatingCardProps = {
  title: string;
  eyebrow?: string;
};

export function FloatingCard({ title, eyebrow }: FloatingCardProps) {
  return (
    <div className="rounded-[20px] bg-white px-4 py-4 shadow-[var(--shadow-floating)]">
      {eyebrow ? (
        <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[var(--color-ash-gray)]">
          {eyebrow}
        </p>
      ) : null}
      <p className="text-sm text-[var(--color-ink-black)]">{title}</p>
    </div>
  );
}

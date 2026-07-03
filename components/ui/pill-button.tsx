import Link from "next/link";

type PillButtonProps = {
  href: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
};

export function PillButton({
  href,
  variant = "primary",
  children,
}: PillButtonProps) {
  const className =
    variant === "primary"
      ? "inline-flex items-center justify-center rounded-full bg-[var(--color-ink-black)] px-5 py-3 text-sm text-white transition hover:opacity-90"
      : "inline-flex items-center justify-center rounded-full border border-[var(--color-ink-black)] px-5 py-3 text-sm text-[var(--color-ink-black)] transition hover:bg-[var(--color-ink-black)] hover:text-white";

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

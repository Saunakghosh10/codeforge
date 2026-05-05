import Link from "next/link";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
};

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  primaryHref = "/dashboard",
  primaryLabel = "Back to dashboard",
}: PlaceholderPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#ff77b6]">
          {eyebrow}
        </p>
        <h1 className="mt-5 font-[family:var(--font-heading)] text-4xl font-semibold tracking-[-0.05em] text-white">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/60">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={primaryHref}
            className="inline-flex h-12 items-center justify-center rounded-full border border-[#ff4fa2] bg-[#ff4fa2] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#ff2d93]"
          >
            {primaryLabel}
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
          >
            Back to landing
          </Link>
        </div>
      </div>
    </main>
  );
}

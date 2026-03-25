import { catalog } from "@/lib/catalog";
import { YearExplorer } from "@/components/YearExplorer";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      <header className="mb-10 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          Toyota · US market
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          3rd gen 4Runner paint codes
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          {catalog.disclaimer} Data aggregated from the third-generation (1996–2002)
          USDM reference at{" "}
          <a
            href={catalog.sourceUrl}
            className="text-[var(--accent)] underline-offset-2 hover:underline"
          >
            ImportArchive
          </a>
          .
        </p>
      </header>

      <YearExplorer initialYear={2001} />
    </div>
  );
}

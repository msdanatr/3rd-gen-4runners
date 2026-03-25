import { catalog, paintById, allPaintIds } from "@/lib/catalog";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return allPaintIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const p = paintById(id);
  if (!p) return { title: "Color" };
  return {
    title: `${p.marketingName} (${p.toyotaCode}) · 3rd gen 4Runner`,
    description: `USDM Toyota paint ${p.toyotaCode} — ${p.marketingName}.`,
  };
}

export default async function ColorPage({ params }: Props) {
  const { id } = await params;
  const p = paintById(id);
  if (!p) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 md:py-14">
      <Link
        href="/"
        className="text-sm text-[var(--muted)] underline-offset-2 hover:text-[var(--fg)] hover:underline"
      >
        ← All years
      </Link>

      <article className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">{p.marketingName}</h1>
            {p.aliases?.length ? (
              <p className="mt-1 text-sm text-[var(--muted)]">
                Also known as: {p.aliases.join(", ")}
              </p>
            ) : null}
          </div>
          <code className="rounded-lg bg-black/50 px-3 py-2 text-lg font-semibold text-[var(--accent)]">
            {p.toyotaCode}
          </code>
        </div>

        <dl className="mt-8 space-y-4 text-sm">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
              Finish
            </dt>
            <dd className="mt-1 capitalize">{p.paintType}</dd>
          </div>
          {p.formula ? (
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                Formula
              </dt>
              <dd className="mt-1 font-mono text-xs">{p.formula}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
              USDM model years
            </dt>
            <dd className="mt-1">
              <ul className="space-y-1">
                {p.yearRanges.map((r) => (
                  <li key={`${r.start}-${r.end}`}>
                    {r.start === r.end ? r.start : `${r.start}–${r.end}`}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          {p.notes ? (
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                Notes
              </dt>
              <dd className="mt-1 text-[var(--muted)]">{p.notes}</dd>
            </div>
          ) : null}
        </dl>
      </article>

      <p className="mt-6 text-xs leading-relaxed text-[var(--muted)]">
        {catalog.disclaimer}
      </p>
    </div>
  );
}

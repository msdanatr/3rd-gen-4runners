"use client";

import { MODEL_YEARS, paintsForYear } from "@/lib/catalog";
import Link from "next/link";
import { useMemo, useState } from "react";

type Props = {
  initialYear: number;
};

export function YearExplorer({ initialYear }: Props) {
  const [year, setYear] = useState(initialYear);
  const list = useMemo(() => paintsForYear(year), [year]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <label
            htmlFor="year"
            className="block text-xs font-medium uppercase tracking-wider text-[var(--muted)]"
          >
            Model year (USDM)
          </label>
          <select
            id="year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="mt-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-lg font-semibold text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
          >
            {MODEL_YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-[var(--muted)]">
          {list.length} factory color{list.length === 1 ? "" : "s"} listed
        </p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {list.map((p) => (
          <li key={p.id}>
            <Link
              href={`/colors/${p.id}`}
              className="block rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 transition hover:border-[var(--accent)] hover:shadow-lg hover:shadow-black/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-[var(--fg)]">{p.marketingName}</p>
                  {p.aliases?.length ? (
                    <p className="mt-0.5 text-xs text-[var(--muted)]">
                      aka {p.aliases.join(", ")}
                    </p>
                  ) : null}
                </div>
                <code className="shrink-0 rounded bg-black/40 px-2 py-1 text-xs text-[var(--accent)]">
                  {p.toyotaCode}
                </code>
              </div>
              <p className="mt-2 text-xs capitalize text-[var(--muted)]">
                {p.paintType}
                {p.formula ? ` · ${p.formula}` : ""}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

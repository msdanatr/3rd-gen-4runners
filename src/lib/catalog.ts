import data from "@/data/usdm-paints.json";
import { catalogSchema, type PaintCatalog, type PaintEntry } from "./schema";

export const catalog: PaintCatalog = catalogSchema.parse(data);

export const MODEL_YEARS = [
  1996, 1997, 1998, 1999, 2000, 2001, 2002,
] as const;

export function paintsForYear(year: number): PaintEntry[] {
  return catalog.paints.filter((p) =>
    p.yearRanges.some((r) => year >= r.start && year <= r.end),
  );
}

export function paintById(id: string): PaintEntry | undefined {
  return catalog.paints.find((p) => p.id === id);
}

export function allPaintIds(): string[] {
  return catalog.paints.map((p) => p.id);
}

import { z } from "zod";

export const yearRangeSchema = z.object({
  start: z.number().int().min(1996).max(2002),
  end: z.number().int().min(1996).max(2002),
});

export const paintTypeSchema = z.enum([
  "solid",
  "metallic",
  "pearl",
  "mica",
]);

export const paintEntrySchema = z.object({
  id: z.string(),
  marketingName: z.string(),
  aliases: z.array(z.string()).optional(),
  toyotaCode: z.string(),
  paintType: paintTypeSchema,
  /** Two-tone or composite code breakdown when applicable */
  formula: z.string().nullable().optional(),
  yearRanges: z.array(yearRangeSchema),
  notes: z.string().nullable().optional(),
});

export const catalogSchema = z.object({
  market: z.literal("USDM"),
  generation: z.literal("3rd"),
  sourceUrl: z.string().url(),
  disclaimer: z.string(),
  paints: z.array(paintEntrySchema),
});

export type YearRange = z.infer<typeof yearRangeSchema>;
export type PaintEntry = z.infer<typeof paintEntrySchema>;
export type PaintCatalog = z.infer<typeof catalogSchema>;

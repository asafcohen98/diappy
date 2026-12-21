import { z } from "zod";
import type { Household } from "@/core/household";

const day = z.iso.date();

const household = z.object({
  child: z.object({ nickname: z.string(), birthMonth: z.string().regex(/^\d{4}-\d{2}$/), weightKg: z.number() }),
  size: z.literal([1, 2, 3, 4, 5]),
  perDay: z.number(),
  stock: z.object({ count: z.number(), asOf: day }),
  cadenceWeeks: z.literal([2, 4]),
  box: z.object({
    date: day,
    packs: z.number(),
    packsInNextSize: z.number(),
    wipes: z.boolean(),
    samples: z.array(z.string()),
    skipped: z.boolean(),
  }),
  paused: z.boolean(),
  whatsapp: z.boolean(),
}) satisfies z.ZodType<Household>;

/** What we keep on the phone. Anything that does not match is ignored, so an old version cannot crash the app. */
export const savedState = z.object({ household: household.nullable(), onboarded: z.boolean() });

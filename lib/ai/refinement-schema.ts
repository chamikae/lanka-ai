import { z } from "zod";

export const refinementOperationSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("exclude_destination"), slug: z.string() }),
  z.object({ type: z.literal("restore_destination"), slug: z.string() }),
  z.object({ type: z.literal("set_budget"), value: z.enum(["budget", "mid-range", "luxury"]) }),
  z.object({ type: z.literal("set_pace"), value: z.enum(["relaxed", "slow", "balanced", "fast"]) }),
  z.object({ type: z.literal("add_interests"), values: z.array(z.enum(["culture", "nature", "food", "wildlife", "beaches", "photography", "adventure", "wellness", "history"])) }),
  z.object({ type: z.literal("remove_interests"), values: z.array(z.enum(["culture", "nature", "food", "wildlife", "beaches", "photography", "adventure", "wellness", "history"])) }),
  z.object({ type: z.literal("set_destination_days"), slug: z.string(), days: z.number().int().min(1).max(30) })
]);

export const proposalSchema = z.object({
  operations: z.array(refinementOperationSchema),
  summary: z.string().default("Proposed trip updates."),
  unsupportedRequests: z.array(z.string()).default([]),
  clarificationQuestion: z.string().nullable().default(null)
});

export const snapshotSchema = z.object({
  startDate: z.string(),
  endDate: z.string(),
  travellerType: z.enum(["solo", "couple", "family", "friends"]),
  travellers: z.number().int().min(1).max(20),
  pace: z.enum(["relaxed", "slow", "balanced", "fast"]),
  budgetStyle: z.enum(["budget", "mid-range", "luxury"]),
  interests: z.array(z.string()),
  activeDestinationSlugs: z.array(z.string()),
  excludedDestinationSlugs: z.array(z.string()).default([]),
  destinationDays: z.record(z.string(), z.number()).default({}),
  destinationDayOverrides: z.record(z.string(), z.number()).default({})
});

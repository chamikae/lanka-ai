import type {
  BuildTripPlanOptions, Destination, PlannerInput, PlannerResult
} from "@/lib/planner/types";

export function calculateTripDays(startDate: string, endDate: string): number {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end < start) return 0;
  return Math.floor((end.getTime() - start.getTime()) / 86400000) + 1;
}

export function buildTripPlan(
  input: PlannerInput,
  selectedDestinations: readonly Destination[],
  options: BuildTripPlanOptions = {}
): PlannerResult {
  const tripDays = calculateTripDays(input.startDate, input.endDate);
  if (tripDays < 1) throw new Error("Choose a valid start and end date.");
  if (selectedDestinations.length === 0) throw new Error("Select at least one destination.");
  if (selectedDestinations.length > tripDays) {
    throw new Error("There must be at least one day for every selected destination.");
  }

  const overrides = options.destinationDayOverrides ?? {};
  const unknownOverride = Object.keys(overrides).find(
    (slug) => !selectedDestinations.some((destination) => destination.slug === slug)
  );
  if (unknownOverride) throw new Error(`The day override refers to an inactive destination: ${unknownOverride}.`);

  const fixedTotal = selectedDestinations.reduce((sum, destination) => {
    const value = overrides[destination.slug];
    if (value === undefined) return sum;
    if (!Number.isInteger(value) || value < 1) {
      throw new Error(`${destination.name} must have at least one whole day.`);
    }
    return sum + value;
  }, 0);

  const flexible = selectedDestinations.filter((destination) => overrides[destination.slug] === undefined);
  const remaining = tripDays - fixedTotal;
  if (remaining < flexible.length) {
    throw new Error("The requested destination days exceed the available trip length while preserving at least one day for every active destination.");
  }
  if (flexible.length === 0 && remaining !== 0) {
    throw new Error("All destination days are pinned, but their total does not match the trip length.");
  }

  const flexibleDays = new Map<string, number>();
  if (flexible.length > 0) {
    const weightTotal = flexible.reduce((sum, d) => sum + Math.max(1, d.recommendedDays), 0);
    const base = flexible.map((d) => {
      const exact = (remaining * Math.max(1, d.recommendedDays)) / weightTotal;
      return { slug: d.slug, days: Math.max(1, Math.floor(exact)), fraction: exact - Math.floor(exact) };
    });
    let allocated = base.reduce((sum, item) => sum + item.days, 0);
    const ranked = [...base].sort((a, b) => b.fraction - a.fraction);
    let cursor = 0;
    while (allocated < remaining) {
      ranked[cursor % ranked.length].days += 1;
      allocated += 1;
      cursor += 1;
    }
    while (allocated > remaining) {
      const candidate = [...ranked].reverse().find((item) => item.days > 1);
      if (!candidate) throw new Error("Unable to fit destination days into this trip.");
      candidate.days -= 1;
      allocated -= 1;
    }
    for (const item of base) flexibleDays.set(item.slug, item.days);
  }

  const warnings: string[] = [];
  let day = 1;
  const stops = selectedDestinations.map((destination) => {
    const days = overrides[destination.slug] ?? flexibleDays.get(destination.slug) ?? 1;
    const stop = { slug: destination.slug, name: destination.name, days, startDay: day, endDay: day + days - 1 };
    day += days;
    return stop;
  });

  if (input.pace === "fast") warnings.push("Fast-paced trips may involve frequent transfers. Check local travel times before booking.");
  if (input.budgetStyle === "budget") warnings.push("Prices vary by season and availability; confirm transport and accommodation costs.");
  return { tripDays, stops, warnings, totalAllocatedDays: stops.reduce((sum, stop) => sum + stop.days, 0) };
}

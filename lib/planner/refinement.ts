import type {
  Destination, PlannerConversationSnapshot, PlannerInput, PlannerRefinementState,
  RefinementOperation, RefinementProposal
} from "@/lib/planner/types";
import { buildTripPlan } from "@/lib/planner/engine";

export function createEmptyPlannerRefinement(): PlannerRefinementState {
  return { excludedDestinationSlugs: [], destinationDayOverrides: {} };
}

export function filterDestinationsForRefinement(
  all: readonly Destination[], state: PlannerRefinementState
): Destination[] {
  return all.filter((destination) => !state.excludedDestinationSlugs.includes(destination.slug));
}

export function excludeDestinationFromPlanner(state: PlannerRefinementState, slug: string): PlannerRefinementState {
  return {
    ...state,
    excludedDestinationSlugs: [...new Set([...state.excludedDestinationSlugs, slug])],
    destinationDayOverrides: Object.fromEntries(
      Object.entries(state.destinationDayOverrides).filter(([key]) => key !== slug)
    )
  };
}

export function restoreDestinationToPlanner(state: PlannerRefinementState, slug: string): PlannerRefinementState {
  return { ...state, excludedDestinationSlugs: state.excludedDestinationSlugs.filter((item) => item !== slug) };
}

export function createPlannerConversationSnapshot(
  input: PlannerInput,
  allDestinations: readonly Destination[],
  refinement: PlannerRefinementState,
  currentDays: Record<string, number>
): PlannerConversationSnapshot {
  const active = filterDestinationsForRefinement(allDestinations, refinement);
  return {
    ...input,
    activeDestinationSlugs: active.map((d) => d.slug),
    excludedDestinationSlugs: [...refinement.excludedDestinationSlugs],
    destinationDays: { ...currentDays },
    destinationDayOverrides: { ...refinement.destinationDayOverrides }
  };
}

export function validateRefinementOperations(
  operations: RefinementOperation[],
  snapshot: PlannerConversationSnapshot,
  allDestinations: readonly Destination[]
): RefinementProposal {
  const accepted: RefinementOperation[] = [];
  const unsupportedRequests: string[] = [];
  const active = new Set(snapshot.activeDestinationSlugs);
  const dayOverrides = { ...snapshot.destinationDayOverrides };
  for (const operation of operations) {
    if (operation.type === "exclude_destination") {
      if (!active.has(operation.slug)) unsupportedRequests.push(`Cannot exclude ${operation.slug}: it is not active.`);
      else if (active.size <= 1) unsupportedRequests.push("At least one destination must remain in the itinerary.");
      else { accepted.push(operation); active.delete(operation.slug); delete dayOverrides[operation.slug]; }
    } else if (operation.type === "restore_destination") {
      if (!allDestinations.some((d) => d.slug === operation.slug)) unsupportedRequests.push(`Unknown destination: ${operation.slug}.`);
      else { accepted.push(operation); active.add(operation.slug); }
    } else if (operation.type === "set_destination_days") {
      if (!active.has(operation.slug)) unsupportedRequests.push(`Cannot set days for an inactive destination: ${operation.slug}.`);
      else if (!Number.isInteger(operation.days) || operation.days < 1) unsupportedRequests.push("Destination day targets must be positive whole numbers.");
      else { accepted.push(operation); dayOverrides[operation.slug] = operation.days; }
    } else {
      accepted.push(operation);
    }
  }

  const activeDestinations = allDestinations.filter((d) => active.has(d.slug));
  const testInput: PlannerInput = { ...snapshot };
  try {
    buildTripPlan(testInput, activeDestinations, { destinationDayOverrides: dayOverrides });
  } catch (error) {
    unsupportedRequests.push(error instanceof Error ? error.message : "The proposed day allocation is invalid.");
  }

  const canApply = accepted.length > 0 && unsupportedRequests.length === 0;
  return {
    operations: canApply ? accepted : [],
    summary: accepted.length ? `${accepted.length} proposed change(s) ready to review.` : "No changes can be applied.",
    unsupportedRequests,
    clarificationQuestion: unsupportedRequests.length ? "That request cannot be applied as written. Adjust the requested days or trip dates and try again." : null,
    canApply
  };
}

export function applyRefinementOperations(
  input: PlannerInput,
  state: PlannerRefinementState,
  operations: RefinementOperation[]
): { input: PlannerInput; state: PlannerRefinementState } {
  let nextInput = { ...input, interests: [...input.interests] };
  let nextState = { ...state, excludedDestinationSlugs: [...state.excludedDestinationSlugs], destinationDayOverrides: { ...state.destinationDayOverrides } };
  for (const operation of operations) {
    switch (operation.type) {
      case "exclude_destination": nextState = excludeDestinationFromPlanner(nextState, operation.slug); break;
      case "restore_destination": nextState = restoreDestinationToPlanner(nextState, operation.slug); break;
      case "set_budget": nextInput.budgetStyle = operation.value; break;
      case "set_pace": nextInput.pace = operation.value; break;
      case "add_interests": nextInput.interests = [...new Set([...nextInput.interests, ...operation.values])]; break;
      case "remove_interests": nextInput.interests = nextInput.interests.filter((item) => !operation.values.includes(item)); break;
      case "set_destination_days": nextState.destinationDayOverrides[operation.slug] = operation.days; break;
    }
  }
  return { input: nextInput, state: nextState };
}

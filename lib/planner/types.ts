export type TravellerType = "solo" | "couple" | "family" | "friends";
export type TravelPace = "relaxed" | "slow" | "balanced" | "fast";
export type BudgetStyle = "budget" | "mid-range" | "luxury";
export type TravelInterest =
  | "culture" | "nature" | "food" | "wildlife" | "beaches"
  | "photography" | "adventure" | "wellness" | "history";

export type Destination = {
  slug: string;
  name: string;
  region: string;
  category: string[];
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  recommendedDays: number;
  bestMonths: string[];
  latitude: number;
  longitude: number;
};

export type PlannerInput = {
  startDate: string;
  endDate: string;
  travellerType: TravellerType;
  travellers: number;
  pace: TravelPace;
  budgetStyle: BudgetStyle;
  interests: TravelInterest[];
};

export type ItineraryStop = {
  slug: string;
  name: string;
  days: number;
  startDay: number;
  endDay: number;
};

export type PlannerResult = {
  tripDays: number;
  stops: ItineraryStop[];
  warnings: string[];
  totalAllocatedDays: number;
};

export type BuildTripPlanOptions = {
  destinationDayOverrides?: Record<string, number>;
};

export type RefinementOperation =
  | { type: "exclude_destination"; slug: string }
  | { type: "restore_destination"; slug: string }
  | { type: "set_budget"; value: BudgetStyle }
  | { type: "set_pace"; value: TravelPace }
  | { type: "add_interests"; values: TravelInterest[] }
  | { type: "remove_interests"; values: TravelInterest[] }
  | { type: "set_destination_days"; slug: string; days: number };

export type PlannerRefinementOperation = RefinementOperation;

export type PlannerRefinementState = {
  excludedDestinationSlugs: string[];
  destinationDayOverrides: Record<string, number>;
};

export type PlannerConversationSnapshot = PlannerInput & {
  activeDestinationSlugs: string[];
  excludedDestinationSlugs: string[];
  destinationDays: Record<string, number>;
  destinationDayOverrides: Record<string, number>;
};

export type RefinementProposal = {
  operations: RefinementOperation[];
  summary: string;
  unsupportedRequests: string[];
  clarificationQuestion: string | null;
  canApply: boolean;
};

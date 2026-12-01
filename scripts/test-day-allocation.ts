import assert from "node:assert/strict";
import { destinations } from "../lib/destinations";
import { buildTripPlan } from "../lib/planner/engine";
import type { PlannerInput } from "../lib/planner/types";

const input: PlannerInput = {
  startDate: "2027-01-10", endDate: "2027-01-21",
  travellerType: "couple", travellers: 2, pace: "slow",
  budgetStyle: "mid-range", interests: ["culture", "nature"]
};
const selected = destinations.filter((d) => ["sigiriya", "ella", "galle-fort", "yala-national-park"].includes(d.slug));

const baseline = buildTripPlan(input, selected);
assert.equal(baseline.totalAllocatedDays, 12);
console.log("TEST 1 baseline total: PASS");

const ella = buildTripPlan(input, selected, { destinationDayOverrides: { ella: 4 } });
assert.equal(ella.stops.find((s) => s.slug === "ella")?.days, 4);
assert.equal(ella.totalAllocatedDays, 12);
console.log("TEST 2 exact Ella target: PASS");

assert.throws(() => buildTripPlan(input, selected, { destinationDayOverrides: { ella: 11 } }));
console.log("TEST 3 impossible overrides: PASS");

const pinned = buildTripPlan(input, selected, { destinationDayOverrides: {
  sigiriya: 3, ella: 3, "galle-fort": 3, "yala-national-park": 3
}});
assert.equal(pinned.totalAllocatedDays, 12);
console.log("TEST 4 fully pinned exact: PASS");

assert.throws(() => buildTripPlan(input, selected, { destinationDayOverrides: {
  sigiriya: 2, ella: 2, "galle-fort": 2, "yala-national-park": 2
}}));
console.log("TEST 5 fully pinned mismatch: PASS");
console.log("ALL DAY ALLOCATION TESTS PASSED.");

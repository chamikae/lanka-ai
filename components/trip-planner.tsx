"use client";

import { useMemo, useState } from "react";
import { destinations } from "@/lib/destinations";
import { buildTripPlan } from "@/lib/planner/engine";
import {
  applyRefinementOperations, createEmptyPlannerRefinement,
  createPlannerConversationSnapshot, filterDestinationsForRefinement
} from "@/lib/planner/refinement";
import type {
  BudgetStyle, PlannerInput, PlannerRefinementState, RefinementProposal,
  TravelInterest, TravelPace, TravellerType
} from "@/lib/planner/types";

const interests: TravelInterest[] = ["culture", "nature", "food", "wildlife", "beaches", "photography", "adventure", "wellness", "history"];

export function TripPlanner() {
  const [input, setInput] = useState<PlannerInput>({
    startDate: "2027-01-10", endDate: "2027-01-21", travellerType: "couple",
    travellers: 2, pace: "slow", budgetStyle: "mid-range",
    interests: ["culture", "nature", "beaches"]
  });
  const [selected, setSelected] = useState<string[]>(["sigiriya", "ella", "galle-fort"]);
  const [refinement, setRefinement] = useState<PlannerRefinementState>(createEmptyPlannerRefinement());
  const [message, setMessage] = useState("");
  const [proposal, setProposal] = useState<RefinementProposal | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const activeDestinations = useMemo(
    () => filterDestinationsForRefinement(destinations.filter((d) => selected.includes(d.slug)), refinement),
    [selected, refinement]
  );
  const plan = useMemo(() => {
    try {
      if (!activeDestinations.length) return null;
      return buildTripPlan(input, activeDestinations, { destinationDayOverrides: refinement.destinationDayOverrides });
    } catch { return null; }
  }, [input, activeDestinations, refinement.destinationDayOverrides]);

  function update<K extends keyof PlannerInput>(key: K, value: PlannerInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
    setProposal(null);
  }

  function toggleDestination(slug: string) {
    setSelected((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
    setRefinement((current) => ({
      ...current,
      excludedDestinationSlugs: current.excludedDestinationSlugs.filter((item) => item !== slug),
      destinationDayOverrides: Object.fromEntries(Object.entries(current.destinationDayOverrides).filter(([key]) => key !== slug))
    }));
    setProposal(null);
  }

  async function askConcierge() {
    setError(""); setProposal(null);
    if (!message.trim()) return;
    if (!plan) { setError("Please choose valid dates and destinations before refining your trip."); return; }
    setBusy(true);
    try {
      const snapshot = createPlannerConversationSnapshot(
        input, destinations.filter((d) => selected.includes(d.slug)), refinement,
        Object.fromEntries(plan.stops.map((stop) => [stop.slug, stop.days]))
      );
      const response = await fetch("/api/ai/travel-refine", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, snapshot })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The concierge could not process that request.");
      setProposal(data.proposal);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setBusy(false); }
  }

  function applyProposal() {
    if (!proposal?.canApply) return;
    const result = applyRefinementOperations(input, refinement, proposal.operations);
    setInput(result.input);
    setRefinement(result.state);
    setProposal(null);
    setMessage("");
  }

  return (
    <div className="planner-layout">
      <section className="planner-main">
        <div className="section-heading"><span className="eyebrow">BUILD YOUR JOURNEY</span><h2>Your trip, your rules.</h2><p>Set the essentials, choose your places, then refine the plan in plain English.</p></div>
        <div className="form-card">
          <div className="form-grid">
            <label>Start date<input type="date" value={input.startDate} onChange={(e) => update("startDate", e.target.value)} /></label>
            <label>End date<input type="date" value={input.endDate} min={input.startDate} onChange={(e) => update("endDate", e.target.value)} /></label>
            <label>Travellers<select value={input.travellerType} onChange={(e) => update("travellerType", e.target.value as TravellerType)}><option value="solo">Solo</option><option value="couple">Couple</option><option value="family">Family</option><option value="friends">Friends</option></select></label>
            <label>Number of people<input type="number" min="1" max="20" value={input.travellers} onChange={(e) => update("travellers", Math.max(1, Number(e.target.value)))} /></label>
            <label>Travel pace<select value={input.pace} onChange={(e) => update("pace", e.target.value as TravelPace)}><option value="relaxed">Relaxed</option><option value="slow">Slow</option><option value="balanced">Balanced</option><option value="fast">Fast</option></select></label>
            <label>Budget<select value={input.budgetStyle} onChange={(e) => update("budgetStyle", e.target.value as BudgetStyle)}><option value="budget">Budget</option><option value="mid-range">Mid-range</option><option value="luxury">Luxury</option></select></label>
          </div>
          <div className="field-block"><strong>What are you into?</strong><div className="chip-list">{interests.map((interest) => <button type="button" key={interest} className={`chip ${input.interests.includes(interest) ? "selected" : ""}`} onClick={() => update("interests", input.interests.includes(interest) ? input.interests.filter((v) => v !== interest) : [...input.interests, interest])}>{interest}</button>)}</div></div>
          <div className="field-block"><strong>Choose destinations</strong><div className="destination-options">{destinations.map((destination) => <label className="destination-option" key={destination.slug}><input type="checkbox" checked={selected.includes(destination.slug)} onChange={() => toggleDestination(destination.slug)} /><span>{destination.name}</span></label>)}</div></div>
        </div>

        <section className="itinerary-card">
          <div className="itinerary-title"><div><span className="eyebrow">YOUR DRAFT ITINERARY</span><h3>Day-by-day allocation</h3></div><span className="day-count">{plan ? `${plan.tripDays} days` : "Check dates"}</span></div>
          {!plan ? <p className="muted">Select valid dates and at least one destination. Each destination needs at least one day.</p> : <>
            {plan.stops.map((stop) => <div className="stop-row" key={stop.slug}><div className="stop-day">DAYS {stop.startDay}{stop.endDay !== stop.startDay ? `–${stop.endDay}` : ""}</div><div className="stop-name"><strong>{stop.name}</strong><small>{stop.days} {stop.days === 1 ? "day" : "days"}</small></div><div className="day-adjust"><button type="button" aria-label={`Remove one day from ${stop.name}`} onClick={() => setRefinement((s) => ({ ...s, destinationDayOverrides: { ...s.destinationDayOverrides, [stop.slug]: Math.max(1, stop.days - 1) } }))}>−</button><button type="button" aria-label={`Add one day to ${stop.name}`} onClick={() => setRefinement((s) => ({ ...s, destinationDayOverrides: { ...s.destinationDayOverrides, [stop.slug]: stop.days + 1 } }))}>+</button></div></div>)}
            {plan.warnings.map((warning) => <p className="notice" key={warning}>{warning}</p>)}
          </>}
        </section>
      </section>

      <aside className="concierge-card">
        <div className="concierge-icon">✦</div><span className="eyebrow">LANKA.AI CONCIERGE</span><h2>Talk to your trip.</h2><p>Ask for changes naturally. Try “Remove Yala and add more beaches” or “Give Ella another day”.</p>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me what you'd like to change..." rows={5} />
        <button className="button button-primary full" type="button" disabled={busy || !message.trim()} onClick={askConcierge}>{busy ? "Thinking..." : "Suggest changes ↗"}</button>
        {error && <p className="error-text">{error}</p>}
        {proposal && <div className="proposal-box"><strong>Suggested update</strong><p>{proposal.summary}</p>{proposal.operations.map((op, i) => <div className="proposal-operation" key={`${op.type}-${i}`}>{op.type.replaceAll("_", " ")} {("slug" in op) ? `· ${op.slug}` : ""} {("days" in op) ? `· ${op.days} days` : ""} {("value" in op) ? `· ${op.value}` : ""}</div>)}{proposal.unsupportedRequests.map((item) => <p className="error-text" key={item}>{item}</p>)}{proposal.canApply && <button type="button" className="button button-primary full" onClick={applyProposal}>Apply changes</button>}{proposal.clarificationQuestion && <small>{proposal.clarificationQuestion}</small>}</div>}
        <div className="concierge-foot">AI suggestions are proposals. Review changes before applying them.</div>
      </aside>
    </div>
  );
}

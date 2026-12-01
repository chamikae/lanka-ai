import { TripPlanner } from "@/components/trip-planner";

export default function PlannerPage() {
  return <main className="page-shell wrap">
    <div className="page-intro planner-intro"><span className="eyebrow">A JOURNEY THAT FITS YOU</span><h1>Plan your <em>trip.</em></h1><p>Start with the details you know. Change everything else as you go.</p></div>
    <TripPlanner />
  </main>;
}

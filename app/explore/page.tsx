import { destinations } from "@/lib/destinations";
import { DestinationCard } from "@/components/destination-card";

export default function ExplorePage() {
  return <main className="page-shell wrap"><div className="page-intro"><span className="eyebrow">THE PEARL OF THE INDIAN OCEAN</span><h1>Explore <em>Sri Lanka.</em></h1><p>Ancient cities, highland trails, wildlife and slow coastal days. Start with a place that speaks to you.</p></div><div className="destination-grid explore-grid">{destinations.map((destination) => <DestinationCard key={destination.slug} destination={destination} />)}</div></main>;
}

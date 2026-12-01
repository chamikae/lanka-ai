import Link from "next/link";
import type { Destination } from "@/lib/planner/types";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link href={`/explore/${destination.slug}`} className="destination-card">
      <div className="destination-image" style={{ backgroundImage: `url("${destination.image}")` }}>
        <span className="image-region">{destination.region}</span>
      </div>
      <div className="destination-copy">
        <div className="eyebrow">{destination.category.slice(0, 2).join(" · ")}</div>
        <h3>{destination.name}</h3>
        <p>{destination.summary}</p>
        <span className="text-link">Discover destination ↗</span>
      </div>
    </Link>
  );
}

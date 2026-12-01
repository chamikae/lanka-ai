import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, getDestination } from "@/lib/destinations";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();
  return <main className="destination-detail">
    <div className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(12,32,27,.76),rgba(12,32,27,.12)),url("${destination.image}")` }}><div className="wrap detail-hero-content"><span className="eyebrow light">{destination.region}</span><h1>{destination.name}</h1><p>{destination.summary}</p><Link className="button button-light" href="/planner">Add to my trip ↗</Link></div></div>
    <div className="wrap detail-body"><div><span className="eyebrow">GET TO KNOW THE PLACE</span><h2>A little more <em>closer.</em></h2><p>{destination.description}</p><h3>Highlights</h3><ul className="highlight-list">{destination.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div><aside className="detail-facts"><span className="eyebrow">TRIP NOTES</span><strong>{destination.recommendedDays} days</strong><small>Suggested stay</small><hr /><strong>{destination.bestMonths.join(" · ")}</strong><small>Generally favourable months — check local conditions</small><hr /><Link className="text-link" href="/explore">← Back to explore</Link></aside></div>
  </main>;
}

import Link from "next/link";
import { destinations } from "@/lib/destinations";
import { DestinationCard } from "@/components/destination-card";

export default function HomePage() {
  return <main>
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="eyebrow light">THE ISLAND OF A THOUSAND STORIES</span>
        <h1>Your Sri Lanka.<br /><em>Your way.</em></h1>
        <p>Find the places that move you. Build a journey that feels like yours, with a little intelligence along the way.</p>
        <div className="hero-actions"><Link className="button button-light" href="/planner">Plan my journey ↗</Link><Link className="button button-ghost" href="/explore">Explore the island</Link></div>
        <div className="hero-note"><span>8 CURATED DESTINATIONS</span><span>·</span><span>AI-ASSISTED PLANNING</span><span>·</span><span>MADE FOR YOUR PACE</span></div>
      </div>
      <div className="hero-caption">01 / SRI LANKA</div>
    </section>
    <section className="intro-section wrap">
      <div><span className="eyebrow">A DIFFERENT WAY TO DISCOVER</span><h2>Not just a route.<br /><em>A feeling.</em></h2></div>
      <p>From misty tea hills to warm southern shores, let your interests shape the journey. LANKA.AI helps you turn a rough idea into a thoughtful itinerary you can keep refining.</p>
    </section>
    <section className="destinations-section wrap">
      <div className="section-heading split"><div><span className="eyebrow">FIND YOUR SOMEWHERE</span><h2>Places worth<br />slowing down for.</h2></div><Link className="text-link" href="/explore">All destinations ↗</Link></div>
      <div className="destination-grid">{destinations.slice(0, 4).map((destination) => <DestinationCard key={destination.slug} destination={destination} />)}</div>
    </section>
    <section className="planner-banner"><div className="wrap planner-banner-inner"><div><span className="eyebrow light">YOUR NEXT CHAPTER STARTS HERE</span><h2>Have a place in mind?<br /><em>Let's make a plan.</em></h2></div><Link className="button button-light" href="/planner">Build your trip ↗</Link></div></section>
  </main>;
}

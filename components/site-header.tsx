import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/"><span className="brand-mark">✦</span><span>LANKA<span className="brand-dot">.</span>AI<small>YOUR ISLAND, YOUR WAY</small></span></Link>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/explore">Explore</Link>
        <Link href="/planner">Plan your trip</Link>
      </nav>
      <Link className="header-cta" href="/planner">Start planning <span>↗</span></Link>
    </header>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "LANKA.AI — Your Sri Lanka, Your Way",
  description: "Discover Sri Lanka and build a trip that moves at your pace with LANKA.AI."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<footer className="site-footer"><span>✦ LANKA.AI</span><span>Thoughtful journeys across Sri Lanka.</span><span>© {new Date().getFullYear()} LANKA.AI</span></footer></body></html>;
}

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getMarketUrl, getMarketBySlug, getMarketplaceUrl } from "@/lib/markets"

export function SiteFooter({ marketSlug = "kenya" }: { marketSlug?: string }) {
  const market = getMarketBySlug(marketSlug)
  const homeHref = market && market.slug !== "kenya" ? getMarketUrl(market) : "/"
  const servicesHref = market && market.slug !== "kenya" ? `/markets/${market.slug}/services` : "/services"
  const marketplaceHref = market ? getMarketplaceUrl(market) : "/marketplace"

  return (
    <footer className="site-footer">
      <Link href={homeHref} className="brand-lockup" aria-label="The Showbiz International home">
        <span className="brand-mark">S<span>.</span></span>
        <span className="brand-name">THE SHOWBIZ <b>INTERNATIONAL</b></span>
      </Link>
      <p>For every reason to celebrate.</p>
      <nav aria-label="Footer navigation">
        <Link href={marketplaceHref}>Marketplace</Link>
        <Link href={servicesHref}>Explore services</Link>
        <Link href={market?.code === "KE" ? "/ai-planner" : "/contact"}>
          {market?.code === "KE" ? "AI event planner" : "Talk to a planner"}
        </Link>
        <Link href="/contact">Contact <ArrowUpRight size={13} /></Link>
      </nav>
      <span>© {new Date().getFullYear()} THE SHOWBIZ INTERNATIONAL</span>
    </footer>
  )
}

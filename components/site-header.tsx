"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"
import { servicePages, getServiceUrl } from "@/lib/service-catalog"
import { getMarketBySlug, getMarketUrl, getMarketplaceUrl, markets } from "@/lib/markets"
import { usePathname } from "next/navigation"

export function SiteHeader({ actions, marketSlug: requestedMarketSlug }: { actions?: ReactNode; marketSlug?: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const pathMarketSlug = pathname.match(/^\/markets\/([^/]+)/)?.[1]
  const activeMarket = getMarketBySlug(requestedMarketSlug ?? pathMarketSlug ?? "kenya") ?? markets[0]
  const homeHref = activeMarket.slug === "kenya" ? "/" : getMarketUrl(activeMarket)
  const plannerHref = activeMarket.slug === "kenya" ? "/ai-planner" : "/contact"

  function closeMenu() {
    setMobileMenuOpen(false)
  }

  return (
    <header className="site-header">
      <Link href={homeHref} className="brand-lockup" aria-label={`The Showbiz International home in ${activeMarket.name}`} onClick={closeMenu}>
        <span className="brand-mark">S<span>.</span></span>
        <span className="brand-name">THE SHOWBIZ <b>INTERNATIONAL</b></span>
      </Link>
      <nav className={`desktop-nav ${mobileMenuOpen ? "mobile-nav-open" : ""}`} aria-label="Main navigation">
        <Link href={homeHref} onClick={closeMenu}>Home</Link>
        <Link href={getMarketplaceUrl(activeMarket)} onClick={closeMenu}>Marketplace</Link>
        <details className="nav-dropdown">
          <summary>Services <ChevronDown size={14} aria-hidden="true" /></summary>
          <div className="service-menu">
            <Link href={activeMarket.slug === "kenya" ? "/services" : `/markets/${activeMarket.slug}/services`} className="service-menu-all" onClick={closeMenu}>
              All services <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            {servicePages.map((service) => (
              <Link key={service.slug} href={getServiceUrl(service.category, activeMarket.slug === "kenya" ? undefined : activeMarket.slug)} onClick={closeMenu}>
                {service.category}
              </Link>
            ))}
          </div>
        </details>
        <Link href={plannerHref} onClick={closeMenu}>{activeMarket.slug === "kenya" ? <>AI event planner <span className="nav-new">NEW</span></> : "Talk to a planner"}</Link>
        <Link href="/contact" onClick={closeMenu}>Contact</Link>
        <Link href="/provider-portal" onClick={closeMenu}>Join as a provider</Link>
        <details className="nav-dropdown market-dropdown">
          <summary>{activeMarket.name} <ChevronDown size={14} aria-hidden="true" /></summary>
          <div className="service-menu market-menu">
            {markets.map((market) => (
              <Link key={market.code} href={getMarketUrl(market)} onClick={closeMenu} aria-current={market.code === activeMarket.code ? "page" : undefined}>
                {market.name}{market.code === activeMarket.code ? " · Current" : ""}
              </Link>
            ))}
          </div>
        </details>
      </nav>
      <div className="header-actions">
        {actions}
        <Link href="/contact" className="header-cta">Plan your event <ArrowUpRight size={15} /></Link>
        <button
          className="mobile-toggle"
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

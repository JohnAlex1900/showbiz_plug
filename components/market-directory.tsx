"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, BadgeCheck, MapPin } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ServiceProviderListings } from "@/components/service-provider-listings"
import { useEventPackage } from "@/components/event-package-provider"
import { getServiceUrl, servicePages, type ServicePage } from "@/lib/service-catalog"
import type { Market } from "@/lib/markets"

function useMarketProviders(market: Market, service?: ServicePage) {
  const { catalog } = useEventPackage()
  return catalog.filter((provider) =>
    provider.countryCode === market.code &&
    (!service || provider.category === service.category),
  )
}

function MarketServiceCards({ market }: { market: Market }) {
  const providers = useMarketProviders(market)

  return (
    <div className="market-service-grid">
      {servicePages.map((service, index) => {
        const count = providers.filter((provider) => provider.category === service.category).length
        return (
          <Link
            className="market-service-card"
            href={getServiceUrl(service.category, market.slug)}
            key={service.slug}
          >
            <div className="market-service-image">
              <Image
                src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=800&q=80`}
                alt={service.imageAlt}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="market-service-copy">
              <span>{service.eyebrow}</span>
              <h3>{service.category}</h3>
              <p>{service.summary}</p>
              <b>{count ? `${count} local ${count === 1 ? "provider" : "providers"}` : "Explore service"} <ArrowUpRight size={14} /></b>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export function MarketLanding({ market }: { market: Market }) {
  const providers = useMarketProviders(market)

  return (
    <main className="site-pages">
      <SiteHeader marketSlug={market.slug} />
      <section className="market-hero">
        <div className="site-page-kicker"><span /> THE SHOWBIZ INTERNATIONAL · {market.name.toUpperCase()}</div>
        <h1>{market.headline}</h1>
        <p>{market.description} Start with a service category, then explore the local crew and what they offer.</p>
        <div className="market-hero-facts">
          <span><MapPin size={15} /> {market.hub} & beyond</span>
          <span><BadgeCheck size={15} /> Prices shown in {market.currency}</span>
        </div>
      </section>
      <section className="market-directory-section" id="market-services">
        <div className="site-section-heading">
          <span className="site-page-kicker">EXPLORE {market.name.toUpperCase()}</span>
          <h2>What are you planning?</h2>
          <p>Explore services available in {market.name} and find the team that suits your event.</p>
        </div>
        {providers.length === 0 && (
          <div className="market-empty-notice">
            <div><BadgeCheck size={19} /></div>
            <p><b>Local listings are being built.</b> There are no providers listed in {market.name} yet. Explore a service or <Link href="/provider-portal">join the provider network</Link>.</p>
          </div>
        )}
        <MarketServiceCards market={market} />
      </section>
      <SiteFooter marketSlug={market.slug} />
    </main>
  )
}

export function MarketServicesPage({ market }: { market: Market }) {
  const providers = useMarketProviders(market)
  return (
    <main className="site-pages">
      <SiteHeader marketSlug={market.slug} />
      <section className="market-page-intro">
        <Link href={`/markets/${market.slug}`} className="site-back-link"><ArrowLeft size={14} /> {market.name} marketplace</Link>
        <div className="site-page-kicker"><span /> {market.name.toUpperCase()} SERVICES</div>
        <h1>Your event, your local crew.</h1>
        <p>Choose a category to see what’s available and what to include in your brief.</p>
        {providers.length === 0 && <div className="market-empty-notice"><div><BadgeCheck size={19} /></div><p><b>We’re growing the {market.name} lineup.</b> No local provider profiles have been published yet.</p></div>}
      </section>
      <section className="market-directory-section market-services-list">
        <MarketServiceCards market={market} />
      </section>
      <SiteFooter marketSlug={market.slug} />
    </main>
  )
}

export function MarketServicePage({ market, service }: { market: Market; service: ServicePage }) {
  return (
    <main className="site-pages">
      <SiteHeader marketSlug={market.slug} />
      <section className="market-detail-page">
        <Link href={`/markets/${market.slug}/services`} className="site-back-link"><ArrowLeft size={14} /> All {market.name} services</Link>
        <div className="market-detail-hero">
          <div>
            <div className="site-page-kicker"><span /> {market.name.toUpperCase()} · {service.eyebrow}</div>
            <h1>{service.title}</h1>
            <p>{service.summary}</p>
            <p className="market-detail-description">{service.description}</p>
            <span className="market-currency-note">Local provider rates are shown in {market.currency}.</span>
          </div>
          <div className="market-detail-image">
            <Image
              src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=1200&q=85`}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
        </div>
        <div className="market-detail-body">
          <ServiceProviderListings market={market} service={service} />
          <div className="market-detail-guidance">
            <span className="site-page-kicker">MAKE A GREAT ENQUIRY</span>
            <ul>{service.planningTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
          </div>
        </div>
      </section>
      <SiteFooter marketSlug={market.slug} />
    </main>
  )
}

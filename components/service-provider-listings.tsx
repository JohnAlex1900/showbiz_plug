"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Check, MapPin, Plus, Star } from "lucide-react"
import { useEventPackage } from "@/components/event-package-provider"
import type { ServicePage } from "@/lib/service-catalog"
import { formatMarketPrice, markets, type Market } from "@/lib/markets"

export function ServiceProviderListings({ market, service }: { market: Market; service: ServicePage }) {
  const { catalog, items, addProviders, removeProvider } = useEventPackage()
  const providers = catalog.filter(
    (provider) => provider.countryCode === market.code && provider.category === service.category,
  )
  const packageHref = `/marketplace?market=${market.code}&cart=1`

  return (
    <section className="service-provider-section" id="service-providers" aria-labelledby="service-providers-title">
      <div className="service-provider-heading">
        <div>
          <span className="site-page-kicker">LOCAL {service.category.toUpperCase()}</span>
          <h2 id="service-providers-title">Meet your event crew.</h2>
          <p>Compare local profiles, specialties and starting rates. Add a provider to your event package to keep planning in one place.</p>
        </div>
        {items.length > 0 && (
          <Link className="service-package-link" href={packageHref}>
            Review package ({items.length}) <ArrowRight size={15} />
          </Link>
        )}
      </div>
      <nav className="service-provider-market-nav" aria-label="Choose provider market">
        <span>View listings in</span>
        {markets.map((option) => (
          <Link
            href={option.code === "KE" ? `/services/${service.slug}` : `/markets/${option.slug}/services/${service.slug}`}
            aria-current={option.code === market.code ? "page" : undefined}
            className={option.code === market.code ? "active" : ""}
            key={option.code}
          >
            {option.name}
          </Link>
        ))}
      </nav>

      {providers.length > 0 ? (
        <div className="service-provider-grid">
          {providers.map((provider) => {
            const inPackage = items.some((item) => item.id === provider.id)
            return (
              <article className="service-provider-card" key={provider.id}>
                <div className="service-provider-image">
                  <Image
                    src={`https://images.unsplash.com/${provider.image}?auto=format&fit=crop&w=800&q=85`}
                    alt={`${provider.category} service by ${provider.name}`}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                  />
                  <span className={`service-availability ${provider.available ? "available" : "limited"}`}>
                    <i /> {provider.available ? "Available" : "Limited dates"}
                  </span>
                </div>
                <div className="service-provider-copy">
                  <div className="service-provider-title">
                    <div>
                      <span>{provider.category}</span>
                      <h3>{provider.name}</h3>
                    </div>
                    <div className="service-provider-rating" aria-label={`${provider.rating} out of 5 from ${provider.reviews} reviews`}>
                      <Star size={15} fill="currentColor" />
                      <b>{provider.rating.toFixed(1)}</b>
                      <small>({provider.reviews})</small>
                    </div>
                  </div>
                  <p className="service-provider-location"><MapPin size={15} />{provider.location}</p>
                  <p className="service-provider-bio">{provider.bio}</p>
                  <div className="service-provider-tags">
                    {provider.tags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  {provider.verified && <span className="service-provider-verified"><BadgeCheck size={15} /> Verified profile</span>}
                  <div className="service-provider-footer">
                    <div>
                      <span>STARTING RATE</span>
                      <strong>{formatMarketPrice(provider.price, provider.countryCode)} <small>/ {provider.unit}</small></strong>
                    </div>
                    <button
                      className={`service-provider-add${inPackage ? " added" : ""}`}
                      type="button"
                      onClick={() => inPackage ? removeProvider(provider.id) : addProviders([provider])}
                      aria-label={inPackage ? `Remove ${provider.name} from event package` : `Add ${provider.name} to event package`}
                    >
                      {inPackage ? <Check size={17} /> : <Plus size={17} />}
                      {inPackage ? "Added" : "Add"}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="service-provider-empty">
          <div className="service-provider-empty-mark"><MapPin size={22} /></div>
          <div>
            <h3>No local providers listed yet</h3>
            <p>We’re building the {market.name} lineup for {service.category}. If you offer this service, create a profile to be among the first providers listed.</p>
          </div>
          <Link className="site-primary-link" href="/provider-portal">Join as a provider <ArrowRight size={15} /></Link>
        </div>
      )}
    </section>
  )
}

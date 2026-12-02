import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, MapPin, Sparkles, Users } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { markets } from "@/lib/markets"
import { servicePages } from "@/lib/service-catalog"

export function HomePage() {
  return (
    <main className="site-pages home-overview">
      <SiteHeader />
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="site-page-kicker"><span /> THE PEOPLE BEHIND GREAT EVENTS</span>
          <h1>Make room for<br /><em>the moment.</em></h1>
          <p>Find the event professionals, services and local know-how to bring your idea to life across East Africa.</p>
          <div className="home-hero-actions">
            <Link className="site-primary-link" href="/marketplace">Explore the marketplace <ArrowRight size={17} /></Link>
            <Link className="site-secondary-link" href="/services">Browse services</Link>
          </div>
          <div className="home-hero-note"><MapPin size={16} /> Kenya · Uganda · Tanzania</div>
        </div>
        <div className="home-hero-visual">
          <Image src="/showbiz-hero.png" alt="A live event brought together by a local professional crew" fill priority sizes="(max-width: 800px) 100vw, 50vw" />
          <div className="home-hero-image-shade" />
          <div className="home-hero-caption"><span>THE SHOWBIZ INTERNATIONAL</span><b>One crew. Every detail.</b></div>
          <span className="home-hero-index">01 — MADE FOR YOUR MOMENT</span>
        </div>
      </section>

      <section className="home-intro-strip" aria-label="How Showbiz helps">
        <div><Users size={20} /><span><b>Local professionals</b><small>Explore providers in their own market.</small></span></div>
        <div><CalendarCheck size={20} /><span><b>One clear plan</b><small>Find the services your event needs.</small></span></div>
        <div><BadgeCheck size={20} /><span><b>One easy enquiry</b><small>Bring your shortlist together.</small></span></div>
      </section>

      <section className="home-services-section">
        <div className="home-section-heading">
          <div><span className="site-page-kicker">START WITH WHAT YOU NEED</span><h2>Every part of your event,<br /><em>in the right hands.</em></h2></div>
          <Link className="home-text-link" href="/services">See all services <ArrowRight size={16} /></Link>
        </div>
        <div className="home-service-grid">
          {servicePages.map((service, index) => (
            <Link className="home-service-card" href={`/services/${service.slug}`} key={service.slug}>
              <div className="home-service-image">
                <Image
                  src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=800&q=82`}
                  alt={service.imageAlt}
                  fill
                  loading={index < 3 ? "eager" : "lazy"}
                  sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="home-service-copy">
                <span>{service.eyebrow}</span>
                <h3>{service.category}</h3>
                <p>{service.summary}</p>
                <b>Explore this service <ArrowUpRight size={15} /></b>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-markets-section">
        <div className="home-section-heading">
          <div><span className="site-page-kicker">BUILT FOR EAST AFRICA</span><h2>Start with your<br /><em>local market.</em></h2></div>
          <p>Choose your country to explore services, local provider listings and rates in the right currency.</p>
        </div>
        <div className="home-market-grid">
          {markets.map((market, index) => (
            <Link className="home-market-card" href={`/markets/${market.slug}`} key={market.code}>
              <span className="home-market-number">0{index + 1}</span>
              <MapPin size={20} />
              <span className="home-market-hub">CENTERED IN {market.hub.toUpperCase()}</span>
              <h3>{market.name}</h3>
              <p>{market.description}</p>
              <b>{market.currency} <ArrowRight size={15} /></b>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-how-section">
        <div className="home-section-heading">
          <div><span className="site-page-kicker">A SIMPLE WAY TO GET STARTED</span><h2>From idea to<br /><em>your event crew.</em></h2></div>
        </div>
        <div className="home-steps-grid">
          <article><span>01</span><h3>Explore your service</h3><p>Open a category to see local providers, their specialties and starting rates.</p></article>
          <article><span>02</span><h3>Build your shortlist</h3><p>Add the people you want to your event package and review them together.</p></article>
          <article><span>03</span><h3>Send one enquiry</h3><p>Share your event details so your chosen providers can follow up with a plan.</p></article>
        </div>
      </section>

      <section className="home-planner-band">
        <div className="home-planner-icon"><Sparkles size={22} /></div>
        <div><span className="site-page-kicker">NEED HELP GETTING STARTED?</span><h2>Let’s find your first step.</h2><p>Use the AI event planner for Kenya, or contact our team for help across the region.</p></div>
        <div className="home-planner-actions">
          <Link className="site-primary-link" href="/ai-planner">Kenya AI planner <ArrowUpRight size={16} /></Link>
          <Link className="site-secondary-link" href="/contact">Talk to our team</Link>
        </div>
      </section>

      <section className="home-provider-cta">
        <div><span className="site-page-kicker">FOR EVENT PROFESSIONALS</span><h2>Good at what you do?<br /><em>Get seen by the right clients.</em></h2></div>
        <Link className="site-secondary-link" href="/provider-portal">Join the provider network <ArrowRight size={16} /></Link>
      </section>
      <SiteFooter />
    </main>
  )
}

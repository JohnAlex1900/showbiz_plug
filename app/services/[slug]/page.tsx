import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, BadgeCheck, Check, CircleHelp, MapPin, Sparkles } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ServiceProviderListings } from "@/components/service-provider-listings"
import { getMarketByCode, markets } from "@/lib/markets"
import { getServiceBySlug, servicePages } from "@/lib/service-catalog"

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return { title: "Service not found | The Showbiz International" }
  return {
    title: `${service.category} | The Showbiz International`,
    description: service.summary,
  }
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const kenya = getMarketByCode("KE") ?? markets[0]

  return (
    <main className="site-pages">
      <SiteHeader marketSlug={kenya.slug} />
      <div className="service-detail-wrap">
        <Link href="/services" className="site-back-link"><ArrowLeft size={15} /> All services</Link>
        <section className="service-detail-hero">
          <div className="service-detail-copy">
            <div className="site-page-kicker"><span /> {service.eyebrow}</div>
            <h1>{service.title}</h1>
            <p className="service-detail-lede">{service.summary}</p>
            <p className="service-detail-description">{service.description}</p>
            <div className="service-detail-actions">
              <Link href="#service-providers" className="site-primary-link">Meet local {service.category} <ArrowRight size={16} /></Link>
              <Link href="/contact" className="site-secondary-link">Talk through your event</Link>
            </div>
            <div className="service-detail-proof"><BadgeCheck size={16} /> Compare real provider profiles, specialties and starting rates.</div>
          </div>
          <div className="service-detail-image">
            <Image
              src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=1400&q=90`}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <span>{service.category}</span>
          </div>
        </section>
        <ServiceProviderListings market={kenya} service={service} />
        <section className="service-detail-section">
          <div className="site-section-heading">
            <span className="site-page-kicker">WHAT YOU CAN BOOK</span>
            <h2>Build the right {service.category.toLowerCase()} setup.</h2>
            <p>Explore the parts of this service and use them to shape a clear brief for the provider you choose.</p>
          </div>
          <div className="service-offering-grid">
            {service.offerings.map((offering) => (
              <div className="service-offering" key={offering}><Check size={16} />{offering}</div>
            ))}
          </div>
        </section>
        <section className="service-planning-section">
          <div className="site-section-heading">
            <span className="site-page-kicker">A GOOD BRIEF MAKES A GOOD EVENT</span>
            <h2>What to share with providers.</h2>
          </div>
          <div className="service-planning-list">
            {service.planningTips.map((tip, index) => (
              <div key={tip}><span>0{index + 1}</span><p>{tip}</p></div>
            ))}
          </div>
        </section>
        <section className="service-detail-cta">
          <div className="service-detail-cta-icon"><CircleHelp size={20} /></div>
          <div><span className="site-page-kicker">NEED A HAND?</span><h2>Not sure what your event needs?</h2><p>Share your event type, guest count and budget with the Kenya AI planner to get a useful starting point.</p></div>
          <Link className="site-primary-link" href="/ai-planner"><Sparkles size={16} /> Open event planner</Link>
        </section>
        <div className="service-location-note"><MapPin size={15} /> Provider availability and services depend on your event location.</div>
      </div>
      <SiteFooter />
    </main>
  )
}

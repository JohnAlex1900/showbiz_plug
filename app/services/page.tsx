import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { servicePages, getServiceUrl } from "@/lib/service-catalog"

export const metadata: Metadata = {
  title: "Event Services | The Showbiz International",
  description: "Explore event production, hosts, transport, catering, music and more from The Showbiz International.",
}

export default function ServicesPage() {
  return (
    <main className="site-pages">
      <SiteHeader />
      <section className="services-hero">
        <div className="site-page-kicker"><span /> THE RIGHT PEOPLE, ALL IN ONE PLACE</div>
        <h1>Everything your event needs.<br /><em>One crew at a time.</em></h1>
        <p>Explore the services that bring an idea to life. Choose a category to see what’s included, what to plan for and how to find the right team.</p>
        <Link className="site-primary-link" href="/marketplace#services">Browse all providers <ArrowRight size={16} /></Link>
      </section>
      <section className="services-directory" aria-labelledby="services-title">
        <div className="site-section-heading">
          <span className="site-page-kicker">THE LINEUP</span>
          <h2 id="services-title">Find your event crew.</h2>
          <p>Start with one essential or bring the whole production together.</p>
        </div>
        <div className="service-page-grid">
          {servicePages.map((service, index) => (
            <Link className="service-page-card" href={getServiceUrl(service.category)} key={service.slug}>
              <div className="service-page-image">
                <Image
                  src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=900&q=85`}
                  alt={service.imageAlt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="service-page-card-copy">
                <span>{service.eyebrow}</span>
                <h3>{service.category}</h3>
                <p>{service.summary}</p>
                <b>Explore service <ArrowUpRight size={15} /></b>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="service-contact-band">
        <div><span className="site-page-kicker">NOT SURE WHERE TO START?</span><h2>Tell us the idea.<br /><em>We’ll help with the lineup.</em></h2></div>
        <Link className="site-primary-link" href="/ai-planner">Plan with AI <ArrowRight size={16} /></Link>
      </section>
      <SiteFooter />
    </main>
  )
}

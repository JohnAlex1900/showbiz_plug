import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarCheck, Mail, Sparkles } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Contact | The Showbiz International",
  description: "Get event booking help, plan with AI or connect with The Showbiz International as a service provider.",
}

const contactRoutes = [
  {
    icon: CalendarCheck,
    title: "I’m planning an event",
    description: "Browse the lineup and send one consolidated enquiry to the providers you choose.",
    action: "Find event services",
    href: "/services",
  },
  {
    icon: Sparkles,
    title: "I need help with the plan",
    description: "Share your event type, guest count and budget to get a practical package recommendation.",
    action: "Open the AI planner",
    href: "/ai-planner",
  },
  {
    icon: BriefcaseBusiness,
    title: "I provide event services",
    description: "Create a provider profile and manage incoming booking requests in the provider portal.",
    action: "Join the provider network",
    href: "/provider-portal",
  },
]

export default function ContactPage() {
  return (
    <main className="site-pages">
      <SiteHeader />
      <section className="contact-page">
        <div className="contact-intro">
          <div className="site-page-kicker"><span /> WE’RE HERE TO HELP</div>
          <h1>Let’s make your<br /><em>next event happen.</em></h1>
          <p>Choose the path that fits. Whether you’re booking a crew, shaping an idea or joining the network, we’ll help you take the next step.</p>
        </div>
        <div className="contact-route-grid">
          {contactRoutes.map(({ icon: Icon, title, description, action, href }) => (
            <article className="contact-route-card" key={title}>
              <div className="contact-route-icon"><Icon size={20} /></div>
              <h2>{title}</h2>
              <p>{description}</p>
              <Link href={href}>{action} <ArrowRight size={15} /></Link>
            </article>
          ))}
        </div>
        <a className="contact-email-link" href="mailto:showbiz_plug@gmail.com">
          <Mail size={18} />
          <span><small>DIRECT EMAIL</small><b>showbiz_plug@gmail.com</b></span>
          <ArrowUpRight size={16} />
        </a>
        <div className="contact-direct-card">
          <div>
            <span className="site-page-kicker">ALREADY KNOW WHAT YOU NEED?</span>
            <h2>Start with a clear brief.</h2>
            <p>Tell us where and when your event is happening, how many people you expect, and what you’re looking for. You can build a lineup and request a booking in one place.</p>
          </div>
          <Link className="site-primary-link" href="/marketplace">Build your event package <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MarketServicePage } from "@/components/market-directory"
import { getServiceBySlug, servicePages } from "@/lib/service-catalog"
import { getMarketBySlug, markets } from "@/lib/markets"

export async function generateStaticParams() {
  return markets.flatMap((market) =>
    servicePages.map((service) => ({ country: market.slug, slug: service.slug })),
  )
}

export async function generateMetadata({ params }: { params: Promise<{ country: string; slug: string }> }): Promise<Metadata> {
  const { country, slug } = await params
  const market = getMarketBySlug(country)
  const service = getServiceBySlug(slug)
  if (!market || !service) return { title: "Service not found | The Showbiz International" }
  return {
    title: `${service.category} in ${market.name} | The Showbiz International`,
    description: `${service.summary} Find local ${service.category.toLowerCase()} providers in ${market.name}.`,
  }
}

export default async function MarketServiceRoute({ params }: { params: Promise<{ country: string; slug: string }> }) {
  const { country, slug } = await params
  const market = getMarketBySlug(country)
  const service = getServiceBySlug(slug)
  if (!market || !service) notFound()
  return <MarketServicePage market={market} service={service} />
}

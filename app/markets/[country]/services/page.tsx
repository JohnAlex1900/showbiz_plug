import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MarketServicesPage } from "@/components/market-directory"
import { getMarketBySlug, markets } from "@/lib/markets"

export async function generateStaticParams() {
  return markets.map((market) => ({ country: market.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params
  const market = getMarketBySlug(country)
  if (!market) return { title: "Services not found | The Showbiz International" }
  return { title: `${market.name} Event Services | The Showbiz International` }
}

export default async function MarketServicesRoute({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params
  const market = getMarketBySlug(country)
  if (!market) notFound()
  return <MarketServicesPage market={market} />
}

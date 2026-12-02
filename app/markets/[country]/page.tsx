import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MarketLanding } from "@/components/market-directory"
import { getMarketBySlug, markets } from "@/lib/markets"

export function generateStaticParams() {
  return markets.map((market) => ({ country: market.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params
  const market = getMarketBySlug(country)
  if (!market) return { title: "Market not found | The Showbiz International" }
  return {
    title: `${market.name} Event Marketplace | The Showbiz International`,
    description: market.description,
  }
}

export default async function MarketPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params
  const market = getMarketBySlug(country)
  if (!market) notFound()
  return <MarketLanding market={market} />
}

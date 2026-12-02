import type { Metadata } from "next"
import { ShowbizMarketplace } from "@/components/showbiz-marketplace"
import { getMarketByCode } from "@/lib/markets"
import { getCategoryFromSlug } from "@/lib/service-catalog"

export const metadata: Metadata = {
  title: "Event Marketplace | The Showbiz International",
  description: "Find local event providers, compare services and build an event package across East Africa.",
}

export default async function MarketplacePage({ searchParams }: {
  searchParams: Promise<{ market?: string | string[]; category?: string | string[]; cart?: string | string[] }>
}) {
  const params = await searchParams
  const market = getMarketByCode(typeof params.market === "string" ? params.market : "KE")
  const category = typeof params.category === "string" ? getCategoryFromSlug(params.category) : undefined
  return <ShowbizMarketplace marketCode={market?.code ?? "KE"} initialCategory={category} />
}

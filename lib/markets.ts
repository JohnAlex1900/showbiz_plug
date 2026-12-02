export type MarketCode = "KE" | "UG" | "TZ"

export type Market = {
  code: MarketCode
  slug: string
  name: string
  currency: "KES" | "UGX" | "TZS"
  locale: string
  hub: string
  locations: string[]
  headline: string
  description: string
}

export const markets: Market[] = [
  {
    code: "KE",
    slug: "kenya",
    name: "Kenya",
    currency: "KES",
    locale: "en-KE",
    hub: "Nairobi",
    locations: ["Nairobi", "Mombasa", "Kisumu"],
    headline: "Find your people. Make the moment.",
    description: "Explore event services and local providers across Kenya.",
  },
  {
    code: "UG",
    slug: "uganda",
    name: "Uganda",
    currency: "UGX",
    locale: "en-UG",
    hub: "Kampala",
    locations: ["Kampala", "Entebbe", "Jinja"],
    headline: "Uganda, your next great event starts here.",
    description: "Explore event services and local provider listings in Uganda.",
  },
  {
    code: "TZ",
    slug: "tanzania",
    name: "Tanzania",
    currency: "TZS",
    locale: "sw-TZ",
    hub: "Dar es Salaam",
    locations: ["Dar es Salaam", "Arusha", "Zanzibar"],
    headline: "Tanzania, bring your event together.",
    description: "Explore event services and local provider listings in Tanzania.",
  },
]

export function getMarketBySlug(slug: string) {
  return markets.find((market) => market.slug === slug)
}

export function getMarketByCode(code: string) {
  return markets.find((market) => market.code === code)
}

export function getMarketUrl(market: Market) {
  return `/markets/${market.slug}`
}

export function getMarketplaceUrl(market: Market) {
  return market.code === "KE" ? "/marketplace" : `/marketplace?market=${market.code}`
}

export function formatMarketPrice(amount: number, marketCode: MarketCode) {
  const market = getMarketByCode(marketCode)
  if (!market) throw new Error(`Unsupported market code: ${marketCode}`)
  return `${market.currency} ${amount.toLocaleString(market.locale)}`
}

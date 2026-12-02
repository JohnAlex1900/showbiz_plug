export const eventTypes = ["Corporate Gala", "Wedding", "Concert/Festival", "Private Party", "Live Broadcast/Launch"] as const

export type EventType = (typeof eventTypes)[number]

export type PlannerInput = {
  eventType: EventType
  guestCount: number
  budget: number
  vibe: string
}

export type ProviderRecommendation = {
  providerId: string
  reason: string
  estimatedCost: number
  allocationPercent: number
}

export type EventRecommendation = {
  title: string
  summary: string
  estimatedTotal: number
  budget: number
  budgetUsagePercent: number
  recommendations: ProviderRecommendation[]
  source: "ai" | "rules"
}

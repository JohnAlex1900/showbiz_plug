import { generateText, Output } from "ai"
import { z } from "zod"
import { providers, type Category, type Provider } from "@/lib/showbiz-data"
import { eventTypes, type EventRecommendation, type EventType, type PlannerInput } from "@/lib/event-recommendations"

const inputSchema = z.object({
  eventType: z.enum(eventTypes),
  guestCount: z.number().int().min(20).max(2000),
  budget: z.number().int().min(1000).max(100_000_000),
  vibe: z.string().trim().max(800),
})

const validProviderIds = providers.map((provider) => provider.id) as [string, ...string[]]
const aiOutputSchema = z.object({
  title: z.string().min(1).max(80),
  summary: z.string().min(1).max(320),
  recommendations: z.array(z.object({
    providerId: z.enum(validProviderIds),
    reason: z.string().min(1).max(240),
  })).max(7),
})

type Candidate = { provider: Provider; reason: string; priority: number }
const categoryOrder: Exclude<Category, "All services">[] = ["Tents & Audio", "MCs", "PAs", "Vans", "DJs", "OBs", "Chefs"]

function estimateCost(provider: Provider, guests: number) {
  if (provider.category === "Tents & Audio") return guests >= 700 ? 220_000 : guests >= 250 ? 145_000 : guests >= 100 ? 105_000 : provider.price
  if (provider.category === "Chefs") return provider.price * guests
  if (provider.category === "OBs" && guests >= 500) return 125_000
  return provider.price
}

function getCandidates(input: PlannerInput): Candidate[] {
  const vibe = input.vibe.toLowerCase()
  const isBroadcast = input.eventType === "Live Broadcast/Launch" || /live.?stream|broadcast|hybrid|multi.?cam|streaming/.test(vibe)
  const isHighEnergy = input.eventType === "Concert/Festival" || input.eventType === "Private Party" || /high.energy|dance|afrobeats|amapiano|concert|party/.test(vibe)
  const formal = input.eventType === "Corporate Gala" || /formal|executive|gala|protocol/.test(vibe)
  const wedding = input.eventType === "Wedding"
  const candidates: Candidate[] = []

  const add = (category: Candidate["provider"]["category"], reason: string, priority: number, predicate = true, providerId?: string) => {
    if (!predicate) return
    const provider = providers.find((entry) => entry.category === category && (!providerId || entry.id === providerId))
    if (provider) candidates.push({ provider, reason, priority })
  }

  add("Tents & Audio", input.guestCount >= 250
    ? `Sized for ${input.guestCount.toLocaleString()} guests with line-array audio and scalable event infrastructure.`
    : `A flexible sound and staging setup gives your ${input.guestCount}-guest event a polished production base.`, 8, input.guestCount >= 60 || /stage|audio|tent|production/.test(vibe))
  add("MCs", wedding
    ? "A confident bilingual host keeps the ceremony, speeches and celebration flowing naturally."
    : formal ? "A polished host can guide the gala run-of-show and keep transitions crisp." : "A skilled host brings energy to the programme and keeps guests connected.", 7)
  add("PAs", `Guest protocol and on-the-ground coordination help manage arrivals and event flow for ${input.guestCount.toLocaleString()} guests.`, 6, input.guestCount >= 80 || formal || wedding || input.eventType === "Live Broadcast/Launch")
  add("Vans", "Crew and equipment transport is useful for a larger guest operation or when the brief calls for VIP logistics.", 3, input.guestCount >= 200 || /vip|transport|crew transfer|airport|equipment/.test(vibe))
  add("DJs", isHighEnergy
    ? "A high-energy Kenyan DJ set fits the brief and keeps the dance floor moving."
    : "A versatile DJ can provide tasteful transitions and a polished music bed between programme moments.", 5, true, input.eventType === "Concert/Festival" ? "9" : undefined)
  add("OBs", `Live-streaming and multi-camera coverage are a direct match for ${input.eventType === "Live Broadcast/Launch" ? "your broadcast or launch" : "the streaming requirement in your brief"}.`, 9, isBroadcast || (input.eventType === "Concert/Festival" && input.guestCount >= 500))
  add("Chefs", `Kenyan-led catering scales to the ${input.guestCount.toLocaleString()}-guest count${wedding ? " and supports a celebratory reception" : formal ? " with an elegant executive menu" : ""}.`, wedding || formal ? 8 : 4, input.eventType !== "Concert/Festival" || /food|catering|hospitality|vip/.test(vibe))

  return candidates.sort((a, b) => categoryOrder.indexOf(a.provider.category) - categoryOrder.indexOf(b.provider.category))
}

function buildRecommendation(input: PlannerInput, candidates: Candidate[], source: EventRecommendation["source"], title?: string, summary?: string): EventRecommendation {
  const ranked = [...candidates].sort((a, b) => b.priority - a.priority)
  const selected: Candidate[] = []
  let runningTotal = 0
  for (const candidate of ranked) {
    const cost = estimateCost(candidate.provider, input.guestCount)
    if (runningTotal + cost <= input.budget) {
      selected.push(candidate)
      runningTotal += cost
    }
  }
  const selectedByCategory = selected.sort((a, b) => categoryOrder.indexOf(a.provider.category) - categoryOrder.indexOf(b.provider.category))
  const recommendations = selectedByCategory.map(({ provider, reason }) => ({
    providerId: provider.id,
    reason,
    estimatedCost: estimateCost(provider, input.guestCount),
    allocationPercent: 0,
  }))
  for (const recommendation of recommendations) {
    recommendation.allocationPercent = runningTotal === 0 ? 0 : Math.round((recommendation.estimatedCost / runningTotal) * 100)
  }
  if (recommendations.length > 0) {
    const roundingDifference = 100 - recommendations.reduce((sum, item) => sum + item.allocationPercent, 0)
    recommendations[0].allocationPercent += roundingDifference
  }

  return {
    title: title || (recommendations.length ? "Your event, thoughtfully put together" : "Let’s find a budget-friendly starting point"),
    summary: summary || (recommendations.length
      ? `A ${input.eventType.toLowerCase()} lineup for ${input.guestCount.toLocaleString()} guests, shaped around your brief and kept within your KES ${input.budget.toLocaleString()} budget.`
      : "Your current budget is below the starting rates of the best-fit providers. Increase the budget or adjust the guest count to unlock a full lineup."),
    estimatedTotal: runningTotal,
    budget: input.budget,
    budgetUsagePercent: Math.min(100, Math.round((runningTotal / input.budget) * 100)),
    recommendations,
    source,
  }
}

function fallbackRecommendation(input: PlannerInput) {
  return buildRecommendation(input, getCandidates(input), "rules")
}

export async function POST(request: Request) {
  const parsedInput = inputSchema.safeParse(await request.json().catch(() => null))
  if (!parsedInput.success) {
    return Response.json({ error: "Enter a valid event type, guest count, budget and vibe." }, { status: 400 })
  }

  const input = parsedInput.data as PlannerInput
  const candidates = getCandidates(input)
  if (candidates.length === 0) return Response.json(buildRecommendation(input, [], "rules"))

  try {
    const result = await generateText({
      model: "google/gemini-2.5-flash",
      output: Output.object({ schema: aiOutputSchema }),
      temperature: 0.25,
      abortSignal: AbortSignal.timeout(12_000),
      prompt: `You are the event package planner for The Showbiz International in Kenya. Recommend only from the provider catalog below and only from the eligible shortlist. Do not invent suppliers, services, availability, or prices. Select at most one provider from each category, favor value and relevance to the event and budget, and explain the specific match using the guest count and vibe when useful. Never claim the estimate is a confirmed quote. Return a concise title, a one-sentence summary, and provider IDs with one reason each.\n\nEVENT: ${input.eventType}\nGUESTS: ${input.guestCount}\nBUDGET: KES ${input.budget}\nVIBE / REQUIREMENTS: ${input.vibe || "No additional notes"}\n\nELIGIBLE SHORTLIST:\n${candidates.map(({ provider }) => `${provider.id} | ${provider.category} | ${provider.name} | starting rate KES ${provider.price.toLocaleString()} per ${provider.unit} | ${provider.tags.join(", ")}`).join("\n")}`,
    })
    const allowed = new Map(candidates.map((candidate) => [candidate.provider.id, candidate]))
    const usedCategories = new Set<string>()
    const curated = result.output.recommendations.flatMap((item) => {
      const candidate = allowed.get(item.providerId)
      if (!candidate || usedCategories.has(candidate.provider.category)) return []
      usedCategories.add(candidate.provider.category)
      return [{ ...candidate, reason: item.reason }]
    })
    return Response.json(buildRecommendation(input, curated, "ai", result.output.title, result.output.summary))
  } catch {
    return Response.json(fallbackRecommendation(input))
  }
}

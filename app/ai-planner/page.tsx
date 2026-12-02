import type { Metadata } from "next"
import { AiEventPlanner } from "@/components/ai-event-planner"

export const metadata: Metadata = {
  title: "AI Event Package Recommender | The Showbiz International",
  description: "Describe your event, set your guest count and budget, and get a curated package recommendation from Kenyan event providers.",
}

export default function AiPlannerPage() {
  return <AiEventPlanner />
}

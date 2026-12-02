import type { Metadata } from "next"
import { HomePage } from "@/components/home-page"

export const metadata: Metadata = {
  title: "The Showbiz International | Events, made more human",
  description: "Discover local event services and professionals across Kenya, Uganda and Tanzania. Find your crew and bring your next event to life.",
}

export default function Page() {
  return <HomePage />
}

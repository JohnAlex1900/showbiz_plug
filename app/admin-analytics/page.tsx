import type { Metadata } from "next"
import { AdminAnalyticsDashboard } from "@/components/admin-analytics-dashboard"
import "../admin-analytics.css"

export const metadata: Metadata = {
  title: "Management Analytics | The Showbiz International",
  description: "Marketplace performance, demand trends, and AI-powered network insights for The Showbiz International management team.",
}

export default function AdminAnalyticsPage() {
  return <AdminAnalyticsDashboard />
}

"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import useSWR, { mutate } from "swr"
import { createBooking as saveBooking, getCatalog, registerProvider as saveProvider, respondToRequest as saveResponse } from "@/app/actions/marketplace"
import { providers, type Provider } from "@/lib/showbiz-data"

export type Booking = {
  id: string
  reference: string
  organization: string
  date: string
  venue: string
  notes: string
  providerIds: string[]
  createdAt: string
  status: "Pending Provider Confirmation" | "Confirmed" | "Event Live" | "Completed"
}

export type ProviderRequest = { bookingId: string; providerId: string; status: "Incoming" | "Accepted" | "Declined" }

type EventPackageContextValue = {
  items: Provider[]
  catalog: Provider[]
  addProviders: (providers: Provider[]) => void
  removeProvider: (id: string) => void
  registerProvider: (provider: Omit<Provider, "id" | "rating" | "reviews" | "verified">) => Promise<Provider>
  createBooking: (booking: Omit<Booking, "id" | "reference" | "createdAt" | "status">) => Promise<Booking>
  respondToRequest: (bookingId: string, providerId: string, status: "Accepted" | "Declined") => Promise<void>
}

const EventPackageContext = createContext<EventPackageContextValue | null>(null)

export function EventPackageProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Provider[]>([])
  const pathname = usePathname()
  const needsProviderCatalog = pathname === "/marketplace" || pathname === "/ai-planner" || pathname === "/provider-portal" || pathname.startsWith("/markets/") || pathname.startsWith("/services/")
  const { data: submittedProviders = [] } = useSWR<Provider[]>(
    needsProviderCatalog ? "public-providers" : null,
    getCatalog,
    { fallbackData: [] },
  )
  const catalog = useMemo(() => {
    const submittedIds = new Set(submittedProviders.map((provider) => provider.id))
    return [...submittedProviders, ...providers.filter((provider) => !submittedIds.has(provider.id))]
  }, [submittedProviders])
  const value = useMemo<EventPackageContextValue>(() => ({
    items,
    catalog,
    addProviders: (newProviders) => setItems((current) => {
      const existingIds = new Set(current.map((provider) => provider.id))
      return [...current, ...newProviders.filter((provider) => !existingIds.has(provider.id))]
    }),
    removeProvider: (id) => setItems((current) => current.filter((provider) => provider.id !== id)),
    registerProvider: async (provider) => {
      const saved = await saveProvider(provider)
      await mutate<Provider[]>("public-providers", (current = []) => [saved, ...current.filter((item) => item.id !== saved.id)], { revalidate: false })
      return saved
    },
    createBooking: saveBooking,
    respondToRequest: async (bookingId, providerId, status) => {
      await saveResponse(bookingId, providerId, status)
    },
  }), [items, catalog])

  return <EventPackageContext.Provider value={value}>{children}</EventPackageContext.Provider>
}

export function useEventPackage() {
  const context = useContext(EventPackageContext)
  if (!context) throw new Error("useEventPackage must be used within EventPackageProvider")
  return context
}

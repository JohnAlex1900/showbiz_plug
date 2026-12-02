"use server"

import { randomUUID } from "node:crypto"
import { and, desc, eq, inArray } from "drizzle-orm"
import { headers } from "next/headers"
import { z } from "zod"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { bookingRequests, bookings, providers } from "@/lib/db/schema"
import type { Provider } from "@/lib/showbiz-data"
import type { MarketCode } from "@/lib/markets"

export type ProviderDashboardResponse = {
  profiles: Provider[]
  requests: Array<{
    request: { bookingId: string; providerId: string; status: "Incoming" | "Accepted" | "Declined" }
    booking: {
      id: string
      reference: string
      organization: string
      date: string
      venue: string
      notes: string
      createdAt: string
      status: "Pending Provider Confirmation" | "Confirmed" | "Event Live" | "Completed"
    }
  }>
}

const providerInput = z.object({
  countryCode: z.enum(["KE", "UG", "TZ"]),
  name: z.string().trim().min(2).max(100),
  category: z.enum(["Tents & Audio", "MCs", "PAs", "Vans", "DJs", "OBs", "Chefs"]),
  location: z.string().trim().min(2).max(100),
  price: z.number().int().min(1).max(100_000_000),
  unit: z.enum(["event", "day", "person", "hour"]),
  tags: z.array(z.string().trim().min(1).max(40)).max(8),
  image: z.string().regex(/^photo-[a-zA-Z0-9-]+$/),
  accent: z.string().max(24),
  available: z.boolean(),
  bio: z.string().trim().min(10).max(400),
})

const bookingInput = z.object({
  organization: z.string().trim().min(2).max(120),
  date: z.iso.date(),
  venue: z.string().trim().min(2).max(160),
  notes: z.string().trim().max(1000),
  providerIds: z.array(z.string().min(1).max(100)).min(1).max(20),
})

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

export async function getCatalog(): Promise<Provider[]> {
  const rows = await db.select({
    id: providers.id,
    countryCode: providers.countryCode,
    name: providers.name,
    category: providers.category,
    location: providers.location,
    rating: providers.rating,
    reviews: providers.reviews,
    price: providers.price,
    unit: providers.unit,
    tags: providers.tags,
    image: providers.image,
    accent: providers.accent,
    available: providers.available,
    verified: providers.verified,
    bio: providers.bio,
  }).from(providers).orderBy(desc(providers.createdAt))
  return rows.map((provider) => ({ ...provider, tags: provider.tags as string[] }))
}

export async function createBooking(input: {
  organization: string
  date: string
  venue: string
  notes: string
  providerIds: string[]
}) {
  const parsed = bookingInput.safeParse(input)
  if (!parsed.success || parsed.data.date < new Date().toISOString().slice(0, 10)) {
    throw new Error("Please check the booking details and event date.")
  }

  const request = parsed.data
  const id = randomUUID()
  const reference = `TSI-${randomUUID().replaceAll("-", "").slice(0, 20).toUpperCase()}`
  const createdAt = new Date()

  await db.transaction(async (tx) => {
    await tx.insert(bookings).values({
      id,
      userId: "public-booker",
      reference,
      organization: request.organization,
      eventDate: request.date,
      venue: request.venue,
      notes: request.notes,
      status: "Pending Provider Confirmation",
      createdAt,
    })

    const matchedProviders = await tx.select({ id: providers.id, userId: providers.userId })
      .from(providers)
      .where(inArray(providers.id, request.providerIds))
    if (matchedProviders.length) {
      await tx.insert(bookingRequests).values(matchedProviders.map((provider) => ({
        bookingId: id,
        providerId: provider.id,
        userId: provider.userId,
        status: "Incoming",
        createdAt,
      })))
    }
  })

  return {
    id,
    reference,
    organization: request.organization,
    date: request.date,
    venue: request.venue,
    notes: request.notes,
    providerIds: request.providerIds,
    createdAt: createdAt.toISOString(),
    status: "Pending Provider Confirmation" as const,
  }
}

export async function getBookingStatus(reference: string) {
  const parsedReference = z.string().regex(/^TSI-[A-F0-9]{20}$/).safeParse(reference)
  if (!parsedReference.success) return null

  const [booking] = await db.select({ id: bookings.id, status: bookings.status })
    .from(bookings)
    .where(eq(bookings.reference, parsedReference.data))
    .limit(1)
  if (!booking) return null

  return { status: booking.status as BookingStatus }
}

type BookingStatus = "Pending Provider Confirmation" | "Confirmed" | "Event Live" | "Completed"

export async function registerProvider(input: Omit<Provider, "id" | "rating" | "reviews" | "verified">) {
  const userId = await getUserId()
  const parsed = providerInput.safeParse(input)
  if (!parsed.success) throw new Error("Please check the provider profile details.")

  const provider: Provider = {
    ...parsed.data,
    id: randomUUID(),
    rating: 5,
    reviews: 0,
    verified: false,
  }
  await db.insert(providers).values({ ...provider, userId })
  return provider
}

export async function getProviderDashboard(): Promise<ProviderDashboardResponse> {
  const userId = await getUserId()
  const profileRows = await db.select({
    id: providers.id,
    countryCode: providers.countryCode,
    name: providers.name,
    category: providers.category,
    location: providers.location,
    rating: providers.rating,
    reviews: providers.reviews,
    price: providers.price,
    unit: providers.unit,
    tags: providers.tags,
    image: providers.image,
    accent: providers.accent,
    available: providers.available,
    verified: providers.verified,
    bio: providers.bio,
  }).from(providers).where(eq(providers.userId, userId)).orderBy(desc(providers.createdAt))
  const profiles: Provider[] = profileRows.map((provider) => ({ ...provider, tags: provider.tags as string[] }))

  const rows = await db.select({ request: bookingRequests, booking: bookings })
    .from(bookingRequests)
    .innerJoin(bookings, eq(bookings.id, bookingRequests.bookingId))
    .where(eq(bookingRequests.userId, userId))
    .orderBy(desc(bookingRequests.createdAt))

  return {
    profiles,
    requests: rows.map(({ request, booking }) => ({
      request: { bookingId: request.bookingId, providerId: request.providerId, status: request.status as "Incoming" | "Accepted" | "Declined" },
      booking: {
        id: booking.id,
        reference: booking.reference,
        organization: booking.organization,
        date: booking.eventDate,
        venue: booking.venue,
        notes: booking.notes,
        createdAt: booking.createdAt.toISOString(),
        status: booking.status as "Pending Provider Confirmation" | "Confirmed" | "Event Live" | "Completed",
      },
    })),
  }
}

export async function respondToRequest(bookingId: string, providerId: string, status: "Accepted" | "Declined") {
  const userId = await getUserId()
  await db.transaction(async (tx) => {
    const [updatedRequest] = await tx.update(bookingRequests).set({ status }).where(and(
      eq(bookingRequests.bookingId, bookingId),
      eq(bookingRequests.providerId, providerId),
      eq(bookingRequests.userId, userId),
      eq(bookingRequests.status, "Incoming"),
    )).returning({ bookingId: bookingRequests.bookingId })
    if (!updatedRequest) throw new Error("This booking request is unavailable.")

    if (status === "Accepted") {
      await tx.update(bookings).set({ status: "Confirmed" }).where(and(
        eq(bookings.id, bookingId),
        inArray(bookings.id, tx.select({ bookingId: bookingRequests.bookingId }).from(bookingRequests).where(and(
          eq(bookingRequests.bookingId, bookingId),
          eq(bookingRequests.providerId, providerId),
          eq(bookingRequests.userId, userId),
        ))),
      ))
    }
  })
  return { bookingId, providerId, status }
}

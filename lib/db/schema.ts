import { boolean, date, integer, jsonb, numeric, pgTable, text, timestamp, primaryKey } from "drizzle-orm/pg-core"
import type { Provider } from "@/lib/showbiz-data"
import type { MarketCode } from "@/lib/markets"

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).notNull().defaultNow(),
})

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).notNull().defaultNow(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
})

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt", { withTimezone: true }),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt", { withTimezone: true }),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).notNull().defaultNow(),
})

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt", { withTimezone: true }).notNull(),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).notNull().defaultNow(),
})

export const providers = pgTable("providers", {
  id: text("id").primaryKey(),
  userId: text("userId").notNull(),
  countryCode: text("countryCode").$type<MarketCode>().notNull().default("KE"),
  name: text("name").notNull(),
  category: text("category").$type<Provider["category"]>().notNull(),
  location: text("location").notNull(),
  rating: numeric("rating", { precision: 2, scale: 1, mode: "number" }).notNull().default(5),
  reviews: integer("reviews").notNull().default(0),
  price: integer("price").notNull(),
  unit: text("unit").notNull(),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  image: text("image").notNull(),
  accent: text("accent").notNull().default("amber"),
  available: boolean("available").notNull().default(true),
  verified: boolean("verified").notNull().default(false),
  bio: text("bio").notNull(),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
})

export const bookings = pgTable("bookings", {
  id: text("id").primaryKey(),
  userId: text("userId").notNull(),
  reference: text("reference").notNull().unique(),
  organization: text("organization").notNull(),
  eventDate: date("eventDate", { mode: "string" }).notNull(),
  venue: text("venue").notNull(),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("Pending Provider Confirmation"),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
})

export const bookingRequests = pgTable("booking_requests", {
  bookingId: text("bookingId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId").notNull(),
  status: text("status").notNull().default("Incoming"),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [primaryKey({ columns: [table.bookingId, table.providerId] })])

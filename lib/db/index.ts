import { neonConfig, Pool } from "@neondatabase/serverless"
import { drizzle } from "drizzle-orm/neon-serverless"
import ws from "ws"
import * as schema from "./schema"

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error("DATABASE_URL is required to connect to Neon.")
}

neonConfig.webSocketConstructor = ws

export const pool = new Pool({ connectionString })
export const db = drizzle(pool, { schema })

import { config as loadEnv } from "dotenv"
import { neonConfig, Pool } from "@neondatabase/serverless"
import { drizzle } from "drizzle-orm/neon-serverless"
import { migrate } from "drizzle-orm/neon-serverless/migrator"
import ws from "ws"

loadEnv({ path: ".env.local" })
loadEnv()

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  throw new Error("DATABASE_URL is required. Set it in .env.local before running migrations.")
}

neonConfig.webSocketConstructor = ws

const pool = new Pool({ connectionString })
try {
  await migrate(drizzle(pool), { migrationsFolder: "./drizzle" })
} finally {
  await pool.end()
}

# Neon and authentication setup

## Local development

1. Create a Neon project and database. In the Neon dashboard, copy the **pooled** connection string for the database and role you want this app to use. It should be a PostgreSQL URL and include SSL parameters; keep it private. The app uses Neon's WebSocket driver for database access, so runtime connections use secure WebSockets rather than direct TCP on port 5432.
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL` in `.env.local` to the Neon pooled connection string. Generate a unique Better Auth secret and set `BETTER_AUTH_SECRET`:

   ```sh
   openssl rand -base64 32
   ```

   Keep `BETTER_AUTH_URL=http://localhost:3000` for local development. Do not prefix database credentials or the auth secret with `NEXT_PUBLIC_`.
4. Install dependencies, apply the checked-in database migrations, then start the app:

   ```sh
   pnpm install
   pnpm db:migrate
   pnpm dev
   ```

   The migration creates the Better Auth tables and the marketplace tables defined in `lib/db/schema.ts`. The migration command also uses the WebSocket driver.

## Schema changes

After changing `lib/db/schema.ts`, create and review a migration before applying it:

```sh
pnpm db:generate
pnpm db:migrate
```

Commit generated files in `drizzle/` so each environment can apply the same schema.

The market expansion adds `countryCode` to provider profiles. Migration `0001_add_provider_country_code` assigns existing profiles to Kenya (`KE`); apply it to the intended Neon database with `pnpm db:migrate` before using the updated catalog or provider registration.

## Deployment

Set `DATABASE_URL`, a newly generated `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` in the hosting provider's server-side environment settings. `BETTER_AUTH_URL` must be the canonical public origin of the deployed app (for example, `https://your-domain.example`), with no path. Never commit `.env.local` or share its values.

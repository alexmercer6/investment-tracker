# Database — Agent Context

Drizzle ORM with Postgres. Use this doc when adding tables, running migrations, or writing queries.

## Schema

- **Location**: `database/schema/*` — one file per table (e.g. `users.ts`), each exporting its table
- **Adding a table**:
  1. Create `database/schema/{table}.ts` with `pgTable(...)`
  2. Update `database/context.ts` and `server/app.ts` to import the new schema (or add a barrel `database/schema/index.ts` that re-exports all tables and import that)
  3. Run `pnpm db:generate` then `pnpm db:migrate`

## Context

- **Function**: `database()` from `database/context.ts`
- **Behavior**: Uses AsyncLocalStorage; only valid inside request handlers; throws if called outside
- **Setup**: Express middleware in `server/app.ts` runs `DatabaseContext.run(db, next)` so each request gets a db instance

## Migrations

- **Generate**: `pnpm db:generate` (reads `drizzle.config.ts`, outputs SQL to `drizzle/`)
- **Apply**: `pnpm db:migrate`

## Environment

- `DATABASE_URL` required in `.env`

## Query Patterns

```ts
import { database } from "~/database/context";
import { users } from "~/database/schema/users";
import { eq } from "drizzle-orm";

const db = database();

// Find one
const user = await db.query.users.findFirst({
  where: eq(users.clerkId, clerkUserId),
});

// Insert
const [inserted] = await db
  .insert(users)
  .values({ clerkId, email, firstName, lastName, fullName })
  .returning();

// Select (raw)
const rows = await db.select().from(users).where(eq(users.id, id));
```

## Schema Example

See `database/schema/users.ts` for column types: `pgTable`, `uuid`, `varchar`, `timestamp`, `.primaryKey()`, `.defaultRandom()`, `.notNull()`, `.unique()`, `.defaultNow()`.

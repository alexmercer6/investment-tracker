# Property Tracker — Agent Context

High-level orientation for LLMs. See `docs/agents/` for task-specific context (db, auth, ui, routes).

## Tech Stack

- **Framework**: React Router 7 (SSR)
- **Auth**: Clerk
- **Database**: Drizzle + Postgres
- **Server**: Express
- **Styling**: Tailwind CSS 4 + daisyUI 5
- **Package manager**: pnpm

For UI work, refer to `.cursor/rules/daisyui.mdc` for daisyUI usage.

---

## Route Colocation (Target Architecture)

Data and route-specific logic are colocated under `app/routes/`:

```
app/routes/
  _layout.tsx                    # shared layout (stays at root)
  home/
    home.tsx                     # route component + loader
    home.header.tsx              # route-specific header
    home.action.ts               # server actions
    home.hooks.ts                # route-specific hooks
  sign-in/
    sign-in.tsx
  properties/
    properties.tsx
    properties.header.tsx
    ...
```

- Route folder name = route path segment; main file shares that name
- Related files: `{route}.header.tsx`, `{route}.action.ts`, `{route}.hooks.ts`, `{route}.utils.ts`, etc.
- Colocate as much as possible within the route folder
- Route config in `app/routes.ts` references paths like `routes/home/home.tsx`

---

## Components

- **`app/components/ui/`** — Basic, presentational UI (buttons, inputs, cards)
- **`app/components/`** — Domain components reused across 2+ routes
- Route-specific UI stays in the route folder

---

## Auth

- **Clerk**: `clerkMiddleware` and `rootAuthLoader` in root; `ClerkProvider` wraps the app
- **Middleware**: `authMiddleware` for protected routes (fetches/creates user in DB, sets `userContext`); `loggedInMiddleware` for auth pages (redirects authenticated users away)
- **User context**: `app/server-context/user-context.ts` — `getUser(context)` in loaders; `userContext` holds `userId`, `clerkUserId`, `email`, `fullName`

---

## Database

- **ORM**: Drizzle
- **Schema**: `database/schema/*` (glob)
- **Access**: `database()` from `database/context.ts` — uses AsyncLocalStorage, available in request handlers; Express runs `DatabaseContext.run(db, next)` in `server/app.ts`
- **Migrations**: `pnpm db:generate`, `pnpm db:migrate`

---

## Path Aliases

- `~/` → `app/`
- `~/database/` → `database/`

---

## Key Files

| Purpose | Path |
|---------|------|
| Route config | `app/routes.ts` |
| Auth middleware | `app/middleware/auth.middleware.ts` |
| User context | `app/server-context/user-context.ts` |
| DB context | `database/context.ts` |
| Express app | `server/app.ts` |
| Drizzle config | `drizzle.config.ts` |

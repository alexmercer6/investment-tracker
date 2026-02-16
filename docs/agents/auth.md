# Auth — Agent Context

Clerk authentication, middleware, and user context. Use this doc when adding protected routes, auth pages, or accessing the current user.

## Root Setup

`app/root.tsx`:

- `clerkMiddleware()` — required for Clerk on React Router
- `rootAuthLoader` — provides auth state to `ClerkProvider`
- `ClerkProvider` wraps the app and receives `loaderData` from root loader

## Session Claims

Clerk JWT claims are extended in `types/globals.d.ts` via `CustomJwtSessionClaims`:

- `email`, `fullName`, `firstName`, `lastName`

Configure these in the Clerk Dashboard so they appear on `sessionClaims`.

## Middleware

`app/middleware/auth.middleware.ts`:

**authMiddleware** (protected routes):

- Calls `getAuth()` from `@clerk/react-router/server`
- Redirects to `/sign-in` if not authenticated
- Fetches user from DB by `clerkId`, or creates one if missing
- Sets `userContext` with `userId`, `clerkUserId`, `email`, `fullName`

**loggedInMiddleware** (auth pages like sign-in/sign-up):

- Redirects authenticated users to `/` so they don’t see auth forms

## User Context

`app/server-context/user-context.ts`:

- `userContext` — React Router `createContext<UserContext | null>(null)`
- `getUser(context)` — returns user from context; throws if not set (e.g. route lacks `authMiddleware`)

## Usage

**Protected route:**

```ts
import { authMiddleware } from "~/middleware/auth.middleware";
import { getUser } from "~/server-context/user-context";

export const middleware = [authMiddleware];

export const loader = async ({ context }: Route.LoaderArgs) => {
  const user = getUser(context);
  return { user };
};
```

**Public auth routes (sign-in, sign-up):**

```ts
import { loggedInMiddleware } from "~/middleware/auth.middleware";

export const middleware = [loggedInMiddleware];
```

## Clerk Components

- `SignIn`, `SignUp` from `@clerk/react-router` — full auth UIs
- `UserButton` from `@clerk/react-router` — user avatar/menu in nav
- Pass `signUpUrl="/sign-up"` to `SignIn`, `signInUrl="/sign-in"` to `SignUp`

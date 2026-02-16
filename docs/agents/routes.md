# Routes — Agent Context

Route colocation, file naming, and React Router patterns. Use this doc when adding routes or splitting route logic.

## Route Config

`app/routes.ts` uses `layout()`, `route()`, and `index()` from `@react-router/dev/routes`:

```ts
import { layout, index, route } from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [index("routes/home.tsx")]),
  route("/sign-in", "routes/sign-in.tsx"),
  route("/sign-up/*", "routes/sign-up.tsx"),
] satisfies RouteConfig;
```

For colocated folders, use paths like `routes/home/home.tsx`, `routes/sign-in/sign-in.tsx`.

## Colocation Layout

```
app/routes/
  _layout.tsx
  {route}/
    {route}.tsx       # component + loader (+ optional action)
    {route}.header.tsx
    {route}.action.ts
    {route}.hooks.ts
    {route}.utils.ts
```

- Route folder name = path segment
- Main file name = folder name
- Related files use `{route}.{suffix}`

## File Roles

| File | Purpose |
|------|---------|
| `{route}.tsx` | Default export (component), `loader`, `action`, `middleware` |
| `{route}.header.tsx` | Route-specific header/layout parts |
| `{route}.action.ts` | Server actions (form actions, mutations) |
| `{route}.hooks.ts` | Route-specific client hooks |
| `{route}.utils.ts` | Route-specific pure helpers |

## Type Safety

Import from the generated `+types` module:

```ts
import type { Route } from "./+types/home";

export const loader = async ({ context }: Route.LoaderArgs) => { ... };

export default function HomePage({ loaderData }: Route.ComponentProps) {
  // loaderData is typed
}
```

## Example

`app/routes/home.tsx`:

- `middleware: [authMiddleware]` — protects the route
- `loader` — uses `getUser(context)` to read user from auth middleware
- Default export — receives `loaderData` with typed user

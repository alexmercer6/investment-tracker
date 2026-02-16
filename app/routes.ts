import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [index("routes/home.tsx")]),

  route("/sign-in", "routes/sign-in.tsx"),
  route("/sign-up/*", "routes/sign-up.tsx"),
] satisfies RouteConfig;

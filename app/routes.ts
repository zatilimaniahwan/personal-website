import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("portfolio", "routes/portfolio.tsx"),
  route("personal-and-research", "routes/personal.tsx"),
] satisfies RouteConfig;

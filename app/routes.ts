import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/Home.tsx"),
  route("portfolio", "routes/Portfolio.tsx"),
  route("personal-and-research", "routes/Personal.tsx"),
] satisfies RouteConfig;

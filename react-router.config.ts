import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  basename: "/",
  prerender: ["/", "/portfolio", "/personal-and-research"],
} satisfies Config;

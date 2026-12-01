import type { Route } from "./+types/home";
import { Welcome } from "~/welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Zatil Imani" },
    { name: "description", content: "Zatil Imani's Portfolio Website" },
  ];
}

export default function Home() {
  return <Welcome />;
}

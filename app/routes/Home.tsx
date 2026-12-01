import type { Route } from "./+types/Home";
import { Welcome } from "~/welcome/Welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Zatil Imani" },
    { name: "description", content: "Zatil Imani's Portfolio Website" },
  ];
}

export default function Home() {
  return <Welcome />;
}

import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VIBEHAUS — Curated For Your Vibe" },
      { name: "description", content: "VIBEHAUS is a curated lifestyle brand for aesthetic pieces, home decor, and modern living. Discover pieces that transform ordinary spaces." },
      { property: "og:title", content: "VIBEHAUS — Curated For Your Vibe" },
      { property: "og:description", content: "Aesthetic pieces that transform ordinary spaces into unforgettable experiences." },
    ],
  }),
  component: HomePage,
});

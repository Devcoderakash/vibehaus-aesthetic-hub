import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VIBEHAUS — Your Dream Setup Starts Here" },
      { name: "description", content: "Pinterest-inspired room & desk transformation studio. Turn your bedroom, desk, gaming setup, or study corner into an aesthetic dream — personalised to your budget & style." },
      { property: "og:title", content: "VIBEHAUS — Your Dream Setup Starts Here" },
      { property: "og:description", content: "Pinterest-inspired room & desk transformation studio. Chat on WhatsApp to get your aesthetic setup." },
    ],
  }),
  component: HomePage,
});

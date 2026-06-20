import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PRODUCTS, VIBES, type Vibe } from "@/lib/data";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — VIBEHAUS" },
      { name: "description", content: "Shop curated aesthetic home decor pieces by vibe." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [vibe, setVibe] = useState<Vibe | "All">("All");
  const list = vibe === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.vibe === vibe);

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 pb-16 max-w-[1600px] mx-auto px-6 md:px-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">All Pieces</p>
        <h1 className="font-display text-7xl md:text-9xl leading-[0.9]">Shop the<br /><span className="italic font-serif">vibe.</span></h1>
      </section>

      <section className="max-w-[1600px] mx-auto px-6 md:px-10 pb-20">
        <div className="flex flex-wrap gap-3 mb-12 border-y border-foreground/15 py-6">
          {(["All", ...VIBES] as const).map((v) => (
            <button
              key={v}
              onClick={() => setVibe(v)}
              className={`px-5 py-2 text-[11px] tracking-[0.25em] uppercase transition ${
                vibe === v ? "bg-foreground text-background" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-14">
          {list.map((p) => (
            <article key={p.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <button className="absolute top-4 right-4 w-9 h-9 bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-foreground hover:text-background transition" aria-label="Wishlist">
                  <Heart className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="mt-5">
                <h3 className="font-serif text-xl">{p.name}</h3>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-sm text-foreground/70">${p.price}</span>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-foreground/50">{p.vibe}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

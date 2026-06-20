import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { COLLECTIONS } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — VIBEHAUS" },
      { name: "description", content: "Explore curated VIBEHAUS collections — Sunday Coffee Club, Midnight Studio, Urban Escape and more." },
    ],
  }),
  component: Collections,
});

function Collections() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 pb-16 max-w-[1600px] mx-auto px-6 md:px-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">Collections</p>
        <h1 className="font-display text-7xl md:text-9xl leading-[0.9]">Worlds, curated<br /><span className="italic font-serif">with care.</span></h1>
      </section>

      <section className="max-w-[1600px] mx-auto px-6 md:px-10 pb-32 space-y-32">
        {COLLECTIONS.map((c, i) => (
          <div key={c.id} className={`grid grid-cols-12 gap-6 md:gap-10 items-center ${i % 2 ? "" : "md:[&>*:first-child]:order-2"}`}>
            <div className="col-span-12 md:col-span-7 aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-muted group">
              <img src={c.image} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="col-span-12 md:col-span-5">
              <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-4">Vol. 0{i + 1}</p>
              <h2 className="font-display text-5xl md:text-7xl leading-[0.9]">{c.name}</h2>
              <p className="text-foreground/70 mt-6 max-w-md text-lg">{c.tagline} — a quiet study of texture, light, and intention.</p>
              <a href="/shop" className="mt-8 inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase border-b border-foreground/40 pb-1 hover:border-foreground">
                Shop Collection <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </section>
      <Footer />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PRODUCTS } from "@/lib/data";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — VIBEHAUS" }, { name: "description", content: "Your saved VIBEHAUS pieces." }] }),
  component: Wishlist,
});

function Wishlist() {
  const items = PRODUCTS.slice(0, 4);
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 pb-16 max-w-[1600px] mx-auto px-6 md:px-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">Wishlist</p>
        <h1 className="font-display text-6xl md:text-8xl leading-[0.9]">Saved for<br /><span className="italic font-serif">later.</span></h1>
      </section>
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 pb-20 grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-14">
        {items.map((p) => (
          <article key={p.id} className="group">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <button className="absolute top-4 right-4 w-9 h-9 bg-background/90 flex items-center justify-center" aria-label="Remove">
                <Heart className="w-3.5 h-3.5 fill-foreground" />
              </button>
            </div>
            <div className="mt-5">
              <h3 className="font-serif text-xl">{p.name}</h3>
              <div className="mt-2 flex justify-between items-center">
                <span className="text-sm text-foreground/70">${p.price}</span>
                <button className="text-[10px] tracking-[0.25em] uppercase border-b border-foreground/40 hover:border-foreground">Add to bag</button>
              </div>
            </div>
          </article>
        ))}
      </section>
      <Footer />
    </div>
  );
}

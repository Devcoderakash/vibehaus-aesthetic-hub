import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PRODUCTS } from "@/lib/data";
import { X, Minus, Plus } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — VIBEHAUS" }, { name: "description", content: "Your VIBEHAUS bag." }] }),
  component: Cart,
});

function Cart() {
  const items = PRODUCTS.slice(0, 2);
  const subtotal = items.reduce((s, p) => s + p.price, 0);

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 pb-20 max-w-[1400px] mx-auto px-6 md:px-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">Your Bag</p>
        <h1 className="font-display text-6xl md:text-8xl leading-[0.9] mb-16">The edit.</h1>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 divide-y divide-foreground/15 border-y border-foreground/15">
            {items.map((p) => (
              <div key={p.id} className="py-8 flex gap-6">
                <div className="w-28 h-32 md:w-36 md:h-44 overflow-hidden bg-muted flex-shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50">{p.vibe}</p>
                    <h3 className="font-serif text-2xl mt-1">{p.name}</h3>
                    <p className="text-sm text-foreground/70 mt-2">${p.price}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3 border border-foreground/25">
                      <button className="w-8 h-8 flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm">1</span>
                      <button className="w-8 h-8 flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                    </div>
                    <button className="text-foreground/50 hover:text-foreground"><X className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="bg-secondary/30 p-8 h-fit">
            <h3 className="font-display text-3xl mb-6">Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-foreground/60">Subtotal</span><span>${subtotal}</span></div>
              <div className="flex justify-between"><span className="text-foreground/60">Shipping</span><span>Free</span></div>
              <div className="flex justify-between pt-4 border-t border-foreground/20 text-base">
                <span>Total</span><span className="font-serif text-xl">${subtotal}</span>
              </div>
            </div>
            <button className="w-full bg-foreground text-background py-4 mt-8 text-[11px] tracking-[0.3em] uppercase hover:bg-accent transition">
              Checkout
            </button>
          </aside>
        </div>
      </section>
      <Footer />
    </div>
  );
}

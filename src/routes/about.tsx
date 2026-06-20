import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { whatsappLink } from "@/lib/data";
import heroImg from "@/assets/hero.jpg";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VIBEHAUS" },
      { name: "description", content: "VIBEHAUS is a Pinterest-inspired room & desk transformation studio. We turn budgets into beautiful spaces." },
    ],
  }),
  component: About,
});

function About() {
  const waHref = whatsappLink(
    "Hi VIBEHAUS! I'd love to know more about your transformation services. Can you help me?"
  );

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 max-w-[1400px] mx-auto px-6 md:px-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">Our Story</p>
        <h1 className="font-display text-7xl md:text-[12vw] leading-[0.85]">
          A studio for<br />
          <span className="italic font-serif">dream spaces.</span>
        </h1>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 md:px-10 mt-24 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-7 aspect-[4/5] overflow-hidden">
          <img src={heroImg} alt="VIBEHAUS studio" className="w-full h-full object-cover" />
        </div>
        <div className="md:col-span-5 space-y-8 md:pt-20 text-foreground/80 text-lg leading-relaxed">
          <p>
            VIBEHAUS began as a Pinterest board — a moodboard of rooms that felt like something.
            Warm lights. Floating shelves. Minimal desks that somehow felt alive.
          </p>
          <p>
            We design personalized aesthetic spaces for Gen-Z students, creators, gamers, and
            remote workers — from ₹1,000 setups to full room transformations. Every space is
            tailored to your budget, style, and vibe.
          </p>
          <p className="font-serif text-2xl italic text-foreground">
            "A beautiful space isn't a luxury — it's a mindset."
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[oklch(0.68_0.18_142)] text-white px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase rounded-full hover:opacity-90 transition"
          >
            <MessageCircle className="w-4 h-4" />
            Start Your Transformation
          </a>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 md:px-10 mt-40 grid md:grid-cols-3 gap-10 text-center">
        {[
          { n: "01", t: "Personalized", d: "Every setup is designed around your space, budget, and aesthetic preferences." },
          { n: "02", t: "Budget Friendly", d: "From ₹1,000 to ₹50,000+. Beautiful spaces at every price point." },
          { n: "03", t: "Pinterest-Worthy", d: "Designed to be photographed, posted, and admired — by you and your followers." },
        ].map((b) => (
          <div key={b.n}>
            <p className="font-display text-6xl text-accent mb-4">{b.n}</p>
            <h3 className="font-serif text-2xl mb-3">{b.t}</h3>
            <p className="text-foreground/60">{b.d}</p>
          </div>
        ))}
      </section>
      <Footer />
    </div>
  );
}

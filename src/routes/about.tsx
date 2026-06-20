import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VIBEHAUS" },
      { name: "description", content: "VIBEHAUS is a studio for slow, intentional, aesthetic living." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 max-w-[1400px] mx-auto px-6 md:px-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">Our Story</p>
        <h1 className="font-display text-7xl md:text-[12vw] leading-[0.85]">A studio for<br /><span className="italic font-serif">slow living.</span></h1>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 md:px-10 mt-24 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-7 aspect-[4/5] overflow-hidden">
          <img src={heroImg} alt="VIBEHAUS studio" className="w-full h-full object-cover" />
        </div>
        <div className="md:col-span-5 space-y-8 md:pt-20 text-foreground/80 text-lg leading-relaxed">
          <p>VIBEHAUS began as a Pinterest board — a moodboard of rooms that felt like something. Soft light. Curved ceramics. Linen folding into itself.</p>
          <p>We curate pieces that turn ordinary apartments into places you don't want to leave. Every object is chosen for the way it makes a room feel — not just how it looks.</p>
          <p className="font-serif text-2xl italic text-foreground">"Aesthetic isn't decoration. It's a way of paying attention."</p>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 md:px-10 mt-40 grid md:grid-cols-3 gap-10 text-center">
        {[
          { n: "01", t: "Curated", d: "Every piece earns its place. Nothing filler." },
          { n: "02", t: "Considered", d: "Materials, makers, and meaning matter." },
          { n: "03", t: "Shareable", d: "Designed for the way you actually live — and post." },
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

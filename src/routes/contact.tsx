import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VIBEHAUS" },
      { name: "description", content: "Get in touch with the VIBEHAUS studio." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 pb-20 max-w-[1200px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">Contact</p>
          <h1 className="font-display text-6xl md:text-8xl leading-[0.9]">Let's<br /><span className="italic font-serif">talk.</span></h1>
          <div className="mt-12 space-y-6 text-foreground/80">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 mb-2">Email</p>
              <p className="font-serif text-2xl">hello@vibehaus.studio</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 mb-2">Studio</p>
              <p className="font-serif text-2xl">Mumbai · India</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 mb-2">Press</p>
              <p className="font-serif text-2xl">press@vibehaus.studio</p>
            </div>
          </div>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-6 md:pt-20">
          {["Name", "Email", "Subject"].map((l) => (
            <div key={l}>
              <label className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 block mb-2">{l}</label>
              <input className="w-full bg-transparent border-b border-foreground/25 py-3 focus:outline-none focus:border-foreground" />
            </div>
          ))}
          <div>
            <label className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 block mb-2">Message</label>
            <textarea rows={5} className="w-full bg-transparent border-b border-foreground/25 py-3 focus:outline-none focus:border-foreground resize-none" />
          </div>
          <button className="bg-foreground text-background px-8 py-4 text-[11px] tracking-[0.3em] uppercase hover:bg-accent transition">
            Send Message
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
}

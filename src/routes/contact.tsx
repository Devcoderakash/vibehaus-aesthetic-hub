import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { whatsappLink } from "@/lib/data";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VIBEHAUS" },
      { name: "description", content: "Chat with VIBEHAUS on WhatsApp to start your room or desk transformation." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const waHref = whatsappLink(
    "Hi VIBEHAUS! I want to transform my space. Can you help me get started?"
  );

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 md:pt-40 pb-20 max-w-[1200px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-[10px] tracking-[0.4em] uppercase text-accent mb-6">Get In Touch</p>
          <h1 className="font-display text-6xl md:text-8xl leading-[0.9]">
            Let's<br />
            <span className="italic font-serif">transform.</span>
          </h1>
          <div className="mt-12 space-y-8 text-foreground/80">
            {/* WhatsApp — Primary CTA */}
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 mb-3">WhatsApp (Fastest)</p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-cta"
                className="inline-flex items-center gap-3 bg-[oklch(0.68_0.18_142)] text-white px-7 py-4 text-[11px] tracking-[0.2em] uppercase rounded-full hover:opacity-90 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <p className="text-xs text-foreground/40 mt-2">Replies within 1 hour · Free consultation</p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 mb-2">Email</p>
              <p className="font-serif text-2xl">hello@vibehaus.studio</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 mb-2">Studio</p>
              <p className="font-serif text-2xl">Mumbai · India</p>
            </div>
          </div>
        </div>

        {/* Lead form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const name = (form.elements.namedItem("name") as HTMLInputElement)?.value || "";
            const spaceType = (form.elements.namedItem("space") as HTMLInputElement)?.value || "";
            const budget = (form.elements.namedItem("budget") as HTMLInputElement)?.value || "";
            const msg = (form.elements.namedItem("message") as HTMLTextAreaElement)?.value || "";
            const waMsg = `Hi VIBEHAUS!\n\nName: ${name}\nSpace: ${spaceType}\nBudget: ${budget}\nMessage: ${msg}\n\nPlease help me get started!`;
            window.open(whatsappLink(waMsg), "_blank", "noopener,noreferrer");
          }}
          className="space-y-6 md:pt-16"
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50">
            Or fill this in and we'll contact you →
          </p>

          {[
            { id: "name", label: "Your Name", type: "text" },
            { id: "space", label: "Space Type (Bedroom / Desk / Gaming…)", type: "text" },
            { id: "budget", label: "Your Budget (e.g. ₹5,000)", type: "text" },
          ].map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 block mb-2"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                name={field.id}
                type={field.type}
                className="w-full bg-transparent border-b border-foreground/25 py-3 focus:outline-none focus:border-foreground"
              />
            </div>
          ))}

          <div>
            <label
              htmlFor="message"
              className="text-[10px] tracking-[0.3em] uppercase text-foreground/50 block mb-2"
            >
              Tell us about your dream space
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full bg-transparent border-b border-foreground/25 py-3 focus:outline-none focus:border-foreground resize-none"
              placeholder="What's the style, vibe, or aesthetic you're going for?"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-[11px] tracking-[0.3em] uppercase hover:bg-accent transition"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
}

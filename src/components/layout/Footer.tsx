import { MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { whatsappLink } from "@/lib/data";

export function Footer() {
  const waHref = whatsappLink("Hi VIBEHAUS! I want to transform my space. Can you share details?");

  return (
    <footer className="bg-foreground text-background mt-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 pt-24 pb-10">
        <h2 className="font-display text-[18vw] md:text-[16vw] leading-[0.85] tracking-tight text-background/95 select-none">
          GOOD
          <br />
          VIBES ONLY.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-20 pt-12 border-t border-background/15">
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/#gallery" className="hover:text-highlight transition">Custom Setups</a></li>
              <li><a href="/#transformations" className="hover:text-highlight transition">Transformations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/#gallery" className="hover:text-highlight transition">Catalog</a></li>
              <li><a href="/#transformations" className="hover:text-highlight transition">Before & After</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Connect</h4>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-highlight transition" href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer">Pinterest</a></li>
              <li>
                <a
                  className="hover:text-highlight transition"
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-background/60 mb-5">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/privacy" className="hover:text-highlight transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-highlight transition">Terms of Service</Link></li>
              <li><Link to="/refunds" className="hover:text-highlight transition">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/50">
          <p>© {new Date().getFullYear()} VIBEHAUS Studio. Pinterest-worthy spaces, made real.</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-background/70 hover:text-highlight transition"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
